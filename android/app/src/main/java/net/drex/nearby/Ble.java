package net.drex.nearby;

import android.annotation.SuppressLint;
import android.bluetooth.*;
import android.bluetooth.le.*;
import android.content.Context;
import android.os.*;
import android.webkit.JavascriptInterface;
import android.webkit.WebView;
import java.io.ByteArrayOutputStream;
import java.nio.charset.StandardCharsets;
import java.util.*;
import org.json.JSONObject;

/**
 * Bluetooth Low Energy rooms. The host advertises and runs a GATT server; guests scan, connect, then
 * write to one characteristic and get the host's messages back as notifications on another.
 * Messages are text, cut into packets: first byte 1 = last piece of a message, 0 = more to come.
 * All state is touched on one handler thread. Events go to the page's DrexBLE_on(event, address, text).
 */
@SuppressLint("MissingPermission")   // the page calls ready() first, which checks and asks for permissions
@SuppressWarnings("deprecation")     // the older GATT calls also work on every Android version we support
public class Ble {
    private static final UUID SERVICE = UUID.fromString("d4e8a100-5b7e-4c1e-9f3a-6d7265780001"), UP = UUID.fromString("d4e8a100-5b7e-4c1e-9f3a-6d7265780002"),
        DOWN = UUID.fromString("d4e8a100-5b7e-4c1e-9f3a-6d7265780003"), CCCD = UUID.fromString("00002902-0000-1000-8000-00805f9b34fb");
    private static final int COMPANY = 0xFFFF, MAX_MSG = 200_000, MAX_QUEUE = 1_000_000;

    /** One linked phone: what's waiting to go out to it and the message coming in from it. */
    private static final class Link {
        BluetoothDevice device; int mtu = 23; boolean on, busy; long sentAt;
        final ArrayDeque<String[]> out = new ArrayDeque<>();   // {text, lossy key}
        byte[] cur; int pos; volatile int queued;
        final ByteArrayOutputStream in = new ByteArrayOutputStream();
    }
    private final MainActivity app; private final WebView web; private final BluetoothManager mgr; private final Handler h;
    private final Map<String, Link> links = new java.util.concurrent.ConcurrentHashMap<>();
    private BluetoothGattServer server; private BluetoothGattCharacteristic down, up; private BluetoothGatt gatt;
    private BluetoothLeAdvertiser adv; private BluetoothLeScanner scanner; private String advert = ""; private boolean hosting;

    Ble(MainActivity a, WebView w) {
        app = a; web = w; mgr = (BluetoothManager) a.getSystemService(Context.BLUETOOTH_SERVICE);
        HandlerThread t = new HandlerThread("ble"); t.start(); h = new Handler(t.getLooper());
    }
    private void tell(String ev, String a, String b) {
        String js = "window.DrexBLE_on&&DrexBLE_on(" + JSONObject.quote(ev) + "," + JSONObject.quote(a) + "," + JSONObject.quote(b) + ")";
        web.post(() -> web.evaluateJavascript(js, null));
    }

    // ---------- called by the page ----------
    /** Empty when Bluetooth can be used now, otherwise what the player should do. */
    @JavascriptInterface public String ready() {
        BluetoothAdapter ad = mgr == null ? null : mgr.getAdapter();
        if (ad == null) return "This phone has no Bluetooth.";
        if (!app.permitted()) return "Allow the Bluetooth permission, then tap it again.";
        return ad.isEnabled() ? "" : "Turn on Bluetooth, then tap it again.";
    }
    @JavascriptInterface public void host(String text) { h.post(() -> { advert = text; if (!hosting) openServer(); if (hosting) advertise(); }); }
    @JavascriptInterface public void scan() { h.post(this::startScan); }
    @JavascriptInterface public void stopScan() { h.post(this::endScan); }
    @JavascriptInterface public void connect(String address) { h.post(() -> link(address)); }
    @JavascriptInterface public void stop() { h.post(this::close); }
    @JavascriptInterface public int queued(String address) { Link l = links.get(address); return l == null ? 0 : l.queued; }
    /** lossy: a message with the same key that hasn't started going out yet is replaced by this newer one. */
    @JavascriptInterface public void send(String address, String text, String lossy) {
        h.post(() -> {
            Link l = links.get(address); if (l == null) return;
            if (!lossy.isEmpty()) for (Iterator<String[]> i = l.out.iterator(); i.hasNext(); ) { String[] m = i.next(); if (m[1].equals(lossy)) { l.queued -= m[0].length(); i.remove(); } }
            if (l.queued > MAX_QUEUE) return;
            l.out.add(new String[]{text, lossy}); l.queued += text.length(); pump(address, l);
        });
    }

    // ---------- packets ----------
    private void pump(String key, Link l) {
        if (!l.on) return;
        if (l.busy) { if (SystemClock.elapsedRealtime() - l.sentAt < 3000) return; l.busy = false; }   // the phone never said it was sent: carry on
        if (l.cur == null) { String[] m = l.out.poll(); if (m == null) return; l.queued -= m[0].length(); l.cur = m[0].getBytes(StandardCharsets.UTF_8); l.pos = 0; }
        int n = Math.min(Math.min(l.mtu - 3, 512) - 1, l.cur.length - l.pos); byte[] p = new byte[n + 1];
        p[0] = (byte) (l.pos + n >= l.cur.length ? 1 : 0); System.arraycopy(l.cur, l.pos, p, 1, n);
        boolean ok = false;
        try {
            if (server != null) { down.setValue(p); ok = server.notifyCharacteristicChanged(l.device, down, false); }
            else if (gatt != null && up != null) { up.setWriteType(BluetoothGattCharacteristic.WRITE_TYPE_NO_RESPONSE); up.setValue(p); ok = gatt.writeCharacteristic(up); }
        } catch (RuntimeException e) { ok = false; }
        if (!ok) { h.postDelayed(() -> { if (links.get(key) == l) pump(key, l); }, 15); return; }
        l.busy = true; l.sentAt = SystemClock.elapsedRealtime(); l.pos += n; if (l.pos >= l.cur.length) l.cur = null;
    }
    private void sent(String key) { h.post(() -> { Link l = links.get(key); if (l != null) { l.busy = false; pump(key, l); } }); }
    private void got(String key, byte[] v) {
        if (v == null || v.length == 0) return; byte[] p = v.clone();
        h.post(() -> {
            Link l = links.get(key); if (l == null) return;
            if (l.in.size() + p.length > MAX_MSG) { l.in.reset(); return; }
            l.in.write(p, 1, p.length - 1); if (p[0] != 1) return;
            String s = new String(l.in.toByteArray(), StandardCharsets.UTF_8); l.in.reset(); tell("msg", key, s);
        });
    }

    // ---------- host ----------
    private void openServer() {
        close();
        adv = mgr.getAdapter().getBluetoothLeAdvertiser();
        if (adv == null) { tell("err", "", "This phone can't host over Bluetooth. Let a friend host, then find them from here."); return; }
        server = mgr.openGattServer(app, serverEvents);
        if (server == null) { tell("err", "", "Bluetooth didn't start. Turn it off and on, then try again."); return; }
        BluetoothGattService s = new BluetoothGattService(SERVICE, BluetoothGattService.SERVICE_TYPE_PRIMARY);
        s.addCharacteristic(new BluetoothGattCharacteristic(UP, BluetoothGattCharacteristic.PROPERTY_WRITE | BluetoothGattCharacteristic.PROPERTY_WRITE_NO_RESPONSE, BluetoothGattCharacteristic.PERMISSION_WRITE));
        down = new BluetoothGattCharacteristic(DOWN, BluetoothGattCharacteristic.PROPERTY_NOTIFY, BluetoothGattCharacteristic.PERMISSION_READ);
        down.addDescriptor(new BluetoothGattDescriptor(CCCD, BluetoothGattDescriptor.PERMISSION_READ | BluetoothGattDescriptor.PERMISSION_WRITE));
        s.addCharacteristic(down); server.addService(s); hosting = true;
    }
    private void advertise() {
        try { adv.stopAdvertising(advEvents); } catch (RuntimeException e) { /* wasn't running */ }
        byte[] name = advert.getBytes(StandardCharsets.UTF_8); int n = Math.min(name.length, 26); while (n > 0 && n < name.length && (name[n] & 0xC0) == 0x80) n--;   // don't cut a letter in half
        adv.startAdvertising(new AdvertiseSettings.Builder().setAdvertiseMode(AdvertiseSettings.ADVERTISE_MODE_LOW_LATENCY).setTxPowerLevel(AdvertiseSettings.ADVERTISE_TX_POWER_HIGH).setConnectable(true).build(),
            new AdvertiseData.Builder().addServiceUuid(new ParcelUuid(SERVICE)).build(), new AdvertiseData.Builder().addManufacturerData(COMPANY, Arrays.copyOf(name, n)).build(), advEvents);
    }
    private final AdvertiseCallback advEvents = new AdvertiseCallback() {
        @Override public void onStartFailure(int e) { if (e != ADVERTISE_FAILED_ALREADY_STARTED) tell("err", "", "This phone couldn't show your room to others (Bluetooth error " + e + ")."); }
    };
    private final BluetoothGattServerCallback serverEvents = new BluetoothGattServerCallback() {
        @Override public void onConnectionStateChange(BluetoothDevice d, int status, int state) {
            String a = d.getAddress();
            h.post(() -> {
                if (server == null) return;
                if (state == BluetoothProfile.STATE_CONNECTED) { Link l = new Link(); l.device = d; links.put(a, l); }
                else if (state == BluetoothProfile.STATE_DISCONNECTED && links.remove(a) != null) tell("down", a, "");
            });
        }
        @Override public void onMtuChanged(BluetoothDevice d, int mtu) { h.post(() -> { Link l = links.get(d.getAddress()); if (l != null) l.mtu = mtu; }); }
        @Override public void onNotificationSent(BluetoothDevice d, int status) { sent(d.getAddress()); }
        @Override public void onCharacteristicWriteRequest(BluetoothDevice d, int id, BluetoothGattCharacteristic c, boolean prep, boolean reply, int off, byte[] v) {
            BluetoothGattServer s = server; if (reply && s != null) s.sendResponse(d, id, BluetoothGatt.GATT_SUCCESS, off, v);
            if (UP.equals(c.getUuid()) && !prep) got(d.getAddress(), v);
        }
        @Override public void onDescriptorWriteRequest(BluetoothDevice d, int id, BluetoothGattDescriptor c, boolean prep, boolean reply, int off, byte[] v) {
            BluetoothGattServer s = server; if (reply && s != null) s.sendResponse(d, id, BluetoothGatt.GATT_SUCCESS, off, v);
            h.post(() -> { Link l = links.get(d.getAddress()); if (l != null) { l.on = v != null && v.length > 0 && v[0] == 1; pump(d.getAddress(), l); } });
        }
        @Override public void onDescriptorReadRequest(BluetoothDevice d, int id, int off, BluetoothGattDescriptor c) { BluetoothGattServer s = server; if (s != null) s.sendResponse(d, id, BluetoothGatt.GATT_SUCCESS, 0, new byte[]{0, 0}); }
    };

    // ---------- guest ----------
    private void startScan() {
        endScan(); scanner = mgr.getAdapter().getBluetoothLeScanner();
        if (scanner == null) { tell("err", "", "Turn on Bluetooth, then tap it again."); return; }
        scanner.startScan(Collections.singletonList(new ScanFilter.Builder().setServiceUuid(new ParcelUuid(SERVICE)).build()), new ScanSettings.Builder().setScanMode(ScanSettings.SCAN_MODE_LOW_LATENCY).build(), scanEvents);
    }
    private void endScan() { if (scanner != null) try { scanner.stopScan(scanEvents); } catch (RuntimeException e) { /* Bluetooth was turned off */ } scanner = null; }
    private final ScanCallback scanEvents = new ScanCallback() {
        @Override public void onScanResult(int type, ScanResult r) { byte[] b = r.getScanRecord() == null ? null : r.getScanRecord().getManufacturerSpecificData(COMPANY); if (b != null && b.length > 1) tell("found", r.getDevice().getAddress(), new String(b, StandardCharsets.UTF_8)); }
        @Override public void onScanFailed(int e) { tell("err", "", "Searching failed (Bluetooth error " + e + "). Wait a few seconds and try again."); }
    };
    private void link(String address) {
        endScan(); links.clear();
        BluetoothDevice d; try { d = mgr.getAdapter().getRemoteDevice(address); } catch (IllegalArgumentException e) { tell("err", "", "That phone is gone. Search again."); return; }
        Link l = new Link(); l.device = d; links.put("host", l);
        gatt = d.connectGatt(app, false, guestEvents, BluetoothDevice.TRANSPORT_LE);
    }
    private final BluetoothGattCallback guestEvents = new BluetoothGattCallback() {
        @Override public void onConnectionStateChange(BluetoothGatt g, int status, int state) {
            h.post(() -> {
                if (g != gatt) return;
                if (state == BluetoothProfile.STATE_CONNECTED) { g.requestConnectionPriority(BluetoothGatt.CONNECTION_PRIORITY_HIGH); if (!g.requestMtu(517)) g.discoverServices(); }
                else if (state == BluetoothProfile.STATE_DISCONNECTED) { close(); tell("down", "host", ""); }
            });
        }
        @Override public void onMtuChanged(BluetoothGatt g, int mtu, int status) { h.post(() -> { Link l = links.get("host"); if (g != gatt || l == null) return; if (status == BluetoothGatt.GATT_SUCCESS) l.mtu = mtu; if (up == null) g.discoverServices(); }); }
        @Override public void onServicesDiscovered(BluetoothGatt g, int status) {
            h.post(() -> {
                if (g != gatt || up != null) return; BluetoothGattService s = g.getService(SERVICE);
                if (s == null) { close(); tell("err", "", "That phone isn't running DREX Nearby any more."); return; }
                up = s.getCharacteristic(UP); BluetoothGattCharacteristic c = s.getCharacteristic(DOWN); g.setCharacteristicNotification(c, true);
                BluetoothGattDescriptor x = c.getDescriptor(CCCD); x.setValue(BluetoothGattDescriptor.ENABLE_NOTIFICATION_VALUE); g.writeDescriptor(x);
            });
        }
        @Override public void onDescriptorWrite(BluetoothGatt g, BluetoothGattDescriptor x, int status) { h.post(() -> { Link l = links.get("host"); if (g == gatt && l != null) { l.on = true; tell("up", "host", ""); pump("host", l); } }); }
        @Override public void onCharacteristicWrite(BluetoothGatt g, BluetoothGattCharacteristic c, int status) { sent("host"); }
        @Override public void onCharacteristicChanged(BluetoothGatt g, BluetoothGattCharacteristic c) { got("host", c.getValue()); }
    };

    private void close() {
        endScan(); hosting = false;
        if (adv != null) try { adv.stopAdvertising(advEvents); } catch (RuntimeException e) { /* Bluetooth was turned off */ }
        adv = null;
        if (server != null) { for (Link l : links.values()) server.cancelConnection(l.device); server.close(); server = null; }
        if (gatt != null) { gatt.disconnect(); gatt.close(); gatt = null; }
        up = null; down = null; links.clear();
    }
}

package net.drex.nearby;

import android.annotation.SuppressLint;
import android.app.*;
import android.bluetooth.BluetoothAdapter;
import android.bluetooth.BluetoothManager;
import android.bluetooth.le.*;
import android.content.Context;
import android.content.Intent;
import android.content.SharedPreferences;
import android.content.pm.PackageManager;
import android.content.pm.ServiceInfo;
import android.os.*;
import android.speech.tts.TextToSpeech;
import java.nio.charset.StandardCharsets;
import java.util.*;
import javax.crypto.Mac;
import javax.crypto.spec.SecretKeySpec;
import org.json.JSONArray;
import org.json.JSONException;
import org.json.JSONObject;

/**
 * Tells you when a friend is close by, for friends who both said yes in Nearby Chat. Each pair of friends shares a secret.
 * This phone sends out one 4-byte code per friend, made from that secret and the time, and listens for theirs. The codes change
 * every 15 minutes, so nobody else can recognise or follow this phone. Nothing leaves the phone over the internet.
 */
@SuppressLint("MissingPermission")   // start() checks the permissions first
public class FriendService extends Service {
    static final String PREFS = "friends", LIST = "list", ON = "on", SAY = "say", OWNER = "owner";
    private static final int COMPANY = 0xFFFF, MAX = 6;
    private static final byte[] MARK = {'D', 'F'};
    private static final long TURN = 15 * 60_000L, AWAY = 30 * 60_000L;
    private final Handler h = new Handler(Looper.getMainLooper());
    private final Map<String, Long> seen = new HashMap<>();   // when each friend was last close
    private final List<Friend> friends = new ArrayList<>();
    private BluetoothLeAdvertiser adv; private BluetoothLeScanner scan; private TextToSpeech voice; private long turn = -1; private int next = 100;

    private static final class Friend { String name; byte[] secret; int side; final byte[][] theirs = new byte[3][]; }

    static boolean allowed(Context c) {
        String[] need = Build.VERSION.SDK_INT >= 31 ? new String[]{"android.permission.BLUETOOTH_SCAN", "android.permission.BLUETOOTH_ADVERTISE", "android.permission.BLUETOOTH_CONNECT"} : new String[]{"android.permission.ACCESS_FINE_LOCATION"};
        for (String p : need) if (c.checkSelfPermission(p) != PackageManager.PERMISSION_GRANTED) return false;
        return true;
    }
    /** Starts, refreshes or stops it to match what's saved. Only called while the app is on screen. */
    static void sync(Context c) {
        SharedPreferences p = c.getSharedPreferences(PREFS, MODE_PRIVATE); Intent i = new Intent(c, FriendService.class);
        if (p.getBoolean(ON, false) && p.getString(LIST, "[]").length() > 4 && allowed(c)) try { c.startForegroundService(i); } catch (RuntimeException e) { /* the phone won't allow it right now */ }
        else c.stopService(i);
    }

    @Override public IBinder onBind(Intent i) { return null; }
    @Override public int onStartCommand(Intent i, int flags, int id) {
        channels(this);
        Notification n = new Notification.Builder(this, "on").setSmallIcon(android.R.drawable.stat_sys_data_bluetooth).setContentTitle("Friend alerts are on").setContentText("You'll be told when a friend is close by.").setContentIntent(open(this)).setOngoing(true).build();
        try { if (Build.VERSION.SDK_INT >= 29) startForeground(1, n, ServiceInfo.FOREGROUND_SERVICE_TYPE_CONNECTED_DEVICE); else startForeground(1, n); }
        catch (RuntimeException e) { stopSelf(); return START_NOT_STICKY; }
        SharedPreferences p = getSharedPreferences(PREFS, MODE_PRIVATE);
        read(p.getString(LIST, "[]")); if (friends.isEmpty() || !p.getBoolean(ON, false) || !allowed(this)) { stopSelf(); return START_NOT_STICKY; }
        if (p.getBoolean(SAY, false) && voice == null) voice = new TextToSpeech(this, s -> { if (s == TextToSpeech.SUCCESS && voice != null) voice.setLanguage(Locale.UK); });
        turn = -1; h.removeCallbacksAndMessages(null); tick(); return START_STICKY;
    }
    private void read(String json) {
        friends.clear();
        try { JSONArray a = new JSONArray(json); for (int k = 0; k < Math.min(MAX, a.length()); k++) { JSONObject o = a.getJSONObject(k); Friend f = new Friend(); f.name = o.getString("n"); f.secret = bytes(o.getString("s")); f.side = o.getInt("side"); if (f.secret.length == 32) friends.add(f); } }
        catch (JSONException | NumberFormatException e) { /* an unreadable list means no alerts */ }
    }
    private static byte[] bytes(String x) { byte[] b = new byte[x.length() / 2]; for (int k = 0; k < b.length; k++) b[k] = (byte) Integer.parseInt(x.substring(k * 2, k * 2 + 2), 16); return b; }
    static byte[] code(byte[] secret, long turn, int side) {
        try { Mac m = Mac.getInstance("HmacSHA256"); m.init(new SecretKeySpec(secret, "HmacSHA256")); return Arrays.copyOf(m.doFinal((turn + "|" + side).getBytes(StandardCharsets.UTF_8)), 4); }
        catch (java.security.GeneralSecurityException e) { throw new IllegalStateException(e); }
    }

    /** Every minute: carry on after Bluetooth was off, and change the codes when their time is up. */
    private void tick() {
        h.postDelayed(this::tick, 60_000);
        BluetoothManager bm = (BluetoothManager) getSystemService(BLUETOOTH_SERVICE); BluetoothAdapter ad = bm == null ? null : bm.getAdapter();
        if (ad == null || !ad.isEnabled() || !allowed(this)) { quiet(); turn = -1; return; }
        long now = System.currentTimeMillis() / TURN; if (now == turn) return; turn = now; quiet();
        byte[] mine = Arrays.copyOf(MARK, 2 + friends.size() * 4); int at = 2;
        for (Friend f : friends) { System.arraycopy(code(f.secret, turn, f.side), 0, mine, at, 4); at += 4; for (int k = 0; k < 3; k++) f.theirs[k] = code(f.secret, turn - 1 + k, 1 - f.side); }   // clocks can be a little apart
        adv = ad.getBluetoothLeAdvertiser(); scan = ad.getBluetoothLeScanner();
        try {
            if (adv != null) adv.startAdvertising(new AdvertiseSettings.Builder().setAdvertiseMode(AdvertiseSettings.ADVERTISE_MODE_LOW_POWER).setTxPowerLevel(AdvertiseSettings.ADVERTISE_TX_POWER_MEDIUM).setConnectable(false).build(), new AdvertiseData.Builder().addManufacturerData(COMPANY, mine).build(), sending);
            if (scan != null) scan.startScan(Collections.singletonList(new ScanFilter.Builder().setManufacturerData(COMPANY, MARK, new byte[]{-1, -1}).build()), new ScanSettings.Builder().setScanMode(ScanSettings.SCAN_MODE_LOW_POWER).build(), finding);
        } catch (RuntimeException e) { turn = -1; }
    }
    private void quiet() {
        try { if (adv != null) adv.stopAdvertising(sending); } catch (RuntimeException e) { /* Bluetooth was turned off */ }
        try { if (scan != null) scan.stopScan(finding); } catch (RuntimeException e) { /* Bluetooth was turned off */ }
        adv = null; scan = null;
    }
    private final AdvertiseCallback sending = new AdvertiseCallback() { };
    private final ScanCallback finding = new ScanCallback() {
        @Override public void onScanResult(int type, ScanResult r) {
            byte[] b = r.getScanRecord() == null ? null : r.getScanRecord().getManufacturerSpecificData(COMPANY); if (b == null || b.length < 6 || b[0] != MARK[0] || b[1] != MARK[1]) return;
            for (int at = 2; at + 4 <= b.length; at += 4) { byte[] x = Arrays.copyOfRange(b, at, at + 4); for (Friend f : friends) for (byte[] t : f.theirs) if (Arrays.equals(x, t)) { near(f.name); break; } }
        }
    };
    private void near(String name) {
        long now = SystemClock.elapsedRealtime(); Long was = seen.put(name, now); if (was != null && now - was < AWAY) return;   // tell once, then not again until they've been away for half an hour
        alert(this, next++, name); if (voice != null) voice.speak(name + " is here.", TextToSpeech.QUEUE_ADD, null, "f");
    }
    @Override public void onDestroy() { h.removeCallbacksAndMessages(null); quiet(); if (voice != null) voice.shutdown(); super.onDestroy(); }

    // ---------- notifications ----------
    static void channels(Context c) {
        NotificationManager m = c.getSystemService(NotificationManager.class);
        m.createNotificationChannel(new NotificationChannel("on", "Friend alerts running", NotificationManager.IMPORTANCE_LOW));
        m.createNotificationChannel(new NotificationChannel("near", "A friend is near", NotificationManager.IMPORTANCE_HIGH));
    }
    private static PendingIntent open(Context c) { return PendingIntent.getActivity(c, 0, new Intent(c, MainActivity.class).putExtra("page", "chat.html"), PendingIntent.FLAG_IMMUTABLE | PendingIntent.FLAG_UPDATE_CURRENT); }
    static void alert(Context c, int id, String name) {
        channels(c); boolean titan = c.getSharedPreferences(PREFS, MODE_PRIVATE).getBoolean(OWNER, false);   // on the owner's phone it comes from Titan
        c.getSystemService(NotificationManager.class).notify(id, new Notification.Builder(c, "near").setSmallIcon(android.R.drawable.stat_sys_data_bluetooth).setContentTitle(titan ? "Titan" : name + " is here").setContentText(titan ? name + " is here." : "Your friend is close by. Tap to chat.").setContentIntent(open(c)).setAutoCancel(true).build());
    }
}

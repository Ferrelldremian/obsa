package net.drex.nearby;

import android.Manifest;
import android.app.Activity;
import android.content.ActivityNotFoundException;
import android.content.Intent;
import android.content.pm.PackageManager;
import android.hardware.Sensor;
import android.hardware.SensorEvent;
import android.hardware.SensorEventListener;
import android.hardware.SensorManager;
import android.net.Uri;
import android.os.Build;
import android.os.Bundle;
import android.view.WindowManager;
import android.webkit.*;
import java.io.*;
import java.net.HttpURLConnection;
import java.net.URL;
import java.util.ArrayList;
import java.util.List;

/** Shows the two DREX group games and gives them a Bluetooth link to other phones (see Ble). */
public class MainActivity extends Activity {
    static final String HOST = "ferrelldremian.github.io", BASE = "/obsa/", HOME = "https://" + HOST + BASE + "games/placemap.html?world=1";
    private WebView web;
    private Ble ble;
    private ValueCallback<Uri[]> picking;
    private GeolocationPermissions.Callback locating;
    private String locatingFor;
    private Air air;

    @Override protected void onCreate(Bundle state) {
        super.onCreate(state);
        getWindow().addFlags(WindowManager.LayoutParams.FLAG_KEEP_SCREEN_ON);
        web = new WebView(this);
        web.setBackgroundColor(0xff0f1115);
        setContentView(web);
        WebSettings s = web.getSettings();
        s.setJavaScriptEnabled(true);
        s.setDomStorageEnabled(true);
        s.setGeolocationEnabled(true);
        s.setMediaPlaybackRequiresUserGesture(false);
        s.setAllowFileAccess(false);
        s.setAllowContentAccess(true);   // the picture picker hands back content:// links
        ble = new Ble(this, web);
        web.addJavascriptInterface(ble, "DrexBLE");
        SensorManager sm = (SensorManager) getSystemService(SENSOR_SERVICE);
        Sensor baro = sm == null ? null : sm.getDefaultSensor(Sensor.TYPE_PRESSURE);
        if (baro != null) { air = new Air(sm, baro); web.addJavascriptInterface(air, "DrexAir"); }
        web.setWebViewClient(new WebViewClient() {
            // only our own games run in here, because they can use Bluetooth; other links open in the browser
            @Override public boolean shouldOverrideUrlLoading(WebView v, WebResourceRequest r) {
                Uri u = r.getUrl();
                if (ours(u) && u.getPath() != null && u.getPath().startsWith(BASE + "games/")) return false;
                if ("https".equals(u.getScheme())) try { startActivity(new Intent(Intent.ACTION_VIEW, u)); } catch (ActivityNotFoundException e) { /* no browser */ }
                return true;
            }
            // newest version from the website when there's internet, the copy inside the app when there isn't
            @Override public WebResourceResponse shouldInterceptRequest(WebView v, WebResourceRequest r) {
                Uri u = r.getUrl();
                if (!ours(u) || !"GET".equals(r.getMethod()) || u.getPath() == null || !u.getPath().startsWith(BASE)) return null;
                String path = u.getPath().substring(BASE.length());
                String type = path.endsWith(".js") ? "text/javascript" : path.endsWith(".html") ? "text/html" : null;
                if (type == null || path.contains("..")) return null;
                byte[] d = fetch("https://" + HOST + BASE + path);
                if (d == null) d = asset(path);
                return d == null ? null : new WebResourceResponse(type, "utf-8", new ByteArrayInputStream(d));
            }
        });
        web.setWebChromeClient(new WebChromeClient() {
            // only our own pages may ask where the phone is, and only after Android has asked the person
            @Override public void onGeolocationPermissionsShowPrompt(String origin, GeolocationPermissions.Callback cb) {
                if (!ours(Uri.parse(origin))) { cb.invoke(origin, false, false); return; }
                if (canLocate()) { cb.invoke(origin, true, false); return; }
                locating = cb; locatingFor = origin;
                requestPermissions(new String[]{Manifest.permission.ACCESS_FINE_LOCATION, Manifest.permission.ACCESS_COARSE_LOCATION}, 3);
            }
            @Override public boolean onShowFileChooser(WebView v, ValueCallback<Uri[]> cb, FileChooserParams p) {
                if (picking != null) picking.onReceiveValue(null);
                picking = cb;
                try { startActivityForResult(new Intent(Intent.ACTION_GET_CONTENT).addCategory(Intent.CATEGORY_OPENABLE).setType("image/*"), 2); }
                catch (ActivityNotFoundException e) { picking = null; return false; }
                return true;
            }
        });
        web.loadUrl(HOME);
    }

    private static boolean ours(Uri u) { return "https".equals(u.getScheme()) && HOST.equals(u.getHost()); }

    private volatile long offlineUntil = 0;   // after one failure, use the saved copies for a while instead of waiting on every file
    private byte[] fetch(String url) {
        if (System.currentTimeMillis() < offlineUntil) return null;
        HttpURLConnection c = null;
        try {
            c = (HttpURLConnection) new URL(url).openConnection();
            c.setConnectTimeout(2000); c.setReadTimeout(4000);
            c.setInstanceFollowRedirects(false);
            return c.getResponseCode() == 200 ? read(c.getInputStream()) : null;
        } catch (IOException e) { offlineUntil = System.currentTimeMillis() + 20000; return null; }
        finally { if (c != null) c.disconnect(); }
    }
    private byte[] asset(String path) { try { return read(getAssets().open(path)); } catch (IOException e) { return null; } }
    private static byte[] read(InputStream in) throws IOException {
        try (InputStream i = in) { ByteArrayOutputStream o = new ByteArrayOutputStream(); byte[] b = new byte[16384]; int n; while ((n = i.read(b)) > 0) o.write(b, 0, n); return o.toByteArray(); }
    }

    /** Air pressure, about twice a second, so the map can tell when you change floors. Only runs while live location is on. */
    private class Air implements SensorEventListener {
        private final SensorManager sm;
        private final Sensor sensor;
        private double sum = 0;
        private int n = 0;
        private long last = 0;
        Air(SensorManager sm, Sensor sensor) { this.sm = sm; this.sensor = sensor; }
        @JavascriptInterface public void start() { runOnUiThread(() -> { sm.unregisterListener(this); sm.registerListener(this, sensor, SensorManager.SENSOR_DELAY_NORMAL); }); }
        @JavascriptInterface public void stop() { runOnUiThread(() -> sm.unregisterListener(this)); }
        @Override public void onSensorChanged(SensorEvent e) {
            sum += e.values[0]; n++;
            long now = System.currentTimeMillis();
            if (now - last < 500) return;
            double p = sum / n; sum = 0; n = 0; last = now;
            web.evaluateJavascript("window.onAir&&onAir(" + p + ")", null);
        }
        @Override public void onAccuracyChanged(Sensor s, int a) { }
    }

    private boolean canLocate() {
        return checkSelfPermission(Manifest.permission.ACCESS_FINE_LOCATION) == PackageManager.PERMISSION_GRANTED
            || checkSelfPermission(Manifest.permission.ACCESS_COARSE_LOCATION) == PackageManager.PERMISSION_GRANTED;
    }
    @Override public void onRequestPermissionsResult(int code, String[] names, int[] results) {
        super.onRequestPermissionsResult(code, names, results);
        if (code != 3 || locating == null) return;
        locating.invoke(locatingFor, canLocate(), false);
        locating = null;
    }

    /** Asks for any Bluetooth permission still missing. Returns true when everything is allowed already. */
    boolean permitted() {
        String[] need = Build.VERSION.SDK_INT >= 31
            ? new String[]{Manifest.permission.BLUETOOTH_SCAN, Manifest.permission.BLUETOOTH_ADVERTISE, Manifest.permission.BLUETOOTH_CONNECT}
            : new String[]{Manifest.permission.ACCESS_FINE_LOCATION};
        List<String> miss = new ArrayList<>();
        for (String p : need) if (checkSelfPermission(p) != PackageManager.PERMISSION_GRANTED) miss.add(p);
        if (miss.isEmpty()) return true;
        runOnUiThread(() -> requestPermissions(miss.toArray(new String[0]), 1));
        return false;
    }

    @Override protected void onActivityResult(int code, int result, Intent data) {
        super.onActivityResult(code, result, data);
        if (code != 2 || picking == null) return;
        picking.onReceiveValue(result == RESULT_OK && data != null && data.getData() != null ? new Uri[]{data.getData()} : null);
        picking = null;
    }
    @Override public void onBackPressed() {
        if (web.canGoBack()) { ble.stop(); web.goBack(); } else super.onBackPressed();
    }
    @Override protected void onDestroy() { if (air != null) air.sm.unregisterListener(air); ble.stop(); web.destroy(); super.onDestroy(); }
}

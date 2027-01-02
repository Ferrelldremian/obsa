package net.drex.nearby;

import android.Manifest;
import android.app.Activity;
import android.content.ActivityNotFoundException;
import android.content.Intent;
import android.content.pm.PackageManager;
import android.content.pm.ResolveInfo;
import android.graphics.Bitmap;
import android.graphics.Canvas;
import android.graphics.drawable.Drawable;
import android.net.Uri;
import android.os.Bundle;
import android.speech.RecognitionListener;
import android.speech.RecognizerIntent;
import android.speech.SpeechRecognizer;
import android.speech.tts.TextToSpeech;
import android.speech.tts.UtteranceProgressListener;
import android.view.WindowManager;
import android.webkit.*;
import java.io.ByteArrayInputStream;
import java.io.ByteArrayOutputStream;
import java.lang.ref.WeakReference;
import java.util.*;
import java.util.concurrent.*;
import org.json.JSONArray;
import org.json.JSONException;
import org.json.JSONObject;

/**
 * The whole DREX phone as an Android app. On top of what the website does, it can show the apps installed on this
 * phone and open one next to DREX in Android's own split screen.
 * The page asks through prompt("drex-apps:..."), not a JavaScript interface: a prompt says which page is asking, so a
 * website opened in a DREX split window can't see what's installed here.
 */
public class DrexActivity extends Activity {
    private static final String HOST = "ferrelldremian.github.io", BASE = "/obsa/", ASK = "drex-apps:", HEAR = "drex-speech:", TALK = "drex-say:", OVER = "drex-over:", THINK = "drex-brain:", ICONS = "icons.drex.invalid";
    private final String token = UUID.randomUUID().toString();   // icon links only work for a page that was given the list
    private final ExecutorService work = Executors.newSingleThreadExecutor();
    private volatile Future<Map<String, String>> apps;            // package -> name, sorted by name
    private WebView web;
    private Brain brain;   // Titan's AI brain, once it's been asked for
    private ValueCallback<Uri[]> picking;
    private PermissionRequest asking;
    private GeolocationPermissions.Callback locating;
    private String locatingFor;

    @Override protected void onCreate(Bundle state) {
        super.onCreate(state);
        open = new WeakReference<>(this);
        start();
    }

    private void start() {
        web = new WebView(this);
        web.setBackgroundColor(0xff0f1115);
        setContentView(web);
        WebSettings s = web.getSettings();
        s.setJavaScriptEnabled(true);
        s.setDomStorageEnabled(true);
        s.setGeolocationEnabled(true);
        s.setMediaPlaybackRequiresUserGesture(false);
        s.setAllowFileAccess(false);
        s.setUserAgentString(s.getUserAgentString() + " DrexApp/5");
        web.setWebViewClient(new WebViewClient() {
            @Override public boolean shouldOverrideUrlLoading(WebView v, WebResourceRequest r) {
                Uri u = r.getUrl();
                if (!r.isForMainFrame() || ours(u)) return false;
                // other websites open in their own app or the browser, next to DREX when the phone allows it
                if ("https".equals(u.getScheme()) || "http".equals(u.getScheme()) || "tel".equals(u.getScheme()) || "mailto".equals(u.getScheme())) launch(new Intent(Intent.ACTION_VIEW, u), true);
                return true;
            }
            @Override public WebResourceResponse shouldInterceptRequest(WebView v, WebResourceRequest r) {
                Uri u = r.getUrl();
                if (!ICONS.equals(u.getHost())) return null;
                List<String> p = u.getPathSegments();
                byte[] d = p.size() == 2 && token.equals(p.get(0)) ? icon(p.get(1)) : null;
                return new WebResourceResponse("image/png", null, d == null ? 404 : 200, d == null ? "Not found" : "OK", Collections.emptyMap(), new ByteArrayInputStream(d == null ? new byte[0] : d));
            }
            // too many heavy windows at once can make Android stop the page: load DREX again instead of closing
            @Override public boolean onRenderProcessGone(WebView v, RenderProcessGoneDetail d) { v.destroy(); start(); return true; }
        });
        web.setWebChromeClient(new WebChromeClient() {
            @Override public boolean onJsPrompt(WebView v, String url, String message, String def, JsPromptResult result) {
                if (message != null && message.startsWith("drex-owner:")) {   // the owner is signed in, so friend alerts come from Titan
                    if (url != null && ours(Uri.parse(url))) getSharedPreferences(FriendService.PREFS, MODE_PRIVATE).edit().putBoolean(FriendService.OWNER, message.endsWith("1")).apply();
                    result.confirm("ok"); return true;
                }
                if (message != null && message.startsWith(OVER)) { if (url != null && ours(Uri.parse(url))) result.confirm(over(message.substring(OVER.length()))); else result.cancel(); return true; }
                boolean speech = message != null && (message.startsWith(HEAR) || message.startsWith(TALK) || message.startsWith(THINK));
                if (!speech && (message == null || !message.startsWith(ASK))) return super.onJsPrompt(v, url, message, def, result);
                if (url == null || !ours(Uri.parse(url))) { result.cancel(); return true; }
                if (speech && message.startsWith(THINK)) { result.confirm(brain().command(message.substring(THINK.length()))); return true; }
                if (speech) { result.confirm(message.startsWith(HEAR) ? hear(message.substring(HEAR.length())) : talk(message.substring(TALK.length()))); return true; }
                String[] q = message.substring(ASK.length()).split(":", 2);
                if ("list".equals(q[0])) result.confirm(list());
                else if (q.length == 2 && installed().containsKey(q[1])) {
                    Intent i = getPackageManager().getLaunchIntentForPackage(q[1]);
                    result.confirm(i != null && launch(i, "side".equals(q[0])) ? "ok" : "");
                } else result.confirm("");
                return true;
            }
            // camera and microphone: only for our own pages, and only after Android has asked the person
            @Override public void onPermissionRequest(PermissionRequest r) {
                if (!ours(r.getOrigin())) { r.deny(); return; }
                List<String> miss = new ArrayList<>();
                for (String x : r.getResources()) { String n = need(x); if (n != null && !has(n)) miss.add(n); }
                if (miss.isEmpty()) { grant(r); return; }
                if (asking != null) asking.deny();
                asking = r; requestPermissions(miss.toArray(new String[0]), 4);
            }
            @Override public void onPermissionRequestCanceled(PermissionRequest r) { if (asking == r) asking = null; }
            @Override public void onGeolocationPermissionsShowPrompt(String origin, GeolocationPermissions.Callback cb) {
                if (!ours(Uri.parse(origin))) { cb.invoke(origin, false, false); return; }
                if (located()) { cb.invoke(origin, true, false); return; }
                locating = cb; locatingFor = origin;
                requestPermissions(new String[]{Manifest.permission.ACCESS_FINE_LOCATION, Manifest.permission.ACCESS_COARSE_LOCATION}, 3);
            }
            @Override public boolean onShowFileChooser(WebView v, ValueCallback<Uri[]> cb, FileChooserParams p) {
                if (picking != null) picking.onReceiveValue(null);
                picking = cb;
                try { startActivityForResult(p.createIntent(), 2); } catch (ActivityNotFoundException e) { picking = null; return false; }
                return true;
            }
        });
        web.loadUrl("https://" + HOST + BASE);
    }

    private static boolean ours(Uri u) {
        String p = u.getPath();
        return "https".equals(u.getScheme()) && HOST.equals(u.getHost()) && (p == null || p.isEmpty() || p.equals("/") || p.startsWith(BASE));
    }

    // ---------- the apps on this phone ----------
    @Override protected void onResume() {
        super.onResume();
        apps = work.submit(this::scan);   // read again each time, in case something was installed or removed
    }
    private Map<String, String> scan() {
        PackageManager pm = getPackageManager();
        List<String[]> all = new ArrayList<>();
        for (ResolveInfo r : pm.queryIntentActivities(new Intent(Intent.ACTION_MAIN).addCategory(Intent.CATEGORY_LAUNCHER), 0))
            if (!getPackageName().equals(r.activityInfo.packageName)) all.add(new String[]{r.activityInfo.packageName, String.valueOf(r.loadLabel(pm))});
        all.sort((a, b) -> a[1].compareToIgnoreCase(b[1]));
        Map<String, String> m = new LinkedHashMap<>();
        for (String[] a : all) m.putIfAbsent(a[0], a[1]);
        return m;
    }
    private Map<String, String> installed() {
        Future<Map<String, String>> f = apps;
        try { return f == null ? Collections.emptyMap() : f.get(4, TimeUnit.SECONDS); }
        catch (InterruptedException | ExecutionException | TimeoutException e) { return Collections.emptyMap(); }
    }
    private String list() {
        JSONArray out = new JSONArray();
        for (Map.Entry<String, String> a : installed().entrySet())
            try { out.put(new JSONObject().put("p", a.getKey()).put("n", a.getValue()).put("i", "https://" + ICONS + "/" + token + "/" + a.getKey())); } catch (JSONException e) { /* can't happen with text */ }
        return out.toString();
    }
    private byte[] icon(String pkg) {
        try {
            Drawable d = getPackageManager().getApplicationIcon(pkg);
            Bitmap b = Bitmap.createBitmap(128, 128, Bitmap.Config.ARGB_8888);
            d.setBounds(0, 0, 128, 128); d.draw(new Canvas(b));
            ByteArrayOutputStream o = new ByteArrayOutputStream();
            b.compress(Bitmap.CompressFormat.PNG, 100, o);
            return o.toByteArray();
        } catch (PackageManager.NameNotFoundException e) { return null; }
    }
    private boolean launch(Intent i, boolean beside) {
        i.addFlags(Intent.FLAG_ACTIVITY_NEW_TASK | (beside ? Intent.FLAG_ACTIVITY_LAUNCH_ADJACENT : 0));
        try { startActivity(i); return true; } catch (ActivityNotFoundException | SecurityException e) { return false; }
    }

    // ---------- Titan's ears and voice: a web page inside an app can't use the phone's own, so Titan asks for them here ----------
    private SpeechRecognizer ear;
    private TextToSpeech mouth;
    private boolean mouthReady;
    private String waiting;   // what to say once the voice has started up
    private volatile int spoken = 0;

    private Brain brain() {
        if (brain == null) brain = new Brain(this, (event, text) -> runOnUiThread(() -> {
            if (event.equals("got") || event.equals("have") || event.equals("fail")) { if (event.equals("got")) getWindow().addFlags(WindowManager.LayoutParams.FLAG_KEEP_SCREEN_ON); else getWindow().clearFlags(WindowManager.LayoutParams.FLAG_KEEP_SCREEN_ON); }
            if (!isDestroyed()) web.evaluateJavascript("window.DrexBrain_on&&DrexBrain_on(" + JSONObject.quote(event) + "," + JSONObject.quote(text) + ")", null);
        }));
        return brain;
    }
    private void tell(String event, String text) {
        runOnUiThread(() -> { if (!isDestroyed()) web.evaluateJavascript("window.DrexSpeech_on&&DrexSpeech_on(" + JSONObject.quote(event) + "," + JSONObject.quote(text) + ")", null); });
    }
    private String hear(String what) {
        if ("start".equals(what)) { if (has(Manifest.permission.RECORD_AUDIO)) web.post(this::listen); else requestPermissions(new String[]{Manifest.permission.RECORD_AUDIO}, 5); }
        else if (ear != null) { if ("stop".equals(what)) ear.stopListening(); else ear.cancel(); }
        return "ok";
    }
    private void listen() {
        if (!SpeechRecognizer.isRecognitionAvailable(this)) { tell("error", "service-not-allowed"); tell("end", ""); return; }
        if (ear != null) ear.destroy();
        SpeechRecognizer me = ear = SpeechRecognizer.createSpeechRecognizer(this);
        me.setRecognitionListener(new RecognitionListener() {
            private void heard(Bundle b) { ArrayList<String> l = b == null ? null : b.getStringArrayList(SpeechRecognizer.RESULTS_RECOGNITION); if (me == ear && l != null && !l.isEmpty() && !l.get(0).isEmpty()) tell("result", l.get(0)); }
            @Override public void onReadyForSpeech(Bundle b) { if (me == ear) tell("start", ""); }
            @Override public void onPartialResults(Bundle b) { heard(b); }
            @Override public void onResults(Bundle b) { heard(b); if (me == ear) tell("end", ""); }
            @Override public void onError(int e) {
                if (me != ear) return;
                tell("error", e == SpeechRecognizer.ERROR_INSUFFICIENT_PERMISSIONS ? "not-allowed" : e == SpeechRecognizer.ERROR_NETWORK || e == SpeechRecognizer.ERROR_NETWORK_TIMEOUT ? "network" : e == SpeechRecognizer.ERROR_NO_MATCH || e == SpeechRecognizer.ERROR_SPEECH_TIMEOUT ? "no-speech" : "other");
                tell("end", "");
            }
            @Override public void onBeginningOfSpeech() { }
            @Override public void onRmsChanged(float v) { }
            @Override public void onBufferReceived(byte[] b) { }
            @Override public void onEndOfSpeech() { }
            @Override public void onEvent(int t, Bundle b) { }
        });
        me.startListening(new Intent(RecognizerIntent.ACTION_RECOGNIZE_SPEECH).putExtra(RecognizerIntent.EXTRA_LANGUAGE_MODEL, RecognizerIntent.LANGUAGE_MODEL_FREE_FORM)
            .putExtra(RecognizerIntent.EXTRA_LANGUAGE, "en-US").putExtra(RecognizerIntent.EXTRA_PARTIAL_RESULTS, true).putExtra(RecognizerIntent.EXTRA_CALLING_PACKAGE, getPackageName()));
    }
    /** "stop", or "speed:pitch:what to say". */
    private String talk(String what) {
        if ("stop".equals(what)) { waiting = null; spoken++; if (mouth != null) mouth.stop(); return "ok"; }
        if (mouth == null) {
            waiting = what;
            mouth = new TextToSpeech(this, status -> runOnUiThread(() -> {
                String w = waiting; waiting = null;
                if (status != TextToSpeech.SUCCESS || mouth == null) { if (w != null) tell("said", ""); return; }
                mouthReady = true; mouth.setLanguage(Locale.UK);
                mouth.setOnUtteranceProgressListener(new UtteranceProgressListener() {
                    private void over(String id) { if (id.equals("t" + spoken)) tell("said", ""); }
                    @Override public void onStart(String id) { }
                    @Override public void onDone(String id) { over(id); }
                    @Override public void onError(String id) { over(id); }
                });
                if (w != null) utter(w);
            }));
        } else if (!mouthReady) waiting = what;
        else utter(what);
        return "ok";
    }
    private void utter(String what) {
        String[] p = what.split(":", 3); if (p.length < 3) return;
        try { mouth.setSpeechRate(Float.parseFloat(p[0])); mouth.setPitch(Float.parseFloat(p[1])); } catch (NumberFormatException e) { /* keep the last speed */ }
        String s = p[2].length() > 3500 ? p[2].substring(0, 3500) : p[2];
        if (mouth.speak(s, TextToSpeech.QUEUE_FLUSH, null, "t" + ++spoken) != TextToSpeech.SUCCESS) tell("said", "");
    }

    // ---------- the overlay over other games: OverService shows it while DREX is out of sight ----------
    private static WeakReference<DrexActivity> open = new WeakReference<>(null);
    private boolean front;
    static boolean alive() { DrexActivity a = open.get(); return a != null && !a.isDestroyed(); }
    static boolean seen() { DrexActivity a = open.get(); return a != null && a.front; }
    static void page(String event, String text) {
        DrexActivity a = open.get(); if (a == null) return;
        a.runOnUiThread(() -> { if (!a.isDestroyed()) a.web.evaluateJavascript("window.DrexOver_on&&DrexOver_on(" + JSONObject.quote(event) + "," + JSONObject.quote(text) + ")", null); });
    }
    private String over(String what) {
        String[] q = what.split(":", 2);
        switch (q[0]) {
            case "on":
                OverService.set(this, true); if (android.provider.Settings.canDrawOverlays(this)) return "on";
                try { startActivity(new Intent(android.provider.Settings.ACTION_MANAGE_OVERLAY_PERMISSION, Uri.parse("package:" + getPackageName()))); } catch (ActivityNotFoundException e) { /* then it stays "needs permission" */ }
                return "ask";
            case "off": OverService.set(this, false); return "off";
            case "info": if (q.length == 2) OverService.info(q[1]); return "ok";
            case "card": if (q.length == 2) OverService.card(q[1]); return "ok";
            case "open": Uri u = Uri.parse(q.length == 2 ? q[1] : ""); return "https".equals(u.getScheme()) && launch(new Intent(Intent.ACTION_VIEW, u), false) ? "ok" : "";
            default: return OverService.state(this);
        }
    }
    @Override protected void onStart() { super.onStart(); front = true; OverService.stop(this); }

    // ---------- permissions, files, back ----------
    private boolean has(String p) { return checkSelfPermission(p) == PackageManager.PERMISSION_GRANTED; }
    private boolean located() { return has(Manifest.permission.ACCESS_FINE_LOCATION) || has(Manifest.permission.ACCESS_COARSE_LOCATION); }
    private static String need(String resource) {
        return PermissionRequest.RESOURCE_VIDEO_CAPTURE.equals(resource) ? Manifest.permission.CAMERA : PermissionRequest.RESOURCE_AUDIO_CAPTURE.equals(resource) ? Manifest.permission.RECORD_AUDIO : null;
    }
    private void grant(PermissionRequest r) {
        List<String> ok = new ArrayList<>();
        for (String x : r.getResources()) { String n = need(x); if (n != null && has(n)) ok.add(x); }
        if (ok.isEmpty()) r.deny(); else r.grant(ok.toArray(new String[0]));
    }
    @Override public void onRequestPermissionsResult(int code, String[] names, int[] results) {
        super.onRequestPermissionsResult(code, names, results);
        if (code == 4 && asking != null) { PermissionRequest r = asking; asking = null; grant(r); }
        if (code == 5) { if (has(Manifest.permission.RECORD_AUDIO)) listen(); else { tell("error", "not-allowed"); tell("end", ""); } }
        if (code == 3 && locating != null) { locating.invoke(locatingFor, located(), false); locating = null; }
    }
    @Override protected void onActivityResult(int code, int result, Intent data) {
        super.onActivityResult(code, result, data);
        if (code != 2 || picking == null) return;
        picking.onReceiveValue(WebChromeClient.FileChooserParams.parseResult(result, data));
        picking = null;
    }
    @Override protected void onStop() { super.onStop(); front = false; if (!isFinishing() && !isChangingConfigurations() && picking == null) OverService.start(this); if (brain != null) brain.command("sleep"); }   // out of sight: give the memory back soon
    @Override public void onBackPressed() { if (web.canGoBack()) web.goBack(); else super.onBackPressed(); }
    @Override protected void onDestroy() { work.shutdownNow(); if (ear != null) ear.destroy(); if (mouth != null) mouth.shutdown(); if (brain != null) brain.close(); if (open.get() == this) OverService.stop(this); web.destroy(); super.onDestroy(); }
}

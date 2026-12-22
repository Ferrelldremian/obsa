package net.drex.nearby;

import android.app.Activity;
import android.speech.tts.TextToSpeech;
import android.speech.tts.UtteranceProgressListener;
import android.webkit.JavascriptInterface;
import android.webkit.WebView;
import java.util.Locale;

/** Reads the Werewolf story out loud: a web page inside an app can't use the phone's voice by itself. */
class Say {
    private final Activity app; private final WebView web; private TextToSpeech voice; private boolean ready; private Runnable waiting; private volatile int id = 0;
    Say(Activity a, WebView w) { app = a; web = w; }
    private void done() { web.post(() -> web.evaluateJavascript("window.DrexSay_on&&DrexSay_on()", null)); }

    @JavascriptInterface public void say(String text, float speed, float pitch) {
        app.runOnUiThread(() -> {
            Runnable go = () -> { voice.setSpeechRate(speed); voice.setPitch(pitch); if (voice.speak(text, TextToSpeech.QUEUE_FLUSH, null, "s" + ++id) != TextToSpeech.SUCCESS) done(); };
            if (ready) { go.run(); return; }
            waiting = go; if (voice != null) return;
            voice = new TextToSpeech(app, status -> app.runOnUiThread(() -> {
                Runnable w = waiting; waiting = null; if (voice == null) return;
                if (status != TextToSpeech.SUCCESS) { voice = null; if (w != null) done(); return; }
                ready = true; voice.setLanguage(Locale.UK);
                voice.setOnUtteranceProgressListener(new UtteranceProgressListener() {
                    private void over(String x) { if (x.equals("s" + id)) done(); }
                    @Override public void onStart(String x) { }
                    @Override public void onDone(String x) { over(x); }
                    @Override public void onError(String x) { over(x); }
                });
                if (w != null) w.run();
            }));
        });
    }
    @JavascriptInterface public void stop() { app.runOnUiThread(() -> { waiting = null; id++; if (ready) voice.stop(); }); }
    void close() { if (voice != null) voice.shutdown(); voice = null; ready = false; }
}

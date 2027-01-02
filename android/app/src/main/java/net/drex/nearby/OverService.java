package net.drex.nearby;

import android.app.*;
import android.content.Context;
import android.content.Intent;
import android.content.SharedPreferences;
import android.content.pm.ServiceInfo;
import android.content.res.Configuration;
import android.graphics.Color;
import android.graphics.PixelFormat;
import android.graphics.Typeface;
import android.graphics.drawable.GradientDrawable;
import android.os.*;
import android.provider.Settings;
import android.text.format.DateFormat;
import android.util.DisplayMetrics;
import android.util.Log;
import android.view.*;
import android.widget.*;
import java.util.*;
import org.json.JSONArray;
import org.json.JSONException;
import org.json.JSONObject;

/**
 * DREX's overlay over other games and apps: a small tab at the edge, cards at the top and a panel. It runs only after the person
 * turned it on in DREX and allowed "Display over other apps", and only while DREX itself is out of sight. The page decides what is
 * worth telling (overlay.js, overlay-out.js). This only shows it, can't see or read the game, and never takes the game's buttons.
 */
public class OverService extends Service {
    static final String PREFS = "over", ON = "on";
    private static final int FOLD = 12_000, BG = 0xf212151f, SOFT = 0xffb4bbd0, GOLD = 0xffffd34d;
    private static OverService me;
    private static long began, ended;      // a short look at DREX doesn't start the clock again
    private static JSONObject facts = new JSONObject();
    private final Handler h = new Handler(Looper.getMainLooper());
    private final ArrayDeque<Card> line = new ArrayDeque<>();   // not shown yet
    private final List<Card> wait = new ArrayList<>();          // questions without an answer
    private final List<Card> notes = new ArrayList<>();         // news you may have missed
    private WindowManager wm; private TextView tab; private View card, panel; private Card now;
    private final Runnable fold = () -> { hideCard(); h.postDelayed(this::show, 350); };

    private static final class Card { int k; String from, text; boolean q, loud; final List<String> acts = new ArrayList<>(); }

    // ---------- what DREX calls ----------
    static boolean on(Context c) { return c.getSharedPreferences(PREFS, MODE_PRIVATE).getBoolean(ON, false); }
    static void set(Context c, boolean v) { c.getSharedPreferences(PREFS, MODE_PRIVATE).edit().putBoolean(ON, v).apply(); if (!v) stop(c); }
    /** "off", "ask" (on, but Android's permission is missing), "on", or "up" while it is on the screen. */
    static String state(Context c) { return !on(c) ? "off" : !Settings.canDrawOverlays(c) ? "ask" : me != null ? "up" : "on"; }
    static void start(Context c) {
        if (!"on".equals(state(c))) return;
        try { c.startForegroundService(new Intent(c, OverService.class)); } catch (RuntimeException e) { Log.w("DrexOver", "start", e); }   // the phone won't allow it right now
    }
    static void stop(Context c) { if (me != null) c.stopService(new Intent(c, OverService.class)); }   // one that is still starting stops by itself: stopping it too early would crash the app
    static void info(String json) { try { facts = new JSONObject(json); } catch (JSONException e) { return; } if (me != null && me.panel != null) me.openPanel(); }
    static void card(String json) {
        if (me == null) return;
        try {
            JSONObject o = new JSONObject(json); Card c = new Card(); c.k = o.getInt("k"); c.from = o.getString("from"); c.text = o.getString("text"); c.q = o.optBoolean("q"); c.loud = o.optBoolean("loud");
            JSONArray a = o.optJSONArray("acts"); for (int i = 0; a != null && i < Math.min(3, a.length()); i++) c.acts.add(a.getString(i));
            me.add(c);
        } catch (JSONException e) { /* not a card */ }
    }

    // ---------- life ----------
    @Override public IBinder onBind(Intent i) { return null; }
    @Override public int onStartCommand(Intent i, int flags, int id) {
        NotificationManager m = getSystemService(NotificationManager.class);
        m.createNotificationChannel(new NotificationChannel("over", "Overlay over other games", NotificationManager.IMPORTANCE_LOW));
        PendingIntent off = PendingIntent.getService(this, 2, new Intent(this, OverService.class).setAction("off"), PendingIntent.FLAG_IMMUTABLE), open = PendingIntent.getActivity(this, 2, drex(), PendingIntent.FLAG_IMMUTABLE);
        Notification n = new Notification.Builder(this, "over").setSmallIcon(android.R.drawable.ic_menu_view).setContentTitle("DREX overlay is on").setContentText("Tap to open DREX.").setContentIntent(open).setOngoing(true)
            .addAction(new Notification.Action.Builder(null, "Turn off", off).build()).build();
        try { if (Build.VERSION.SDK_INT >= 34) startForeground(2, n, ServiceInfo.FOREGROUND_SERVICE_TYPE_SPECIAL_USE); else startForeground(2, n); }
        catch (RuntimeException e) { Log.w("DrexOver", "foreground", e); stopSelf(); return START_NOT_STICKY; }
        if (i != null && "off".equals(i.getAction())) { set(this, false); stopSelf(); return START_NOT_STICKY; }
        if (!Settings.canDrawOverlays(this) || !DrexActivity.alive() || DrexActivity.seen()) { stopSelf(); return START_NOT_STICKY; }   // came back to DREX before it had started
        if (me == null) {
            me = this; wm = getSystemService(WindowManager.class);
            if (began == 0 || SystemClock.elapsedRealtime() - ended > 600_000) began = SystemClock.elapsedRealtime();
            try { makeTab(); } catch (RuntimeException e) { Log.w("DrexOver", "tab", e); me = null; tab = null; stopSelf(); return START_NOT_STICKY; }
            DrexActivity.page("up", "");
        }
        return START_NOT_STICKY;
    }
    @Override public void onDestroy() {
        h.removeCallbacksAndMessages(null);
        if (me == this) { me = null; ended = SystemClock.elapsedRealtime(); hideCard(); closePanel(); drop(tab); tab = null; DrexActivity.page("down", ""); }
        super.onDestroy();
    }
    @Override public void onConfigurationChanged(Configuration c) { super.onConfigurationChanged(c); if (tab == null) return; place(); if (panel != null) openPanel(); if (now != null) { Card x = now; hideCard(); line.addFirst(x); show(); } }

    // ---------- cards ----------
    private void add(Card c) {
        if (c.q) wait.add(c); else { notes.add(0, c); while (notes.size() > 6) notes.remove(6); }
        badge(); buzz(c);
        if (panel != null) { openPanel(); return; }
        if (c.q) line.addFirst(c); else line.addLast(c);
        if (now == null) show(); else if (c.q && !now.q) { hideCard(); show(); }   // a question may push news away, never the other way round
    }
    private void buzz(Card c) {
        Vibrator v = getSystemService(Vibrator.class); if (!c.q || v == null) return;
        try { v.vibrate(c.loud ? VibrationEffect.createWaveform(new long[]{0, 200, 90, 200, 90, 200}, -1) : VibrationEffect.createOneShot(60, VibrationEffect.DEFAULT_AMPLITUDE)); } catch (RuntimeException e) { /* no vibration, then */ }
    }
    private void show() {
        if (now != null || panel != null || me != this) return; Card c = line.poll(); if (c == null) return; now = c;
        card = cardView(c, false); WindowManager.LayoutParams p = params(Math.min(wide() - dp(16), dp(440)), WindowManager.LayoutParams.WRAP_CONTENT); p.gravity = Gravity.TOP | Gravity.CENTER_HORIZONTAL; p.y = dp(8); p.windowAnimations = android.R.style.Animation_Toast;
        if (!put(card, p)) { card = null; now = null; return; }
        h.postDelayed(fold, c.q ? FOLD : Math.min(9000, 3600 + c.text.length() * 45 + (c.acts.isEmpty() ? 0 : 2500)));
    }
    private void hideCard() { h.removeCallbacks(fold); drop(card); card = null; now = null; badge(); }
    private View cardView(Card c, boolean inside) {
        LinearLayout o = col(); o.setBackground(round(inside ? 0xff262b3b : BG, 18)); o.setPadding(dp(14), dp(10), dp(14), dp(12));
        LinearLayout top = new LinearLayout(this); top.setGravity(Gravity.CENTER_VERTICAL); TextView who = text(c.from, 13, "Claude".equals(c.from) ? 0xffe58a5f : GOLD, true); top.addView(who, new LinearLayout.LayoutParams(0, -2, 1));
        if (!c.q && !inside) { TextView x = text("✕", 17, SOFT, false); x.setGravity(Gravity.CENTER); x.setContentDescription("Close"); x.setOnClickListener(v -> fold.run()); top.addView(x, new LinearLayout.LayoutParams(dp(44), dp(36))); }
        o.addView(top); o.addView(text(c.text, 15, Color.WHITE, false));
        if (!c.acts.isEmpty()) o.addView(row(c.acts, n -> answer(c, n)));
        return o;
    }
    private void answer(Card c, int n) {
        wait.remove(c); notes.remove(c); line.remove(c); boolean shown = now == c; if (shown) hideCard(); badge();
        if (panel != null) openPanel(); else if (shown) h.postDelayed(this::show, 350);
        DrexActivity.page("act", c.k + ":" + n);
    }

    // ---------- the tab ----------
    private void makeTab() {
        tab = text("", 20, Color.WHITE, true); tab.setGravity(Gravity.CENTER); badge();
        WindowManager.LayoutParams p = params(dp(40), dp(50)); p.gravity = Gravity.TOP | Gravity.START; wm.addView(tab, p); place();
        float[] d = new float[4]; boolean[] moved = {false};
        tab.setOnClickListener(v -> { if (panel != null) closePanel(); else openPanel(); });
        tab.setOnTouchListener((v, e) -> {
            WindowManager.LayoutParams q = (WindowManager.LayoutParams) tab.getLayoutParams();
            if (e.getActionMasked() == MotionEvent.ACTION_DOWN) { d[0] = e.getRawX(); d[1] = e.getRawY(); d[2] = q.x; d[3] = q.y; moved[0] = false; }
            else if (e.getActionMasked() == MotionEvent.ACTION_MOVE) { float x = e.getRawX() - d[0], y = e.getRawY() - d[1]; if (!moved[0] && Math.hypot(x, y) < dp(8)) return true; moved[0] = true; q.x = Math.round(d[2] + x); q.y = Math.round(d[3] + y); wm.updateViewLayout(tab, q); }
            else if (e.getActionMasked() == MotionEvent.ACTION_UP) {
                if (!moved[0]) v.performClick();
                else { save().edit().putBoolean("left", q.x + dp(20) < wide() / 2).putFloat("y", Math.max(.04f, Math.min(.88f, q.y / (float) high()))).apply(); place(); }
            }
            return true;
        });
    }
    private SharedPreferences save() { return getSharedPreferences(PREFS, MODE_PRIVATE); }
    private void place() {
        WindowManager.LayoutParams q = (WindowManager.LayoutParams) tab.getLayoutParams(); q.x = save().getBoolean("left", false) ? 0 : wide() - dp(40); q.y = Math.round(save().getFloat("y", .24f) * high()); wm.updateViewLayout(tab, q);
    }
    private void badge() {
        if (tab == null) return; int n = wait.size(); tab.setText(n > 0 ? String.valueOf(n) : "≡"); tab.setTextColor(n > 0 ? 0xff2b1f00 : Color.WHITE); tab.setAlpha(n > 0 ? 1f : .72f); tab.setBackground(round(n > 0 ? GOLD : 0xd912151f, 14));
        tab.setContentDescription(n > 0 ? "DREX overlay, " + n + " waiting" : "DREX overlay");
    }

    // ---------- the panel ----------
    private void openPanel() {
        int y = panel instanceof ScrollView ? panel.getScrollY() : 0; drop(panel); hideCard(); line.clear();   // what was still in line is in the panel
        LinearLayout o = col(); o.setPadding(dp(16), dp(12), dp(16), dp(16));
        LinearLayout top = new LinearLayout(this); top.setGravity(Gravity.CENTER_VERTICAL);
        BatteryManager b = getSystemService(BatteryManager.class); int full = b == null ? -1 : b.getIntProperty(BatteryManager.BATTERY_PROPERTY_CAPACITY), un = facts.optInt("unread");
        fact(top, DateFormat.getTimeFormat(this).format(new Date()), "time"); if (full > 0 && full <= 100) fact(top, full + "%", b.isCharging() ? "charging" : "battery"); fact(top, (SystemClock.elapsedRealtime() - began) / 60_000 + " min", "playing"); if (un > 0) fact(top, String.valueOf(un), un == 1 ? "message" : "messages");
        top.addView(new View(this), new LinearLayout.LayoutParams(0, 1, 1)); TextView x = text("✕", 18, SOFT, false); x.setGravity(Gravity.CENTER); x.setContentDescription("Close"); x.setOnClickListener(v -> closePanel()); top.addView(x, new LinearLayout.LayoutParams(dp(48), dp(48))); o.addView(top);
        if (!wait.isEmpty()) { head(o, "Waiting for you"); for (Card c : wait) { LinearLayout.LayoutParams p = new LinearLayout.LayoutParams(-1, -2); p.topMargin = dp(6); o.addView(cardView(c, true), p); } }
        String next = facts.optString("next"); if (!next.isEmpty()) { head(o, "Next today"); o.addView(text(next, 15, Color.WHITE, false)); }
        if (!notes.isEmpty()) { head(o, "You may have missed"); for (Card c : notes) o.addView(text(c.from + ": " + c.text, 15, 0xffdbe0ee, false)); }
        if (wait.isEmpty() && notes.isEmpty() && next.isEmpty()) { head(o, "Nothing new"); o.addView(text("Questions, messages and reminders show up here while you play.", 15, 0xffdbe0ee, false)); }
        List<String> go = new ArrayList<>(); if (facts.optBoolean("titan")) go.add("Ask Titan"); go.add("Open DREX"); go.add("Hide for now");
        o.addView(row(go, n -> { String s = go.get(n); closePanel(); if (s.equals("Hide for now")) { stopSelf(); return; } if (s.equals("Ask Titan")) DrexActivity.page("titan", ""); try { startActivity(drex()); } catch (RuntimeException e) { /* the phone won't allow it right now */ } }));
        ScrollView s = new ScrollView(this); s.setBackground(round(BG, 22)); s.addView(o); s.setOnTouchListener((v, e) -> { if (e.getAction() == MotionEvent.ACTION_OUTSIDE) closePanel(); return false; });
        int w = Math.min(wide() - dp(8), dp(460)), max = Math.round(high() * (high() < dp(520) ? .86f : .62f)); s.measure(View.MeasureSpec.makeMeasureSpec(w, View.MeasureSpec.EXACTLY), View.MeasureSpec.makeMeasureSpec(max, View.MeasureSpec.AT_MOST));
        WindowManager.LayoutParams p = params(w, Math.min(max, s.getMeasuredHeight())); p.gravity = Gravity.BOTTOM | Gravity.CENTER_HORIZONTAL; p.flags |= WindowManager.LayoutParams.FLAG_WATCH_OUTSIDE_TOUCH;
        panel = put(s, p) ? s : null; s.post(() -> s.scrollTo(0, y));
    }
    private void closePanel() { drop(panel); panel = null; }
    private void fact(LinearLayout to, String a, String b) { LinearLayout c = col(); c.addView(text(a, 18, Color.WHITE, true)); c.addView(text(b, 13, SOFT, false)); LinearLayout.LayoutParams p = new LinearLayout.LayoutParams(-2, -2); p.rightMargin = dp(18); to.addView(c, p); }
    private void head(LinearLayout o, String s) { TextView t = text(s, 14, GOLD, true); t.setPadding(0, dp(14), 0, dp(3)); o.addView(t); }

    // ---------- small things ----------
    private Intent drex() { return new Intent(this, DrexActivity.class).addFlags(Intent.FLAG_ACTIVITY_NEW_TASK); }
    private interface Pick { void at(int n); }
    private View row(List<String> names, Pick go) {
        LinearLayout r = new LinearLayout(this);
        for (int n = 0; n < names.size(); n++) {
            final int i = n; TextView b = text(names.get(n), 15, n == 0 ? 0xff12151f : Color.WHITE, true); b.setGravity(Gravity.CENTER); b.setMinHeight(dp(44)); b.setPadding(dp(14), dp(6), dp(14), dp(6)); b.setBackground(round(n == 0 ? Color.WHITE : 0x33ffffff, 13)); b.setOnClickListener(v -> go.at(i));
            LinearLayout.LayoutParams p = new LinearLayout.LayoutParams(-2, -2); p.topMargin = dp(10); p.rightMargin = dp(8); r.addView(b, p);
        }
        HorizontalScrollView s = new HorizontalScrollView(this); s.setHorizontalScrollBarEnabled(false); s.addView(r); return s;   // long answers can be swiped
    }
    private LinearLayout col() { LinearLayout o = new LinearLayout(this); o.setOrientation(LinearLayout.VERTICAL); return o; }
    private TextView text(String s, int size, int color, boolean bold) { TextView t = new TextView(this); t.setText(s); t.setTextSize(size); t.setTextColor(color); if (bold) t.setTypeface(Typeface.DEFAULT_BOLD); return t; }
    private GradientDrawable round(int color, int r) { GradientDrawable d = new GradientDrawable(); d.setColor(color); d.setCornerRadius(dp(r)); d.setStroke(dp(1), 0x40ffffff); return d; }
    private int dp(float v) { return Math.round(v * getResources().getDisplayMetrics().density); }
    private DisplayMetrics size() { DisplayMetrics m = new DisplayMetrics(); wm.getDefaultDisplay().getRealMetrics(m); return m; }
    private int wide() { return size().widthPixels; }
    private int high() { return size().heightPixels; }
    // never takes the keys or a controller away from the game, and touches beside it go to the game
    private WindowManager.LayoutParams params(int w, int hh) { return new WindowManager.LayoutParams(w, hh, WindowManager.LayoutParams.TYPE_APPLICATION_OVERLAY, WindowManager.LayoutParams.FLAG_NOT_FOCUSABLE | WindowManager.LayoutParams.FLAG_NOT_TOUCH_MODAL, PixelFormat.TRANSLUCENT); }
    private boolean put(View v, WindowManager.LayoutParams p) { try { wm.addView(v, p); return true; } catch (RuntimeException e) { return false; } }
    private void drop(View v) { if (v != null) try { wm.removeViewImmediate(v); } catch (RuntimeException e) { /* already gone */ } }
}

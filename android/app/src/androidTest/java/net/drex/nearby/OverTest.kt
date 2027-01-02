package net.drex.nearby

import android.accessibilityservice.AccessibilityServiceInfo
import android.content.Intent
import android.graphics.Bitmap
import android.graphics.Rect
import android.os.ParcelFileDescriptor
import android.util.Log
import android.view.accessibility.AccessibilityNodeInfo
import android.webkit.WebView
import androidx.test.ext.junit.runners.AndroidJUnit4
import androidx.test.platform.app.InstrumentationRegistry
import org.junit.Assert.*
import org.junit.Test
import org.junit.runner.RunWith
import java.io.File
import java.util.concurrent.LinkedBlockingQueue
import java.util.concurrent.TimeUnit

/** The overlay over other apps, in an emulator: the real overlay.js and overlay-out.js of the commit being tested, real touches, over the phone app (Android hides every overlay over its own Settings). */
@RunWith(AndroidJUnit4::class)
class OverTest {
    private val ins = InstrumentationRegistry.getInstrumentation()
    private val ui = ins.uiAutomation
    private fun sh(c: String) = ParcelFileDescriptor.AutoCloseInputStream(ui.executeShellCommand(c)).bufferedReader().readText()
    private fun shot(n: String) { ui.takeScreenshot()?.let { s -> File(ins.targetContext.getExternalFilesDir(null), "over-$n.png").outputStream().use { s.compress(Bitmap.CompressFormat.PNG, 90, it) } } }
    private fun find(t: String): Rect? = ui.windows.mapNotNull { it.root }.filter { it.packageName == "net.drex.nearby" }.flatMap { r -> r.findAccessibilityNodeInfosByText(t).orEmpty() }.firstOrNull { n: AccessibilityNodeInfo -> n.isVisibleToUser }?.let { n -> Rect().also { n.getBoundsInScreen(it) } }
    /** The emulator's own launcher sometimes hangs, and its "isn't responding" window hides every overlay. */
    private fun calm() = ui.windows.mapNotNull { it.root }.filter { it.packageName == "android" }.forEach { r -> r.findAccessibilityNodeInfosByText("Close app").orEmpty().firstOrNull()?.let { Log.i("DREXTEST", "closed an emulator error: " + r.findAccessibilityNodeInfosByText("responding").orEmpty().firstOrNull()?.text); it.performAction(AccessibilityNodeInfo.ACTION_CLICK) } }
    private fun until(t: String, secs: Int = 8): Rect { repeat(secs * 4) { find(t)?.let { return it }; calm(); Thread.sleep(250) }; shot("missing"); throw AssertionError("not on the screen: $t") }
    private fun tap(t: String) { val r = until(t); sh("input tap ${r.centerX()} ${r.centerY()}"); Thread.sleep(900) }
    private fun ok(s: String) { Log.i("DREXTEST", "ok $s") }
    private fun box(n: String) { val b = ui.windows.filter { it.root?.packageName == "net.drex.nearby" }.joinToString { w -> Rect().also { w.getBoundsInScreen(it) }.toShortString() }; Log.i("DREXTEST", "  $n: $b") }

    @Test fun overOtherApps() {
        ui.serviceInfo = ui.serviceInfo.apply { flags = flags or AccessibilityServiceInfo.FLAG_RETRIEVE_INTERACTIVE_WINDOWS }
        val sha = InstrumentationRegistry.getArguments().getString("sha") ?: "main"
        val a = ins.startActivitySync(Intent(ins.targetContext, DrexActivity::class.java).addFlags(Intent.FLAG_ACTIVITY_NEW_TASK)) as DrexActivity
        val web = DrexActivity::class.java.getDeclaredField("web").apply { isAccessible = true }.get(a) as WebView
        fun js(s: String): String { val q = LinkedBlockingQueue<String>(); ins.runOnMainSync { web.evaluateJavascript(s) { q.add(it ?: "null") } }; return q.poll(30, TimeUnit.SECONDS) ?: "timeout" }
        Thread.sleep(12000)
        js("location.href = '/obsa/games/score.js'; 1"); Thread.sleep(6000); assertEquals("\"undefined\"", js("typeof Over"))   // a plain page of the same site: the live DREX has its own, older Over
        js("""(async()=>{ for (const f of ['overlay.js','overlay-out.js']) { const t = await (await fetch('https://raw.githubusercontent.com/Ferrelldremian/obsa/$sha/'+f)).text(), s = document.createElement('script'); s.textContent = '{' + t + '}'; document.head.append(s); }
            Over.setup({ beep(){}, opt:(k,d)=>d, boss:()=>false, unread:()=>2, msg:async()=>null, control(){}, titan:()=>true, askTitan(){ window.titan=1; } }); window.ready=1; })().catch(e=>window.ready=String(e))""")
        repeat(40) { if (js("window.ready") == "null") Thread.sleep(500) }; assertEquals("1", js("window.ready")); ok("the scripts run in the app")

        sh("appops set net.drex.nearby SYSTEM_ALERT_WINDOW deny"); Thread.sleep(500); assertEquals("\"off\"", js("prompt('drex-over:state')")); js("OverOut.toggle(t=>window.said=t)"); Thread.sleep(3000); shot("0-permission"); assertTrue(js("window.said").contains("allow it")); assertNull(find("≡")); ok("asks for the permission, shows nothing without it")
        sh("appops set net.drex.nearby SYSTEM_ALERT_WINDOW allow"); sh("am start -n net.drex.nearby/.DrexActivity"); Thread.sleep(2000); assertEquals("\"on\"", js("prompt('drex-over:state')")); assertNull(find("≡")); ok("nothing over DREX itself")

        sh("am start -a android.intent.action.DIAL"); Thread.sleep(5000); Log.i("DREXTEST", "state " + js("prompt('drex-over:state') + ' hidden ' + document.hidden + ' ready ' + window.ready + ' ' + typeof Over + ' ' + typeof OverOut + ' ' + (()=>{try{return Over.outside()+','+Over.live()}catch(e){return String(e)}})()")); Log.i("DREXTEST", "windows " + ui.windows.joinToString { "${it.type} ${it.root?.packageName} ${Rect().also { r -> it.getBoundsInScreen(r) }}" }); ui.windows.filter { it.root?.packageName == "android" }.forEach { w -> Log.i("DREXTEST", "dialog " + w.root?.findAccessibilityNodeInfosByText(" ").orEmpty().joinToString(" / ") { n -> n.text?.toString() ?: "" }) }; Log.i("DREXTEST", "top " + sh("dumpsys activity activities").lines().filter { it.contains("ResumedActivity") }.joinToString()); until("≡", 20); assertEquals("\"up\"", js("prompt('drex-over:state')")); assertEquals("true", js("Over.outside() && Over.live()")); box("tab"); shot("1-tab"); ok("the tab is over another app")
        js("Over.ask({ from:'Titan', text:'Your job is ready to check: a night mode.', acts:[{t:'Check it', go:()=>{window.ans='yes'}},{t:'After the game'}] }); 1"); until("Check it"); box("question"); shot("2-question"); tap("Check it"); assertEquals("\"yes\"", js("window.ans")); assertNull(find("Check it")); ok("a question can be answered over another app")
        js("Over.message({ sender:'u1', body:'are you coming tonight?' }, 'mia'); 1"); until("are you coming"); shot("3-message"); tap("I'm in a game"); until("Reply sent"); ok("a message, and a reply with one tap")
        js("Over.ask({ from:'Planner', text:'18:00  Maths homework', loud:true, acts:[{t:'Done'},{t:'In 10 minutes'},{t:'OK'}], later:()=>{window.again=1} }); 1"); until("Maths homework"); Thread.sleep(13000); assertNull(find("Maths homework")); val one = until("1"); shot("4-folded"); ok("no answer: folds into the tab with a number")
        sh("input tap ${one.centerX()} ${one.centerY()}"); until("Waiting for you"); until("messages"); box("panel"); shot("5-panel"); sh("input tap 500 300"); Thread.sleep(800); assertNull(find("Waiting for you")); ok("the panel opens, and a touch beside it closes it")
        ui.setRotation(android.app.UiAutomation.ROTATION_FREEZE_90); Thread.sleep(2500); val t = until("1"); val m = ins.targetContext.resources.displayMetrics; assertTrue("tab at $t", t.left > 0 && t.right <= maxOf(m.widthPixels, m.heightPixels) + 200); sh("input tap ${t.centerX()} ${t.centerY()}"); until("Waiting for you"); box("sideways"); shot("6-sideways"); ok("sideways too"); tap("Close"); ui.setRotation(android.app.UiAutomation.ROTATION_FREEZE_0); Thread.sleep(2000)
        js("Over.ask({ from:'Claude', text:'Games has a question and waits for your answer.', acts:[{t:'Open Control', go:()=>window.open('https://example.com/','_blank','noopener')},{t:'After the game'}] }); 1"); tap("Open Control"); Thread.sleep(4000); val top = sh("dumpsys activity activities").lines().filter { it.contains("ResumedActivity") }.joinToString(); shot("7-page"); assertFalse(top, top.contains("dialer")); assertFalse(top, top.contains("DrexActivity")); ok("an answer can open a page: ${top.trim().take(120)}")
        sh("am start -n net.drex.nearby/.DrexActivity"); Thread.sleep(3000); assertNull(find("≡")); assertEquals("1", js("window.again")); assertEquals("false", js("Over.outside()")); ok("back in DREX it goes away, and the unanswered question is asked again")
        repeat(4) { sh("am start -a android.intent.action.DIAL"); Thread.sleep(150L * it); sh("am start -n net.drex.nearby/.DrexActivity"); Thread.sleep(400) }; Thread.sleep(6000); assertNull(find("≡")); ok("quick switching doesn't crash it")
        sh("am start -a android.intent.action.DIAL"); tap("≡"); tap("Ask Titan"); Thread.sleep(2000); assertEquals("1", js("window.titan")); assertNull(find("≡")); ok("Ask Titan brings DREX back")
        js("OverOut.toggle(t=>0)"); sh("am start -a android.intent.action.DIAL"); Thread.sleep(3000); assertNull(find("≡")); ok("off means off")
    }
}

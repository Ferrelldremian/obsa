package net.drex.nearby

import android.content.Intent
import android.util.Log
import android.webkit.WebView
import androidx.test.ext.junit.runners.AndroidJUnit4
import androidx.test.platform.app.InstrumentationRegistry
import org.json.JSONObject
import org.junit.Assert.*
import org.junit.Test
import org.junit.runner.RunWith
import java.util.concurrent.LinkedBlockingQueue
import java.util.concurrent.TimeUnit

/** Runs on an emulator: downloads the real model, asks it real questions, and opens another app beside DREX. */
@RunWith(AndroidJUnit4::class)
class BrainTest {
    private val ins = InstrumentationRegistry.getInstrumentation()
    private fun log(s: String) = Log.i("DREXTEST", s)

    @Test fun a_thinks() {
        val ev = LinkedBlockingQueue<Pair<String, String>>()
        val b = Brain(ins.targetContext) { e, t -> ev.add(e to t) }
        fun until(vararg names: String, secs: Long = 120): Pair<String, String> { val end = System.nanoTime() + secs * 1_000_000_000L
            while (System.nanoTime() < end) { val x = ev.poll(1, TimeUnit.SECONDS) ?: continue; if (x.first in names) return x }; throw AssertionError("no " + names.joinToString()) }
        log("status " + b.command("status"))
        assertEquals("", JSONObject(b.command("status")).getString("why"))
        b.command("get"); Thread.sleep(3000); b.command("pause"); Thread.sleep(1500); log("paused at " + b.command("status")); b.command("get")
        assertEquals("have", until("have", "fail", secs = 500).first); log("downloaded")
        val rules = ins.context.assets.open("rules.json").bufferedReader().readText()
        var t = System.nanoTime(); b.command("warm:$rules"); assertEquals("ready", until("ready", "fail").first); log("ready in ${(System.nanoTime() - t) / 1_000_000} ms")
        for ((i, q) in listOf("take me to where everyone is", "dont let me forget to feed the cat in an hour", "why do cats purr? (Just answer me in words.)", "let aisha know the game starts at 8", "what should i name my roblox game about digging? (Just answer me in words.)", "how do i get better at drifting? (Just answer me in words.)", "im nervous about my exam (Just answer me in words.)", "write a short caption for my car video (Just answer me in words.)", "i wanna play that dungeon thing", "is minecraft better than roblox? (Just answer me in words.)", "i want to change how my phone looks", "hey titan hows it going").withIndex()) {
            ev.clear(); t = System.nanoTime(); b.command("say:q$i:$q"); val r = until("done", "fail"); log("Q $q -> ${r.second} (${(System.nanoTime() - t) / 1_000_000} ms)"); assertEquals("done", r.first)
        }
        ev.clear(); b.command("say:s:write a very long story about a dragon"); until("part"); b.command("stop"); Thread.sleep(1500); b.command("say:z:hello"); assertTrue(until("done", "fail").second.startsWith("z:")); log("stop works"); t = System.nanoTime(); b.command("say:y:good night"); until("done"); log("short answer ${(System.nanoTime() - t) / 1_000_000} ms")
        b.close()
    }

    @Test fun b_opensAppsBesideDrex() {
        val a = ins.startActivitySync(Intent(ins.targetContext, DrexActivity::class.java).addFlags(Intent.FLAG_ACTIVITY_NEW_TASK)) as DrexActivity
        val web = DrexActivity::class.java.getDeclaredField("web").apply { isAccessible = true }.get(a) as WebView
        fun js(s: String): String { val q = LinkedBlockingQueue<String>(); ins.runOnMainSync { web.evaluateJavascript(s) { q.add(it ?: "null") } }; return q.poll(30, TimeUnit.SECONDS) ?: "timeout" }
        Thread.sleep(15000); log("page " + js("location.href + ' v' + (typeof Phone) + ' ' + navigator.userAgent.slice(-9)"))
        log("apps " + js("prompt('drex-apps:list')").take(300)); log("brain " + js("prompt('drex-brain:status')"))
        log("open " + js("prompt('drex-apps:side:com.android.settings')")); Thread.sleep(6000)
        var multi = false; ins.runOnMainSync { multi = a.isInMultiWindowMode }; log("side by side: $multi")
        ins.uiAutomation.takeScreenshot()?.let { s -> java.io.File(ins.targetContext.getExternalFilesDir(null), "side.png").outputStream().use { s.compress(android.graphics.Bitmap.CompressFormat.PNG, 90, it) } }
        assertTrue(multi)
    }
}

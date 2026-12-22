package net.drex.nearby

import android.app.ActivityManager
import android.content.Context
import android.net.ConnectivityManager
import android.os.Build
import android.os.Handler
import android.os.Looper
import android.os.StatFs
import com.google.ai.edge.litertlm.*
import org.json.JSONArray
import org.json.JSONObject
import java.io.File
import java.io.FileOutputStream
import java.io.IOException
import java.net.HttpURLConnection
import java.net.URL
import java.security.MessageDigest
import java.util.concurrent.Executors
import java.util.function.BiConsumer

/**
 * Titan's AI brain: a small language model (Qwen3.5 0.8B, Apache 2.0) that runs on this phone with Google's LiteRT-LM.
 * It's downloaded once, when the person asks for it. After that nothing you say to it leaves the phone.
 * The page sends commands (see [command]) and gets events back: got, ready, part, done, fail.
 */
class Brain(context: Context, private val tell: BiConsumer<String, String>) {
    companion object {
        private const val SIZE = 790_659_072L
        private const val SHA = "63f10ec01fcc6b8fbe36612658593ae99c2b369cada6558f6e18b28ca01824c4"
        private const val FROM = "https://huggingface.co/litert-community/Qwen3.5-0.8B/resolve/81e010e88c9f5b8da8cf4102effa672acc31af2d/Qwen3.5-0.8B_dynamic_wi8_afp32.litertlm"
        private const val TOKENS = 1536        // how much of the chat it can hold
        private const val FRESH_AFTER = 1150   // start a new chat before it's full
        private const val IDLE = 4 * 60_000L   // give the memory back when nobody is talking to it
    }
    private val app = context.applicationContext
    private val dir = File(app.noBackupFilesDir, "brain").apply { mkdirs() }
    private val model = File(dir, "titan-1.litertlm")
    private val part = File(dir, "titan-1.part")
    private val work = Executors.newSingleThreadExecutor()
    private val net = Executors.newSingleThreadExecutor()
    private val main = Handler(Looper.getMainLooper())
    @Volatile private var getting = false
    @Volatile private var closed = false
    @Volatile private var now = ""                 // id of the question being answered
    // only touched on the work thread
    private var engine: Engine? = null
    private var chat: Conversation? = null
    private var rules = ""
    private val sleep = Runnable { work.execute { if (now.isEmpty()) unload() } }

    /** status, get, pause, delete, warm:{system,shots}, say:ID:TEXT, stop, sleep */
    fun command(q: String): String {
        val (what, rest) = q.split(":", limit = 2).let { it[0] to it.getOrElse(1) { "" } }
        when (what) {
            "status" -> return status()
            "get" -> if (!getting && !model.exists()) { getting = true; net.execute { download() } }
            "pause" -> getting = false
            "delete" -> { getting = false; work.execute { unload(); model.delete(); part.delete(); tell.accept("deleted", "") } }
            "warm" -> { rest.let { r -> work.execute { if (rules != r) { rules = r; dropChat() }; if (prepare()) tell.accept("ready", "") } }; stayAwake() }
            "say" -> { val id = rest.substringBefore(":"); now = id; work.execute { answer(id, rest.substringAfter(":")) } }
            "stop" -> { now = ""; chatNow?.let { try { it.cancelProcess() } catch (e: Exception) { /* already finished */ } } }
            "sleep" -> main.postDelayed(sleep, 45_000)
        }
        return "ok"
    }

    private fun status(): String {
        val mem = ActivityManager.MemoryInfo().also { (app.getSystemService(Context.ACTIVITY_SERVICE) as ActivityManager).getMemoryInfo(it) }
        val chip = Build.SUPPORTED_ABIS.any { it == "arm64-v8a" || it == "x86_64" }
        val why = when { !chip -> "chip"; mem.totalMem < 5_000_000_000L -> "memory"; !model.exists() && StatFs(dir.path).availableBytes < SIZE - part.length() + 400_000_000L -> "space"; else -> "" }
        val metered = (app.getSystemService(Context.CONNECTIVITY_SERVICE) as ConnectivityManager).isActiveNetworkMetered
        return JSONObject().put("have", model.exists()).put("getting", getting).put("got", part.length().toDouble() / SIZE).put("why", why).put("metered", metered).toString()
    }

    // ---------- the download: carries on from where it stopped, and is checked before it's used ----------
    private fun download() {
        var tries = 0; var last = part.length()
        while (getting && part.length() < SIZE) {
            try { fetch() } catch (e: IOException) {
                if (part.length() > last) tries = 0
                last = part.length()
                if (++tries > 6) { getting = false; tell.accept("fail", "net"); return }
                Thread.sleep(1500L * tries)
            }
        }
        if (!getting) return
        tell.accept("got", "1")
        if (part.length() == SIZE && sha(part) == SHA && part.renameTo(model)) { getting = false; tell.accept("have", "") }
        else { part.delete(); getting = false; tell.accept("fail", "bad") }
    }
    private fun fetch() {
        val at = part.length()
        val c = URL(FROM).openConnection() as HttpURLConnection
        c.connectTimeout = 15_000; c.readTimeout = 20_000
        if (at > 0) c.setRequestProperty("Range", "bytes=$at-")
        try {
            val code = c.responseCode
            if (code != 200 && code != 206) throw IOException("HTTP $code")
            FileOutputStream(part, code == 206).use { out ->
                c.inputStream.use { i ->
                    val b = ByteArray(1 shl 16); var got = if (code == 206) at else 0L; var told = 0L
                    while (getting) {
                        val n = i.read(b); if (n < 0) break
                        out.write(b, 0, n); got += n
                        if (got > SIZE) throw IOException("too long")
                        if (System.currentTimeMillis() - told > 400) { told = System.currentTimeMillis(); tell.accept("got", (got.toDouble() / SIZE).toString()) }
                    }
                }
            }
        } finally { c.disconnect() }
    }
    private fun sha(f: File): String {
        val d = MessageDigest.getInstance("SHA-256"); val b = ByteArray(1 shl 20)
        f.inputStream().use { while (true) { val n = it.read(b); if (n < 0) break; d.update(b, 0, n) } }
        return d.digest().joinToString("") { "%02x".format(it) }
    }

    // ---------- thinking ----------
    @Volatile private var chatNow: Conversation? = null
    private fun dropChat() { chatNow = null; try { chat?.close() } catch (e: Exception) { /* gone already */ }; chat = null }
    private fun unload() { if (engine != null) tell.accept("asleep", ""); dropChat(); try { engine?.close() } catch (e: Exception) { /* gone already */ }; engine = null }
    private fun stayAwake() { main.removeCallbacks(sleep); main.postDelayed(sleep, IDLE) }

    /** Loads the model if it isn't in memory, and reads the rules and examples. The first time ever takes longest. */
    private fun prepare(): Boolean {
        if (closed || !model.exists() || rules.isEmpty()) return false
        try {
            val e = engine ?: Engine(EngineConfig(model.path, Backend.CPU(threads(), null), null, null, TOKENS, null, File(dir, "cache").apply { mkdirs() }.path)).also { it.initialize(); engine = it }
            if (chat == null) {
                val r = JSONObject(rules); val shots: JSONArray = r.getJSONArray("shots")
                val first = (0 until shots.length()).map { if (it % 2 == 0) Message.user(shots.getString(it)) else Message.model(shots.getString(it)) }
                // the rules are read now, so the first answer doesn't have to wait for them
                chat = e.createConversation(ConversationConfig(systemInstruction = Contents.of(r.getString("system")), initialMessages = first, samplerConfig = SamplerConfig(1, 1.0, 0.0, 0),
                    prefillPrefaceOnInit = true, maxOutputToken = 110, thinkingConfig = ThinkingConfig(false)))
                chatNow = chat
            }
            return true
        } catch (e: Throwable) { android.util.Log.e("TitanBrain", "couldn't start", e); unload(); tell.accept("fail", "start"); return false }
    }
    // the fast cores do the work; adding the slow ones makes it slower
    private fun threads() = if (Runtime.getRuntime().availableProcessors() >= 8) 4 else 2

    private fun answer(id: String, text: String) {
        if (now != id) return
        if (!prepare()) { if (now == id) { now = ""; tell.accept("fail", "start") }; return }
        val done = java.util.concurrent.CountDownLatch(1); val out = StringBuilder(); var broke = false
        try {
            chat!!.sendMessageAsync(text.take(600), object : MessageCallback {
                override fun onMessage(message: Message) { out.append(message.contents.toString()); if (now == id) tell.accept("part", "$id:$out") }
                override fun onDone() { done.countDown() }
                override fun onError(throwable: Throwable) { broke = true; done.countDown() }
            })
            done.await()
        } catch (e: Throwable) { android.util.Log.e("TitanBrain", "couldn't answer", e); broke = true }
        val mine = now == id; if (mine) now = ""
        if (mine) { if (broke && out.isEmpty()) tell.accept("fail", "answer") else tell.accept("done", "$id:$out") }
        stayAwake()
        val full = try { broke || !mine || chat!!.getTokenCount() > FRESH_AFTER } catch (e: Exception) { true }
        if (full) { dropChat(); prepare() }
    }

    fun close() { closed = true; getting = false; now = ""; chatNow?.let { try { it.cancelProcess() } catch (e: Exception) { /* finished */ } }; main.removeCallbacks(sleep); work.execute { unload() }; work.shutdown(); net.shutdown() }
}

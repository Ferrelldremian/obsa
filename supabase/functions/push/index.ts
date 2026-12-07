// DREX push notifications. Deploy in Supabase → Edge Functions → "push".
// Secrets needed (Edge Functions → Secrets): VAPID_PUBLIC_KEY, VAPID_PRIVATE_KEY
// The app calls this after sending a message or starting a call.
import webpush from "npm:web-push@3.6.7";
import { createClient } from "npm:@supabase/supabase-js@2";

const cors = { "Access-Control-Allow-Origin": "*", "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type" };

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: cors });
  try {
    const url = Deno.env.get("SUPABASE_URL")!;
    const anon = Deno.env.get("SUPABASE_ANON_KEY")!;
    const service = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!;
    // who is sending? (must be logged in)
    const asUser = createClient(url, anon, { global: { headers: { Authorization: req.headers.get("Authorization") ?? "" } } });
    const { data: { user } } = await asUser.auth.getUser();
    if (!user) return new Response("log in", { status: 401, headers: cors });

    const { to, kind, text } = await req.json();
    if (!to || to === user.id || !["msg", "call", "group"].includes(kind)) return new Response("bad request", { status: 400, headers: cors });

    const admin = createClient(url, service);
    // only notify people the sender is allowed to reach (not blocked, not banned)
    const { data: ok } = await admin.rpc("can_message", { a: user.id, b: to });
    if (ok === false) return new Response("not allowed", { status: 403, headers: cors });

    const { data: me } = await admin.from("profiles").select("username").eq("id", user.id).single();
    const name = me?.username ?? "Someone";
    const body = String(text ?? "").slice(0, 140);
    const payload = JSON.stringify({
      kind, from: user.id,
      title: kind === "call" ? `📞 ${name}` : kind === "group" ? "DREX group" : name,
      body: kind === "call" ? `${name} is calling you. Tap to answer.` : body,
      url: kind === "call" ? "./" : kind === "group" ? "./?open=messages" : `./?open=dm&u=${user.id}`,
      tag: kind === "call" ? "call" : `msg-${user.id}`,
    });

    webpush.setVapidDetails("mailto:drex@example.com", Deno.env.get("VAPID_PUBLIC_KEY")!, Deno.env.get("VAPID_PRIVATE_KEY")!);
    const { data: subs } = await admin.from("push_subs").select("endpoint, p256dh, auth").eq("user_id", to);
    let sent = 0;
    for (const s of subs ?? []) {
      try {
        await webpush.sendNotification({ endpoint: s.endpoint, keys: { p256dh: s.p256dh, auth: s.auth } }, payload, { TTL: kind === "call" ? 45 : 3600, urgency: "high" });
        sent++;
      } catch (e) {
        // the phone unsubscribed or the browser was reset: forget it
        if (e?.statusCode === 404 || e?.statusCode === 410) await admin.from("push_subs").delete().eq("endpoint", s.endpoint);
      }
    }
    return new Response(JSON.stringify({ sent }), { headers: { ...cors, "Content-Type": "application/json" } });
  } catch (e) {
    return new Response(String(e), { status: 500, headers: cors });
  }
});

import { corsHeaders } from "npm:@supabase/supabase-js@2/cors";
import { z } from "npm:zod@3";

const Body = z.object({ token: z.string().min(1).max(4096) });

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: corsHeaders });
  const json = (body: unknown, status = 200) =>
    new Response(JSON.stringify(body), { status, headers: { ...corsHeaders, "Content-Type": "application/json" } });

  try {
    const parsed = Body.safeParse(await req.json().catch(() => ({})));
    if (!parsed.success) return json({ success: false, error: parsed.error.flatten().fieldErrors }, 400);

    const secret = Deno.env.get("TURNSTILE_SECRET_KEY");
    if (!secret) return json({ success: false, error: "not_configured" }, 500);

    const form = new FormData();
    form.append("secret", secret);
    form.append("response", parsed.data.token);
    const ip = req.headers.get("cf-connecting-ip") ?? req.headers.get("x-forwarded-for")?.split(",")[0]?.trim();
    if (ip) form.append("remoteip", ip);

    const res = await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify", { method: "POST", body: form });
    const data = await res.json();
    return json({ success: data.success === true });
  } catch (_e) {
    return json({ success: false, error: "verification_failed" }, 500);
  }
});

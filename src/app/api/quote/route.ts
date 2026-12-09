import { OTHER, SCOPE_OPTIONS, hasErrors, isScoped, normalise, validate, type QuoteInput } from "@/lib/quote";

/**
 * POST /api/quote: validates a quote request and emails it to the site owner through Resend.
 *
 * Environment variables (set in Vercel, never in the repo):
 *   RESEND_API_KEY    API key from resend.com
 *   QUOTE_TO_EMAIL    the inbox that receives requests
 *   QUOTE_FROM_EMAIL  optional sender, e.g. "Quote requests <quotes@yourdomain.com>" (needs a verified domain in Resend)
 */

const MAX_BODY = 8_000; // bytes; a real request is well under 2 KB
const MIN_FILL_MS = 3_000; // a person needs longer than this to fill the form

// Best-effort rate limit, kept per server instance: 1 request / 10 s and 5 / hour for each IP.
// It stops casual spam; the honeypot and the timing check stop most bots before that.
const hits = new Map<string, number[]>();
function limited(ip: string, now: number) {
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < 3_600_000);
  const tooFast = recent.some((t) => now - t < 10_000);
  const tooMany = recent.length >= 5;
  if (!tooFast && !tooMany) recent.push(now);
  hits.set(ip, recent);
  if (hits.size > 2_000) for (const [k, v] of hits) if (v.every((t) => now - t > 3_600_000)) hits.delete(k);
  return tooFast || tooMany;
}

const json = (body: unknown, status = 200, headers?: HeadersInit) => Response.json(body, { status, headers });

const esc = (s: string) => s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

function rows(v: QuoteInput): [string, string][] {
  const scopeLines = v.services
    .filter(isScoped)
    .map((s) => `${s}: ${v.scope[s]}${v.scope[s] === OTHER && v.scopeOther[s] ? ` (${v.scopeOther[s]})` : ""}`);
  const video = v.services.includes("Video editing");
  return [
    ["Services", v.services.join(", ")],
    ["Scope", scopeLines.length ? scopeLines.join("\n") : "Not applicable"],
    ...(video ? ([["Video type", v.videoType], ["Footage ready", v.footage]] as [string, string][]) : []),
    ["Timeline", v.timeline],
    ["Deadline", v.deadline || "Not given"],
    ["Budget (USD)", v.budget],
    ["Name", v.name],
    ["Email", v.email],
    ["Business", v.business],
    ["Website or Instagram", v.link || "Not given"],
    ["Best way to reach", v.contact || "Not given"],
    ["Work they like", v.inspiration || "Not given"],
    ["Project", v.project],
  ];
}

function renderEmail(v: QuoteInput) {
  const r = rows(v);
  const text = r.map(([k, val]) => `${k.toUpperCase()}\n${val}`).join("\n\n") + "\n\nReply to this email to answer the client directly.";
  const html = `<!doctype html><html><body style="margin:0;background:#f2f2f0;padding:24px;font-family:Inter,Arial,sans-serif;color:#0e0e0f">
<table role="presentation" width="100%" style="max-width:560px;margin:0 auto;background:#f2f2f0">
<tr><td style="font-size:12px;letter-spacing:.1em;text-transform:uppercase;color:#5f5f60;padding-bottom:16px">New quote request</td></tr>
${r
  .map(
    ([k, val]) =>
      `<tr><td style="border-top:1px solid #d4d4d2;padding:14px 0"><div style="font-size:12px;letter-spacing:.1em;text-transform:uppercase;color:#5f5f60">${esc(k)}</div><div style="font-size:16px;line-height:1.5;margin-top:4px;white-space:pre-wrap">${esc(val)}</div></td></tr>`,
  )
  .join("\n")}
</table></body></html>`;
  return { text, html };
}

export async function POST(request: Request) {
  const now = Date.now();

  // Basic shape checks before reading anything
  if (!(request.headers.get("content-type") ?? "").includes("application/json")) return json({ error: "Unsupported request." }, 415);
  const len = Number(request.headers.get("content-length") ?? 0);
  if (len > MAX_BODY) return json({ error: "Request too large." }, 413);

  const ip = (request.headers.get("x-forwarded-for") ?? "").split(",")[0].trim() || request.headers.get("x-real-ip") || "unknown";
  if (limited(ip, now)) return json({ error: "Too many requests. Please try again in a little while." }, 429, { "Retry-After": "600" });

  let raw: unknown;
  try {
    const text = await request.text();
    if (text.length > MAX_BODY) return json({ error: "Request too large." }, 413);
    raw = JSON.parse(text);
  } catch {
    return json({ error: "That request could not be read." }, 400);
  }

  const body = (raw && typeof raw === "object" ? raw : {}) as Record<string, unknown>;

  // Honeypot filled, or form submitted impossibly fast: act as if it worked so bots learn nothing
  const startedAt = Number(body.startedAt);
  if (body.website_url || (Number.isFinite(startedAt) && now - startedAt < MIN_FILL_MS)) return json({ ok: true });

  const data = normalise(body);
  const errors = validate(data);
  if (hasErrors(errors)) return json({ error: "Please check the highlighted fields.", errors }, 400);

  // Only the scope answers for the chosen services are sent on
  const scope: Record<string, string> = {};
  const scopeOther: Record<string, string> = {};
  for (const s of Object.keys(SCOPE_OPTIONS)) {
    if (!data.services.includes(s)) continue;
    scope[s] = data.scope[s];
    if (data.scope[s] === OTHER) scopeOther[s] = data.scopeOther[s];
  }
  data.scope = scope;
  data.scopeOther = scopeOther;

  const key = process.env.RESEND_API_KEY;
  const to = process.env.QUOTE_TO_EMAIL;
  const from = process.env.QUOTE_FROM_EMAIL || "Quote requests <onboarding@resend.dev>";
  const { text, html } = renderEmail(data);

  if (!key || !to) {
    if (process.env.NODE_ENV !== "production") {
      // Local testing without a key: show the email in the terminal instead of sending it
      console.log(`\n[quote] RESEND_API_KEY / QUOTE_TO_EMAIL not set, so this was not sent. It would have said:\n\n${text}\n`);
      return json({ ok: true });
    }
    console.error("[quote] RESEND_API_KEY or QUOTE_TO_EMAIL is not set");
    return json({ error: "The form is not available right now. Please email me directly." }, 503);
  }

  const subject = `New quote request: ${data.name} · ${data.services.join(", ")}`.slice(0, 150);
  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
      body: JSON.stringify({ from, to: [to], reply_to: data.email, subject, text, html }),
      signal: AbortSignal.timeout(10_000),
    });
    if (!res.ok) {
      console.error("[quote] Resend rejected the email", res.status, await res.text().catch(() => ""));
      return json({ error: "That didn't send. Please email me directly." }, 502);
    }
  } catch (err) {
    console.error("[quote] sending failed", err);
    return json({ error: "That didn't send. Please email me directly." }, 502);
  }

  return json({ ok: true });
}

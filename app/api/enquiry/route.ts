import { NextResponse } from "next/server";
import nodemailer from "nodemailer";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

// Hidden fields that real visitors never fill in. Bots do.
const HONEYPOT_FIELDS = ["website", "company", "honeypot", "hp", "_gotcha", "botcheck"];
const MAX_FIELDS = 20;
const MAX_VALUE_LENGTH = 3000;

// Simple limit: 5 enquiries per IP every 10 minutes
const hits = new Map<string, number[]>();
function rateLimited(ip: string) {
  const now = Date.now();
  const windowMs = 10 * 60 * 1000;
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < windowMs);
  recent.push(now);
  hits.set(ip, recent);
  return recent.length > 5;
}

function escapeHtml(s: string) {
  return s
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function prettyLabel(key: string) {
  return key
    .replace(/([a-z])([A-Z])/g, "$1 $2")
    .replace(/[_-]+/g, " ")
    .replace(/^./, (c) => c.toUpperCase());
}

export async function POST(req: Request) {
  // 1. Read the submitted fields (JSON or normal form data)
  let raw: Record<string, unknown>;
  try {
    const contentType = req.headers.get("content-type") ?? "";
    if (contentType.includes("application/json")) {
      const parsed = await req.json();
      if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) {
        return NextResponse.json({ error: "Invalid request." }, { status: 400 });
      }
      raw = parsed as Record<string, unknown>;
    } else {
      const formData = await req.formData();
      raw = Object.fromEntries(formData.entries());
    }
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }

  // 2. Spam trap: pretend success so bots move on
  for (const key of HONEYPOT_FIELDS) {
    const v = raw[key];
    if (typeof v === "string" && v.trim() !== "") {
      return NextResponse.json({ ok: true });
    }
  }

  // 3. Rate limit
  const ip = req.headers.get("x-forwarded-for")?.split(",")[0].trim() ?? "unknown";
  if (rateLimited(ip)) {
    return NextResponse.json(
      { error: "Too many requests. Please try again in a few minutes." },
      { status: 429 }
    );
  }

  // 4. Collect the filled-in fields
  const fields: [string, string][] = [];
  for (const [key, value] of Object.entries(raw)) {
    if (HONEYPOT_FIELDS.includes(key)) continue;
    if (value === null || value === undefined) continue;
    const text = String(value).trim();
    if (!text) continue;
    fields.push([key, text.slice(0, MAX_VALUE_LENGTH)]);
  }
  if (fields.length === 0 || fields.length > MAX_FIELDS) {
    return NextResponse.json({ error: "Please fill in the form." }, { status: 400 });
  }

  const emailEntry = fields.find(
    ([k, v]) => /email/i.test(k) && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)
  );
  const phoneEntry = fields.find(([k]) => /phone|whatsapp|tel|mobile/i.test(k));
  if (!emailEntry && !phoneEntry) {
    return NextResponse.json(
      { error: "Please give a phone number or email so the school can reply." },
      { status: 400 }
    );
  }
  const nameEntry = fields.find(([k]) => /name/i.test(k));

  // 5. Mail settings (set in cPanel, never in the code)
  const { SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS, MAIL_TO } = process.env;
  if (!SMTP_HOST || !SMTP_USER || !SMTP_PASS || !MAIL_TO) {
    console.error("Enquiry email is not configured: missing SMTP_* or MAIL_TO.");
    return NextResponse.json(
      { error: "Sorry, we could not send your message. Please call or WhatsApp us." },
      { status: 500 }
    );
  }
  const port = Number(SMTP_PORT) || 465;

  const transporter = nodemailer.createTransport({
    host: SMTP_HOST,
    port,
    secure: port === 465,
    auth: { user: SMTP_USER, pass: SMTP_PASS },
    connectionTimeout: 10000,
    greetingTimeout: 10000,
    socketTimeout: 15000,
  });

  const rows = fields
    .map(
      ([k, v]) =>
        `<tr><td style="padding:6px 12px;font-weight:600;vertical-align:top">${escapeHtml(
          prettyLabel(k)
        )}</td><td style="padding:6px 12px;white-space:pre-wrap">${escapeHtml(v)}</td></tr>`
    )
    .join("");
  const text = fields.map(([k, v]) => `${prettyLabel(k)}: ${v}`).join("\n");

  try {
    await transporter.sendMail({
      from: `"Edisam School Website" <${SMTP_USER}>`,
      to: MAIL_TO,
      replyTo: emailEntry?.[1],
      subject: `New enquiry${nameEntry ? ` from ${nameEntry[1]}` : ""}`,
      text,
      html: `<h2 style="font-family:sans-serif">New enquiry from the website</h2>
             <table style="font-family:sans-serif;font-size:15px;border-collapse:collapse">${rows}</table>`,
    });
  } catch (err) {
    console.error("Enquiry email failed:", err);
    return NextResponse.json(
      { error: "Sorry, we could not send your message. Please call or WhatsApp us." },
      { status: 502 }
    );
  }

  return NextResponse.json({ ok: true });
}
import { NextResponse } from "next/server";
import {
  isSpam,
  MAX_PAYLOAD_BYTES,
  normalizePayload,
  validatePayload,
} from "@/lib/contact";

export const runtime = "nodejs";

const WINDOW_MS = 15 * 60 * 1000;
const MAX_REQUESTS = 5;
const hits = new Map<string, number[]>();

function clientKey(request: Request) {
  const forwarded = request.headers.get("x-forwarded-for");
  return forwarded?.split(",")[0]?.trim() || "local";
}

function rateLimited(key: string) {
  const now = Date.now();
  const recent = (hits.get(key) ?? []).filter((time) => now - time < WINDOW_MS);
  if (recent.length >= MAX_REQUESTS) {
    hits.set(key, recent);
    return true;
  }
  recent.push(now);
  hits.set(key, recent);
  return false;
}

function providerName() {
  return (process.env.CONTACT_PROVIDER ?? "").trim().toLowerCase();
}

function providerReady() {
  const provider = providerName();
  if (provider === "test") return true;
  if (provider === "webhook") return Boolean(process.env.CONTACT_WEBHOOK_URL);
  if (provider === "resend") {
    return Boolean(
      process.env.RESEND_API_KEY && process.env.CONTACT_TO_EMAIL && process.env.CONTACT_FROM_EMAIL,
    );
  }
  return false;
}

async function deliver(payload: ReturnType<typeof normalizePayload>) {
  const provider = providerName();

  if (provider === "test") {
    console.info("[contact:test]", {
      requestType: payload.requestType,
      company: payload.company,
      serviceOfInterest: payload.serviceOfInterest,
    });
    return true;
  }

  if (provider === "webhook") {
    const response = await fetch(process.env.CONTACT_WEBHOOK_URL as string, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        ...(process.env.CONTACT_WEBHOOK_SECRET
          ? { Authorization: `Bearer ${process.env.CONTACT_WEBHOOK_SECRET}` }
          : {}),
      },
      body: JSON.stringify({
        fullName: payload.fullName,
        workEmail: payload.workEmail,
        company: payload.company,
        requestType: payload.requestType,
        projectDescription: payload.projectDescription,
        phone: payload.phone,
        industry: payload.industry,
        serviceOfInterest: payload.serviceOfInterest,
        projectLocation: payload.projectLocation,
        targetTimeline: payload.targetTimeline,
      }),
    });
    return response.ok;
  }

  if (provider === "resend") {
    const lines = [
      `Request type: ${payload.requestType}`,
      `Name: ${payload.fullName}`,
      `Work email: ${payload.workEmail}`,
      `Company: ${payload.company}`,
      `Phone: ${payload.phone || "—"}`,
      `Industry: ${payload.industry || "—"}`,
      `Service of interest: ${payload.serviceOfInterest || "—"}`,
      `Project location: ${payload.projectLocation || "—"}`,
      `Target timeline: ${payload.targetTimeline || "—"}`,
      "",
      payload.projectDescription,
    ];

    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${process.env.RESEND_API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: process.env.CONTACT_FROM_EMAIL,
        to: [process.env.CONTACT_TO_EMAIL],
        reply_to: payload.workEmail,
        subject: `${payload.requestType} — ${payload.company}`,
        text: lines.join("\n"),
      }),
    });
    return response.ok;
  }

  return false;
}

export async function GET() {
  return NextResponse.json({ available: providerReady() });
}

export async function POST(request: Request) {
  const length = Number(request.headers.get("content-length") ?? 0);
  if (length > MAX_PAYLOAD_BYTES) {
    return NextResponse.json({ ok: false, code: "payload" }, { status: 413 });
  }

  const raw = await request.text();
  if (raw.length > MAX_PAYLOAD_BYTES) {
    return NextResponse.json({ ok: false, code: "payload" }, { status: 413 });
  }

  if (rateLimited(clientKey(request))) {
    return NextResponse.json({ ok: false, code: "rate" }, { status: 429 });
  }

  if (!providerReady()) {
    return NextResponse.json({ ok: false, code: "unavailable" }, { status: 503 });
  }

  let parsed: unknown;
  try {
    parsed = JSON.parse(raw);
  } catch {
    return NextResponse.json({ ok: false, code: "invalid" }, { status: 400 });
  }

  const payload = normalizePayload(parsed);
  if (isSpam(payload)) {
    return NextResponse.json({ ok: false, code: "rejected" }, { status: 400 });
  }

  const errors = validatePayload(payload);
  if (Object.keys(errors).length > 0) {
    return NextResponse.json({ ok: false, code: "validation", errors }, { status: 422 });
  }

  try {
    const accepted = await deliver(payload);
    if (!accepted) {
      return NextResponse.json({ ok: false, code: "delivery" }, { status: 502 });
    }
  } catch {
    return NextResponse.json({ ok: false, code: "delivery" }, { status: 502 });
  }

  return NextResponse.json({ ok: true });
}

import { NextResponse } from "next/server";

type Body = {
  job?: string; description?: string; size?: string; urgency?: string; when?: string;
  name?: string; phone?: string; postcode?: string; email?: string; estimate?: string; photos?: string[];
};

const clean = (v: unknown, max = 600) => (typeof v === "string" ? v.trim().slice(0, max) : "");

export async function POST(req: Request) {
  let raw: Body;
  try {
    raw = await req.json();
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid request." }, { status: 400 });
  }

  const data = {
    job: clean(raw.job, 80),
    description: clean(raw.description, 1200),
    size: clean(raw.size, 40),
    urgency: clean(raw.urgency, 40),
    when: clean(raw.when, 80),
    name: clean(raw.name, 80),
    phone: clean(raw.phone, 30),
    postcode: clean(raw.postcode, 12),
    email: clean(raw.email, 120),
    estimate: clean(raw.estimate, 60),
    photoNames: Array.isArray(raw.photos) ? raw.photos.slice(0, 4).map((p) => clean(p, 100)) : [],
  };

  const errors: Record<string, string> = {};
  if (!data.job) errors.job = "Choose a job type.";
  if (data.name.length < 2) errors.name = "Please enter your name.";
  if (data.phone.replace(/\D/g, "").length < 10) errors.phone = "Enter a 10-digit phone number we can reach.";
  if (data.email && !/^\S+@\S+\.\S+$/.test(data.email)) errors.email = "That email looks wrong.";
  if (Object.keys(errors).length) return NextResponse.json({ ok: false, errors }, { status: 422 });

  // TODO: deliver this lead. Pick one:
  //   • Email  → Resend / Postmark / SMTP (send `data` to business.email)
  //   • WhatsApp → WhatsApp Business Cloud API template message to business.whatsapp
  //   • Photos → upload to storage (S3 / Vercel Blob) and include URLs; only filenames are sent for now.
  console.log("[quote request – DEMO, not delivered]", data);

  return NextResponse.json({ ok: true, ref: `Q-${Date.now().toString(36).toUpperCase()}` });
}

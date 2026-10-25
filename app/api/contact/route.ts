import { NextResponse } from "next/server";
import { Resend } from "resend";

const esc = (s: string) =>
  s
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");

export async function POST(req: Request) {
  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid request" }, { status: 400 });
  }

  if (body.website) return NextResponse.json({ ok: true });

  const name = String(body.name ?? "")
    .replace(/[\r\n]+/g, " ")
    .trim();
  const email = String(body.email ?? "").trim();
  const message = String(body.message ?? "").trim();
  const topic =
    String(body.topic ?? "")
      .replace(/[\r\n]+/g, " ")
      .slice(0, 40) || "General";

  if (!name || !email || !message) {
    return NextResponse.json(
      { error: "Please fill in every field." },
      { status: 400 },
    );
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return NextResponse.json(
      { error: "Please enter a valid email." },
      { status: 400 },
    );
  }
  if (name.length > 100 || message.length > 5000) {
    return NextResponse.json(
      { error: "Message is too long." },
      { status: 400 },
    );
  }

  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    return NextResponse.json(
      { error: "Email service is not configured." },
      { status: 500 },
    );
  }

  const resend = new Resend(apiKey);
  const { error } = await resend.emails.send({
    from: process.env.CONTACT_FROM ?? "Portfolio <onboarding@resend.dev>",
    to: [process.env.CONTACT_TO ?? "arpanmondal455@gmail.com"],
    replyTo: email,
    subject: `[${topic}] Portfolio message from ${name}`,
    text: `Topic: ${topic}\nFrom: ${name} <${email}>\n\n${message}`,
    html: `<p><strong>Topic:</strong> ${esc(topic)}</p><p><strong>${esc(name)}</strong> &lt;${esc(email)}&gt;</p><p style="white-space:pre-wrap">${esc(message)}</p>`,
  });

  if (error) {
    console.error("Resend error:", error);
    return NextResponse.json(
      { error: "Could not send. Please try again." },
      { status: 502 },
    );
  }

  return NextResponse.json({ ok: true });
}
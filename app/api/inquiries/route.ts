import { NextResponse } from "next/server";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const name = String(body.name ?? "").trim();
    const email = String(body.email ?? "").trim();
    const phone = String(body.phone ?? "").trim();
    const project = String(body.project ?? "").trim();
    const message = String(body.message ?? "").trim();

    if (!name || !email || !message || message.length < 20) {
      return NextResponse.json({ error: "Please complete the required fields and provide a message of at least 20 characters." }, { status: 400 });
    }

    const emailTo = process.env.INQUIRY_TO_EMAIL || "banothbanothsathish@gmail.com";
    const resendKey = process.env.RESEND_API_KEY;

    if (!resendKey) {
      console.error("RESEND_API_KEY is not configured.");
      return NextResponse.json({ error: "The inquiry service is not configured yet. Please try again after the site owner completes the email setup." }, { status: 503 });
    }

    const emailResponse = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${resendKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: process.env.INQUIRY_FROM_EMAIL || "Crown & Clay <onboarding@resend.dev>",
        to: [emailTo],
        reply_to: email,
        subject: `New Crown & Clay inquiry from ${name}`,
        text: [
          `Name: ${name}`,
          `Email: ${email}`,
          `Phone: ${phone || "Not provided"}`,
          `Project type: ${project || "Not provided"}`,
          "",
          "Message:",
          message,
        ].join("\n"),
      }),
    });

    if (!emailResponse.ok) {
      const details = await emailResponse.text();
      console.error("Resend error:", details);
      return NextResponse.json({ error: "We could not send your inquiry right now. Please try again." }, { status: 502 });
    }

    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error("Inquiry API error:", error);
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }
}

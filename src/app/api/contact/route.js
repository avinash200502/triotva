import nodemailer from "nodemailer";
import { NextResponse } from "next/server";

export const runtime = "nodejs";
export const maxDuration = 30;

const REQUIRED_ENV_VARS = [
  "SMTP_HOST",
  "SMTP_PORT",
  "SMTP_USER",
  "SMTP_PASS",
  "SMTP_FROM",
  "CONTACT_TO",
];

export async function POST(request) {
  try {
    const missingEnvVars = REQUIRED_ENV_VARS.filter((key) => !process.env[key]);
    if (missingEnvVars.length > 0) {
      console.error("[Contact API Config Error] Missing env vars:", missingEnvVars);
      return NextResponse.json(
        { error: "Server email configuration is incomplete." },
        { status: 500 }
      );
    }

    const { name, email, phone, subject, message } = await request.json();

    // Basic validation
    if (!name?.trim() || !email?.trim() || !subject?.trim() || !message?.trim()) {
      return NextResponse.json(
        { error: "Name, email, subject, and message are required." },
        { status: 400 }
      );
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return NextResponse.json(
        { error: "Please provide a valid email address." },
        { status: 400 }
      );
    }

    const transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST,
      port: Number(process.env.SMTP_PORT) || 587,
      secure: process.env.SMTP_SECURE === "true",
      auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS,
      },
    });

    await transporter.sendMail({
      from: process.env.SMTP_FROM,
      to: process.env.CONTACT_TO,
      replyTo: `"${name}" <${email}>`,
      subject: `New enquiry from ${name} — ${subject}`,
      html: `
        <div style="font-family:sans-serif;max-width:600px;margin:0 auto;background:#f8f6f1;border-radius:12px;overflow:hidden;">
          <div style="background:#1F2937;padding:28px 32px;">
            <h1 style="margin:0;color:#C6A75E;font-size:22px;font-weight:700;letter-spacing:-0.5px;">Triotva</h1>
            <p style="margin:6px 0 0;color:#9CA3AF;font-size:13px;">New contact form submission</p>
          </div>
          <div style="padding:32px;">
            <table style="width:100%;border-collapse:collapse;font-size:14px;">
              <tr>
                <td style="padding:8px 0;color:#6B7280;width:110px;vertical-align:top;font-weight:600;">Name</td>
                <td style="padding:8px 0;color:#1F2937;">${name}</td>
              </tr>
              <tr>
                <td style="padding:8px 0;color:#6B7280;vertical-align:top;font-weight:600;">Email</td>
                <td style="padding:8px 0;">
                  <a href="mailto:${email}" style="color:#C6A75E;text-decoration:none;">${email}</a>
                </td>
              </tr>
              ${phone ? `<tr>
                <td style="padding:8px 0;color:#6B7280;vertical-align:top;font-weight:600;">Phone</td>
                <td style="padding:8px 0;color:#1F2937;">${phone}</td>
              </tr>` : ""}
              <tr>
                <td style="padding:8px 0;color:#6B7280;vertical-align:top;font-weight:600;">Subject</td>
                <td style="padding:8px 0;color:#1F2937;">${subject}</td>
              </tr>
            </table>

            <div style="margin-top:20px;background:#fff;border:1px solid #EDE8E0;border-radius:8px;padding:20px;">
              <p style="margin:0 0 8px;color:#6B7280;font-size:12px;font-weight:600;text-transform:uppercase;letter-spacing:1px;">Message</p>
              <p style="margin:0;color:#1F2937;font-size:14px;line-height:1.7;white-space:pre-wrap;">${message}</p>
            </div>

            <p style="margin-top:20px;font-size:12px;color:#9CA3AF;">
              Hit <strong>Reply</strong> to respond directly to ${name} at ${email}.
            </p>
          </div>
          <div style="padding:14px 32px;background:#EDE8E0;text-align:center;font-size:12px;color:#9CA3AF;">
            Sent from triotva.com contact form
          </div>
        </div>
      `,
    });

    return NextResponse.json({ success: true }, { status: 200 });
  } catch (err) {
    console.error("[Contact API Error]", err);
    return NextResponse.json(
      { error: "Failed to send email. Please try again later." },
      { status: 500 }
    );
  }
}

import { NextResponse } from "next/server";
import nodemailer from "nodemailer";

const DEFAULT_TO_EMAIL = "contact.atma.ai@gmail.com";

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

export async function POST(request: Request) {
  try {
    const body = await request.json().catch(() => null);
    if (!body || typeof body !== "object") {
      return NextResponse.json(
        { success: false, error: "Invalid request payload." },
        { status: 400 }
      );
    }

    // Honeypot check
    if (body.botcheck) {
      return NextResponse.json({ success: true, emailed: false });
    }

    const name = String(body.name || "").trim();
    const email = String(body.email || "").trim();
    const company = String(body.company || "").trim() || "Not provided";
    const service = String(body.service || "").trim() || "Not specified";
    const message = String(body.message || "").trim();

    if (!name || !email || !message || !isValidEmail(email)) {
      return NextResponse.json(
        { success: false, error: "Please provide a valid name, email, and message." },
        { status: 400 }
      );
    }

    const toEmail = process.env.CONTACT_TO_EMAIL || DEFAULT_TO_EMAIL;
    const subject = `New Contact Inquiry from ${name} — ATMA-AI`;
    const textBody = [
      "New contact form submission from atma-ai.co.in",
      "",
      `Name: ${name}`,
      `Email: ${email}`,
      `Company: ${company}`,
      `Service Interest: ${service}`,
      "",
      "Message:",
      message,
    ].join("\n");

    const htmlBody = `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; color: #111827;">
        <h2 style="margin-bottom: 16px;">New Contact Inquiry — ATMA-AI</h2>
        <table style="width: 100%; border-collapse: collapse; margin-bottom: 20px;">
          <tr><td style="padding: 8px; border: 1px solid #e5e7eb; font-weight: bold;">Name</td><td style="padding: 8px; border: 1px solid #e5e7eb;">${escapeHtml(name)}</td></tr>
          <tr><td style="padding: 8px; border: 1px solid #e5e7eb; font-weight: bold;">Email</td><td style="padding: 8px; border: 1px solid #e5e7eb;">${escapeHtml(email)}</td></tr>
          <tr><td style="padding: 8px; border: 1px solid #e5e7eb; font-weight: bold;">Company</td><td style="padding: 8px; border: 1px solid #e5e7eb;">${escapeHtml(company)}</td></tr>
          <tr><td style="padding: 8px; border: 1px solid #e5e7eb; font-weight: bold;">Service</td><td style="padding: 8px; border: 1px solid #e5e7eb;">${escapeHtml(service)}</td></tr>
        </table>
        <div style="padding: 12px; background: #f9fafb; border: 1px solid #e5e7eb; border-radius: 6px; white-space: pre-wrap;">${escapeHtml(message)}</div>
      </div>
    `;

    // 1. SMTP (Gmail App Password supported out of the box)
    const smtpUser = process.env.SMTP_USER || process.env.GMAIL_USER;
    const smtpPass = process.env.SMTP_PASS || process.env.GMAIL_APP_PASSWORD;
    if (smtpUser && smtpPass) {
      const port = Number(process.env.SMTP_PORT || 465);
      const transporter = nodemailer.createTransport({
        host: process.env.SMTP_HOST || "smtp.gmail.com",
        port,
        secure: port === 465,
        auth: {
          user: smtpUser,
          pass: smtpPass,
        },
      });

      await transporter.sendMail({
        from: `"ATMA-AI Website" <${smtpUser}>`,
        to: toEmail,
        replyTo: email,
        subject,
        text: textBody,
        html: htmlBody,
      });

      return NextResponse.json({ success: true, emailed: true, provider: "smtp" });
    }

    // 2. Resend API
    if (process.env.RESEND_API_KEY) {
      const res = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${process.env.RESEND_API_KEY}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from: process.env.RESEND_FROM_EMAIL || "ATMA-AI <onboarding@resend.dev>",
          to: [toEmail],
          reply_to: email,
          subject,
          text: textBody,
          html: htmlBody,
        }),
      });

      if (!res.ok) {
        const errText = await res.text().catch(() => "");
        console.error("Resend email error:", res.status, errText);
        return NextResponse.json(
          { success: false, emailed: false, error: "Email delivery failed." },
          { status: 502 }
        );
      }

      return NextResponse.json({ success: true, emailed: true, provider: "resend" });
    }

    // 3. Web3Forms API
    const web3FormsKey =
      process.env.WEB3FORMS_ACCESS_KEY ||
      process.env.Web3Forms ||
      process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY;
    if (web3FormsKey) {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          access_key: web3FormsKey,
          subject,
          from_name: "ATMA-AI Website Contact Form",
          name,
          email,
          replyto: email,
          company,
          service,
          message,
        }),
      });

      const data = await res.json().catch(() => ({}));
      if (!res.ok || !data.success) {
        console.error("Web3Forms email error:", res.status, data);
        return NextResponse.json(
          { success: false, emailed: false, error: "Email delivery failed." },
          { status: 502 }
        );
      }

      return NextResponse.json({ success: true, emailed: true, provider: "web3forms" });
    }

    console.warn(
      "Contact form email not sent: configure SMTP_USER/SMTP_PASS (Gmail App Password), RESEND_API_KEY, or WEB3FORMS_ACCESS_KEY."
    );
    return NextResponse.json({
      success: true,
      emailed: false,
      reason: "Email provider not configured",
    });
  } catch (error) {
    console.error("Error processing contact form:", error);
    return NextResponse.json(
      { success: false, emailed: false, error: "Internal server error." },
      { status: 500 }
    );
  }
}

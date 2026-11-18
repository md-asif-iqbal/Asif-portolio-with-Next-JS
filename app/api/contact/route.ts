import { NextResponse } from "next/server";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { name, email, subject, message } = body;

    // Validation
    if (!name || typeof name !== "string" || name.trim().length < 2) {
      return NextResponse.json(
        { error: "Please provide a valid name (at least 2 characters)." },
        { status: 400 }
      );
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email || typeof email !== "string" || !emailRegex.test(email)) {
      return NextResponse.json(
        { error: "Please provide a valid email address." },
        { status: 400 }
      );
    }

    if (!message || typeof message !== "string" || message.trim().length < 10) {
      return NextResponse.json(
        { error: "Please enter a message with at least 10 characters." },
        { status: 400 }
      );
    }

    // In production, integrate Resend, Nodemailer, or your preferred SMTP provider:
    // e.g. await resend.emails.send({ ... })
    // For demonstration and high reliability, log securely and return success:
    console.log(`[Contact Form Received] From: ${name} <${email}> | Subject: ${subject || "Portfolio Contact"} | Message: ${message}`);

    return NextResponse.json({
      success: true,
      message: "Thank you! Your message has been received. I'll get back to you shortly.",
    });
  } catch (err: unknown) {
    console.error("Contact API error:", err);
    return NextResponse.json(
      { error: "Failed to send message. Please try again or reach out directly via email." },
      { status: 500 }
    );
  }
}

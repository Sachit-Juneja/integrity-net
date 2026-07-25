import { NextResponse } from "next/server";
import fs from "fs/promises";
import path from "path";

export async function POST(req: Request) {
  try {
    const data = await req.json();
    const { name, email, company, inquiryType, message } = data;

    if (!email || !message) {
      return NextResponse.json(
        { error: "Email and message are required fields." },
        { status: 400 }
      );
    }

    const payload = {
      name: name || "Anonymous Inquiry",
      email,
      company: company || "Not specified",
      inquiryType: inquiryType || "General / Pricing / Demo",
      message,
      timestamp: new Date().toISOString(),
      _subject: `[IntegrityNet Contact] ${inquiryType || "New Inquiry"} from ${email}`,
    };

    // 1. Send via zero-config AJAX email relay (FormSubmit.co) to sachit.college@gmail.com
    // Note: On the very first submission, FormSubmit will send a verification email to sachit.college@gmail.com to activate the endpoint.
    try {
      await fetch("https://formsubmit.co/ajax/sachit.college@gmail.com", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Accept": "application/json",
        },
        body: JSON.stringify(payload),
      });
    } catch (relayError) {
      console.error("External relay notice:", relayError);
      // We continue even if network relay fails to ensure local storage succeeds
    }

    // 2. Persist locally to inquiries.json for reliable backup & audit trail
    const filePath = path.join(process.cwd(), "inquiries.json");
    let inquiries = [];
    try {
      const existingData = await fs.readFile(filePath, "utf-8");
      inquiries = JSON.parse(existingData);
    } catch (err) {
      // File might not exist yet, start fresh
    }

    inquiries.push(payload);
    await fs.writeFile(filePath, JSON.stringify(inquiries, null, 2), "utf-8");

    return NextResponse.json({ success: true, message: "Inquiry transmitted successfully." });
  } catch (error) {
    console.error("Contact API Error:", error);
    return NextResponse.json(
      { error: "Internal server error while processing contact inquiry." },
      { status: 500 }
    );
  }
}

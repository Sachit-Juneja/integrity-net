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
    try {
      const relayResponse = await fetch("https://formsubmit.co/ajax/sachit.college@gmail.com", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Accept": "application/json",
        },
        body: JSON.stringify(payload),
      });
      if (!relayResponse.ok) {
        console.warn("FormSubmit relay returned non-OK status:", relayResponse.statusText);
      }
    } catch (relayError) {
      console.error("External relay notice:", relayError);
    }

    // 2. Persist locally to inquiries.json safely inside an independent try/catch block
    try {
      const filePath = path.join(process.cwd(), "inquiries.json");
      let inquiries = [];
      try {
        const existingData = await fs.readFile(filePath, "utf-8");
        inquiries = JSON.parse(existingData);
      } catch (err) {
        // File might not exist or be invalid, initialize fresh array
      }

      inquiries.push(payload);
      await fs.writeFile(filePath, JSON.stringify(inquiries, null, 2), "utf-8");
      console.log("Inquiry logged successfully to inquiries.json");
    } catch (fsError) {
      console.error("Non-fatal disk writing warning:", fsError);
      // We do not fail the API response if disk persistence encounters filesystem permission issues
    }

    return NextResponse.json({ success: true, message: "Inquiry transmitted successfully." });
  } catch (error: any) {
    console.error("Contact API Error Details:", error);
    return NextResponse.json(
      { error: `Processing error: ${error.message || "Invalid payload format."}` },
      { status: 500 }
    );
  }
}

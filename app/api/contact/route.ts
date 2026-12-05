import { NextResponse } from "next/server";
import fs from "node:fs";
import path from "node:path";

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as Record<string, unknown>;
    const name = String(body.name || "").trim();
    const email = String(body.email || "").trim();
    const phone = String(body.phone || "").trim();
    const website = String(body.website || "").trim();
    const capability = String(body.capability || body.service || "General Consultation").trim();
    const pkg = String(body.pkg || body.package || "Not specified").trim();
    const message = String(body.message || "").trim();

    if (!name || (!email && !phone)) {
      return NextResponse.json(
        { success: false, error: "Name and phone or email are required." },
        { status: 400 }
      );
    }

    const leadEntry = {
      timestamp: new Date().toISOString(),
      name,
      email,
      phone,
      website,
      capability,
      package: pkg,
      message,
      source: "Inrank Next.js Contact Form"
    };

    try {
      const leadsPath = path.join(process.cwd(), "leads.json");
      let existing: unknown[] = [];
      if (fs.existsSync(leadsPath)) {
        const raw = fs.readFileSync(leadsPath, "utf8");
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) existing = parsed;
      }
      existing.push(leadEntry);
      fs.writeFileSync(leadsPath, JSON.stringify(existing, null, 2), "utf8");
    } catch {
      // Ignore read-only filesystem errors in serverless/container environments
    }

    return NextResponse.json({
      success: true,
      message: "Your inquiry was recorded for our Baner engineering team."
    });
  } catch {
    return NextResponse.json(
      { success: false, error: "Invalid request payload." },
      { status: 400 }
    );
  }
}

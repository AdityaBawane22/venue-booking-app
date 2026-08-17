import { NextRequest, NextResponse } from "next/server";
import { saveCallbackRequest } from "@/lib/venues";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    const { venue_id, venue_slug, customer_name, customer_phone, preferred_date, occasion, message } = body;

    if (!venue_slug || !customer_name || !customer_phone || !preferred_date || !occasion) {
      return NextResponse.json(
        { error: "Missing required fields" },
        { status: 400 }
      );
    }

    const phoneClean = customer_phone.replace(/\s/g, "");
    if (!/^\+?[0-9]{10,15}$/.test(phoneClean)) {
      return NextResponse.json(
        { error: "Invalid phone number" },
        { status: 400 }
      );
    }

    const result = await saveCallbackRequest({
      venue_slug,
      customer_name: customer_name.trim(),
      customer_phone: phoneClean,
      preferred_date,
      occasion,
      message: message?.trim() || undefined,
    });

    if (!result.success) {
      return NextResponse.json(
        { error: result.error || "Failed to save request" },
        { status: 500 }
      );
    }

    return NextResponse.json({ success: true }, { status: 201 });
  } catch {
    return NextResponse.json(
      { error: "Invalid request body" },
      { status: 400 }
    );
  }
}

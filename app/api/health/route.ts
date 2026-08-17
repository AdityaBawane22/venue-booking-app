import { NextResponse } from "next/server";
import { getSupabase, isSupabaseConfigured } from "@/lib/supabase";

export async function GET() {
  if (!isSupabaseConfigured()) {
    return NextResponse.json({
      status: "mock",
      database: false,
      message: "Supabase not configured — using mock data. Add credentials to .env.local",
    });
  }

  const supabase = getSupabase()!;

  const { count: venueCount, error: venueError } = await supabase
    .from("venues")
    .select("*", { count: "exact", head: true });

  const { error: callbackError } = await supabase
    .from("callback_requests")
    .select("*", { count: "exact", head: true });

  if (venueError || callbackError) {
    return NextResponse.json(
      {
        status: "error",
        database: false,
        message: venueError?.message || callbackError?.message,
        hint: "Run supabase/setup.sql in your Supabase SQL Editor",
      },
      { status: 500 }
    );
  }

  return NextResponse.json({
    status: "connected",
    database: true,
    venues: venueCount ?? 0,
    message: "Database connected and tables ready",
  });
}

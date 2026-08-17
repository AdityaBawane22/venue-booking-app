/**
 * Verify Supabase database connection and tables.
 * Run: npm run db:verify
 * Requires .env.local with Supabase credentials.
 */
import { createClient } from "@supabase/supabase-js";
import { readFileSync, existsSync } from "fs";
import { resolve } from "path";

function loadEnv() {
  const envPath = resolve(process.cwd(), ".env.local");
  if (!existsSync(envPath)) {
    console.error("❌ .env.local not found. Copy .env.example → .env.local and add your Supabase keys.");
    process.exit(1);
  }

  const content = readFileSync(envPath, "utf-8");
  const vars = {};
  for (const line of content.split("\n")) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith("#")) continue;
    const [key, ...rest] = trimmed.split("=");
    vars[key] = rest.join("=").trim();
  }
  return vars;
}

async function main() {
  const env = loadEnv();
  const url = env.NEXT_PUBLIC_SUPABASE_URL;
  const key = env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

  if (!url || !key || url.includes("your_supabase")) {
    console.error("❌ Supabase credentials not set in .env.local");
    process.exit(1);
  }

  console.log("🔌 Connecting to Supabase...");
  const supabase = createClient(url, key);

  const { count: venueCount, error: venueError } = await supabase
    .from("venues")
    .select("*", { count: "exact", head: true });

  if (venueError) {
    console.error("❌ venues table error:", venueError.message);
    console.log("\n→ Run supabase/setup.sql in your Supabase SQL Editor first.");
    process.exit(1);
  }

  const { error: callbackError } = await supabase
    .from("callback_requests")
    .select("*", { count: "exact", head: true });

  if (callbackError) {
    console.error("❌ callback_requests table error:", callbackError.message);
    process.exit(1);
  }

  const { data: sample } = await supabase
    .from("venues")
    .select("name, slug")
    .limit(3);

  console.log("✅ Database connected successfully!");
  console.log(`✅ venues table: ${venueCount ?? 0} rows`);
  console.log("✅ callback_requests table: OK");
  if (sample?.length) {
    console.log("\nSample venues:");
    sample.forEach((v) => console.log(`  • ${v.name} (${v.slug})`));
  }
  if ((venueCount ?? 0) === 0) {
    console.log("\n⚠️  No venues found. Run supabase/setup.sql to seed data.");
  }
}

main().catch((err) => {
  console.error("❌ Unexpected error:", err.message);
  process.exit(1);
});

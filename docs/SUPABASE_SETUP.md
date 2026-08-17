# Supabase Database Setup

Follow these steps to connect your app to a real database.

## Step 1 — Create a Supabase project

1. Go to [supabase.com](https://supabase.com) and sign up / log in
2. Click **New Project**
3. Choose a name (e.g. `venue-booking-app`)
4. Set a database password (save it somewhere safe)
5. Select region **South Asia (Mumbai)** — closest to Nagpur
6. Click **Create new project** and wait ~2 minutes

## Step 2 — Run the database setup SQL

1. In your Supabase project, open **SQL Editor** (left sidebar)
2. Click **New query**
3. Open `supabase/setup.sql` from this project
4. Copy the **entire file** and paste into the SQL Editor
5. Click **Run**
6. You should see `venue_count: 8` at the bottom

This creates:
- `venues` table (8 real Nagpur venues)
- `callback_requests` table (for lead capture)
- Security policies (public read venues, public insert callbacks)

## Step 3 — Get your API keys

1. In Supabase, go to **Project Settings** → **API**
2. Copy:
   - **Project URL** → `NEXT_PUBLIC_SUPABASE_URL`
   - **anon public** key → `NEXT_PUBLIC_SUPABASE_ANON_KEY`

## Step 4 — Configure your app

1. In the project root, create `.env.local`:

```bash
cp .env.example .env.local
```

2. Edit `.env.local` and paste your keys:

```
NEXT_PUBLIC_SUPABASE_URL=https://xxxxxxxx.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
```

3. Restart the dev server:

```bash
npm run dev
```

## Step 5 — Verify everything works

**Option A — Terminal:**
```bash
npm run db:verify
```

**Option B — Browser:**
Open [http://localhost:3000/api/health](http://localhost:3000/api/health)

You should see:
```json
{
  "status": "connected",
  "database": true,
  "venues": 8,
  "message": "Database connected and tables ready"
}
```

## Step 6 — Test the callback form

1. Open any venue page (e.g. `/venues/swagat-lawn-banquets`)
2. Fill in the **Request a callback** form and submit
3. In Supabase → **Table Editor** → `callback_requests` — your lead should appear

---

## Viewing callback leads (admin)

For Phase 1, use the **Supabase Dashboard**:

1. Go to **Table Editor** → `callback_requests`
2. View new leads, update `status` to `contacted` or `closed`

No admin UI needed yet — per the architecture doc.

---

## Troubleshooting

| Problem | Fix |
|---------|-----|
| `mock` status on `/api/health` | Check `.env.local` exists and keys are correct |
| `venues table error` | Run `supabase/setup.sql` in SQL Editor |
| Callback form fails | Ensure venue exists in DB (re-run setup.sql) |
| Still seeing old mock data | Restart `npm run dev` after adding `.env.local` |

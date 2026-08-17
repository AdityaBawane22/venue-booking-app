# Venue Booking App — Project Journey (Simple Summary)

**Project folder:** `c:\Aditya Lenovo\HDD storage (F)\Aditya\Venue_Booking_App`  
**GitHub:** https://github.com/AdityaBawane22/venue-booking-app  
**Phase:** Phase 1 MVP (Call-to-book for Nagpur)  
**Architecture doc:** `VenueBookingApp-Architecture.docx`

---

## What We Built (Tasks Completed)

### 1. GitHub connection
- Connected local project to GitHub repo `venue-booking-app`
- Pushed initial files (README, architecture doc, .gitignore)

### 2. Phase 1 app (Next.js)
- **Frontend:** Home, venue listing, venue detail pages
- **Features:** Search/filters, call button (`tel:`), callback form, Google Maps links
- **Backend:** API routes for venues and callback requests
- **Database:** Supabase schema + seed SQL (8 real Nagpur venues)
- **Tech:** Next.js 15, React, Tailwind, Supabase

### 3. Real venue data
Replaced fictional venues with real Nagpur venues:
- Swagat Lawn & Banquets, Vindhyavasini Lawn, Princess Lawn, 7 Vachann, Solitaire Banquets, Lamba Celebrations, Shubhamangal Karyalaya, Highland Glory Celebrations

### 4. Supabase database
- Created tables: `venues`, `callback_requests`
- Ran `supabase/setup.sql` in Supabase SQL Editor
- `venue_count: 8` confirmed
- Connected `.env.local` with project URL and publishable API key

### 5. Important files created
| File | Purpose |
|------|---------|
| `supabase/setup.sql` | Full database setup (run once in Supabase) |
| `docs/SUPABASE_SETUP.md` | Step-by-step Supabase guide |
| `.env.local` | Supabase URL + API key (not in GitHub) |
| `lib/venues.ts` | Fetch venues + save callbacks |
| `components/CallbackForm.tsx` | Callback request form |
| `components/VenueLocation.tsx` | Google Maps links |

---

## Problems, Root Causes & Solutions

### Problem 1: `npm` not recognized
- **Cause:** Node.js was not installed
- **Fix:** Installed Node.js LTS via winget; restart terminal/Cursor

### Problem 2: `localhost:3000` won't open
- **Cause:** Dev server not running (`npm run dev` must stay open)
- **Fix:** Run `npm run dev` in project folder; use http://localhost:3000

### Problem 3: Some images not loading
- **Cause:** Some Unsplash image URLs were broken (404)
- **Fix:** Replaced with working URLs; added `VenueImage` fallback component

### Problem 4: Clicking 2nd gallery image shows only 1st
- **Cause:** `VenueImage` kept old image in state when thumbnail changed
- **Fix:** Added `useEffect` to reset on `src` change + `key` on main image

### Problem 5: `CallbackForm is not defined` error
- **Cause:** Import was accidentally removed when adding Google Maps
- **Fix:** Re-added `import CallbackForm from "@/components/CallbackForm"`

### Problem 6: Form submit error — `Cannot read properties of null (reading 'reset')`
- **Cause:** After async fetch, `e.currentTarget` was null
- **Fix:** Removed unnecessary `reset()` call (success view replaces form)

### Problem 7: Callback shows "Venue not found"
- **Cause:** Mock venue IDs (`"1"`, `"6"`) don't match Supabase UUIDs
- **Fix:** Callback now looks up venue by **slug** (e.g. `lamba-celebrations`)

### Problem 8: Pages very slow (~7+ seconds)
- **Cause:** Supabase DNS failing; app waited for timeout on every request
- **Fix:** 2-second timeout, mock data fallback, page caching, smaller images

### Problem 9: `ENOTFOUND rqdfjmqvigokhagyyitz.supabase.co`
- **Cause:** Router DNS (`192.168.0.1`) cannot resolve Supabase domain
- **Proof:** `nslookup ... 8.8.8.8` worked; default nslookup failed
- **Fix:** Added line to Windows **hosts file** (see below)

### Problem 10: Callback shows success but nothing in Supabase
- **Cause:** `NEXT_PUBLIC_USE_MOCK_DATA=true` in `.env.local` (skips database)
- **Fix:** Remove that line after DNS/hosts file is fixed; restart `npm run dev`

### Problem 11: Can't save hosts file / Access denied
- **Cause:** `C:\Windows\System32\drivers\etc\hosts` needs Administrator
- **Fix:** Open Notepad **as Administrator** → edit hosts → Save

### Problem 12: Port 3000 in use (app on 3001)
- **Cause:** Old dev server still running
- **Fix:** Kill old process; use only http://localhost:3000

### Problem 13: Supabase project "Unhealthy"
- **Cause:** New project still starting up (Mumbai region)
- **Fix:** Wait for Healthy status; database SQL still worked

---

## The Hosts File Fix (DNS Workaround)

**File:** `C:\Windows\System32\drivers\etc\hosts`

**Line added:**
```
104.18.38.10 rqdfjmqvigokhagyyitz.supabase.co
```

**What it does (simple):** Tells your PC the IP address for Supabase without asking router DNS.

**Why needed:** Router DNS (`192.168.0.1`) could not find Supabase. Google DNS (`8.8.8.8`) could, but Windows kept using router DNS on Ethernet.

**Verify it works:**
```powershell
ping rqdfjmqvigokhagyyitz.supabase.co
```
Should reply from `104.18.38.10`.

---

## Supabase Details

| Item | Value |
|------|-------|
| Project ID | `rqdfjmqvigokhagyyitz` |
| Project URL | `https://rqdfjmqvigokhagyyitz.supabase.co` |
| Region | South Asia (Mumbai) / ap-south-1 |
| API key type | Publishable key (`sb_publishable_...`) |
| Tables | `venues` (8 rows), `callback_requests` (leads) |

**`.env.local` (do not commit to GitHub):**
```
NEXT_PUBLIC_SUPABASE_URL=https://rqdfjmqvigokhagyyitz.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=sb_publishable_...
```

---

## Daily Commands (How to Run the App)

```powershell
cd "c:\Aditya Lenovo\HDD storage (F)\Aditya\Venue_Booking_App"
npm run dev
```

- Open: **http://localhost:3000**
- Health check: **http://localhost:3000/api/health**
- Verify DB: `npm run db:verify`
- **Keep terminal open** while using the app
- Press **Ctrl+C** to stop

---

## Phase 1 Status Checklist

| Task | Status |
|------|--------|
| Next.js app scaffolded | Done |
| Home, listing, detail pages | Done |
| Real Nagpur venues | Done |
| Call button | Done |
| Google Maps links | Done |
| Supabase schema + seed | Done |
| `.env.local` connected | Done |
| Callback saves to database | Done (after hosts file fix) |
| Deploy to Vercel (public URL) | **Not done yet** |
| Real venue photos (replace Unsplash) | Not done yet |
| Admin email on new lead | Not done yet |

---

## What's Next (Recommended)

1. **Deploy to Vercel** — get a public URL anyone can use (no localhost)
2. **Replace stock images** with real venue photos (Supabase Storage)
3. **Optional:** Admin email when new callback lead arrives
4. **Phase 2** (future): Online booking, payments, auth (see architecture doc)

---

## Key Lesson

> Most problems were **not code bugs** — they were **environment issues** (Node not installed, dev server not running, DNS not resolving Supabase). Once DNS was fixed via the hosts file, the app and database worked correctly.

---

*Last updated: August 17, 2026*

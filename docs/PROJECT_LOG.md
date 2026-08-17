# Venue Booking App — Project Log

A simple record of everything we built, problems we faced, and how we fixed them.

**Project:** VenueBook Nagpur (Phase 1 MVP)  
**Folder:** `c:\Aditya Lenovo\HDD storage (F)\Aditya\Venue_Booking_App`  
**GitHub:** https://github.com/AdityaBawane22/venue-booking-app  
**Supabase Project ID:** `rqdfjmqvigokhagyyitz`  
**Last updated:** August 17, 2026

---

## 1. What We Built (Phase 1)

| Task | Status |
|------|--------|
| Connected project to GitHub | Done |
| Scaffolded Next.js + Tailwind app | Done |
| Built Home, Venue Listing, Venue Detail pages | Done |
| Added real Nagpur venues (8 venues) | Done |
| Added "Call now to book" button | Done |
| Added callback request form | Done |
| Set up Supabase database (venues + callback_requests) | Done |
| Connected app to Supabase via `.env.local` | Done |
| Added Google Maps links on venue pages | Done |
| API routes (`/api/venues`, `/api/callback-requests`, `/api/health`) | Done |
| Deploy to Vercel (public URL) | Not done yet |

---

## 2. Tech Stack

- **Frontend:** Next.js 15 + React + Tailwind CSS
- **Backend:** Next.js API Routes (same project)
- **Database:** Supabase (PostgreSQL) — region: South Asia
- **Local URL:** http://localhost:3000 (only works when `npm run dev` is running)

---

## 3. All Steps We Followed (In Order)

### Step 1 — GitHub setup
1. Created repo: `AdityaBawane22/venue-booking-app`
2. Initialized git locally
3. Pushed code to GitHub

### Step 2 — Build the app (Phase 1)
1. Created Next.js project structure
2. Added pages: Home, `/venues`, `/venues/[slug]`
3. Added components: VenueCard, SearchBar, CallbackForm, etc.
4. Added mock venue data as fallback

### Step 3 — Supabase database
1. Created Supabase project (region: Asia Pacific)
2. Ran `supabase/setup.sql` in SQL Editor
3. Confirmed `venue_count = 8`
4. Copied Project URL + Publishable API key

### Step 4 — Connect app to database
1. Created `.env.local` with Supabase URL and key
2. Restarted `npm run dev`
3. Tested `/api/health` and callback form

### Step 5 — Fix DNS (required for Supabase on your PC)
1. Router DNS could not find Supabase
2. Added line to Windows hosts file (as Administrator)
3. Removed `NEXT_PUBLIC_USE_MOCK_DATA=true` from `.env.local`
4. Restarted app — database connected

---

## 4. Problems, Root Causes & Solutions

### Problem 1: `npm` not recognized in terminal

| | |
|---|---|
| **What happened** | Running `npm run dev` said npm is not a command |
| **Root cause** | Node.js was not installed (or terminal opened before install) |
| **Solution** | Installed Node.js LTS. Closed and reopened terminal. Then ran `npm install` and `npm run dev` |

---

### Problem 2: `http://localhost:3000` won't open

| | |
|---|---|
| **What happened** | Browser could not load the site |
| **Root cause** | Dev server was not running, or wrong port (3001 vs 3000) |
| **Solution** | Run `npm run dev` in terminal and keep it open. Use the URL shown (usually `http://localhost:3000`). Kill old processes if port is busy |

---

### Problem 3: Some venue images not loading

| | |
|---|---|
| **What happened** | Some venue photos showed blank/broken |
| **Root cause** | Some Unsplash image URLs were dead (404) |
| **Solution** | Replaced with working image URLs. Added `VenueImage` component with fallback image |

---

### Problem 4: Clicking gallery thumbnails only showed first image

| | |
|---|---|
| **What happened** | On venue detail page, clicking 2nd/3rd photo did not change main image |
| **Root cause** | Image component kept old image in memory when user clicked thumbnails |
| **Solution** | Fixed `VenueImage` to update when image changes. Added `key` on gallery main image |

---

### Problem 5: Callback form — "Venue not found"

| | |
|---|---|
| **What happened** | Form showed error even though venue page loaded fine |
| **Root cause** | App used mock venue IDs (`"1"`, `"6"`) but Supabase uses UUIDs like `a1b2c3d4-...` |
| **Solution** | Callback now looks up venue by **slug** (e.g. `lamba-celebrations`) instead of mock ID |

---

### Problem 6: Callback form — "Cannot read properties of null (reading 'reset')"

| | |
|---|---|
| **What happened** | Error after submitting form |
| **Root cause** | Code tried to reset form after async submit, but form reference was already gone |
| **Solution** | Removed unnecessary `reset()` call on success (success screen replaces the form) |

---

### Problem 7: App very slow (7+ seconds per page)

| | |
|---|---|
| **What happened** | Pages and clicks felt very slow |
| **Root cause** | PC could not reach Supabase (`ENOTFOUND`). App waited for timeout on every request |
| **Solution** | Added 2-second timeout, fast fallback to mock data, page caching, smaller images |

---

### Problem 8: "Request submitted" but nothing in Supabase table

| | |
|---|---|
| **What happened** | Form showed success but `callback_requests` table was empty |
| **Root cause** | `NEXT_PUBLIC_USE_MOCK_DATA=true` was set in `.env.local` — app faked success without saving |
| **Solution** | Remove `NEXT_PUBLIC_USE_MOCK_DATA=true` after DNS is fixed. Restart `npm run dev` |

---

### Problem 9: Supabase DNS — `ENOTFOUND rqdfjmqvigokhagyyitz.supabase.co`

| | |
|---|---|
| **What happened** | App could not connect to database. Terminal showed `getaddrinfo ENOTFOUND` |
| **Root cause** | Your router DNS (`192.168.0.1`) cannot resolve Supabase domain. Google DNS (`8.8.8.8`) works, but Windows kept using router DNS. Ethernet + Wi-Fi both active made DNS settings confusing |
| **Solution** | Added entry to Windows **hosts file** (see Section 5 below). This tells your PC the IP for Supabase directly |

---

### Problem 10: Could not save hosts file

| | |
|---|---|
| **What happened** | Notepad said "You don't have permission to save in this location" |
| **Root cause** | `C:\Windows\System32\drivers\etc\hosts` is a protected system file. Normal Notepad has no permission |
| **Solution** | Open **Notepad as Administrator** → edit hosts file → Save. Do NOT save as `hosts.txt` — must be named `hosts` with no extension |

---

### Problem 11: Port 3000 already in use

| | |
|---|---|
| **What happened** | `npm run dev` started on port 3001 instead |
| **Root cause** | Old dev server still running on port 3000 |
| **Solution** | Press Ctrl+C in old terminal, or kill the process. Use only one `npm run dev` at a time |

---

### Problem 12: Supabase project showed "Unhealthy"

| | |
|---|---|
| **What happened** | Dashboard showed unhealthy status after creating project |
| **Root cause** | New Supabase project still starting up (common for new projects) |
| **Solution** | Waited a few minutes. Database SQL still worked (`venue_count = 8`) |

---

## 5. The Hosts File Fix (Important)

**File location:** `C:\Windows\System32\drivers\etc\hosts`

**What it does:** Maps a website name to an IP address on your PC only.

**Line we added:**
```
104.18.38.10 rqdfjmqvigokhagyyitz.supabase.co
```

**Why we needed it:** Your router DNS could not find Supabase. This line bypasses DNS and points directly to Supabase's server.

**How to edit (must be Admin):**
1. Press Windows key → type `notepad`
2. Right-click → **Run as administrator**
3. File → Open → `C:\Windows\System32\drivers\etc\hosts`
4. Change filter to **All Files (*.*)**
5. Add the line above at the bottom
6. Save

**Test it works:**
```powershell
ping rqdfjmqvigokhagyyitz.supabase.co
```
Should show replies from `104.18.38.10`.

---

## 6. Important Files in This Project

| File | Purpose |
|------|---------|
| `.env.local` | Supabase URL + API key (never commit to GitHub) |
| `supabase/setup.sql` | Creates database tables + seeds 8 venues |
| `lib/venues.ts` | Fetches venues and saves callback requests |
| `lib/supabase.ts` | Connects to Supabase |
| `lib/mock-venues.ts` | Fallback data when database unreachable |
| `docs/SUPABASE_SETUP.md` | Step-by-step Supabase setup guide |
| `VenueBookingApp-Architecture.docx` | Full architecture document (Phase 1 & 2) |

---

## 7. Your `.env.local` Should Look Like This

```
NEXT_PUBLIC_SUPABASE_URL=https://rqdfjmqvigokhagyyitz.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=sb_publishable_C0qTP3dXW3JBpZJqAH3tQg_eUSmR1YZ
```

**Do NOT add** `NEXT_PUBLIC_USE_MOCK_DATA=true` unless DNS breaks again.

---

## 8. Daily Commands (Keep These Handy)

```powershell
# Go to project folder
cd "c:\Aditya Lenovo\HDD storage (F)\Aditya\Venue_Booking_App"

# Start the app (keep terminal open)
npm run dev

# Test database connection
npm run db:verify

# Check if Supabase is reachable
ping rqdfjmqvigokhagyyitz.supabase.co
```

**Open in browser:**
- App: http://localhost:3000
- Health check: http://localhost:3000/api/health

---

## 9. How to Verify Everything Works

1. `npm run dev` running → terminal shows `✓ Ready`
2. http://localhost:3000/api/health → `"database": true, "venues": 8`
3. Browse venues on homepage
4. Submit callback form on any venue page
5. Supabase → Table Editor → `callback_requests` → new row appears

---

## 10. What's Next (Not Done Yet)

| Task | Why |
|------|-----|
| Deploy to Vercel | Get a public URL anyone can open (no localhost needed) |
| Replace stock photos | Use real venue photos in Supabase Storage |
| Admin email on new leads | Optional — notify you when someone submits callback |
| Phase 2 | Real-time booking, payments, user login (future) |

---

## 11. Quick Troubleshooting

| Symptom | Likely cause | Fix |
|---------|--------------|-----|
| localhost won't open | Server not running | `npm run dev` |
| npm not recognized | Node not in PATH | Restart terminal or PC |
| Slow pages | DNS failing | Check hosts file + ping Supabase |
| Callback not in Supabase | Mock mode on OR DNS broken | Remove `USE_MOCK_DATA`, fix hosts file |
| Venue not found | Old bug (fixed) | Refresh page, use latest code |
| Port 3001 instead of 3000 | Old server on 3000 | Kill old process, restart |

---

*This log was created to help you remember what we built and how we fixed issues during Phase 1 development.*

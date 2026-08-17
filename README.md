# Venue Booking App — Phase 1 MVP

A call-to-book venue discovery app for **Nagpur, Maharashtra**. Browse banquet halls, lawns, and party venues — then call the owner directly or request a callback.

**Architecture:** See [VenueBookingApp-Architecture.docx](./VenueBookingApp-Architecture.docx)

**Repository:** [github.com/AdityaBawane22/venue-booking-app](https://github.com/AdityaBawane22/venue-booking-app)

## Tech Stack

- **Frontend:** Next.js 15 + React + Tailwind CSS
- **Backend:** Next.js API Routes
- **Database:** Supabase (PostgreSQL)
- **Hosting:** Vercel

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) 18+ and npm

### 1. Install dependencies

```bash
npm install
```

### 2. Set up Supabase (database + backend)

See **[docs/SUPABASE_SETUP.md](./docs/SUPABASE_SETUP.md)** for the full step-by-step guide.

Quick version:
1. Create a project at [supabase.com](https://supabase.com)
2. Run `supabase/setup.sql` in the SQL Editor
3. Copy `.env.example` → `.env.local` and add your keys
4. Run `npm run db:verify` to confirm connection

### 3. Run locally

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

## Project Structure

```
├── app/
│   ├── page.tsx                    # Home
│   ├── venues/
│   │   ├── page.tsx                # Listing with filters
│   │   └── [slug]/page.tsx         # Venue detail + call + callback
│   └── api/
│       ├── venues/                 # GET /api/venues
│       └── callback-requests/      # POST /api/callback-requests
├── components/                     # UI components
├── lib/
│   ├── supabase.ts                 # Supabase client
│   ├── venues.ts                   # Data access layer
│   └── mock-venues.ts              # Fallback seed data
├── supabase/
│   ├── schema.sql                  # Database schema
│   └── seed.sql                    # Sample Nagpur venues
└── types/                          # TypeScript types
```

## Phase 1 Features

- [x] Home page with search
- [x] Venue listing with filters (area, occasion, capacity, budget, type)
- [x] Venue detail page with photo gallery
- [x] "Call now to book" (`tel:` link)
- [x] Callback request form
- [x] API routes for venues and callbacks
- [x] Supabase schema + seed data
- [x] Backend API routes wired to Supabase
- [x] Health check endpoint (`/api/health`)
- [ ] Connect your Supabase project (see docs/SUPABASE_SETUP.md)
- [ ] Deploy to Vercel
- [ ] Admin email on new callback lead (optional)

## Deploy to Vercel

1. Push to GitHub
2. Import repo at [vercel.com](https://vercel.com)
3. Add environment variables (`NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`)
4. Deploy

## Phase 2 (Future)

Real-time availability, online payments, user auth, owner portal — see architecture doc.

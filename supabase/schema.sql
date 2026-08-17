-- Venue Booking App — Phase 1 Schema
-- Run this in your Supabase SQL Editor

-- Venue type enum
CREATE TYPE venue_type AS ENUM ('banquet_hall', 'lawn', 'party_hall');

-- Callback status enum
CREATE TYPE callback_status AS ENUM ('new', 'contacted', 'closed');

-- Venues table
CREATE TABLE IF NOT EXISTS venues (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  slug TEXT NOT NULL UNIQUE,
  type venue_type NOT NULL,
  city TEXT NOT NULL DEFAULT 'Nagpur',
  area TEXT NOT NULL,
  address TEXT NOT NULL,
  phone TEXT NOT NULL,
  maps_url TEXT,
  capacity_min INT NOT NULL,
  capacity_max INT NOT NULL,
  price_min INT NOT NULL,
  price_max INT NOT NULL,
  description TEXT NOT NULL,
  images TEXT[] NOT NULL DEFAULT '{}',
  amenities TEXT[] NOT NULL DEFAULT '{}',
  occasions TEXT[] NOT NULL DEFAULT '{}',
  is_active BOOLEAN NOT NULL DEFAULT true,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- Callback requests table
CREATE TABLE IF NOT EXISTS callback_requests (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  venue_id UUID NOT NULL REFERENCES venues(id) ON DELETE CASCADE,
  customer_name TEXT NOT NULL,
  customer_phone TEXT NOT NULL,
  preferred_date DATE NOT NULL,
  occasion TEXT NOT NULL,
  message TEXT,
  status callback_status NOT NULL DEFAULT 'new',
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- Indexes for common filters
CREATE INDEX IF NOT EXISTS idx_venues_area ON venues(area);
CREATE INDEX IF NOT EXISTS idx_venues_type ON venues(type);
CREATE INDEX IF NOT EXISTS idx_venues_slug ON venues(slug);
CREATE INDEX IF NOT EXISTS idx_callback_status ON callback_requests(status);
CREATE INDEX IF NOT EXISTS idx_callback_venue_id ON callback_requests(venue_id);

-- Enable Row Level Security
ALTER TABLE venues ENABLE ROW LEVEL SECURITY;
ALTER TABLE callback_requests ENABLE ROW LEVEL SECURITY;

-- Public read access for active venues
DROP POLICY IF EXISTS "Public can read active venues" ON venues;
CREATE POLICY "Public can read active venues"
  ON venues FOR SELECT
  USING (is_active = true);

DROP POLICY IF EXISTS "Public can insert callback requests" ON callback_requests;
CREATE POLICY "Public can insert callback requests"
  ON callback_requests FOR INSERT
  WITH CHECK (true);

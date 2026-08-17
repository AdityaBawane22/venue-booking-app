-- ============================================================
-- Venue Booking App — Full Database Setup (Phase 1)
-- Run this ONCE in Supabase Dashboard → SQL Editor → New query
-- ============================================================

-- 1. Custom types (safe to re-run)
DO $$ BEGIN
  CREATE TYPE venue_type AS ENUM ('banquet_hall', 'lawn', 'party_hall');
EXCEPTION WHEN duplicate_object THEN NULL;
END $$;

DO $$ BEGIN
  CREATE TYPE callback_status AS ENUM ('new', 'contacted', 'closed');
EXCEPTION WHEN duplicate_object THEN NULL;
END $$;

-- 2. Tables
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

-- 3. Indexes
CREATE INDEX IF NOT EXISTS idx_venues_area ON venues(area);
CREATE INDEX IF NOT EXISTS idx_venues_type ON venues(type);
CREATE INDEX IF NOT EXISTS idx_venues_slug ON venues(slug);
CREATE INDEX IF NOT EXISTS idx_callback_status ON callback_requests(status);
CREATE INDEX IF NOT EXISTS idx_callback_venue_id ON callback_requests(venue_id);

-- 4. Row Level Security
ALTER TABLE venues ENABLE ROW LEVEL SECURITY;
ALTER TABLE callback_requests ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Public can read active venues" ON venues;
CREATE POLICY "Public can read active venues"
  ON venues FOR SELECT
  USING (is_active = true);

DROP POLICY IF EXISTS "Public can insert callback requests" ON callback_requests;
CREATE POLICY "Public can insert callback requests"
  ON callback_requests FOR INSERT
  WITH CHECK (true);

-- 5. Seed — 8 real Nagpur venues
INSERT INTO venues (name, slug, type, area, address, phone, maps_url, capacity_min, capacity_max, price_min, price_max, description, images, amenities, occasions)
VALUES
  (
    'Swagat Lawn & Banquets',
    'swagat-lawn-banquets',
    'lawn',
    'Civil Lines',
    'Poonam Tower, Palm Road, Civil Lines, Nagpur, Maharashtra 440001',
    '+917122547549',
    'https://www.google.com/maps/search/?api=1&query=Swagat+Lawn+and+Banquets,+Poonam+Tower,+Palm+Road,+Civil+Lines,+Nagpur+440001',
    500, 2000, 100000, 450000,
    'One of Nagpur''s most prestigious marriage venues with landscaped lawns, AC banquet halls, and in-house catering. Operating for over 30 years in the heart of Civil Lines.',
    ARRAY['https://images.unsplash.com/photo-1519225421980-715cb0215aed?auto=format&fit=crop&w=1200&q=80','https://images.unsplash.com/photo-1537633552985-df8429e8048b?auto=format&fit=crop&w=1200&q=80'],
    ARRAY['Parking', 'AC Banquet Halls', 'Stage', 'Catering', 'Decoration', 'Rooms'],
    ARRAY['wedding', 'reception', 'corporate', 'birthday']
  ),
  (
    'Vindhyavasini Lawn',
    'vindhyavasini-lawn',
    'lawn',
    'Besa',
    'Datta Nagar, Besa Ghogli Road, Near Swami Samarth Mandir, Nagpur, Maharashtra 440034',
    '+919422577977',
    'https://www.google.com/maps/search/?api=1&query=Vindhyavasini+Lawn,+Besa+Ghogli+Road,+Nagpur+440034',
    500, 3000, 150000, 500000,
    'Spread over 1,00,000 sq. ft. of landscaped grounds with a large parking area, banquet hall, and VIP rooms.',
    ARRAY['https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1200&q=80','https://images.unsplash.com/photo-1566737236500-c8ac43014a67?auto=format&fit=crop&w=1200&q=80'],
    ARRAY['Parking', 'Banquet Hall', 'VIP Rooms', 'Stage', 'Catering', 'Generator'],
    ARRAY['wedding', 'reception', 'engagement']
  ),
  (
    'Princess Lawn',
    'princess-lawn',
    'lawn',
    'Umred Road',
    'Narasala Village (Dighori), Umred Road, Nagpur, Maharashtra 440034',
    '+919819995589',
    'https://www.google.com/maps/search/?api=1&query=Princess+Lawn,+Narsala,+Umred+Road,+Nagpur+440034',
    200, 1500, 80000, 300000,
    'Nagpur''s premier wedding destination with 30,000 sq. ft. of gardens, palm-lined pathways, and accommodation rooms.',
    ARRAY['https://images.unsplash.com/photo-1566737236500-c8ac43014a67?auto=format&fit=crop&w=1200&q=80','https://images.unsplash.com/photo-1519225421980-715cb0215aed?auto=format&fit=crop&w=1200&q=80'],
    ARRAY['Parking', 'Stage', 'Rooms', 'Catering', 'Decoration', 'Music System'],
    ARRAY['wedding', 'reception', 'engagement', 'birthday']
  ),
  (
    '7 Vachann Banquet & Celebration Lawn',
    '7-vachann-banquet-lawn',
    'lawn',
    'Wardhaman Nagar',
    '40019, Bhandara Road, Beside Jain Temple, Wardhaman Nagar, Nagpur, Maharashtra 440008',
    '+919096434332',
    'https://maps.app.goo.gl/EBEHDNQ',
    200, 1000, 70000, 250000,
    'Banquet hall and celebration lawn with customized catering, décor, and event management.',
    ARRAY['https://images.unsplash.com/photo-1537633552985-df8429e8048b?auto=format&fit=crop&w=1200&q=80','https://images.unsplash.com/photo-1478146896981-b80fe463b330?auto=format&fit=crop&w=1200&q=80'],
    ARRAY['Banquet Hall', 'Lawn', 'Parking', 'Catering', 'Decoration', 'Stage'],
    ARRAY['wedding', 'reception', 'birthday', 'corporate']
  ),
  (
    'Solitaire Banquets',
    'solitaire-banquets',
    'banquet_hall',
    'Wadi',
    'P115 Wadi T-point, Amravati Road, Nagpur, Maharashtra 440016',
    '+918208762974',
    'https://www.google.com/maps/search/?api=1&query=Solitaire+Banquets,+Amravati+Road,+Wadi,+Nagpur+440016',
    200, 2000, 120000, 500000,
    'Premium banquet spaces spread across 50,000 sq. ft. on Amravati Road. Ideal for weddings, exhibitions, and corporate galas.',
    ARRAY['https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&w=1200&q=80','https://images.unsplash.com/photo-1551884170-09fb70a3a2ed?auto=format&fit=crop&w=1200&q=80'],
    ARRAY['AC', 'Parking', 'Stage', 'Catering', 'Valet', 'In-house Décor'],
    ARRAY['wedding', 'reception', 'corporate']
  ),
  (
    'Lamba Celebrations',
    'lamba-celebrations',
    'banquet_hall',
    'Kamptee Road',
    'Kamptee Road, Near Akashwani Tower, New Khasala, Nagpur, Maharashtra 441001',
    '+919923915155',
    'https://www.google.com/maps/search/?api=1&query=Lamba+Celebrations,+Kamptee+Road,+Nagpur+441001',
    300, 1500, 100000, 400000,
    'Luxury banquet halls and expansive lawns on Kamptee Road since 2008.',
    ARRAY['https://images.unsplash.com/photo-1470225620780-dba8ba36b745?auto=format&fit=crop&w=1200&q=80','https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=1200&q=80'],
    ARRAY['AC', 'Parking', 'Lawn', 'Rooms', 'Catering', 'Pool'],
    ARRAY['wedding', 'reception', 'corporate', 'engagement']
  ),
  (
    'Shubhamangal Karyalaya',
    'shubhamangal-karyalaya',
    'party_hall',
    'Dharampeth',
    'Shubhamangal, Bhagwaghar Layout, Dharampeth, Nagpur, Maharashtra 440010',
    '+919422104556',
    'https://www.google.com/maps/search/?api=1&query=Shubhamangal+Karyalaya,+Bhagwaghar+Layout,+Dharampeth,+Nagpur+440010',
    100, 500, 30000, 120000,
    'Popular function hall in Dharampeth for birthdays, anniversaries, and family gatherings.',
    ARRAY['https://images.unsplash.com/photo-1530103862676-de8c9debad1d?auto=format&fit=crop&w=1200&q=80','https://images.unsplash.com/photo-1590073242678-70ee3fc28e8e?auto=format&fit=crop&w=1200&q=80'],
    ARRAY['AC', 'Sound System', 'Parking', 'Catering'],
    ARRAY['birthday', 'anniversary', 'engagement']
  ),
  (
    'Highland Glory Celebrations',
    'highland-glory-celebrations',
    'banquet_hall',
    'Dharampeth',
    'Opp. NIT Swimming Pool, Ambazari Road, Nagpur, Maharashtra 440010',
    '+912249422341',
    'https://www.google.com/maps/search/?api=1&query=Highland+Glory+Celebrations,+Ambazari+Road,+Nagpur+440010',
    150, 800, 60000, 200000,
    'Wedding venue near NIT with two banquet halls and a terrace area.',
    ARRAY['https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&w=1200&q=80','https://images.unsplash.com/photo-1551884170-09fb70a3a2ed?auto=format&fit=crop&w=1200&q=80'],
    ARRAY['AC', 'Parking', 'Terrace', 'Catering', 'Decoration'],
    ARRAY['wedding', 'reception', 'corporate', 'birthday']
  )
ON CONFLICT (slug) DO NOTHING;

-- 6. Verify
SELECT COUNT(*) AS venue_count FROM venues;
SELECT COUNT(*) AS callback_count FROM callback_requests;

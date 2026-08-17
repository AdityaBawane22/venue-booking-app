-- Seed data: Real Nagpur venues (publicly listed contact details)
-- Run after schema.sql in Supabase SQL Editor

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
    'One of Nagpur''s most prestigious marriage venues with landscaped lawns, AC banquet halls, and in-house catering.',
    ARRAY['https://images.unsplash.com/photo-1519225421980-715cb0215aed?auto=format&fit=crop&w=1200&q=80'],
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
    'Spread over 1,00,000 sq. ft. of landscaped grounds with banquet hall and VIP rooms.',
    ARRAY['https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1200&q=80'],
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
    'Nagpur''s premier wedding destination with 30,000 sq. ft. of gardens and accommodation rooms.',
    ARRAY['https://images.unsplash.com/photo-1566737236500-c8ac43014a67?auto=format&fit=crop&w=1200&q=80'],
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
    'Banquet hall and celebration lawn with customized catering and event management.',
    ARRAY['https://images.unsplash.com/photo-1537633552985-df8429e8048b?auto=format&fit=crop&w=1200&q=80'],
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
    'Premium banquet spaces spread across 50,000 sq. ft. on Amravati Road.',
    ARRAY['https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&w=1200&q=80'],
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
    ARRAY['https://images.unsplash.com/photo-1470225620780-dba8ba36b745?auto=format&fit=crop&w=1200&q=80'],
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
    ARRAY['https://images.unsplash.com/photo-1530103862676-de8c9debad1d?auto=format&fit=crop&w=1200&q=80'],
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
    ARRAY['https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&w=1200&q=80'],
    ARRAY['AC', 'Parking', 'Terrace', 'Catering', 'Decoration'],
    ARRAY['wedding', 'reception', 'corporate', 'birthday']
  )
ON CONFLICT (slug) DO NOTHING;

# Supabase SQL to create the required tables
# Run this in your Supabase SQL Editor

-- Wedding Wishes table
CREATE TABLE IF NOT EXISTS wedding_wishes (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  guest_name TEXT NOT NULL,
  guest_message TEXT NOT NULL,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Wedding RSVPs table
CREATE TABLE IF NOT EXISTS wedding_rsvps (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  guest_name TEXT NOT NULL,
  phone_number TEXT,
  attendance_status TEXT CHECK (attendance_status IN ('attending', 'not_attending', 'maybe')) NOT NULL,
  guest_count INTEGER DEFAULT 1,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Enable Row Level Security
ALTER TABLE wedding_wishes ENABLE ROW LEVEL SECURITY;
ALTER TABLE wedding_rsvps ENABLE ROW LEVEL SECURITY;

-- Allow public inserts (for form submissions)
CREATE POLICY "Allow public inserts on wedding_wishes"
  ON wedding_wishes FOR INSERT
  TO anon
  WITH CHECK (true);

CREATE POLICY "Allow public inserts on wedding_rsvps"
  ON wedding_rsvps FOR INSERT
  TO anon
  WITH CHECK (true);

-- Allow reading wishes publicly (for displaying on site if desired)
CREATE POLICY "Allow public reads on wedding_wishes"
  ON wedding_wishes FOR SELECT
  TO anon
  USING (true);

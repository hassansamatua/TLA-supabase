-- Create missing tables for News and Events
-- Run this in your Supabase SQL Editor

-- Create news table
CREATE TABLE IF NOT EXISTS news (
  id SERIAL PRIMARY KEY,
  title VARCHAR(255) NOT NULL,
  content TEXT NOT NULL,
  excerpt TEXT,
  author VARCHAR(100),
  category VARCHAR(100) DEFAULT 'general',
  tags TEXT,
  image_url VARCHAR(500),
  is_published BOOLEAN DEFAULT false,
  featured BOOLEAN DEFAULT false,
  views INTEGER DEFAULT 0,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  published_at TIMESTAMP WITH TIME ZONE
);

-- Create events table
CREATE TABLE IF NOT EXISTS events (
  id SERIAL PRIMARY KEY,
  title VARCHAR(255) NOT NULL,
  description TEXT NOT NULL,
  excerpt TEXT,
  event_type VARCHAR(100) DEFAULT 'general',
  location VARCHAR(255),
  start_date TIMESTAMP WITH TIME ZONE NOT NULL,
  end_date TIMESTAMP WITH TIME ZONE,
  registration_deadline TIMESTAMP WITH TIME ZONE,
  max_participants INTEGER,
  current_participants INTEGER DEFAULT 0,
  is_virtual BOOLEAN DEFAULT false,
  meeting_url VARCHAR(500),
  meeting_id VARCHAR(100),
  password VARCHAR(100),
  organizer VARCHAR(100),
  organizer_contact VARCHAR(255),
  registration_fee DECIMAL(10,2) DEFAULT 0,
  currency VARCHAR(3) DEFAULT 'TZS',
  status VARCHAR(50) DEFAULT 'upcoming' CHECK (status IN ('upcoming', 'ongoing', 'completed', 'cancelled')),
  image_url VARCHAR(500),
  tags TEXT,
  is_published BOOLEAN DEFAULT false,
  featured BOOLEAN DEFAULT false,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create indexes for news table
CREATE INDEX IF NOT EXISTS idx_news_published ON news(is_published);
CREATE INDEX IF NOT EXISTS idx_news_featured ON news(featured);
CREATE INDEX IF NOT EXISTS idx_news_category ON news(category);
CREATE INDEX IF NOT EXISTS idx_news_created_at ON news(created_at);
CREATE INDEX IF NOT EXISTS idx_news_published_at ON news(published_at);

-- Create indexes for events table
CREATE INDEX IF NOT EXISTS idx_events_status ON events(status);
CREATE INDEX IF NOT EXISTS idx_events_type ON events(event_type);
CREATE INDEX IF NOT EXISTS idx_events_start_date ON events(start_date);
CREATE INDEX IF NOT EXISTS idx_events_published ON events(is_published);
CREATE INDEX IF NOT EXISTS idx_events_featured ON events(featured);

-- Enable RLS on new tables
ALTER TABLE news ENABLE ROW LEVEL SECURITY;
ALTER TABLE events ENABLE ROW LEVEL SECURITY;

-- Create simple policies for news and events
CREATE POLICY "Enable all on news" ON news
  FOR ALL USING (true) WITH CHECK (true);

CREATE POLICY "Enable all on events" ON events
  FOR ALL USING (true) WITH CHECK (true);

-- Insert some sample news data
INSERT INTO news (title, content, excerpt, author, category, is_published, featured, published_at) VALUES
('Welcome to TLA Membership System', 'Welcome to the Tanzania Library Association membership system. This platform provides comprehensive membership management, event registration, and professional networking opportunities for library and information professionals in Tanzania.', 'Get started with your membership journey today.', 'TLA Admin', 'announcement', true, true, NOW()),
('Membership Benefits', 'TLA membership offers numerous benefits including professional development opportunities, networking events, access to resources, and participation in national library initiatives. Members receive discounts on conferences and workshops.', 'Discover all the advantages of being a TLA member.', 'TLA Admin', 'membership', true, false, NOW()),
('Upcoming Events', 'Join us for various professional development workshops, seminars, and networking events throughout the year. Check our events calendar regularly for upcoming opportunities.', 'Stay updated with our latest events and activities.', 'TLA Admin', 'events', true, false, NOW());

-- Insert some sample events data
INSERT INTO events (title, description, excerpt, event_type, location, start_date, end_date, organizer, status, is_published, featured) VALUES
('TLA Annual General Meeting 2024', 'Join us for the annual general meeting where we will discuss the association''s achievements, plans for the coming year, and elect new board members.', 'Annual meeting for all TLA members', 'meeting', 'Dar es Salaam, Tanzania', NOW() + INTERVAL '30 days', NOW() + INTERVAL '30 days' + INTERVAL '4 hours', 'TLA Secretariat', 'upcoming', true, true),
('Digital Libraries Workshop', 'A hands-on workshop on implementing and managing digital library systems. Learn about the latest technologies and best practices in digital librarianship.', 'Practical workshop on digital library systems', 'workshop', 'University of Dar es Salaam', NOW() + INTERVAL '45 days', NOW() + INTERVAL '45 days' + INTERVAL '6 hours', 'TLA Education Committee', 'upcoming', true, false),
('Information Literacy Campaign', 'Community outreach program to promote information literacy skills among students and the general public. Volunteers needed for various activities.', 'Community outreach program for information literacy', 'campaign', 'Various Locations', NOW() + INTERVAL '60 days', NOW() + INTERVAL '90 days', 'TLA Outreach Committee', 'upcoming', true, false);

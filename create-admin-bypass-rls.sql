-- Create Default Admin Account - RLS Bypass
-- Run this in your Supabase SQL Editor

-- Temporarily disable RLS to create admin account
ALTER TABLE users DISABLE ROW LEVEL SECURITY;
ALTER TABLE user_profiles DISABLE ROW LEVEL SECURITY;

-- Delete any existing admin account to ensure clean state
DELETE FROM user_profiles WHERE user_id IN (SELECT id FROM users WHERE email = 'admin@example.com');
DELETE FROM users WHERE email = 'admin@example.com';

-- Insert admin user with proper password hash
INSERT INTO users (
  name, 
  email, 
  password, 
  is_admin, 
  is_approved,
  created_at,
  updated_at
) VALUES (
  'System Administrator',
  'admin@example.com',
  '$2a$12$LQv3c1yqBWVHxkd0LHAkCOYz6TtxMQJqhN8/LewdBPj6ukx.LjvGK', -- bcrypt hash for 'admin123'
  true, -- is_admin
  true, -- is_approved
  NOW(),
  NOW()
);

-- Get the admin user ID and create profile
INSERT INTO user_profiles (
  user_id,
  membership_status,
  membership_type,
  created_at,
  updated_at
) VALUES (
  (SELECT id FROM users WHERE email = 'admin@example.com'),
  'active',
  'Regular',
  NOW(),
  NOW()
);

-- Re-enable RLS
ALTER TABLE users ENABLE ROW LEVEL SECURITY;
ALTER TABLE user_profiles ENABLE ROW LEVEL SECURITY;

-- Verify admin account creation
SELECT 
  u.id,
  u.name,
  u.email,
  u.is_admin,
  u.is_approved,
  up.membership_status,
  up.membership_type,
  u.created_at
FROM users u
LEFT JOIN user_profiles up ON u.id = up.user_id
WHERE u.email = 'admin@example.com';

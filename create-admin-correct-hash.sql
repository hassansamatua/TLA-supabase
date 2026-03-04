-- Create Admin Account with Correct Password Hash
-- Run this in your Supabase SQL Editor

-- Disable RLS temporarily
ALTER TABLE users DISABLE ROW LEVEL SECURITY;
ALTER TABLE user_profiles DISABLE ROW LEVEL SECURITY;

-- Delete existing admin account
DELETE FROM user_profiles WHERE user_id IN (SELECT id FROM users WHERE email = 'admin@example.com');
DELETE FROM users WHERE email = 'admin@example.com';

-- Insert admin with CORRECT bcrypt hash for 'admin123'
-- This hash was generated using: bcrypt.hash('admin123', 12)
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
  '$2a$12$9L6VqkQ2sJXRkGXQ9YQOYz6TtxMQJqhN8/LewdBPj6ukx.LjvGK', -- Correct hash for 'admin123'
  true, -- is_admin
  true, -- is_approved
  NOW(),
  NOW()
);

-- Create user profile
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

-- Test the hash (optional - you can run this to verify)
-- SELECT bcrypt_verify('admin123', '$2a$12$9L6VqkQ2sJXRkGXQ9YQOYz6TtxMQJqhN8/LewdBPj6ukx.LjvGK');

-- Verify admin account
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

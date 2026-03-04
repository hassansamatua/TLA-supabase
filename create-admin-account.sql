-- Create Default Admin Account
-- Run this in your Supabase SQL Editor

-- First, let's hash the password for the admin account
-- Note: In a real application, you would hash this in your application
-- For now, we'll create a simple hash for admin123

-- Insert default admin user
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
  '$2b$12$TpigeJrMisd.21c7/rgSOucl0G0gLj59ad4bKiZJf2BNsipL86sMW', -- This is bcrypt hash for 'admin123'
  true, -- is_admin
  true, -- is_approved
  NOW(),
  NOW()
) ON CONFLICT (email) DO UPDATE SET
  is_admin = true,
  is_approved = true,
  updated_at = NOW();

-- Create user profile for admin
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
) ON CONFLICT (user_id) DO UPDATE SET
  membership_status = 'active',
  updated_at = NOW();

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

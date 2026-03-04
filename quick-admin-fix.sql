-- Quick Admin Fix - Direct Hash Update
-- Run this in your Supabase SQL Editor

-- Disable RLS temporarily
ALTER TABLE users DISABLE ROW LEVEL SECURITY;

-- Direct update of admin password hash
UPDATE users 
SET password = '$2b$12$TpigeJrMisd.21c7/rgSOuc l0G0gLj59ad4bKiZJf2BNsipL86sMW'
WHERE email = 'admin@example.com';

-- Ensure admin is approved
UPDATE users 
SET is_admin = true, is_approved = true
WHERE email = 'admin@example.com';

-- Re-enable RLS
ALTER TABLE users ENABLE ROW LEVEL SECURITY;

-- Verify the update
SELECT 
  id,
  name,
  email,
  is_admin,
  is_approved,
  LEFT(password, 20) || '...' as password_preview
FROM users 
WHERE email = 'admin@example.com';

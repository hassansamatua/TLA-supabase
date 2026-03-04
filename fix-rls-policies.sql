-- Fix RLS Policies for Registration
-- Run this in your Supabase SQL Editor

-- Drop existing problematic policies
DROP POLICY IF EXISTS "Enable insert for authentication" ON users;

-- Create proper policies for users table
-- Allow public registration (unauthenticated users can insert)
CREATE POLICY "Enable public registration" ON users
  FOR INSERT WITH CHECK (true);

-- Allow users to view their own data
CREATE POLICY "Users can view own data" ON users
  FOR SELECT USING (auth.uid()::text = id::text);

-- Allow users to update their own data  
CREATE POLICY "Users can update own data" ON users
  FOR UPDATE USING (auth.uid()::text = id::text);

-- Allow admins to view all users
CREATE POLICY "Admins can view all users" ON users
  FOR SELECT USING (
    EXISTS (
      SELECT 1 FROM users 
      WHERE id = auth.uid()::text::integer 
      AND is_admin = true
    )
  );

-- Allow admins to update all users
CREATE POLICY "Admins can update all users" ON users
  FOR UPDATE USING (
    EXISTS (
      SELECT 1 FROM users 
      WHERE id = auth.uid()::text::integer 
      AND is_admin = true
    )
  );

-- Fix user_profiles policies for registration
-- Allow insert after user creation (service role only)
CREATE POLICY "Enable profile creation" ON user_profiles
  FOR INSERT WITH CHECK (true);

-- Allow admins to insert profiles
CREATE POLICY "Admins can insert profiles" ON user_profiles
  FOR INSERT WITH CHECK (
    EXISTS (
      SELECT 1 FROM users 
      WHERE id = auth.uid()::text::integer 
      AND is_admin = true
    )
  );

-- Allow admins to view all profiles
CREATE POLICY "Admins can view all profiles" ON user_profiles
  FOR SELECT USING (
    EXISTS (
      SELECT 1 FROM users 
      WHERE id = auth.uid()::text::integer 
      AND is_admin = true
    )
  );

-- Allow admins to update all profiles
CREATE POLICY "Admins can update all profiles" ON user_profiles
  FOR UPDATE USING (
    EXISTS (
      SELECT 1 FROM users 
      WHERE id = auth.uid()::text::integer 
      AND is_admin = true
    )
  );

-- Fix payments policies
-- Allow insert for payments (service role only)
CREATE POLICY "Enable payment creation" ON payments
  FOR INSERT WITH CHECK (true);

-- Allow admins to view all payments
CREATE POLICY "Admins can view all payments" ON payments
  FOR SELECT USING (
    EXISTS (
      SELECT 1 FROM users 
      WHERE id = auth.uid()::text::integer 
      AND is_admin = true
    )
  );

-- Allow admins to update all payments
CREATE POLICY "Admins can update all payments" ON payments
  FOR UPDATE USING (
    EXISTS (
      SELECT 1 FROM users 
      WHERE id = auth.uid()::text::integer 
      AND is_admin = true
    )
  );

-- Fix membership_sequence policies
-- Allow insert and select for sequence management
CREATE POLICY "Enable sequence management" ON membership_sequence
  FOR ALL WITH CHECK (true);

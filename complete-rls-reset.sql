-- Complete RLS Reset - Run this in your Supabase SQL Editor

-- First, completely disable RLS on all tables
ALTER TABLE users DISABLE ROW LEVEL SECURITY;
ALTER TABLE user_profiles DISABLE ROW LEVEL SECURITY;
ALTER TABLE payments DISABLE ROW LEVEL SECURITY;
ALTER TABLE membership_sequence DISABLE ROW LEVEL SECURITY;

-- Remove ALL existing policies (ignore if they don't exist)
DO $$
DECLARE
    policy_record RECORD;
BEGIN
    FOR policy_record IN 
        SELECT schemaname, tablename, policyname 
        FROM pg_policies 
        WHERE tablename IN ('users', 'user_profiles', 'payments', 'membership_sequence')
    LOOP
        EXECUTE format('DROP POLICY IF EXISTS %I ON %I.%I', 
                     policy_record.policyname, 
                     policy_record.schemaname, 
                     policy_record.tablename);
    END LOOP;
END $$;

-- Re-enable RLS on all tables
ALTER TABLE users ENABLE ROW LEVEL SECURITY;
ALTER TABLE user_profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE payments ENABLE ROW LEVEL SECURITY;
ALTER TABLE membership_sequence ENABLE ROW LEVEL SECURITY;

-- Create simple permissive policies for all tables
CREATE POLICY "Enable all on users" ON users
  FOR ALL USING (true) WITH CHECK (true);

CREATE POLICY "Enable all on user_profiles" ON user_profiles
  FOR ALL USING (true) WITH CHECK (true);

CREATE POLICY "Enable all on payments" ON payments
  FOR ALL USING (true) WITH CHECK (true);

CREATE POLICY "Enable all on membership_sequence" ON membership_sequence
  FOR ALL USING (true) WITH CHECK (true);

-- Verify policies are created
SELECT 
    schemaname,
    tablename,
    policyname,
    permissive,
    roles,
    cmd,
    qual
FROM pg_policies 
WHERE tablename IN ('users', 'user_profiles', 'payments', 'membership_sequence')
ORDER BY tablename, policyname;

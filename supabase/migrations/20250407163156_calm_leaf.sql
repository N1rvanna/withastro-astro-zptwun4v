/*
  # Fix PQR Requests Table

  1. Changes
    - Remove acceptTerms column from form data
    - Update request_type enum values
    - Add indexes for better performance

  2. Security
    - Drop existing policies first
    - Recreate policies with correct permissions
*/

-- Drop existing policies first
DROP POLICY IF EXISTS "Users can view their own PQR requests" ON pqr_requests;
DROP POLICY IF EXISTS "Users can insert their own PQR requests" ON pqr_requests;
DROP POLICY IF EXISTS "Service role can view all PQR requests" ON pqr_requests;

-- Drop existing request_type enum and recreate with correct values
DROP TYPE IF EXISTS request_type CASCADE;
CREATE TYPE request_type AS ENUM (
  'discount_vacant',
  'stratum_change', 
  'service_connection',
  'other'
);

-- Recreate pqr_requests table with correct schema
CREATE TABLE IF NOT EXISTS pqr_requests (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  created_at timestamptz DEFAULT now(),
  request_type request_type NOT NULL,
  full_name text NOT NULL,
  email text NOT NULL,
  phone text NOT NULL,
  id_number text NOT NULL,
  subscription_code text,
  description text NOT NULL,
  status text DEFAULT 'pending',
  user_id uuid REFERENCES auth.users(id)
);

-- Enable RLS
ALTER TABLE pqr_requests ENABLE ROW LEVEL SECURITY;

-- Create new policies
CREATE POLICY "Users can view their own PQR requests"
  ON pqr_requests
  FOR SELECT
  TO authenticated
  USING (auth.uid() = user_id);

CREATE POLICY "Users can insert their own PQR requests"
  ON pqr_requests
  FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Service role can view all PQR requests"
  ON pqr_requests
  FOR SELECT
  TO service_role
  USING (true);

-- Add indexes
CREATE INDEX IF NOT EXISTS pqr_requests_user_id_idx ON pqr_requests(user_id);
CREATE INDEX IF NOT EXISTS pqr_requests_created_at_idx ON pqr_requests(created_at);
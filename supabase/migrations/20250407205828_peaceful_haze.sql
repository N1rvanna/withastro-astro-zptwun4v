/*
  # Fix Database Schema and Policies

  1. Changes
    - Drop existing tables and recreate them with correct structure
    - Remove user_id references since forms are public
    - Ensure correct enum types
    - Set up proper storage policies

  2. Security
    - Disable RLS on form tables for public access
    - Update storage policies for public resume uploads
*/

-- Drop existing tables if they exist
DROP TABLE IF EXISTS quote_requests;
DROP TABLE IF EXISTS job_applications;
DROP TABLE IF EXISTS pqr_requests;

-- Create quote_requests table
CREATE TABLE IF NOT EXISTS quote_requests (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  created_at timestamptz DEFAULT now(),
  full_name text NOT NULL,
  phone text NOT NULL,
  email text NOT NULL,
  position text,
  company_name text NOT NULL,
  identification text NOT NULL,
  services text[] NOT NULL,
  description text NOT NULL,
  status text DEFAULT 'pending'
);

-- Create job_applications table
CREATE TABLE IF NOT EXISTS job_applications (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  created_at timestamptz DEFAULT now(),
  full_name text NOT NULL,
  date_of_birth date NOT NULL,
  position position_type NOT NULL,
  phone text NOT NULL,
  email text NOT NULL,
  education_level education_level NOT NULL,
  resume_url text NOT NULL,
  status text DEFAULT 'pending'
);

-- Create pqr_requests table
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
  status text DEFAULT 'pending'
);

-- Disable RLS for public access
ALTER TABLE quote_requests DISABLE ROW LEVEL SECURITY;
ALTER TABLE job_applications DISABLE ROW LEVEL SECURITY;
ALTER TABLE pqr_requests DISABLE ROW LEVEL SECURITY;

-- Create storage bucket for applications if it doesn't exist
DO $$
BEGIN
  INSERT INTO storage.buckets (id, name, public)
  VALUES ('applications', 'applications', true)
  ON CONFLICT (id) DO NOTHING;
END $$;

-- Drop existing storage policies
DROP POLICY IF EXISTS "Allow resume uploads" ON storage.objects;
DROP POLICY IF EXISTS "Allow resume downloads" ON storage.objects;

-- Create new storage policies
CREATE POLICY "Allow resume uploads"
ON storage.objects FOR INSERT
TO public
WITH CHECK (
  bucket_id = 'applications' AND
  (storage.foldername(name))[1] = 'resumes'
);

CREATE POLICY "Allow resume downloads"
ON storage.objects FOR SELECT
TO public
USING (bucket_id = 'applications');

-- Create indexes for better query performance
CREATE INDEX IF NOT EXISTS quote_requests_created_at_idx ON quote_requests(created_at);
CREATE INDEX IF NOT EXISTS job_applications_created_at_idx ON job_applications(created_at);
CREATE INDEX IF NOT EXISTS pqr_requests_created_at_idx ON pqr_requests(created_at);
CREATE INDEX IF NOT EXISTS quote_requests_status_idx ON quote_requests(status);
CREATE INDEX IF NOT EXISTS job_applications_status_idx ON job_applications(status);
CREATE INDEX IF NOT EXISTS pqr_requests_status_idx ON pqr_requests(status);
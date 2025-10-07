/*
  # Update Form Tables and Indexes

  1. Changes
    - Create form tables without user_id column
    - Add status indexes for better performance
    - Update storage policies for public access

  2. Security
    - Ensure public access for form submissions
    - Maintain admin access to view submissions
*/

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

-- Create storage bucket for applications if it doesn't exist
INSERT INTO storage.buckets (id, name, public)
VALUES ('applications', 'applications', true)
ON CONFLICT (id) DO NOTHING;

-- Drop existing storage policies if they exist
DROP POLICY IF EXISTS "Enable public resume uploads" ON storage.objects;
DROP POLICY IF EXISTS "Enable public resume downloads" ON storage.objects;
DROP POLICY IF EXISTS "Allow public to upload resumes" ON storage.objects;
DROP POLICY IF EXISTS "Allow public to read resumes" ON storage.objects;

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
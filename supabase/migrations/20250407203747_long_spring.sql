/*
  # Fix Form Submissions and Admin Access

  1. Changes
    - Remove user_id requirement from form tables
    - Add indexes for better performance
    - Update storage policies for public access

  2. Security
    - Maintain RLS disabled for public forms
    - Update storage policies for resume uploads
*/

-- Remove user_id requirement from form tables
ALTER TABLE quote_requests ALTER COLUMN user_id DROP NOT NULL;
ALTER TABLE job_applications ALTER COLUMN user_id DROP NOT NULL;
ALTER TABLE pqr_requests ALTER COLUMN user_id DROP NOT NULL;

-- Add indexes for better performance
CREATE INDEX IF NOT EXISTS quote_requests_status_idx ON quote_requests(status);
CREATE INDEX IF NOT EXISTS job_applications_status_idx ON job_applications(status);
CREATE INDEX IF NOT EXISTS pqr_requests_status_idx ON pqr_requests(status);

-- Drop existing storage policies if they exist
DROP POLICY IF EXISTS "Allow public to upload resumes" ON storage.objects;
DROP POLICY IF EXISTS "Allow public to read resumes" ON storage.objects;

-- Create new storage policies
CREATE POLICY "Enable public resume uploads"
ON storage.objects FOR INSERT
TO public
WITH CHECK (
  bucket_id = 'applications' AND
  (storage.foldername(name))[1] = 'resumes'
);

CREATE POLICY "Enable public resume downloads"
ON storage.objects FOR SELECT
TO public
USING (bucket_id = 'applications');
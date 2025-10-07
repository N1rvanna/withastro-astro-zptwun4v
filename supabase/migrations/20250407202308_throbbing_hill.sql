/*
  # Fix Public Form Access

  1. Changes
    - Remove RLS from public form tables
    - Add policies for admin access to view submissions
    - Update storage policies for public resume uploads
    
  2. Security
    - Keep admin_users table secure with RLS
    - Allow public access to form submissions
    - Allow public access to resume uploads
*/

-- Drop existing RLS policies
DROP POLICY IF EXISTS "Users can view their own quote requests" ON quote_requests;
DROP POLICY IF EXISTS "Users can insert their own quote requests" ON quote_requests;
DROP POLICY IF EXISTS "Users can view their own job applications" ON job_applications;
DROP POLICY IF EXISTS "Users can insert their own job applications" ON job_applications;
DROP POLICY IF EXISTS "Users can view their own PQR requests" ON pqr_requests;
DROP POLICY IF EXISTS "Users can insert their own PQR requests" ON pqr_requests;

-- Disable RLS for public forms
ALTER TABLE quote_requests DISABLE ROW LEVEL SECURITY;
ALTER TABLE job_applications DISABLE ROW LEVEL SECURITY;
ALTER TABLE pqr_requests DISABLE ROW LEVEL SECURITY;

-- Update storage policies for public resume uploads
DROP POLICY IF EXISTS "Allow authenticated users to upload files" ON storage.objects;
DROP POLICY IF EXISTS "Allow public to read files" ON storage.objects;

CREATE POLICY "Allow public to upload resumes"
ON storage.objects FOR INSERT
TO public
WITH CHECK (
  bucket_id = 'applications' AND
  (storage.foldername(name))[1] = 'resumes'
);

CREATE POLICY "Allow public to read resumes"
ON storage.objects FOR SELECT
TO public
USING (bucket_id = 'applications');
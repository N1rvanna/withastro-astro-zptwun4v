/*
  # Form Submissions Storage System

  1. New Tables
    - `quote_requests`
      - Stores quote request form submissions
      - Includes contact info, company details, and service requirements
    
    - `job_applications`
      - Stores job application submissions
      - Includes personal info, desired position, and education details
      - Links to stored resumes
    
    - `pqr_requests`
      - Stores PQR (Petitions, Complaints, Claims) submissions
      - Includes request type, contact info, and case details

  2. Security
    - Enable RLS on all tables
    - Add policies for admin access
    - Add policies for user access to their own submissions
    
  3. Enums
    - `request_type`: Types of PQR requests
    - `position_type`: Available job positions
    - `education_level`: Education levels for job applications
*/

-- Create enum types
CREATE TYPE request_type AS ENUM (
  'discount_vacant',
  'stratum_change',
  'service_connection',
  'other'
);

CREATE TYPE position_type AS ENUM (
  'broom',
  'affiliate',
  'administrative_coordinator',
  'operational_coordinator',
  'driver',
  'general_administrator'
);

CREATE TYPE education_level AS ENUM (
  'primary',
  'secondary',
  'technical',
  'professional',
  'postgraduate',
  'other'
);

-- Quote Requests Table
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
  status text DEFAULT 'pending',
  user_id uuid REFERENCES auth.users(id)
);

-- Job Applications Table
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
  status text DEFAULT 'pending',
  user_id uuid REFERENCES auth.users(id)
);

-- PQR Requests Table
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

-- Enable Row Level Security
ALTER TABLE quote_requests ENABLE ROW LEVEL SECURITY;
ALTER TABLE job_applications ENABLE ROW LEVEL SECURITY;
ALTER TABLE pqr_requests ENABLE ROW LEVEL SECURITY;

-- Policies for quote_requests
CREATE POLICY "Users can view their own quote requests"
  ON quote_requests
  FOR SELECT
  TO authenticated
  USING (auth.uid() = user_id);

CREATE POLICY "Users can insert their own quote requests"
  ON quote_requests
  FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = user_id);

-- Policies for job_applications
CREATE POLICY "Users can view their own job applications"
  ON job_applications
  FOR SELECT
  TO authenticated
  USING (auth.uid() = user_id);

CREATE POLICY "Users can insert their own job applications"
  ON job_applications
  FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = user_id);

-- Policies for pqr_requests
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

-- Admin policies (using service_role)
CREATE POLICY "Service role can view all quote requests"
  ON quote_requests
  FOR SELECT
  TO service_role
  USING (true);

CREATE POLICY "Service role can view all job applications"
  ON job_applications
  FOR SELECT
  TO service_role
  USING (true);

CREATE POLICY "Service role can view all PQR requests"
  ON pqr_requests
  FOR SELECT
  TO service_role
  USING (true);

-- Indexes for better query performance
CREATE INDEX IF NOT EXISTS quote_requests_user_id_idx ON quote_requests(user_id);
CREATE INDEX IF NOT EXISTS job_applications_user_id_idx ON job_applications(user_id);
CREATE INDEX IF NOT EXISTS pqr_requests_user_id_idx ON pqr_requests(user_id);
CREATE INDEX IF NOT EXISTS quote_requests_created_at_idx ON quote_requests(created_at);
CREATE INDEX IF NOT EXISTS job_applications_created_at_idx ON job_applications(created_at);
CREATE INDEX IF NOT EXISTS pqr_requests_created_at_idx ON pqr_requests(created_at);
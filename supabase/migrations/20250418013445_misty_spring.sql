/*
  # Affiliations Table

  1. New Table
    - `affiliations`
      - Stores affiliation requests from potential customers
      - Includes contact information and request details
    
  2. Security
    - Disable RLS for public access
    - Add indexes for better performance
*/

-- Create affiliations table
CREATE TABLE IF NOT EXISTS affiliations (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  created_at timestamptz DEFAULT now(),
  full_name text NOT NULL,
  phone text NOT NULL,
  address text NOT NULL,
  email text NOT NULL,
  status text DEFAULT 'pending'
);

-- Disable RLS for public access
ALTER TABLE affiliations DISABLE ROW LEVEL SECURITY;

-- Create indexes for better query performance
CREATE INDEX IF NOT EXISTS affiliations_created_at_idx ON affiliations(created_at);
CREATE INDEX IF NOT EXISTS affiliations_status_idx ON affiliations(status);
/*
  # Update Request Types

  1. Changes
    - Add new request types to the enum
    - Update existing enum without data loss
*/

-- Create new enum type with additional values
CREATE TYPE request_type_new AS ENUM (
  'petition',
  'complaint',
  'claim',
  'discount_vacant',
  'stratum_change',
  'service_connection',
  'other'
);

-- Update the column type
ALTER TABLE pqr_requests 
  ALTER COLUMN request_type TYPE request_type_new 
  USING request_type::text::request_type_new;

-- Drop old enum type
DROP TYPE request_type;

-- Rename new enum type to original name
ALTER TYPE request_type_new RENAME TO request_type;
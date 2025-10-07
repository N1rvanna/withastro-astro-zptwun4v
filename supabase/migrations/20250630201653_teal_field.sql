/*
  # Update Request Type Enum

  1. Changes
    - Add new request types: petition, complaint, claim
    - Update existing enum without data loss
    - Maintain backward compatibility

  2. Security
    - No changes to existing policies
    - Enum update preserves all existing data
*/

-- Create new enum type with all values (existing + new)
CREATE TYPE request_type_new AS ENUM (
  'petition',
  'complaint', 
  'claim',
  'discount_vacant',
  'stratum_change',
  'service_connection',
  'other'
);

-- Update the column type in pqr_requests table
ALTER TABLE pqr_requests 
  ALTER COLUMN request_type TYPE request_type_new 
  USING request_type::text::request_type_new;

-- Drop the old enum type
DROP TYPE request_type;

-- Rename new enum type to original name
ALTER TYPE request_type_new RENAME TO request_type;
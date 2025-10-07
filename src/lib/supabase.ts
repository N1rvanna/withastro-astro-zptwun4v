import { createClient } from '@supabase/supabase-js';
import type { Database } from './database.types';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

if (!supabaseUrl || !supabaseAnonKey) {
  throw new Error('Missing Supabase environment variables');
}

export const supabase = createClient<Database>(supabaseUrl, supabaseAnonKey);

// Test connection function
export async function testConnection() {
  try {
    const { data, error } = await supabase.from('quote_requests').select('count').limit(1);
    if (error) throw error;
    console.log('✅ Supabase connection successful');
    return true;
  } catch (error) {
    console.error('❌ Supabase connection failed:', error);
    return false;
  }
}

// Form submission functions with enhanced error handling
export async function submitQuoteRequest(data: {
  full_name: string;
  phone: string;
  email: string;
  position?: string;
  company_name: string;
  identification: string;
  services: string[];
  description: string;
}) {
  try {
    console.log('📝 Submitting quote request:', data);
    
    const { data: result, error } = await supabase
      .from('quote_requests')
      .insert({
        full_name: data.full_name,
        phone: data.phone,
        email: data.email,
        position: data.position || null,
        company_name: data.company_name,
        identification: data.identification,
        services: data.services,
        description: data.description,
        status: 'pending'
      })
      .select();

    if (error) {
      console.error('❌ Quote request submission error:', error);
      throw error;
    }
    
    console.log('✅ Quote request submitted successfully:', result);
    return result;
  } catch (error) {
    console.error('❌ Quote request submission failed:', error);
    throw error;
  }
}

export async function submitJobApplication(data: {
  full_name: string;
  date_of_birth: string;
  position: string;
  phone: string;
  email: string;
  education_level: string;
  resume_url: string;
}) {
  try {
    console.log('📝 Submitting job application:', data);
    
    const { data: result, error } = await supabase
      .from('job_applications')
      .insert({
        full_name: data.full_name,
        date_of_birth: data.date_of_birth,
        position: data.position as Database['public']['Enums']['position_type'],
        phone: data.phone,
        email: data.email,
        education_level: data.education_level as Database['public']['Enums']['education_level'],
        resume_url: data.resume_url,
        status: 'pending'
      })
      .select();

    if (error) {
      console.error('❌ Job application submission error:', error);
      throw error;
    }
    
    console.log('✅ Job application submitted successfully:', result);
    return result;
  } catch (error) {
    console.error('❌ Job application submission failed:', error);
    throw error;
  }
}

export async function submitPQRRequest(data: {
  request_type: string;
  full_name: string;
  email: string;
  phone: string;
  id_number: string;
  subscription_code?: string;
  description: string;
}) {
  try {
    console.log('📝 Submitting PQR request:', data);
    
    // Validate request_type
    const validRequestTypes = ['petition', 'complaint', 'claim', 'discount_vacant', 'stratum_change', 'service_connection', 'other'];
    if (!validRequestTypes.includes(data.request_type)) {
      throw new Error(`Invalid request_type: ${data.request_type}. Valid types are: ${validRequestTypes.join(', ')}`);
    }
    
    const { data: result, error } = await supabase
      .from('pqr_requests')
      .insert({
        request_type: data.request_type as Database['public']['Enums']['request_type'],
        full_name: data.full_name,
        email: data.email,
        phone: data.phone,
        id_number: data.id_number,
        subscription_code: data.subscription_code || null,
        description: data.description,
        status: 'pending'
      })
      .select();

    if (error) {
      console.error('❌ PQR request submission error:', error);
      console.error('Error details:', {
        message: error.message,
        details: error.details,
        hint: error.hint,
        code: error.code
      });
      throw error;
    }
    
    console.log('✅ PQR request submitted successfully:', result);
    return result;
  } catch (error) {
    console.error('❌ PQR request submission failed:', error);
    throw error;
  }
}

export async function submitAffiliation(data: {
  full_name: string;
  phone: string;
  address: string;
  email: string;
}) {
  try {
    console.log('📝 Submitting affiliation:', data);
    
    const { data: result, error } = await supabase
      .from('affiliations')
      .insert({
        full_name: data.full_name,
        phone: data.phone,
        address: data.address,
        email: data.email,
        status: 'pending'
      })
      .select();

    if (error) {
      console.error('❌ Affiliation submission error:', error);
      throw error;
    }
    
    console.log('✅ Affiliation submitted successfully:', result);
    return result;
  } catch (error) {
    console.error('❌ Affiliation submission failed:', error);
    throw error;
  }
}

// File upload function for resumes with enhanced error handling
export async function uploadResume(file: File) {
  try {
    console.log('📁 Uploading resume file:', file.name, 'Size:', file.size);
    
    // Validate file
    if (!file.type.includes('pdf')) {
      throw new Error('Solo se permiten archivos PDF');
    }
    
    if (file.size > 5 * 1024 * 1024) { // 5MB limit
      throw new Error('El archivo debe ser menor a 5MB');
    }
    
    const fileExt = file.name.split('.').pop();
    const fileName = `${Date.now()}-${Math.random().toString(36).substring(2)}.${fileExt}`;
    const filePath = `resumes/${fileName}`;

    const { error: uploadError } = await supabase.storage
      .from('applications')
      .upload(filePath, file, {
        cacheControl: '3600',
        upsert: false
      });

    if (uploadError) {
      console.error('❌ Resume upload error:', uploadError);
      throw uploadError;
    }

    const { data } = supabase.storage
      .from('applications')
      .getPublicUrl(filePath);

    console.log('✅ Resume uploaded successfully:', data.publicUrl);
    return data.publicUrl;
  } catch (error) {
    console.error('❌ Resume upload failed:', error);
    throw error;
  }
}

// Test all form submissions (for development/testing)
export async function testAllForms() {
  console.log('🧪 Testing all form submissions...');
  
  try {
    // Test connection first
    const connectionOk = await testConnection();
    if (!connectionOk) {
      throw new Error('Connection test failed');
    }
    
    // Test quote request
    await submitQuoteRequest({
      full_name: 'Test User',
      phone: '1234567890',
      email: 'test@example.com',
      position: 'Manager',
      company_name: 'Test Company',
      identification: '12345678',
      services: ['Gestión de Residuos Industriales'],
      description: 'Test description'
    });
    
    // Test PQR request with new types
    await submitPQRRequest({
      request_type: 'complaint',
      full_name: 'Test User',
      email: 'test@example.com',
      phone: '1234567890',
      id_number: '12345678',
      description: 'Test complaint description'
    });
    
    // Test affiliation
    await submitAffiliation({
      full_name: 'Test User',
      phone: '1234567890',
      address: 'Test Address',
      email: 'test@example.com'
    });
    
    console.log('✅ All form tests passed!');
    return true;
  } catch (error) {
    console.error('❌ Form tests failed:', error);
    return false;
  }
}
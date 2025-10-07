export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export interface Database {
  public: {
    Tables: {
      quote_requests: {
        Row: {
          id: string
          created_at: string | null
          full_name: string
          phone: string
          email: string
          position: string | null
          company_name: string
          identification: string
          services: string[]
          description: string
          status: string | null
          user_id: string | null
        }
        Insert: {
          id?: string
          created_at?: string | null
          full_name: string
          phone: string
          email: string
          position?: string | null
          company_name: string
          identification: string
          services: string[]
          description: string
          status?: string | null
          user_id?: string | null
        }
        Update: {
          id?: string
          created_at?: string | null
          full_name?: string
          phone?: string
          email?: string
          position?: string | null
          company_name?: string
          identification?: string
          services?: string[]
          description?: string
          status?: string | null
          user_id?: string | null
        }
      }
      job_applications: {
        Row: {
          id: string
          created_at: string | null
          full_name: string
          date_of_birth: string
          position: Database["public"]["Enums"]["position_type"]
          phone: string
          email: string
          education_level: Database["public"]["Enums"]["education_level"]
          resume_url: string
          status: string | null
          user_id: string | null
        }
        Insert: {
          id?: string
          created_at?: string | null
          full_name: string
          date_of_birth: string
          position: Database["public"]["Enums"]["position_type"]
          phone: string
          email: string
          education_level: Database["public"]["Enums"]["education_level"]
          resume_url: string
          status?: string | null
          user_id?: string | null
        }
        Update: {
          id?: string
          created_at?: string | null
          full_name?: string
          date_of_birth?: string
          position?: Database["public"]["Enums"]["position_type"]
          phone?: string
          email?: string
          education_level?: Database["public"]["Enums"]["education_level"]
          resume_url?: string
          status?: string | null
          user_id?: string | null
        }
      }
      pqr_requests: {
        Row: {
          id: string
          created_at: string | null
          request_type: Database["public"]["Enums"]["request_type"]
          full_name: string
          email: string
          phone: string
          id_number: string
          subscription_code: string | null
          description: string
          status: string | null
          user_id: string | null
        }
        Insert: {
          id?: string
          created_at?: string | null
          request_type: Database["public"]["Enums"]["request_type"]
          full_name: string
          email: string
          phone: string
          id_number: string
          subscription_code?: string | null
          description: string
          status?: string | null
          user_id?: string | null
        }
        Update: {
          id?: string
          created_at?: string | null
          request_type?: Database["public"]["Enums"]["request_type"]
          full_name?: string
          email?: string
          phone?: string
          id_number?: string
          subscription_code?: string | null
          description?: string
          status?: string | null
          user_id?: string | null
        }
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      [_ in never]: never
    }
    Enums: {
      request_type: "petition" | "complaint" | "claim" | "discount_vacant" | "stratum_change" | "service_connection" | "other"
      position_type: "broom" | "affiliate" | "administrative_coordinator" | "operational_coordinator" | "driver" | "general_administrator"
      education_level: "primary" | "secondary" | "technical" | "professional" | "postgraduate" | "other"
    }
  }
}
import { createClient } from '@supabase/supabase-js'

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!

export const supabase = createClient(supabaseUrl, supabaseAnonKey)

export type Database = {
  public: {
    Tables: {
      users: {
        Row: {
          id: number
          name: string
          email: string
          password: string
          is_admin: boolean
          is_approved: boolean
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: number
          name: string
          email: string
          password: string
          is_admin?: boolean
          is_approved?: boolean
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: number
          name?: string
          email?: string
          password?: string
          is_admin?: boolean
          is_approved?: boolean
          created_at?: string
          updated_at?: string
        }
      }
      user_profiles: {
        Row: {
          id: number
          user_id: number
          phone: string | null
          address: string | null
          city: string | null
          state: string | null
          country: string | null
          postal_code: string | null
          bio: string | null
          profile_picture: string | null
          cover_photo: string | null
          company: string | null
          job_title: string | null
          current_position: string | null
          industry: string | null
          years_of_experience: number | null
          skills: string | null
          highest_degree: string | null
          field_of_study: string | null
          institution: string | null
          year_of_graduation: number | null
          additional_certifications: string | null
          areas_of_interest: string | null
          id_proof_path: string | null
          degree_certificates_path: string | null
          cv_path: string | null
          website: string | null
          twitter: string | null
          linkedin: string | null
          github: string | null
          facebook: string | null
          instagram: string | null
          date_of_birth: string | null
          gender: string | null
          nationality: string | null
          id_number: string | null
          passport_number: string | null
          membership_number: string | null
          membership_type: string | null
          membership_status: string | null
          membership_expiry: string | null
          join_date: string | null
          personal_info: string | null
          contact_info: string | null
          education: string | null
          employment: string | null
          membership_info: string | null
          professional_certifications: string | null
          linkedin_profile: string | null
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: number
          user_id: number
          phone?: string | null
          address?: string | null
          city?: string | null
          state?: string | null
          country?: string | null
          postal_code?: string | null
          bio?: string | null
          profile_picture?: string | null
          cover_photo?: string | null
          company?: string | null
          job_title?: string | null
          current_position?: string | null
          industry?: string | null
          years_of_experience?: number | null
          skills?: string | null
          highest_degree?: string | null
          field_of_study?: string | null
          institution?: string | null
          year_of_graduation?: number | null
          additional_certifications?: string | null
          areas_of_interest?: string | null
          id_proof_path?: string | null
          degree_certificates_path?: string | null
          cv_path?: string | null
          website?: string | null
          twitter?: string | null
          linkedin?: string | null
          github?: string | null
          facebook?: string | null
          instagram?: string | null
          date_of_birth?: string | null
          gender?: string | null
          nationality?: string | null
          id_number?: string | null
          passport_number?: string | null
          membership_number?: string | null
          membership_type?: string | null
          membership_status?: string | null
          membership_expiry?: string | null
          join_date?: string | null
          personal_info?: string | null
          contact_info?: string | null
          education?: string | null
          employment?: string | null
          membership_info?: string | null
          professional_certifications?: string | null
          linkedin_profile?: string | null
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: number
          user_id?: number
          phone?: string | null
          address?: string | null
          city?: string | null
          state?: string | null
          country?: string | null
          postal_code?: string | null
          bio?: string | null
          profile_picture?: string | null
          cover_photo?: string | null
          company?: string | null
          job_title?: string | null
          current_position?: string | null
          industry?: string | null
          years_of_experience?: number | null
          skills?: string | null
          highest_degree?: string | null
          field_of_study?: string | null
          institution?: string | null
          year_of_graduation?: number | null
          additional_certifications?: string | null
          areas_of_interest?: string | null
          id_proof_path?: string | null
          degree_certificates_path?: string | null
          cv_path?: string | null
          website?: string | null
          twitter?: string | null
          linkedin?: string | null
          github?: string | null
          facebook?: string | null
          instagram?: string | null
          date_of_birth?: string | null
          gender?: string | null
          nationality?: string | null
          id_number?: string | null
          passport_number?: string | null
          membership_number?: string | null
          membership_type?: string | null
          membership_status?: string | null
          membership_expiry?: string | null
          join_date?: string | null
          personal_info?: string | null
          contact_info?: string | null
          education?: string | null
          employment?: string | null
          membership_info?: string | null
          professional_certifications?: string | null
          linkedin_profile?: string | null
          created_at?: string
          updated_at?: string
        }
      }
      payments: {
        Row: {
          id: number
          reference: string
          user_id: number
          membership_type: string
          amount: number
          currency: string
          status: 'pending' | 'completed' | 'failed'
          payment_method: string | null
          transaction_id: string | null
          checkout_url: string | null
          created_at: string
          paid_at: string | null
          updated_at: string
        }
        Insert: {
          id?: number
          reference: string
          user_id: number
          membership_type: string
          amount: number
          currency?: string
          status?: 'pending' | 'completed' | 'failed'
          payment_method?: string | null
          transaction_id?: string | null
          checkout_url?: string | null
          created_at?: string
          paid_at?: string | null
          updated_at?: string
        }
        Update: {
          id?: number
          reference?: string
          user_id?: number
          membership_type?: string
          amount?: number
          currency?: string
          status?: 'pending' | 'completed' | 'failed'
          payment_method?: string | null
          transaction_id?: string | null
          checkout_url?: string | null
          created_at?: string
          paid_at?: string | null
          updated_at?: string
        }
      }
      membership_sequence: {
        Row: {
          id: number
          year: string
          last_number: number
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: number
          year: string
          last_number: number
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: number
          year?: string
          last_number?: number
          created_at?: string
          updated_at?: string
        }
      }
    }
  }
}

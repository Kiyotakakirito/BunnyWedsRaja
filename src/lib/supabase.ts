import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL || '';
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY || '';

export const isSupabaseConfigured = Boolean(supabaseUrl && supabaseAnonKey);

export const supabase = isSupabaseConfigured
  ? createClient(supabaseUrl, supabaseAnonKey)
  : null;

export interface WeddingWish {
  id?: string;
  guest_name: string;
  guest_message: string;
  created_at?: string;
}

export interface WeddingRsvp {
  id?: string;
  guest_name: string;
  phone_number?: string;
  attendance_status: 'attending' | 'not_attending' | 'maybe';
  guest_count?: number;
  created_at?: string;
}

export const submitWish = async (wish: Omit<WeddingWish, 'id' | 'created_at'>) => {
  if (!supabase) {
    return { data: null, error: new Error('Backend not configured') };
  }
  return supabase.from('wedding_wishes').insert([wish]);
};

export const submitRsvp = async (rsvp: Omit<WeddingRsvp, 'id' | 'created_at'>) => {
  if (!supabase) {
    return { data: null, error: new Error('Backend not configured') };
  }
  return supabase.from('wedding_rsvps').insert([rsvp]);
};

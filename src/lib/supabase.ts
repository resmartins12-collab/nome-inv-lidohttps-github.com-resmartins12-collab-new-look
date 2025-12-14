import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!;

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

// Tipos do banco de dados
export interface User {
  id: string;
  email: string;
  credits: number;
  created_at: string;
}

export interface Simulation {
  id: string;
  user_id: string;
  user_photo_url: string;
  clothing_photo_url: string;
  result_photo_url: string;
  created_at: string;
}

export interface CreditPackage {
  id: string;
  name: string;
  credits: number;
  price: number;
}

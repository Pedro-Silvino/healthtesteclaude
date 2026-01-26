import { createClient } from '@supabase/supabase-js';

// Tenta pegar as variáveis de ambiente, se não existirem, retorna null para não quebrar o dev local
const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

export const supabase = (supabaseUrl && supabaseAnonKey) 
  ? createClient(supabaseUrl, supabaseAnonKey)
  : null;
import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

if (!supabaseUrl || !supabaseAnonKey) {
  const msg =
    '[Sentinela] ERRO CRÍTICO: Variáveis de ambiente Supabase não configuradas.\n' +
    'Copie .env.example para .env e preencha com suas credenciais do Supabase.\n' +
    'Veja: https://supabase.com/dashboard → Project Settings → API';
  if (import.meta.env.DEV) {
    throw new Error(msg);
  } else {
    console.error(msg);
  }
}

export const supabase = createClient(supabaseUrl, supabaseAnonKey, {
  auth: {
    persistSession: true,
    detectSessionInUrl: true,
    storageKey: 'sentinela-auth',
  },
});

export const getCurrentUser = async () => {
  const { data: { user } } = await supabase.auth.getUser();
  return user ?? null;
};

export const isAdmin = (user) => {
  return user?.user_metadata?.role === 'admin';
};
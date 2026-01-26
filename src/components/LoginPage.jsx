import React, { useState } from 'react';
import { Shield } from 'lucide-react';
import { supabase } from '../lib/supabase'; // Ajuste se necessário para achar o arquivo lib/supabase.js

export const LoginPage = () => {
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);
    
    // Login com Magic Link
    const { error } = await supabase.auth.signInWithOtp({ 
      email,
      options: {
        emailRedirectTo: window.location.origin // Garante que volta para localhost ou seu domínio
      }
    });
    
    if (error) alert('Erro: ' + error.message);
    else alert('Link de acesso enviado! Verifique seu e-mail (inclusive spam).');
    
    setLoading(false);
  };

  return (
    <div className="min-h-screen bg-slate-900 flex items-center justify-center p-6 animate-in fade-in">
      <div className="bg-white p-8 rounded-3xl shadow-2xl w-full max-w-md">
        <div className="text-center mb-8">
          <div className="w-16 h-16 bg-purple-600 rounded-2xl mx-auto mb-4 flex items-center justify-center shadow-lg shadow-purple-500/30">
            <Shield className="w-8 h-8 text-white" />
          </div>
          <h1 className="text-2xl font-bold text-slate-900">Acesso Sentinela</h1>
          <p className="text-slate-500 text-sm">Área Restrita - Login Recorrente</p>
        </div>
        <form onSubmit={handleLogin} className="space-y-4">
          <input 
            type="email" 
            placeholder="E-mail Corporativo" 
            className="w-full p-4 border rounded-xl bg-slate-50 focus:bg-white transition outline-none focus:ring-2 focus:ring-purple-500"
            value={email}
            onChange={e => setEmail(e.target.value)}
          />
          <button disabled={loading} className="w-full py-4 bg-purple-600 hover:bg-purple-700 text-white font-bold rounded-xl shadow-lg transition-all">
            {loading ? 'Enviando...' : 'Receber Link de Acesso'}
          </button>
        </form>
        <p className="text-center text-xs text-slate-400 mt-6">Sistema protegido com criptografia ponta a ponta.</p>
      </div>
    </div>
  );
};
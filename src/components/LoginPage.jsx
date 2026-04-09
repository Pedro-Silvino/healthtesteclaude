import { useState } from 'react';
import { Shield } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { supabase } from '../lib/supabase';

const RecoveryModal = ({ onClose }) => {
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);
  const [sent, setSent] = useState(false);
  const [error, setError] = useState('');

  const handleSend = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    const { error: err } = await supabase.auth.resetPasswordForEmail(email, {
      redirectTo: window.location.origin + '/reset-password',
    });
    if (err) setError('Erro: ' + err.message);
    else setSent(true);
    setLoading(false);
  };

  return (
    <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50 p-6">
      <div className="bg-white rounded-3xl shadow-2xl w-full max-w-md p-8">
        <h2 className="text-xl font-bold text-slate-900 mb-2">Recuperar senha</h2>
        <p className="text-slate-500 text-sm mb-6">Informe seu e-mail e enviaremos um link para redefinir a senha.</p>

        {sent ? (
          <div className="text-center py-4">
            <p className="text-green-600 font-bold">Link enviado! Verifique seu e-mail.</p>
            <button onClick={onClose} className="mt-6 text-sm text-slate-400 hover:text-slate-600 underline">Fechar</button>
          </div>
        ) : (
          <form onSubmit={handleSend} className="space-y-4">
            <input
              required
              type="email"
              placeholder="E-mail cadastrado"
              className="w-full p-4 border rounded-xl bg-slate-50 focus:bg-white transition outline-none focus:ring-2 focus:ring-purple-500"
              value={email}
              onChange={e => setEmail(e.target.value)}
            />
            {error && <p className="text-sm text-red-500">{error}</p>}
            <button
              disabled={loading}
              className="w-full py-4 bg-purple-600 hover:bg-purple-700 text-white font-bold rounded-xl shadow-lg transition-all disabled:opacity-50"
            >
              {loading ? 'Enviando...' : 'Enviar link de recuperação'}
            </button>
            <button
              type="button"
              onClick={onClose}
              className="w-full py-3 text-slate-500 hover:text-slate-700 font-medium transition"
            >
              Cancelar
            </button>
          </form>
        )}
      </div>
    </div>
  );
};

export const LoginPage = () => {
  const [form, setForm] = useState({ email: '', password: '' });
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');
  const [showRecovery, setShowRecovery] = useState(false);
  const navigate = useNavigate();

  const set = (field) => (e) => setForm((prev) => ({ ...prev, [field]: e.target.value }));

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage('');
    const { error } = await supabase.auth.signInWithPassword({
      email: form.email,
      password: form.password,
    });
    if (error) setMessage('Erro: ' + error.message);
    setLoading(false);
  };

  return (
    <>
      {showRecovery && <RecoveryModal onClose={() => setShowRecovery(false)} />}

      <div className="min-h-screen bg-slate-900 flex items-center justify-center p-6 animate-in fade-in">
        <div className="bg-white p-8 rounded-3xl shadow-2xl w-full max-w-md">
          <div className="text-center mb-8">
            <div className="w-16 h-16 bg-purple-600 rounded-2xl mx-auto mb-4 flex items-center justify-center shadow-lg shadow-purple-500/30">
              <Shield className="w-8 h-8 text-white" />
            </div>
            <h1 className="text-2xl font-bold text-slate-900">Acesso Sentinela</h1>
            <p className="text-slate-500 text-sm">Área restrita — faça o diagnóstico para criar sua conta</p>
          </div>

          <form onSubmit={handleLogin} className="space-y-4">
            <input
              required
              type="email"
              placeholder="E-mail Corporativo"
              className="w-full p-4 border rounded-xl bg-slate-50 focus:bg-white transition outline-none focus:ring-2 focus:ring-purple-500"
              value={form.email}
              onChange={set('email')}
            />
            <input
              required
              type="password"
              placeholder="Senha"
              className="w-full p-4 border rounded-xl bg-slate-50 focus:bg-white transition outline-none focus:ring-2 focus:ring-purple-500"
              value={form.password}
              onChange={set('password')}
            />
            {message && <p className="text-sm text-red-500">{message}</p>}
            <button
              disabled={loading}
              className="w-full py-4 bg-purple-600 hover:bg-purple-700 text-white font-bold rounded-xl shadow-lg transition-all disabled:opacity-50"
            >
              {loading ? 'Entrando...' : 'Entrar'}
            </button>
          </form>

          <div className="mt-6 flex flex-col items-center gap-3 text-sm">
            <button
              onClick={() => setShowRecovery(true)}
              className="text-slate-400 hover:text-purple-600 transition"
            >
              Esqueceu a senha?
            </button>
            <button
              onClick={() => navigate('/')}
              className="text-purple-600 font-bold hover:underline"
            >
              Ainda não tem conta? → Fazer diagnóstico gratuito
            </button>
          </div>
        </div>
      </div>
    </>
  );
};
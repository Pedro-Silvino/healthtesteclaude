import React, { useState, useEffect } from 'react';
import { Shield, Users, Activity, AlertTriangle, Search, Database, RefreshCw, XCircle } from 'lucide-react';
import { supabase, isAdmin } from '../../lib/supabase';

export const SilvinoBlizzard = () => {
  const [loading, setLoading] = useState(true);
  const [clients, setClients] = useState([]);
  const [view, setView] = useState('overview'); // overview, incidents
  const [accessDenied, setAccessDenied] = useState(false);
  const [adminEmail, setAdminEmail] = useState('');

  useEffect(() => {
    const checkAccess = async () => {
      const { data: { user } } = await supabase.auth.getUser();
      if (!isAdmin(user)) {
        setAccessDenied(true);
        setLoading(false);
        return;
      }
      setAdminEmail(user.email || '');
      fetchData();
    };
    checkAccess();
  }, []);

  const fetchData = async () => {
    setLoading(true);
    try {
      const { data: profiles, error } = await supabase
        .from('profiles')
        .select('*')
        .order('created_at', { ascending: false });

      if (error) throw error;
      setClients(profiles || []);
    } catch (error) {
      console.error('Erro ao buscar dados:', error.message);
      alert("Erro de permissão RLS. Verifique se você é Admin no banco.");
    } finally {
      setLoading(false);
    }
  };

  if (accessDenied) return (
    <div className="min-h-screen bg-slate-950 flex flex-col items-center justify-center text-white gap-6 p-8">
      <XCircle className="w-16 h-16 text-red-500" />
      <h1 className="text-2xl font-bold">Acesso Negado</h1>
      <p className="text-slate-400 text-center max-w-sm">Você não tem permissão para acessar esta área. Apenas administradores com role=admin podem entrar.</p>
      <button
        onClick={() => window.location.href = '/dashboard'}
        className="px-6 py-3 bg-slate-800 hover:bg-slate-700 text-white rounded-xl font-bold transition"
      >
        Voltar ao Dashboard
      </button>
    </div>
  );

  if (loading) return <div className="min-h-screen bg-slate-950 flex items-center justify-center text-slate-500">Carregando Base de Dados...</div>;

  return (
    <div className="min-h-screen bg-slate-950 font-sans text-slate-200">
      {/* Header Admin */}
      <header className="border-b border-slate-800 p-6 flex justify-between items-center bg-slate-900 sticky top-0 z-10">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-red-900/30 rounded-lg border border-red-900/50">
            <Shield className="w-6 h-6 text-red-500" />
          </div>
          <div>
            <h1 className="font-bold text-lg text-white tracking-widest uppercase">Silvino Blizzard</h1>
            <p className="text-[10px] text-slate-500">
              Master Control Program · <span className="text-green-500">{adminEmail}</span>
            </p>
          </div>
        </div>

        <div className="flex gap-4">
          <button onClick={() => setView('overview')} className={`px-4 py-2 rounded-lg text-sm font-bold transition ${view === 'overview' ? 'bg-slate-800 text-white' : 'text-slate-500 hover:text-white'}`}>
            Clientes
          </button>
          <button onClick={() => setView('incidents')} className={`px-4 py-2 rounded-lg text-sm font-bold transition ${view === 'incidents' ? 'bg-red-900/20 text-red-400 border border-red-900/50' : 'text-slate-500 hover:text-red-400'}`}>
            War Room
          </button>
          <button onClick={fetchData} title="Atualizar dados" className="p-2 hover:bg-slate-800 rounded-lg text-slate-400 transition">
            <RefreshCw className="w-4 h-4" />
          </button>
        </div>
      </header>

      <div className="max-w-7xl mx-auto p-8">

        {/* VIEW: CLIENTES */}
        {view === 'overview' && (
          <div className="grid grid-cols-1 gap-6">
            {/* KPIs Rápidos */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-2">
              <div className="bg-slate-900 p-6 rounded-2xl border border-slate-800">
                <h3 className="text-slate-500 text-xs font-bold uppercase mb-2">Total Leads</h3>
                <p className="text-3xl font-bold text-white">{clients.length}</p>
              </div>
              <div className="bg-slate-900 p-6 rounded-2xl border border-slate-800">
                <h3 className="text-slate-500 text-xs font-bold uppercase mb-2">MRR Potencial</h3>
                <p className="text-3xl font-bold text-green-500">R$ {(clients.length * 297).toLocaleString('pt-BR')}</p>
              </div>
              <div className="bg-slate-900 p-6 rounded-2xl border border-slate-800">
                <h3 className="text-slate-500 text-xs font-bold uppercase mb-2">Conversão</h3>
                <p className="text-3xl font-bold text-purple-500">0%</p>
              </div>
            </div>

            <div className="bg-slate-900 rounded-2xl border border-slate-800 overflow-hidden">
              <table className="w-full text-left text-sm">
                <thead className="bg-slate-950 text-slate-500 font-bold uppercase text-xs">
                  <tr>
                    <th className="p-4">Data Cadastro</th>
                    <th className="p-4">Empresa</th>
                    <th className="p-4">Responsável</th>
                    <th className="p-4">Plano</th>
                    <th className="p-4">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800">
                  {clients.length === 0 ? (
                    <tr><td colSpan="5" className="p-8 text-center text-slate-600">Nenhum cliente no banco de dados ainda.</td></tr>
                  ) : (
                    clients.map(client => (
                      <tr key={client.id} className="hover:bg-slate-800/50 transition">
                        <td className="p-4 text-slate-500 text-xs">{new Date(client.created_at).toLocaleDateString()}</td>
                        <td className="p-4 font-bold text-white">{client.company_name || 'N/A'}</td>
                        <td className="p-4 text-slate-400">
                          {client.full_name}
                          <div className="text-[10px] text-slate-600">{client.email}</div>
                        </td>
                        <td className="p-4">
                          <span className={`px-2 py-1 rounded text-xs font-bold uppercase ${client.plan_type === 'enterprise' ? 'bg-purple-900/30 text-purple-400 border border-purple-800' : 'bg-slate-800 text-slate-400'}`}>
                            {client.plan_type}
                          </span>
                        </td>
                        <td className="p-4"><span className="text-green-500 flex items-center gap-1"><Activity className="w-3 h-3" /> Lead</span></td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* VIEW: WAR ROOM */}
        {view === 'incidents' && (
          <div>
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold text-white flex items-center gap-3">
                <AlertTriangle className="text-red-500" /> Incidentes Globais
              </h2>
              <span className="px-3 py-1 bg-red-500/10 text-red-500 border border-red-500/20 rounded text-xs font-bold">Nível de Ameaça: BAIXO</span>
            </div>

            <div className="p-12 text-center text-slate-600 border border-dashed border-slate-800 rounded-2xl">
              <Shield className="w-12 h-12 mx-auto mb-4 opacity-20" />
              <p>Nenhum incidente ativo detectado na base de clientes.</p>
              <p className="text-xs mt-2">O Motor de Resiliência está ativo.</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
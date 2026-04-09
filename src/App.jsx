import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, useNavigate, useLocation, Navigate } from 'react-router-dom';
import { 
  Shield, LayoutDashboard, Zap, FileText, LogOut, BookOpen, Database, CheckCircle, Lock, Activity, AlertTriangle
} from 'lucide-react';
import { supabase, isAdmin } from './lib/supabase';

// DADOS E HOOKS
import { KNOWLEDGE_BASE } from './data/knowledgeBase';
import { useCompliance, calculateComplianceScore } from './hooks/useCompliance';
import { generateRiskReport } from './utils/pdfGenerator';

// COMPONENTES EXTERNOS
import { SilvinoBlizzard } from './components/admin/SilvinoBlizzard'; 
import { AutomationModal } from './components/AutomationModal';
import { LoginPage } from './components/LoginPage';

// --- 1. COMPONENTES DE PROTEÇÃO DE ROTAS ---

const ProtectedRoute = ({ children, session }) => {
  if (!session) return <Navigate to="/login" />;
  return children;
};

const AdminRoute = ({ children, session }) => {
  if (!session) return <Navigate to="/login" />;
  if (!isAdmin(session.user)) return <Navigate to="/dashboard" />;
  return children;
};

// --- 2. COMPONENTES DO FUNIL DE DIAGNÓSTICO ---

const ProfileSetup = ({ onComplete }) => (
  <div className="min-h-screen bg-slate-900 flex items-center justify-center p-6 animate-in fade-in">
    <div className="max-w-xl w-full text-center">
      <div className="w-20 h-20 bg-purple-600 rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-lg shadow-purple-500/20">
        <Shield className="text-white w-10 h-10" />
      </div>
      <h1 className="text-3xl font-bold text-white mb-2">Diagnóstico de Blindagem</h1>
      <p className="text-slate-400 mb-8">Para calibrar a avaliação normativa, qual o seu perfil?</p>
      <div className="grid gap-4">
        <button onClick={() => onComplete('individual')} className="p-6 bg-slate-800 rounded-2xl border border-slate-700 hover:border-purple-500 hover:shadow-xl transition-all text-left group">
          <h3 className="font-bold text-white text-lg group-hover:text-purple-400">Consultório / Individual</h3>
          <p className="text-sm text-slate-400">Atuo sozinho ou com secretária. Foco em LGPD básica.</p>
        </button>
        <button onClick={() => onComplete('manager')} className="p-6 bg-slate-800 rounded-2xl border border-slate-700 hover:border-purple-500 hover:shadow-xl transition-all text-left group">
          <h3 className="font-bold text-white text-lg group-hover:text-purple-400">Hospital ou Rede</h3>
          <p className="text-sm text-slate-400">Gestão de múltiplas unidades. Foco em ANS 518 e Resiliência.</p>
        </button>
      </div>
    </div>
  </div>
);

const Quiz = ({ currentQIndex, onAnswer }) => {
  const question = KNOWLEDGE_BASE[currentQIndex];
  const progress = ((currentQIndex + 1) / KNOWLEDGE_BASE.length) * 100;
  
  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-6 bg-slate-900 text-white">
       <div className="w-full max-w-2xl bg-slate-800 p-10 rounded-3xl border border-slate-700 shadow-2xl animate-in zoom-in-95">
           <div className="flex justify-between items-center mb-6">
              <span className="text-xs font-bold text-slate-500 uppercase tracking-widest">Questão {currentQIndex + 1}/{KNOWLEDGE_BASE.length}</span>
              <div className="h-1.5 w-32 bg-slate-700 rounded-full overflow-hidden">
                <div className="h-full bg-purple-500 transition-all duration-500" style={{ width: `${progress}%` }} />
              </div>
           </div>
           <span className="px-3 py-1 bg-purple-500/10 text-purple-400 rounded-full text-[10px] font-bold uppercase mb-4 inline-block border border-purple-500/20">{question.category}</span>
           <h2 className="text-2xl font-bold mb-8 leading-tight">{question.question}</h2>
           <div className="space-y-3">
            {question.options.map((opt, idx) => (
              <button key={idx} onClick={() => onAnswer(opt)} className="w-full text-left p-5 rounded-xl border border-slate-700 hover:border-purple-500 hover:bg-slate-700 transition-all font-medium">
                {opt.text}
              </button>
            ))}
           </div>
        </div>
    </div>
  );
};

const RegistrationGate = ({ data, onChange, onSubmit, loading }) => (
  <div className="min-h-screen flex items-center justify-center bg-slate-950 p-6 animate-in fade-in">
    <div className="bg-white p-8 rounded-3xl shadow-2xl max-w-md w-full border border-slate-100">
      <div className="text-center mb-8">
        <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
          <CheckCircle className="text-green-600 w-8 h-8" />
        </div>
        <h2 className="text-2xl font-bold text-slate-900">Auditoria Concluída</h2>
        <p className="text-slate-500 text-sm mt-2">Crie o seu acesso seguro para visualizar o Score de Resiliência e o Plano de Ação.</p>
      </div>
      <form onSubmit={onSubmit} className="space-y-4">
        <input required placeholder="Nome Completo" className="w-full p-4 border rounded-xl bg-slate-50 focus:bg-white outline-none transition" value={data.name} onChange={e => onChange({...data, name: e.target.value})} />
        <input required type="email" placeholder="E-mail Corporativo" className="w-full p-4 border rounded-xl bg-slate-50 focus:bg-white outline-none transition" value={data.email} onChange={e => onChange({...data, email: e.target.value})} />
        <input required type="password" placeholder="Defina uma Senha" className="w-full p-4 border rounded-xl bg-slate-50 focus:bg-white outline-none transition" value={data.password} onChange={e => onChange({...data, password: e.target.value})} />
        <button disabled={loading} className="w-full bg-purple-600 text-white font-bold py-4 rounded-xl shadow-lg hover:bg-purple-700 transition-all disabled:opacity-50">
          {loading ? 'A processar blindagem...' : 'Gerar Meu Dashboard'}
        </button>
      </form>
    </div>
  </div>
);

// --- 3. DASHBOARD (PRODUÇÃO E MONETIZAÇÃO) ---

const DashboardLayout = ({ children, handleLogout }) => {
  const navigate = useNavigate();
  return (
    <div className="min-h-screen bg-slate-50 flex font-sans text-slate-800">
      <aside className="w-64 bg-white border-r border-slate-200 hidden lg:flex flex-col p-6 fixed h-full z-20">
        <div className="flex items-center gap-3 mb-10">
          <div className="w-10 h-10 bg-purple-600 rounded-xl flex items-center justify-center shadow-lg"><Shield className="text-white w-6 h-6" /></div>
          <span className="font-bold text-xl text-slate-800">Sentinela</span>
        </div>
        <nav className="space-y-2 flex-1">
          <button onClick={() => navigate('/dashboard')} className="w-full flex items-center gap-3 px-4 py-3 rounded-xl font-bold bg-purple-50 text-purple-700"><LayoutDashboard className="w-5 h-5" /> Cockpit</button>
          <button className="w-full flex items-center gap-3 px-4 py-3 rounded-xl font-bold text-slate-400 cursor-not-allowed"><Zap className="w-5 h-5" /> Automação Armor</button>
        </nav>
        <div className="pt-4 border-t border-slate-100 space-y-2">
            <button onClick={() => navigate('/silvino-blizzard')} className="w-full flex items-center gap-3 px-4 py-3 text-xs font-bold text-slate-400 hover:text-purple-600 uppercase tracking-widest"><Database className="w-4 h-4" /> Admin</button>
            <button onClick={handleLogout} className="w-full flex items-center gap-3 px-4 py-3 text-xs font-bold text-red-500 hover:bg-red-50 rounded-xl transition"><LogOut className="w-4 h-4" /> Sair</button>
        </div>
      </aside>
      <main className="flex-1 lg:ml-64 bg-slate-50 min-h-screen">{children}</main>
    </div>
  );
};

const Dashboard = ({ session }) => {
  const [profile, setProfile] = useState(null);
  const [auditData, setAuditData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [automationOpen, setAutomationOpen] = useState(false);

  useEffect(() => {
    const loadData = async () => {
      try {
        const { data: dbProfiles } = await supabase
          .from('profiles')
          .select('*')
          .eq('id', session.user.id)
          .limit(1);
        const dbProfile = dbProfiles && dbProfiles.length > 0 ? dbProfiles[0] : null;
        setProfile(dbProfile || { full_name: 'Utilizador', plan_type: 'free' });

        const { data: dbAudits } = await supabase
          .from('audits')
          .select('*')
          .eq('user_id', session.user.id)
          .order('created_at', { ascending: false })
          .limit(1);
        const dbAudit = dbAudits && dbAudits.length > 0 ? dbAudits[0] : null;

        if (dbAudit?.answers) {
          setAuditData(dbAudit.answers);
        } else {
          // Fallback: tenta recuperar do localStorage (auditoria feita antes do login)
          const cached = localStorage.getItem('sentinela-audit-answers');
          if (cached) {
            const parsedAnswers = JSON.parse(cached);
            setAuditData(parsedAnswers);
            // Persiste no banco para não perder na próxima sessão
            const finalScore = calculateComplianceScore(parsedAnswers);
            await supabase.from('audits').insert({
              user_id: session.user.id,
              answers: parsedAnswers,
              score: finalScore,
            });
            localStorage.removeItem('sentinela-audit-answers');
          } else {
            setAuditData({});
          }
        }
      } catch (err) {
        console.error("Erro ao carregar dados:", err);
        setAuditData({});
      } finally {
        setLoading(false);
      }
    };
    loadData();
  }, [session]);

  const { score, tasks } = useCompliance(auditData || {}, ['ALL']);

  // REGRA DE PARETO: Utilizadores Free vêem apenas o 1º Gap. Pagantes vêem tudo.
  const isPaid = profile?.plan_type !== 'free' || profile?.has_purchased_report;
  const visibleTasks = isPaid ? tasks : tasks.slice(0, 1);
  const lockedCount = tasks.length - visibleTasks.length;

  if (loading) return <div className="min-h-screen flex items-center justify-center text-slate-400">A carregar Cockpit de Resiliência...</div>;

  return (
    <DashboardLayout handleLogout={() => supabase.auth.signOut()}>
      <div className="p-8 max-w-6xl mx-auto">
        <AutomationModal isOpen={automationOpen} onClose={() => setAutomationOpen(false)} taskTitle="Blindagem Data Dops" onConfirm={() => alert("Solicitação enviada para o Sr. Silvino.")} />
        
        <header className="mb-12 flex flex-col md:flex-row justify-between items-start md:items-end gap-4">
          <div>
            <h1 className="text-3xl font-bold text-slate-900">Olá, {profile?.full_name}</h1>
            <p className="text-slate-500">Estado de Blindagem: <span className="text-purple-600 font-bold uppercase text-sm tracking-widest">{profile?.plan_type}</span></p>
          </div>
          <div className="flex gap-3">
            {!isPaid && (
               <button className="px-6 py-3 bg-yellow-500 text-slate-900 rounded-xl font-bold shadow-lg animate-pulse hover:bg-yellow-400 transition-all">Liberar {lockedCount} Gaps Críticos (R$ 147)</button>
            )}
            <button onClick={() => generateRiskReport(profile, score, 'Digital', tasks)} className="px-6 py-3 bg-slate-900 text-white rounded-xl font-bold flex items-center gap-2 hover:bg-slate-800 transition-all"><FileText className="w-4 h-4 text-yellow-400" /> Baixar PDF</button>
          </div>
        </header>

        {/* KPIs */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
           <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm">
             <span className="text-4xl font-bold text-slate-900">{score}%</span>
             <p className="text-slate-400 text-xs font-bold uppercase mt-2 tracking-widest">Score de Resiliência</p>
           </div>
           <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm">
             <span className="text-4xl font-bold text-red-500">{tasks.length}</span>
             <p className="text-slate-400 text-xs font-bold uppercase mt-2 tracking-widest">Vulnerabilidades</p>
           </div>
           <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm">
             <span className="text-4xl font-bold text-blue-500">{isPaid ? 'ATIVO' : 'BLOQUEADO'}</span>
             <p className="text-slate-400 text-xs font-bold uppercase mt-2 tracking-widest">Monitoramento 24h</p>
           </div>
        </div>

        {/* LISTA DE TAREFAS (COM GATING) */}
        <div className="space-y-4">
          <h2 className="text-xl font-bold text-slate-800 mb-6">Plano de Ação Corretiva</h2>

          {tasks.length === 0 && Object.keys(auditData).length === 0 ? (
            <div className="bg-white p-8 rounded-2xl border border-slate-200 text-center">
              <AlertTriangle className="w-8 h-8 text-amber-500 mx-auto mb-3" />
              <h3 className="font-bold text-slate-800 mb-2">Nenhum diagnóstico encontrado</h3>
              <p className="text-slate-500 text-sm">
                Complete o diagnóstico na página inicial para ver seus gaps de conformidade.
              </p>
              <button
                onClick={() => window.location.href = '/'}
                className="mt-4 px-6 py-2 bg-purple-600 text-white font-bold rounded-xl hover:bg-purple-500 transition text-sm"
              >
                Fazer diagnóstico agora
              </button>
            </div>
          ) : (
            <>
              {visibleTasks.map(task => (
                <div key={task.id} className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm flex flex-col md:flex-row justify-between items-start md:items-center gap-4 hover:border-purple-200 transition-all group">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">{task.category}</span>
                      <span className="text-[9px] bg-red-100 text-red-600 px-2 py-0.5 rounded font-bold uppercase">{task.risk}</span>
                    </div>
                    <h4 className="font-bold text-slate-800 group-hover:text-purple-700 transition-colors">{task.title}</h4>
                  </div>
                  <button onClick={() => setAutomationOpen(true)} className="px-4 py-2 bg-purple-50 text-purple-700 font-bold rounded-lg hover:bg-purple-600 hover:text-white transition-all text-xs flex items-center gap-2 border border-purple-100"><Zap className="w-4 h-4" /> Automatizar</button>
                </div>
              ))}

              {!isPaid && lockedCount > 0 && (
                <div className="p-16 border-2 border-dashed border-slate-200 rounded-3xl bg-slate-50 text-center relative overflow-hidden">
                  <div className="absolute inset-0 bg-white/40 backdrop-blur-[2px]"></div>
                  <div className="relative z-10">
                    <Lock className="w-12 h-12 text-slate-300 mx-auto mb-4" />
                    <h3 className="text-xl font-bold text-slate-800">Conteúdo Blindado</h3>
                    <p className="text-slate-500 max-w-sm mx-auto mt-2 mb-8 text-sm">Identificamos mais <strong>{lockedCount} falhas críticas</strong> que podem causar multas da LGPD ou perda de dados. Libere o acesso completo agora.</p>
                    <button className="bg-purple-600 text-white px-10 py-4 rounded-xl font-bold shadow-xl hover:bg-purple-500 transform hover:scale-105 transition-all">Fazer Upgrade do Sentinela</button>
                  </div>
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </DashboardLayout>
  );
};

// --- 4. RESET DE SENHA ---

const ResetPassword = () => {
  const [password, setPassword] = useState('');
  const [confirm, setConfirm] = useState('');
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleReset = async (e) => {
    e.preventDefault();
    if (password !== confirm) {
      setError('As senhas não coincidem.');
      return;
    }
    setLoading(true);
    setError('');
    const { error: err } = await supabase.auth.updateUser({ password });
    if (err) {
      setError('Erro: ' + err.message);
    } else {
      setMessage('Senha redefinida com sucesso!');
      setTimeout(() => navigate('/dashboard'), 2000);
    }
    setLoading(false);
  };

  return (
    <div className="min-h-screen bg-slate-900 flex items-center justify-center p-6 animate-in fade-in">
      <div className="bg-white p-8 rounded-3xl shadow-2xl w-full max-w-md">
        <div className="text-center mb-8">
          <div className="w-16 h-16 bg-purple-600 rounded-2xl mx-auto mb-4 flex items-center justify-center shadow-lg shadow-purple-500/30">
            <Shield className="w-8 h-8 text-white" />
          </div>
          <h1 className="text-2xl font-bold text-slate-900">Redefinir Senha</h1>
          <p className="text-slate-500 text-sm">Digite sua nova senha abaixo</p>
        </div>

        {message ? (
          <div className="text-center py-4">
            <p className="text-green-600 font-bold">{message}</p>
            <p className="text-slate-400 text-sm mt-2">Redirecionando...</p>
          </div>
        ) : (
          <form onSubmit={handleReset} className="space-y-4">
            <input
              required
              type="password"
              minLength={6}
              placeholder="Nova senha (mín. 6 caracteres)"
              className="w-full p-4 border rounded-xl bg-slate-50 focus:bg-white transition outline-none focus:ring-2 focus:ring-purple-500"
              value={password}
              onChange={e => setPassword(e.target.value)}
            />
            <input
              required
              type="password"
              minLength={6}
              placeholder="Confirmar nova senha"
              className="w-full p-4 border rounded-xl bg-slate-50 focus:bg-white transition outline-none focus:ring-2 focus:ring-purple-500"
              value={confirm}
              onChange={e => setConfirm(e.target.value)}
            />
            {error && <p className="text-sm text-red-500">{error}</p>}
            <button
              disabled={loading}
              className="w-full py-4 bg-purple-600 hover:bg-purple-700 text-white font-bold rounded-xl shadow-lg transition-all disabled:opacity-50"
            >
              {loading ? 'Redefinindo...' : 'Redefinir senha'}
            </button>
          </form>
        )}
      </div>
    </div>
  );
};

// --- 5. ORQUESTRADOR DE FLUXO ---

const DiagnosticOrchestrator = () => {
  const [step, setStep] = useState('profile');
  const [currentQIndex, setCurrentQIndex] = useState(0);
  const [answers, setAnswers] = useState({});
  const [leadData, setLeadData] = useState({ name: '', email: '', company: '', password: '' });
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem('sentinela-funnel') || 'null');
    if (!saved) return;
    if (saved.step === 'lead-gate' && Object.keys(saved.answers || {}).length < KNOWLEDGE_BASE.length) {
      setStep('quiz');
      setCurrentQIndex(0);
      return;
    }
    if (saved.step) setStep(saved.step);
    if (saved.answers) setAnswers(saved.answers);
    if (saved.currentQIndex !== undefined) setCurrentQIndex(saved.currentQIndex);
  }, []);

  const handleAnswer = (option) => {
    const q = KNOWLEDGE_BASE[currentQIndex];
    setAnswers(prev => ({ ...prev, [q.id]: { value: option.value, task: option.task, risk: option.risk } }));
    if (currentQIndex < KNOWLEDGE_BASE.length - 1) setCurrentQIndex(prev => prev + 1);
    else setStep('register');
  };

  const handleRegister = async (e) => {
    e.preventDefault();
    setLoading(true);

    const password = leadData.password || 'Sentinela@2025';

    const { data: signUpData, error: signUpError } = await supabase.auth.signUp({
      email: leadData.email,
      password,
      options: {
        data: {
          full_name: leadData.name,
          company_name: leadData.company,
          plan_type: 'free',
        },
        emailRedirectTo: `${window.location.origin}/dashboard`,
      },
    });

    if (signUpError && signUpError.message.includes('already registered')) {
      // Usuário já existe — tenta login direto
      const { error: signInError } = await supabase.auth.signInWithPassword({
        email: leadData.email,
        password,
      });
      if (signInError) {
        alert('Conta já existe. Acesse /login para entrar com sua senha.');
        setLoading(false);
        return;
      }
    } else if (signUpError) {
      alert('Erro: ' + signUpError.message);
      setLoading(false);
      return;
    } else {
      // Novo usuário criado — login automático
      await supabase.auth.signInWithPassword({ email: leadData.email, password });

      // Persiste a auditoria no banco
      if (signUpData.user) {
        const finalScore = calculateComplianceScore(answers);
        await supabase.from('audits').insert({
          user_id: signUpData.user.id,
          answers,
          score: finalScore,
        });
      }
    }

    navigate('/dashboard');
    setLoading(false);
  };

  if (step === 'profile') return <ProfileSetup onComplete={(type) => { setLeadData({...leadData, userType: type}); setStep('quiz'); }} />;
  if (step === 'quiz') return <Quiz currentQIndex={currentQIndex} onAnswer={handleAnswer} />;
  if (step === 'register') return <RegistrationGate data={leadData} onChange={setLeadData} onSubmit={handleRegister} loading={loading} />;
  return null;
};

// --- 6. COMPONENTE APP (ROOT) ---

export default function App() {
  const [session, setSession] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Escuta estado da sessão
    supabase.auth.getSession().then(({ data: { session } }) => {
      setSession(session);
      setLoading(false);
    });

    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      setSession(session);
    });

    return () => subscription.unsubscribe();
  }, []);

  if (loading) return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-slate-900 text-white">
      <Shield className="w-12 h-12 text-purple-500 animate-pulse mb-4" />
      <span className="font-bold tracking-widest text-xs uppercase opacity-50">Iniciando Sentinela Data Dops</span>
    </div>
  );

  return (
    <Router>
      <Routes>
        {/* Funil Inicial (Público) */}
        <Route path="/" element={!session ? <DiagnosticOrchestrator /> : <Navigate to="/dashboard" />} />
        <Route path="/login" element={!session ? <LoginPage /> : <Navigate to="/dashboard" />} />
        
        {/* Áreas Protegidas (Cliente) */}
        <Route path="/dashboard" element={
          <ProtectedRoute session={session}>
            <Dashboard session={session} />
          </ProtectedRoute>
        } />
        
        {/* Área de Controle (Admin Pedro) */}
        <Route path="/silvino-blizzard" element={
          <AdminRoute session={session}>
            <SilvinoBlizzard />
          </AdminRoute>
        } />

        {/* Redefinição de senha (público — token vem na URL) */}
        <Route path="/reset-password" element={<ResetPassword />} />

        {/* Fallback */}
        <Route path="*" element={<Navigate to="/" />} />
      </Routes>
    </Router>
  );
}
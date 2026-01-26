import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, useNavigate, useLocation, Navigate } from 'react-router-dom';
import { 
  Shield, ShoppingBag, Users, LogIn, LayoutDashboard, 
  Zap, FileText, LogOut, BookOpen, AlertTriangle, Activity, CheckCircle, Database
} from 'lucide-react';
import { supabase } from './lib/supabase';

// DADOS E HOOKS
import { KNOWLEDGE_BASE } from './data/knowledgeBase';
import { useCompliance } from './hooks/useCompliance';
import { generateRiskReport } from './utils/pdfGenerator';

// COMPONENTES
import { SilvinoBlizzard } from './components/admin/SilvinoBlizzard'; 
import { AutomationModal } from './components/AutomationModal';
import { LoginPage } from './components/LoginPage'; // Garanta que este arquivo existe

// --- 1. COMPONENTES DO FUNIL ---

const ProfileSetup = ({ onComplete }) => (
  <div className="min-h-screen bg-slate-50 flex items-center justify-center p-6 animate-in fade-in">
    <div className="max-w-xl w-full">
      <h1 className="text-3xl font-bold text-slate-900 mb-2 text-center">Diagnóstico de Blindagem</h1>
      <p className="text-slate-500 mb-8 text-center">Para calibrar a avaliação normativa, qual seu perfil?</p>
      <div className="grid gap-4">
        <button onClick={() => onComplete('individual')} className="p-6 bg-white rounded-2xl border border-slate-200 hover:border-purple-500 hover:shadow-md transition-all flex items-center gap-4 text-left group">
          <div className="w-12 h-12 bg-blue-50 text-blue-600 rounded-full flex items-center justify-center font-bold text-xl text-white">CI</div>
          <div><h3 className="font-bold text-slate-800">Consultório Individual</h3><p className="text-sm text-slate-500">Atuo sozinho ou com secretária.</p></div>
        </button>
        <button onClick={() => onComplete('manager')} className="p-6 bg-white rounded-2xl border border-slate-200 hover:border-purple-500 hover:shadow-md transition-all flex items-center gap-4 text-left group">
           <div className="w-12 h-12 bg-purple-50 text-purple-600 rounded-full flex items-center justify-center font-bold text-xl text-white">HP</div>
          <div><h3 className="font-bold text-slate-800">Hospital ou Rede</h3><p className="text-sm text-slate-500">Gestão de múltiplas unidades.</p></div>
        </button>
      </div>
    </div>
  </div>
);

const Quiz = ({ currentQIndex, onAnswer }) => {
  const question = KNOWLEDGE_BASE[currentQIndex];
  const progress = ((currentQIndex + 1) / KNOWLEDGE_BASE.length) * 100;
  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-6 bg-slate-50">
       <div className="w-full max-w-2xl bg-white p-10 rounded-3xl shadow-lg border border-slate-100 animate-in fade-in">
           <div className="flex justify-between items-center mb-6">
              <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">Questão {currentQIndex + 1}/{KNOWLEDGE_BASE.length}</span>
              <span className="text-xs font-bold text-purple-600">{Math.round(progress)}%</span>
           </div>
           <div className="h-2 w-full bg-slate-100 rounded-full overflow-hidden mb-8">
              <div className="h-full bg-purple-600 transition-all duration-500" style={{ width: `${progress}%` }} />
           </div>
           <span className="px-3 py-1 bg-purple-50 text-purple-700 rounded-full text-xs font-bold uppercase mb-4 inline-block">{question.category}</span>
           <h2 className="text-2xl font-bold text-slate-900 mb-8">{question.question}</h2>
           <div className="space-y-3">
            {question.options.map((opt, idx) => (
              <button key={idx} onClick={() => onAnswer(opt)} className="w-full text-left p-4 rounded-xl border border-slate-200 hover:border-purple-500 hover:bg-purple-50 transition-all font-medium text-slate-700">
                {opt.text}
              </button>
            ))}
           </div>
        </div>
    </div>
  );
};

const LeadGate = ({ data, onChange, onSubmit, loading }) => (
  <div className="min-h-screen flex items-center justify-center bg-slate-50 p-6 animate-in fade-in">
      <div className="bg-white p-8 rounded-3xl shadow-xl max-w-md w-full border border-slate-100">
          <div className="text-center mb-8">
            <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4"><CheckCircle className="w-8 h-8 text-green-600" /></div>
            <h2 className="text-2xl font-bold text-slate-800">Auditoria Finalizada</h2>
            <p className="text-slate-500 text-sm mt-2">Informe seu e-mail para processar o relatório de conformidade e criar sua conta segura.</p>
          </div>
          <form onSubmit={onSubmit} className="space-y-4">
            <input required placeholder="Nome Completo" className="w-full p-4 border rounded-xl bg-slate-50 focus:bg-white transition outline-none" value={data.name} onChange={e => onChange({...data, name: e.target.value})} />
            <input required type="email" placeholder="E-mail Corporativo" className="w-full p-4 border rounded-xl bg-slate-50 focus:bg-white transition outline-none" value={data.email} onChange={e => onChange({...data, email: e.target.value})} />
            <input required placeholder="Nome da Clínica" className="w-full p-4 border rounded-xl bg-slate-50 focus:bg-white transition outline-none" value={data.company} onChange={e => onChange({...data, company: e.target.value})} />
            <button disabled={loading} className="w-full bg-purple-600 text-white font-bold py-4 rounded-xl shadow-lg hover:bg-purple-500 transition-all">
                {loading ? 'Gerando Acesso Seguro...' : 'Acessar Relatório'}
            </button>
          </form>
          <p className="text-center text-xs text-slate-400 mt-4">Você receberá um link de acesso no e-mail.</p>
      </div>
  </div>
);

// --- 2. DASHBOARD (PRODUÇÃO) ---

const DashboardLayout = ({ children, handleLogout }) => {
  const navigate = useNavigate();
  const location = useLocation();
  const isActive = (path) => location.pathname === path;

  return (
    <div className="min-h-screen bg-slate-50 flex font-sans text-slate-800">
      <aside className="w-64 bg-white border-r border-slate-200 hidden lg:flex flex-col p-6 fixed h-full z-20">
        <div className="flex items-center gap-3 mb-8">
          <div className="w-10 h-10 bg-purple-600 rounded-xl flex items-center justify-center shadow-lg shadow-purple-200"><Shield className="text-white w-6 h-6" /></div>
          <span className="font-bold text-xl text-slate-800">Sentinela</span>
        </div>
        <nav className="space-y-2 flex-1">
          <div onClick={() => navigate('/dashboard')} className={`flex items-center gap-3 px-4 py-3 rounded-xl font-bold cursor-pointer transition ${isActive('/dashboard') ? 'bg-purple-50 text-purple-700' : 'text-slate-500 hover:bg-slate-50'}`}>
            <LayoutDashboard className="w-5 h-5" /> Cockpit
          </div>
          <div className="flex items-center gap-3 px-4 py-3 rounded-xl font-bold text-purple-600 bg-purple-50/50 border border-purple-100 cursor-pointer hover:bg-purple-100 transition"><Zap className="w-5 h-5" /> <span>Automação Armor</span></div>
        </nav>
        
        <div className="space-y-2 pt-4 border-t border-slate-100">
            <div onClick={() => navigate('/silvino-blizzard')} className="flex items-center gap-3 px-4 py-3 text-xs font-bold text-slate-400 hover:text-purple-600 cursor-pointer uppercase tracking-wider">
                <Database className="w-4 h-4" /> Admin
            </div>
            <button onClick={handleLogout} className="w-full flex items-center gap-3 px-4 py-3 text-xs font-bold text-red-500 hover:bg-red-50 rounded-xl transition"><LogOut className="w-4 h-4" /> Sair</button>
        </div>
      </aside>
      <main className="flex-1 lg:ml-64 bg-slate-50 flex flex-col min-h-screen">
        <div className="flex-1">{children}</div>
      </main>
    </div>
  );
};

const Dashboard = ({ session }) => {
  const [profile, setProfile] = useState(null);
  const [activeTutorial, setActiveTutorial] = useState(null);
  const [automationOpen, setAutomationOpen] = useState(false);
  const [auditData, setAuditData] = useState(null);

  useEffect(() => {
    const initData = async () => {
        // 1. Carrega Perfil
        const { data: dbProfile } = await supabase.from('profiles').select('*').eq('id', session.user.id).single();
        setProfile(dbProfile || { full_name: 'Visitante', company_name: 'Minha Clínica', plan_type: 'free' });

        // 2. Carrega Auditoria do Banco (Se existir)
        const { data: dbAudit } = await supabase.from('audits').select('*').eq('user_id', session.user.id).order('created_at', { ascending: false }).limit(1).single();
        
        if (dbAudit) {
            setAuditData(dbAudit.answers);
        } else {
            // Se não tem no banco, vê se tem no LocalStorage (fluxo de cadastro recente)
            const localState = JSON.parse(localStorage.getItem('sentinela_audit_state') || 'null');
            if (localState && localState.answers) {
                setAuditData(localState.answers);
                // Salva no banco para não perder mais
                await supabase.from('audits').insert({ user_id: session.user.id, answers: localState.answers, risk_level: 'pending' });
                // Limpa local
                localStorage.removeItem('sentinela_audit_state');
            } else {
                setAuditData({}); // Sem dados
            }
        }
    };
    initData();
  }, [session]);

  if (!profile || !auditData) return <div className="p-10 text-slate-500">Carregando dados blindados...</div>;

  // Usa 'ALL' para pegar todas as normativas
  const { score, tasks } = useCompliance(auditData, ['ALL']);

  return (
    <DashboardLayout handleLogout={async () => await supabase.auth.signOut()}>
      <div className="p-8">
        <AutomationModal isOpen={automationOpen} onClose={() => setAutomationOpen(false)} taskTitle="Blindagem Geral" onConfirm={() => alert("Solicitação enviada.")} />
        
        {/* Modal Tutorial */}
        {activeTutorial && (
          <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
            <div className="bg-white p-8 rounded-3xl max-w-lg w-full shadow-2xl">
              <h3 className="text-xl font-bold mb-4 flex items-center gap-2 text-slate-800"><BookOpen className="text-purple-600"/> Guia Técnico</h3>
              <div className="prose prose-sm text-slate-600 mb-6 whitespace-pre-wrap bg-slate-50 p-4 rounded-xl border border-slate-200">{activeTutorial}</div>
              <button onClick={() => setActiveTutorial(null)} className="w-full py-3 bg-slate-900 text-white font-bold rounded-xl">Entendido</button>
            </div>
          </div>
        )}

        <header className="mb-8 flex justify-between items-end">
          <div>
            <h1 className="text-3xl font-bold text-slate-900">Olá, {profile.full_name}</h1>
            <p className="text-slate-500">{profile.company_name} • <span className="uppercase font-bold text-purple-600 text-xs">Plano {profile.plan_type}</span></p>
          </div>
          <button onClick={() => generateRiskReport({ name: profile.full_name, company: profile.company_name, email: session.user.email }, score, 'Prata', tasks)} className="px-6 py-3 bg-slate-900 text-white rounded-xl font-bold shadow-lg hover:bg-slate-800 flex items-center gap-2">
             <FileText className="w-4 h-4 text-yellow-400" /> Baixar Relatório
          </button>
        </header>

        {/* KPIs */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
           <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm"><span className="text-3xl font-bold text-slate-800">{score}%</span><p className="text-slate-500 text-xs font-bold uppercase mt-1">Nível de Conformidade</p></div>
           <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm"><span className="text-3xl font-bold text-red-500">{tasks.length}</span><p className="text-slate-500 text-xs font-bold uppercase mt-1">Gaps Identificados</p></div>
        </div>

        {/* LISTA DE TAREFAS */}
        <div className="space-y-4">
          <h3 className="text-xl font-bold text-slate-900">Gaps Regulatórios</h3>
          {tasks.map(task => {
             const originalQ = KNOWLEDGE_BASE.find(q => q.id === task.originalQId);
             return (
              <div key={task.id} className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm flex justify-between items-center hover:border-purple-200 transition">
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1 flex-wrap">
                    <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">{task.category}</span>
                    <span className="text-[10px] bg-red-100 text-red-600 px-2 py-0.5 rounded font-bold uppercase">{task.risk}</span>
                    {task.frameworks.map(fw => (<span key={fw} className="text-[10px] bg-slate-100 border border-slate-200 text-slate-600 px-2 py-0.5 rounded font-bold">{fw}</span>))}
                  </div>
                  <h4 className="font-bold text-slate-800">{task.title}</h4>
                </div>
                <div className="flex gap-2">
                  <button onClick={() => setActiveTutorial(originalQ.tutorial)} className="px-4 py-2 border border-slate-200 text-slate-600 font-bold rounded-lg hover:bg-slate-50 text-xs flex items-center gap-2"><BookOpen className="w-4 h-4" /> Tutorial</button>
                  {originalQ.canAutomate && (
                    <button onClick={() => setAutomationOpen(true)} className="px-4 py-2 bg-purple-50 text-purple-700 font-bold rounded-lg hover:bg-purple-100 text-xs flex items-center gap-2 border border-purple-100"><Zap className="w-4 h-4" /> Automatizar</button>
                  )}
                </div>
              </div>
             )
          })}
        </div>
      </div>
    </DashboardLayout>
  );
};

// --- ORQUESTRADOR ---

const DiagnosticOrchestrator = () => {
  const [step, setStep] = useState('profile');
  const [currentQIndex, setCurrentQIndex] = useState(0);
  const [answers, setAnswers] = useState({});
  const [leadData, setLeadData] = useState({ name: '', email: '', company: '', userType: 'individual' });
  const [loading, setLoading] = useState(false);

  // Persistência no Quiz para F5
  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem('sentinela_audit_state') || 'null');
    if (saved) {
      setStep(saved.step || 'profile');
      setAnswers(saved.answers || {});
      setLeadData(saved.leadData || {});
      setCurrentQIndex(saved.currentQIndex || 0);
    }
  }, []);

  useEffect(() => {
    localStorage.setItem('sentinela_audit_state', JSON.stringify({ step, answers, leadData, currentQIndex }));
  }, [step, answers, leadData, currentQIndex]);

  const handleAnswer = (option) => {
    const q = KNOWLEDGE_BASE[currentQIndex];
    setAnswers(prev => ({ ...prev, [q.id]: { value: option.value, task: option.task, risk: option.risk } }));
    if (currentQIndex < KNOWLEDGE_BASE.length - 1) setCurrentQIndex(prev => prev + 1);
    else setStep('lead-gate');
  };

  const handleLeadSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    
    // Auth Supabase (Cria user e envia Magic Link)
    const { error } = await supabase.auth.signInWithOtp({
      email: leadData.email,
      options: {
        data: { full_name: leadData.name, company_name: leadData.company, plan_type: 'free' },
        emailRedirectTo: window.location.origin 
      }
    });

    if (error) {
        alert('Erro: ' + error.message);
        setLoading(false);
    } else {
        alert(`Link de acesso enviado para ${leadData.email}!`);
        // Usuário deve ir ao e-mail agora.
    }
  };

  if (step === 'profile') return <ProfileSetup onComplete={(type) => { setLeadData({...leadData, userType: type}); setStep('quiz'); }} />;
  if (step === 'quiz') return <Quiz currentQIndex={currentQIndex} onAnswer={handleAnswer} />;
  if (step === 'lead-gate') return <LeadGate data={leadData} onChange={setLeadData} onSubmit={handleLeadSubmit} loading={loading} />;
  
  return <div>Erro.</div>;
};

// --- APP ROUTER ---
function App() {
  const [session, setSession] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      setSession(session);
      setLoading(false);
    });
    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => setSession(session));
    return () => subscription.unsubscribe();
  }, []);

  if (loading) return <div className="min-h-screen flex items-center justify-center bg-slate-50">Carregando Sentinela...</div>;

  return (
    <Router>
      <Routes>
        <Route path="/" element={!session ? <DiagnosticOrchestrator /> : <Navigate to="/dashboard" />} />
        <Route path="/login" element={!session ? <LoginPage /> : <Navigate to="/dashboard" />} />
        <Route path="/dashboard" element={session ? <Dashboard session={session} /> : <Navigate to="/" />} />
        
        {/* Rota Admin Protegida por Sessão */}
        <Route path="/silvino-blizzard" element={session ? <SilvinoBlizzard /> : <Navigate to="/login" />} />
      </Routes>
    </Router>
  );
}

export default App;
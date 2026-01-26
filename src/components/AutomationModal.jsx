import React, { useState } from 'react';
import { X, Zap, ArrowRight, ShieldCheck, Lock, Activity, FileCheck, AlertTriangle } from 'lucide-react';

export const AutomationModal = ({ isOpen, onClose, taskTitle, onConfirm }) => {
  const [devices, setDevices] = useState(5);
  
  if (!isOpen) return null;

  const manualCost = 2470; // Custo do Especialista
  const automatedCost = devices * 29; // Custo Armor

  return (
    <div className="fixed inset-0 bg-slate-950/80 backdrop-blur-sm z-50 flex items-center justify-center p-4 animate-in fade-in duration-300">
      <div className="bg-white rounded-3xl shadow-2xl w-full max-w-4xl overflow-hidden flex flex-col md:flex-row max-h-[90vh] md:max-h-[800px]">
        
        {/* LADO ESQUERDO: A PROMESSA (EDUCACIONAL) */}
        <div className="flex-1 bg-slate-50 p-8 overflow-y-auto">
          <div className="flex items-center gap-2 mb-6">
            <div className="p-2 bg-purple-100 rounded-lg">
              <Zap className="w-6 h-6 text-purple-600 fill-purple-600" />
            </div>
            <div>
              <h3 className="text-sm font-bold text-purple-700 uppercase tracking-wider">Modo Sentinela</h3>
              <p className="text-xs text-slate-500">Motor de Resiliência Ativo</p>
            </div>
          </div>

          <h2 className="text-2xl font-bold text-slate-900 mb-4 leading-tight">
            Ative a Blindagem Digital: Proteção que trabalha enquanto você opera.
          </h2>
          
          <p className="text-slate-600 text-sm mb-8 leading-relaxed">
            Chega de checklists manuais. Integramos sua clínica ao <strong>Motor de Resiliência Sentinela</strong> para coletar evidências, bloquear ataques e garantir seus logs de conformidade em tempo real.
          </p>

          <div className="space-y-6">
            <h4 className="text-sm font-bold text-slate-800 uppercase border-b border-slate-200 pb-2">O que a Automação faz por você:</h4>
            
            <div className="flex gap-4">
              <div className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center flex-shrink-0">
                <Zap className="w-4 h-4 text-blue-600" />
              </div>
              <div>
                <h5 className="font-bold text-slate-800 text-sm">Implementação Flash</h5>
                <p className="text-xs text-slate-500 mt-1">Proteção ativa em menos de 24 horas em todos os seus terminais via agente silencioso.</p>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="w-8 h-8 rounded-full bg-purple-100 flex items-center justify-center flex-shrink-0">
                <Activity className="w-4 h-4 text-purple-600" />
              </div>
              <div>
                <h5 className="font-bold text-slate-800 text-sm">Auditoria Contínua</h5>
                <p className="text-xs text-slate-500 mt-1">O sistema varre vulnerabilidades e gera logs de conformidade automaticamente.</p>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="w-8 h-8 rounded-full bg-green-100 flex items-center justify-center flex-shrink-0">
                <FileCheck className="w-4 h-4 text-green-600" />
              </div>
              <div>
                <h5 className="font-bold text-slate-800 text-sm">Relatórios Certificados</h5>
                <p className="text-xs text-slate-500 mt-1">Receba semanalmente o status de saúde digital, pronto para prova de boa-fé.</p>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="w-8 h-8 rounded-full bg-orange-100 flex items-center justify-center flex-shrink-0">
                <Lock className="w-4 h-4 text-orange-600" />
              </div>
              <div>
                <h5 className="font-bold text-slate-800 text-sm">Cofre Imutável (Anti-Ransomware)</h5>
                <p className="text-xs text-slate-500 mt-1">Backup de imagem completa que impede a exclusão de dados por hackers.</p>
              </div>
            </div>
          </div>
          
          <div className="mt-8 p-4 bg-slate-100 rounded-xl border border-slate-200">
            <p className="text-xs text-slate-500 italic">
              "É a diferença entre 'tentar estar seguro' e 'provar que está seguro'. Nossa API monitora e registra a integridade dos dados imediatamente."
            </p>
          </div>
        </div>

        {/* LADO DIREITO: O FECHAMENTO (ANCORAGEM E PREÇO) */}
        <div className="w-full md:w-[400px] bg-slate-900 text-white p-8 flex flex-col relative overflow-hidden">
          {/* Efeitos de Fundo */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-purple-600/20 rounded-full blur-3xl -mt-10 -mr-10 pointer-events-none"></div>
          
          <button onClick={onClose} className="absolute top-4 right-4 p-2 hover:bg-white/10 rounded-full transition text-slate-400 hover:text-white">
            <X className="w-5 h-5" />
          </button>

          <div className="relative z-10">
            <h3 className="text-xl font-bold mb-1 flex items-center gap-2">
              🛡️ Plano Armor
            </h3>
            <p className="text-purple-300 text-xs mb-8">Ativar Automação de Defesa</p>

            {/* Comparativo de Preço (Ancoragem) */}
            <div className="space-y-4 mb-8">
              {/* Lado A: Manual */}
              <div className="p-4 rounded-xl bg-white/5 border border-white/10 opacity-60">
                <div className="flex justify-between items-center mb-1">
                  <span className="text-xs font-bold text-slate-400 uppercase">Especialista Externo</span>
                  <span className="text-xs text-red-400 bg-red-400/10 px-2 py-0.5 rounded">Manual</span>
                </div>
                <div className="text-lg font-bold text-slate-300 line-through">
                  ~R$ {manualCost.toLocaleString('pt-BR')},00<span className="text-xs font-normal">/mês</span>
                </div>
                <p className="text-[10px] text-slate-500 mt-1">Custo de horas técnicas e gestão humana.</p>
              </div>

              {/* Lado B: Auto */}
              <div className="p-4 rounded-xl bg-purple-600/20 border-2 border-purple-500 shadow-glow relative">
                <div className="absolute -top-3 left-4 bg-green-500 text-white text-[10px] font-bold px-2 py-0.5 rounded-full shadow-sm">
                  ECONOMIA DE {(100 - (automatedCost/manualCost)*100).toFixed(0)}%
                </div>
                <div className="flex justify-between items-center mb-1 mt-1">
                  <span className="text-xs font-bold text-white uppercase">Sentinela Armor</span>
                  <span className="text-xs text-green-400 bg-green-400/10 px-2 py-0.5 rounded flex items-center gap-1">
                    <Zap className="w-3 h-3" /> Auto
                  </span>
                </div>
                
                {/* Slider */}
                <div className="my-3">
                  <label className="text-[10px] text-purple-200 flex justify-between mb-1">
                    <span>Protegendo {devices} máquinas</span>
                    <span>R$ 29,00/und</span>
                  </label>
                  <input 
                    type="range" 
                    min="1" 
                    max="50" 
                    value={devices} 
                    onChange={e => setDevices(e.target.value)} 
                    className="w-full accent-purple-500 h-1 bg-white/20 rounded-lg appearance-none cursor-pointer"
                  />
                </div>

                <div className="text-3xl font-bold text-white">
                  R$ {automatedCost.toLocaleString('pt-BR')},00<span className="text-sm font-normal text-slate-400">/mês</span>
                </div>
              </div>
            </div>

            {/* CTA */}
            <div className="mt-auto">
              <button 
                onClick={() => onConfirm(devices, automatedCost)}
                className="w-full py-4 bg-purple-600 hover:bg-purple-500 text-white font-bold rounded-xl shadow-[0_0_20px_rgba(147,51,234,0.5)] transition-all flex items-center justify-center gap-2 group border border-purple-400"
              >
                Ativar Blindagem Agora <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </button>
              
              <div className="mt-4 flex items-start gap-2 opacity-60">
                <AlertTriangle className="w-3 h-3 text-yellow-500 mt-0.5" />
                <p className="text-[10px] text-slate-400 leading-tight">
                  A validade jurídica dos logs de automação depende da manutenção ativa da assinatura do Plano Armor.
                </p>
              </div>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};
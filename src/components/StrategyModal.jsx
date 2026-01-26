import React from 'react';
import { X, Users, Zap, Check } from 'lucide-react';

export const StrategyModal = ({ isOpen, onClose, onSelectStrategy }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-slate-900/80 backdrop-blur-md z-50 flex items-center justify-center p-4 animate-in fade-in duration-300">
      <div className="bg-white rounded-3xl shadow-2xl w-full max-w-4xl overflow-hidden flex flex-col md:flex-row h-auto md:h-[600px]">
        
        {/* Lado A: Manual (Dor) */}
        <div className="flex-1 p-8 md:p-12 flex flex-col justify-center border-b md:border-b-0 md:border-r border-surface-200 bg-surface-50 group hover:bg-slate-100 transition-colors cursor-pointer" onClick={() => onSelectStrategy('manual')}>
          <div className="w-16 h-16 bg-slate-200 text-slate-600 rounded-2xl flex items-center justify-center mb-6">
            <Users className="w-8 h-8" />
          </div>
          <h3 className="text-2xl font-bold text-slate-800 mb-2">Modo Consultivo</h3>
          <p className="text-slate-500 mb-6 text-sm leading-relaxed">
            Você recebe o guia técnico e sua equipe interna executa as correções.
          </p>
          <ul className="space-y-3 mb-8">
            <li className="flex items-center gap-2 text-sm text-slate-600"><X className="w-4 h-4 text-red-400" /> Requer equipe de TI sênior</li>
            <li className="flex items-center gap-2 text-sm text-slate-600"><X className="w-4 h-4 text-red-400" /> Gestão de evidências manual</li>
            <li className="flex items-center gap-2 text-sm text-slate-600"><Check className="w-4 h-4 text-green-500" /> Sem custo de assinatura</li>
          </ul>
          <button className="mt-auto py-3 px-6 rounded-xl border-2 border-slate-300 text-slate-600 font-bold hover:border-slate-800 hover:text-slate-800 transition-all">
            Seguir Manualmente
          </button>
        </div>

        {/* Lado B: Automático (Glória) */}
        <div className="flex-1 p-8 md:p-12 flex flex-col justify-center bg-white relative overflow-hidden group hover:bg-purple-50 transition-colors cursor-pointer" onClick={() => onSelectStrategy('automated')}>
           <div className="absolute top-0 right-0 bg-purple-600 text-white text-xs font-bold px-4 py-2 rounded-bl-xl">RECOMENDADO</div>
          <div className="w-16 h-16 bg-purple-100 text-purple-600 rounded-2xl flex items-center justify-center mb-6 shadow-glow">
            <Zap className="w-8 h-8" />
          </div>
          <h3 className="text-2xl font-bold text-slate-800 mb-2">Modo Sentinela (Auto)</h3>
          <p className="text-slate-500 mb-6 text-sm leading-relaxed">
            Ativamos a proteção Data Dops (via Acronis) e resolvemos os gaps automaticamente.
          </p>
          <ul className="space-y-3 mb-8">
            <li className="flex items-center gap-2 text-sm text-slate-600"><Check className="w-4 h-4 text-purple-600" /> Implementação em 24h</li>
            <li className="flex items-center gap-2 text-sm text-slate-600"><Check className="w-4 h-4 text-purple-600" /> Auditoria Contínua</li>
            <li className="flex items-center gap-2 text-sm text-slate-600"><Check className="w-4 h-4 text-purple-600" /> Relatórios Certificados</li>
          </ul>
          <button className="mt-auto py-3 px-6 rounded-xl bg-purple-600 text-white font-bold shadow-lg hover:bg-purple-700 transition-all">
            Ativar Automação
          </button>
        </div>

      </div>
    </div>
  );
};
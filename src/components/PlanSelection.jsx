import React from 'react';
import { Check, Shield, Zap, Lock, Ticket } from 'lucide-react';

export const PlanSelection = ({ userType, hasCoupon, onSelectPlan }) => {
  // Preços Base
  const isHospital = userType === 'manager';
  const basePro = isHospital ? 597 : 297;
  const baseEnt = isHospital ? 997 : 475;

  // Lógica do Desconto (Abate R$ 147 se tiver cupom)
  const discount = 147;
  
  // Preços finais para exibição (apenas visual, lógica financeira real seria no backend)
  const finalPro = hasCoupon ? basePro - discount : basePro;
  const finalEnt = hasCoupon ? baseEnt - discount : baseEnt;

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col items-center justify-center p-6 animate-in fade-in duration-700">
      
      {/* Banner de Desconto Ativo */}
      {hasCoupon && (
        <div className="bg-green-100 border border-green-300 text-green-800 px-6 py-3 rounded-full mb-8 flex items-center gap-2 animate-bounce shadow-sm">
          <Ticket className="w-5 h-5" />
          <span className="font-bold">Desconto de R$ 147,00 aplicado pelo Relatório adquirido!</span>
        </div>
      )}

      <div className="text-center max-w-2xl mb-10">
        <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">Plano de Adequação</h2>
        <p className="text-slate-500 text-lg">
          Escolha como deseja tratar os riscos identificados no seu {isHospital ? 'hospital' : 'consultório'}.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-6xl w-full">
        
        {/* FREE */}
        <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm flex flex-col relative order-3 md:order-1 opacity-80 hover:opacity-100 transition-opacity">
          <h3 className="text-xl font-bold text-slate-800 mb-2">Básico</h3>
          <div className="text-4xl font-bold text-slate-900 mb-6">R$ 0</div>
          <ul className="space-y-4 mb-8 flex-1">
            <li className="flex gap-3 text-sm text-slate-600"><Check className="w-5 h-5 text-green-500" /> Score de Risco Geral</li>
            <li className="flex gap-3 text-sm text-slate-400"><Lock className="w-5 h-5" /> Matriz Detalhada (PDF)</li>
            <li className="flex gap-3 text-sm text-slate-400"><Lock className="w-5 h-5" /> Automação de Segurança</li>
          </ul>
          <button 
            onClick={() => onSelectPlan('free')}
            className="w-full py-3 border-2 border-slate-200 text-slate-500 font-bold rounded-xl hover:bg-slate-50 transition-all"
          >
            Continuar Grátis
          </button>
        </div>

        {/* PRO */}
        <div className="bg-slate-900 p-8 rounded-3xl border border-purple-500 shadow-2xl flex flex-col relative order-1 md:order-2 transform md:-translate-y-4">
          <div className="absolute top-0 right-0 bg-purple-600 text-white text-xs font-bold px-4 py-1 rounded-bl-xl rounded-tr-2xl">RECOMENDADO</div>
          <h3 className="text-xl font-bold text-white mb-2">Profissional</h3>
          
          <div className="mb-6">
            {hasCoupon ? (
              <>
                 <span className="text-slate-400 line-through text-lg">R$ {basePro}</span>
                 <div className="text-4xl font-bold text-white">R$ {finalPro}<span className="text-lg font-normal text-slate-400">/1º mês</span></div>
                 <p className="text-green-400 text-xs font-bold mt-1">Desconto aplicado</p>
              </>
            ) : (
                 <div className="text-4xl font-bold text-white">R$ {basePro}<span className="text-lg font-normal text-slate-400">/mês</span></div>
            )}
          </div>

          <p className="text-purple-300 text-xs mb-6">{isHospital ? 'Para clínicas médias' : 'Para consultórios'}</p>
          
          <ul className="space-y-4 mb-8 flex-1">
            <li className="flex gap-3 text-sm text-slate-300"><Check className="w-5 h-5 text-purple-400" /> <b>Diagnóstico Completo</b></li>
            <li className="flex gap-3 text-sm text-slate-300"><Check className="w-5 h-5 text-purple-400" /> Plano de Ação Liberado</li>
            <li className="flex gap-3 text-sm text-slate-300"><Check className="w-5 h-5 text-purple-400" /> Acesso à Loja e Hub</li>
          </ul>
          <button 
            onClick={() => onSelectPlan('pro')}
            className="w-full py-4 bg-purple-600 text-white font-bold rounded-xl shadow-glow hover:bg-purple-500 transition-all"
          >
            Assinar Profissional
          </button>
        </div>

        {/* ENTERPRISE */}
        <div className="bg-white p-8 rounded-3xl border-2 border-purple-100 shadow-lg flex flex-col relative order-2 md:order-3">
          <h3 className="text-xl font-bold text-slate-800 mb-2">Enterprise</h3>
          
          <div className="mb-6">
            {hasCoupon ? (
              <>
                 <span className="text-slate-400 line-through text-lg">R$ {baseEnt}</span>
                 <div className="text-4xl font-bold text-slate-900">R$ {finalEnt}<span className="text-lg font-normal text-slate-400">/1º mês</span></div>
              </>
            ) : (
                 <div className="text-4xl font-bold text-slate-900">R$ {baseEnt}<span className="text-lg font-normal text-slate-400">/mês</span></div>
            )}
          </div>

           <p className="text-slate-400 text-xs mb-6">Gestão de múltiplas unidades</p>
          
          <ul className="space-y-4 mb-8 flex-1">
            <li className="flex gap-3 text-sm text-slate-600"><Check className="w-5 h-5 text-green-500" /> <b>Tudo do Profissional</b></li>
            <li className="flex gap-3 text-sm text-slate-600"><Check className="w-5 h-5 text-green-500" /> Painel Multitenant</li>
            <li className="flex gap-3 text-sm text-slate-600"><Check className="w-5 h-5 text-green-500" /> DPO as a Service (Horas)</li>
          </ul>
          <button 
            onClick={() => onSelectPlan('enterprise')}
            className="w-full py-3 bg-white border-2 border-purple-600 text-purple-700 font-bold rounded-xl hover:bg-purple-50 transition-all"
          >
            Assinar Enterprise
          </button>
        </div>

      </div>
      <p className="mt-8 text-xs text-slate-400">Pagamento seguro. Cancele quando quiser.</p>
    </div>
  );
};
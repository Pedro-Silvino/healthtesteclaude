import React, { useState, useEffect } from 'react';
import { X, Check, Server, ShieldCheck, Zap } from 'lucide-react';

export const PricingModal = ({ isOpen, onClose, onConfirm, taskTitle }) => {
  const [devices, setDevices] = useState(5);
  const [plan, setPlan] = useState('pro'); // basic, pro, enterprise
  
  if (!isOpen) return null;

  // Lógica de Preço (Exemplo)
  const calculatePrice = () => {
    const basePrice = plan === 'basic' ? 19 : plan === 'pro' ? 29 : 49;
    return devices * basePrice;
  };

  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4 animate-in fade-in duration-200">
      <div className="bg-white rounded-3xl shadow-2xl w-full max-w-lg overflow-hidden flex flex-col max-h-[90vh]">
        
        {/* Header */}
        <div className="p-6 bg-primary-bg border-b border-primary-DEFAULT/10 flex justify-between items-center">
          <div>
            <h3 className="text-xl font-bold text-primary-DEFAULT">Automatizar Proteção</h3>
            <p className="text-xs text-text-muted">Item: {taskTitle}</p>
          </div>
          <button onClick={onClose} className="p-2 hover:bg-white rounded-full transition-colors">
            <X className="w-5 h-5 text-text-muted" />
          </button>
        </div>

        {/* Body */}
        <div className="p-6 overflow-y-auto">
          
          {/* 1. Quantidade */}
          <div className="mb-8">
            <label className="block text-sm font-bold text-text-main mb-2">Quantas máquinas/servidores?</label>
            <div className="flex items-center gap-4">
              <input 
                type="range" min="1" max="100" 
                value={devices} 
                onChange={(e) => setDevices(parseInt(e.target.value))}
                className="w-full accent-primary-DEFAULT"
              />
              <div className="px-4 py-2 bg-surface-50 border border-surface-200 rounded-xl font-bold text-text-main min-w-[3rem] text-center">
                {devices}
              </div>
            </div>
          </div>

          {/* 2. Seleção de Plano */}
          <div className="space-y-3 mb-8">
            <p className="text-sm font-bold text-text-main">Escolha o nível de blindagem:</p>
            
            <button 
              onClick={() => setPlan('basic')}
              className={`w-full p-4 rounded-2xl border-2 text-left flex items-center gap-3 transition-all ${plan === 'basic' ? 'border-primary-DEFAULT bg-primary-bg/20' : 'border-surface-200'}`}
            >
              <div className={`w-5 h-5 rounded-full border-2 ${plan === 'basic' ? 'border-primary-DEFAULT bg-primary-DEFAULT' : 'border-surface-200'}`}></div>
              <div className="flex-1">
                <span className="font-bold text-sm block">Backup Cloud Basic</span>
                <span className="text-xs text-text-muted">Apenas arquivos e pastas.</span>
              </div>
              <span className="font-bold text-text-main">R$ 19/und</span>
            </button>

            <button 
              onClick={() => setPlan('pro')}
              className={`w-full p-4 rounded-2xl border-2 text-left flex items-center gap-3 transition-all ${plan === 'pro' ? 'border-secondary-DEFAULT bg-secondary-bg/20 relative overflow-hidden' : 'border-surface-200'}`}
            >
              <div className={`w-5 h-5 rounded-full border-2 ${plan === 'pro' ? 'border-secondary-DEFAULT bg-secondary-DEFAULT' : 'border-surface-200'}`}></div>
              <div className="flex-1">
                <span className="font-bold text-sm block flex items-center gap-2">
                  Cyber Protect Pro <span className="bg-secondary-DEFAULT text-white text-[10px] px-2 rounded-full">RECOMENDADO</span>
                </span>
                <span className="text-xs text-text-muted">Backup Imagem + Antivírus + Filtro Web.</span>
              </div>
              <span className="font-bold text-text-main">R$ 29/und</span>
            </button>
          </div>

          {/* Resumo */}
          <div className="bg-surface-50 p-4 rounded-2xl border border-surface-200 flex justify-between items-center">
            <div>
              <p className="text-xs text-text-muted font-bold uppercase">Investimento Mensal</p>
              <p className="text-xs text-text-muted">Sem fidelidade.</p>
            </div>
            <div className="text-right">
              <span className="text-3xl font-bold text-primary-DEFAULT">R$ {calculatePrice()}</span>
              <span className="text-sm text-text-muted">/mês</span>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="p-6 border-t border-surface-200 bg-surface-50">
          <button 
            onClick={() => onConfirm({ devices, plan, price: calculatePrice() })}
            className="w-full py-4 bg-primary-DEFAULT hover:bg-primary-light text-white font-bold rounded-xl shadow-glow transition-all flex items-center justify-center gap-2"
          >
            <Zap className="w-5 h-5" />
            Ativar Automação Agora
          </button>
        </div>
      </div>
    </div>
  );
};
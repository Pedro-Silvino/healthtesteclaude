import React from 'react';
import { Users, Zap } from 'lucide-react';

export const MagicToggle = ({ taskId, currentMode, onToggle }) => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mt-4">
      {/* Opção A: Internalizar (Clean Gray) */}
      <button
        onClick={() => onToggle(taskId, 'internal')}
        className={`p-4 rounded-2xl border text-left transition-all duration-300 ${
          currentMode === 'internal'
            ? 'border-primary-DEFAULT bg-primary-bg shadow-sm'
            : 'border-surface-200 bg-white hover:border-gray-300'
        }`}
      >
        <div className="flex items-center gap-2 mb-2">
          <div className={`p-2 rounded-lg ${currentMode === 'internal' ? 'bg-white' : 'bg-gray-100'}`}>
            <Users className={`w-4 h-4 ${currentMode === 'internal' ? 'text-primary-DEFAULT' : 'text-gray-500'}`} />
          </div>
          <span className="font-bold text-sm text-text-main">Internalizar</span>
        </div>
        <p className="text-xs text-text-muted">
          Gestão manual da equipe interna.
        </p>
      </button>

      {/* Opção B: Automatizar (Clean Green/Purple) */}
      <button
        onClick={() => onToggle(taskId, 'automated')}
        className={`p-4 rounded-2xl border text-left transition-all duration-300 relative overflow-hidden ${
          currentMode === 'automated'
            ? 'border-secondary-DEFAULT bg-secondary-bg shadow-sm'
            : 'border-surface-200 bg-white hover:border-secondary-DEFAULT/30'
        }`}
      >
        <div className="flex items-center gap-2 mb-2">
          <div className={`p-2 rounded-lg ${currentMode === 'automated' ? 'bg-white' : 'bg-green-50'}`}>
            <Zap className="w-4 h-4 text-secondary-DEFAULT" />
          </div>
          <span className="font-bold text-sm text-text-main">Automatizar</span>
          {currentMode !== 'automated' && (
            <span className="ml-auto text-[10px] bg-secondary-DEFAULT text-white px-2 py-0.5 rounded-full font-bold shadow-glow">
              AUTO
            </span>
          )}
        </div>
        <p className="text-xs text-text-muted">
          Ativação imediata via API Acronis.
        </p>
      </button>
    </div>
  );
};
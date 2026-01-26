import React from 'react';
import { Shield } from 'lucide-react';

export const Footer = () => (
  <footer className="mt-auto border-t border-slate-200 py-8 bg-white">
    <div className="max-w-7xl mx-auto px-6 text-center">
      <div className="flex items-center justify-center gap-2 mb-4 opacity-60">
        <Shield className="w-5 h-5 text-purple-600" />
        <span className="font-bold text-slate-700">Sentinela Data Dops</span>
      </div>
      <div className="flex justify-center gap-6 text-sm text-slate-500 mb-4">
        <a href="#" className="hover:text-purple-600 transition-colors">Termos de Uso</a>
        <a href="#" className="hover:text-purple-600 transition-colors">Política de Privacidade</a>
        <a href="#" className="hover:text-purple-600 transition-colors">Compliance Médico</a>
      </div>
      <p className="text-xs text-slate-400">
        © {new Date().getFullYear()} PHS Desenvolvimento. Desenvolvido sob normativas ANS 518 e SBIS NGS2.
      </p>
    </div>
  </footer>
);
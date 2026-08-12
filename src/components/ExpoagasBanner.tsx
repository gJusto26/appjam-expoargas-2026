import React from 'react';
import { Sparkles, ArrowRight, Award } from 'lucide-react';

interface ExpoagasBannerProps {
  onStartDemo: () => void;
}

export const ExpoagasBanner: React.FC<ExpoagasBannerProps> = ({ onStartDemo }) => {
  return (
    <div className="bg-gradient-to-r from-[#00523C] via-[#006B4F] to-[#004230] text-white py-2.5 px-4 sm:px-6 shadow-md border-b border-amber-400/30">
      <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <span className="inline-flex items-center gap-1 bg-amber-400 text-emerald-950 font-bold text-[11px] uppercase tracking-wider px-2.5 py-0.5 rounded-full shadow-2xs">
            <Award className="w-3 h-3" /> AppJam Expoagas 2026
          </span>
          <p className="text-xs sm:text-sm font-medium text-emerald-50 hidden sm:inline">
            Demonstração de Navegação Inteligente em Supermercados
          </p>
        </div>

        <button
          onClick={onStartDemo}
          className="bg-amber-400 hover:bg-amber-300 text-emerald-950 font-bold text-xs sm:text-sm py-1.5 px-3.5 rounded-lg shadow-sm transition-all hover:scale-102 flex items-center gap-1.5 cursor-pointer ml-auto sm:ml-0"
        >
          <Sparkles className="w-4 h-4 text-emerald-900 fill-emerald-900" />
          <span>Experimentar Demonstração</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </button>
      </div>
    </div>
  );
};

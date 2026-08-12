import React from 'react';
import { ActiveTab } from '../types';
import { MapPin, ShoppingCart, Search, Sparkles, BarChart2, Tag, Home, Map as MapIcon } from 'lucide-react';

interface HeaderProps {
  activeTab: ActiveTab;
  setActiveTab: (tab: ActiveTab) => void;
  listCount: number;
  onOpenAIPrompt: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  activeTab,
  setActiveTab,
  listCount,
  onOpenAIPrompt,
}) => {
  return (
    <header className="bg-white border-b border-gray-200 sticky top-0 z-40 shadow-2xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-20 gap-4">
          {/* Logo & Store Location Selector */}
          <div className="flex items-center gap-3">
            <button
              onClick={() => setActiveTab('home')}
              className="flex items-center gap-2.5 text-left group"
            >
              <div className="w-10 h-10 rounded-xl bg-[#006B4F] text-white flex items-center justify-center font-black text-xl shadow-md group-hover:scale-105 transition-transform">
                M
              </div>
              <div>
                <span className="font-extrabold text-xl tracking-tight text-gray-900 block leading-none">
                  Market<span className="text-[#006B4F]">Way</span>
                </span>
                <span className="text-[10px] text-gray-500 hidden sm:block mt-0.5 font-medium">
                  Seu caminho mais inteligente
                </span>
              </div>
            </button>

            {/* Store Location Badge */}
            <div className="hidden lg:flex items-center gap-1.5 bg-gray-50 border border-gray-200/80 px-3 py-1.5 rounded-full text-xs text-gray-700">
              <MapPin className="w-3.5 h-3.5 text-[#006B4F]" />
              <span className="font-semibold text-gray-800">Supermercado Modelo</span>
              <span className="text-gray-400">· Filial Centro</span>
            </div>
          </div>

          {/* Desktop Navigation Links */}
          <nav className="hidden md:flex items-center gap-1">
            <button
              onClick={() => setActiveTab('home')}
              className={`px-3.5 py-2 rounded-xl font-medium text-sm transition-all flex items-center gap-1.5 ${
                activeTab === 'home'
                  ? 'bg-emerald-50 text-[#006B4F] font-semibold'
                  : 'text-gray-600 hover:text-gray-900 hover:bg-gray-50'
              }`}
            >
              <Home className="w-4 h-4" />
              Início
            </button>

            <button
              onClick={() => setActiveTab('search')}
              className={`px-3.5 py-2 rounded-xl font-medium text-sm transition-all flex items-center gap-1.5 ${
                activeTab === 'search'
                  ? 'bg-emerald-50 text-[#006B4F] font-semibold'
                  : 'text-gray-600 hover:text-gray-900 hover:bg-gray-50'
              }`}
            >
              <Search className="w-4 h-4" />
              Encontrar Produto
            </button>

            <button
              onClick={() => setActiveTab('list')}
              className={`px-3.5 py-2 rounded-xl font-medium text-sm transition-all flex items-center gap-1.5 relative ${
                activeTab === 'list'
                  ? 'bg-emerald-50 text-[#006B4F] font-semibold'
                  : 'text-gray-600 hover:text-gray-900 hover:bg-gray-50'
              }`}
            >
              <ShoppingCart className="w-4 h-4" />
              Minha Lista
              {listCount > 0 && (
                <span className="ml-1 bg-[#F4B400] text-emerald-950 font-bold text-xs px-2 py-0.5 rounded-full">
                  {listCount}
                </span>
              )}
            </button>

            <button
              onClick={() => setActiveTab('map')}
              className={`px-3.5 py-2 rounded-xl font-medium text-sm transition-all flex items-center gap-1.5 ${
                activeTab === 'map'
                  ? 'bg-emerald-50 text-[#006B4F] font-semibold'
                  : 'text-gray-600 hover:text-gray-900 hover:bg-gray-50'
              }`}
            >
              <MapIcon className="w-4 h-4" />
              Mapa
            </button>

            <button
              onClick={() => setActiveTab('offers')}
              className={`px-3.5 py-2 rounded-xl font-medium text-sm transition-all flex items-center gap-1.5 ${
                activeTab === 'offers'
                  ? 'bg-emerald-50 text-[#006B4F] font-semibold'
                  : 'text-gray-600 hover:text-gray-900 hover:bg-gray-50'
              }`}
            >
              <Tag className="w-4 h-4" />
              Ofertas
            </button>

            <button
              onClick={() => setActiveTab('analytics')}
              className={`px-3.5 py-2 rounded-xl font-medium text-sm transition-all flex items-center gap-1.5 ${
                activeTab === 'analytics'
                  ? 'bg-emerald-50 text-[#006B4F] font-semibold'
                  : 'text-gray-600 hover:text-gray-900 hover:bg-gray-50'
              }`}
            >
              <BarChart2 className="w-4 h-4" />
              Indicadores
            </button>
          </nav>

          {/* Right Header Actions */}
          <div className="flex items-center gap-2">
            <button
              onClick={onOpenAIPrompt}
              className="bg-emerald-50 hover:bg-emerald-100 text-[#006B4F] border border-emerald-200/80 font-semibold text-xs sm:text-sm py-2 px-3 sm:px-4 rounded-xl transition-all flex items-center gap-1.5 shadow-2xs"
            >
              <Sparkles className="w-4 h-4 text-[#006B4F]" />
              <span className="hidden sm:inline">Busca Inteligente</span>
              <span className="sm:hidden">IA</span>
            </button>

            <button
              onClick={() => setActiveTab('list')}
              className="md:hidden relative p-2 text-gray-700 bg-gray-100 rounded-xl hover:bg-gray-200 transition-colors"
              aria-label="Minha Lista de Compras"
            >
              <ShoppingCart className="w-5 h-5 text-gray-800" />
              {listCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-[#F4B400] text-emerald-950 font-extrabold text-[10px] w-4 h-4 rounded-full flex items-center justify-center">
                  {listCount}
                </span>
              )}
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};

import React from 'react';
import { ActiveTab } from '../types';
import { Home, Search, ShoppingCart, Map as MapIcon, Tag, BarChart2 } from 'lucide-react';

interface NavigationProps {
  activeTab: ActiveTab;
  setActiveTab: (tab: ActiveTab) => void;
  listCount: number;
}

export const Navigation: React.FC<NavigationProps> = ({
  activeTab,
  setActiveTab,
  listCount,
}) => {
  return (
    <nav className="md:hidden fixed bottom-0 left-0 right-0 bg-white/95 backdrop-blur-md border-t border-gray-200 z-40 px-2 py-2 shadow-lg">
      <div className="flex items-center justify-around max-w-md mx-auto">
        <button
          onClick={() => setActiveTab('home')}
          className={`flex flex-col items-center justify-center py-1 px-2 rounded-xl transition-colors ${
            activeTab === 'home' ? 'text-[#006B4F] font-bold' : 'text-gray-500'
          }`}
        >
          <Home className="w-5 h-5" />
          <span className="text-[10px] mt-1">Início</span>
        </button>

        <button
          onClick={() => setActiveTab('search')}
          className={`flex flex-col items-center justify-center py-1 px-2 rounded-xl transition-colors ${
            activeTab === 'search' ? 'text-[#006B4F] font-bold' : 'text-gray-500'
          }`}
        >
          <Search className="w-5 h-5" />
          <span className="text-[10px] mt-1">Buscar</span>
        </button>

        <button
          onClick={() => setActiveTab('list')}
          className={`flex flex-col items-center justify-center py-1 px-2 rounded-xl transition-colors relative ${
            activeTab === 'list' ? 'text-[#006B4F] font-bold' : 'text-gray-500'
          }`}
        >
          <ShoppingCart className="w-5 h-5" />
          <span className="text-[10px] mt-1">Lista</span>
          {listCount > 0 && (
            <span className="absolute top-0 right-1 bg-[#F4B400] text-emerald-950 font-extrabold text-[9px] w-4 h-4 rounded-full flex items-center justify-center">
              {listCount}
            </span>
          )}
        </button>

        <button
          onClick={() => setActiveTab('map')}
          className={`flex flex-col items-center justify-center py-1 px-2 rounded-xl transition-colors ${
            activeTab === 'map' ? 'text-[#006B4F] font-bold' : 'text-gray-500'
          }`}
        >
          <MapIcon className="w-5 h-5" />
          <span className="text-[10px] mt-1">Mapa</span>
        </button>

        <button
          onClick={() => setActiveTab('offers')}
          className={`flex flex-col items-center justify-center py-1 px-2 rounded-xl transition-colors ${
            activeTab === 'offers' ? 'text-[#006B4F] font-bold' : 'text-gray-500'
          }`}
        >
          <Tag className="w-5 h-5" />
          <span className="text-[10px] mt-1">Ofertas</span>
        </button>

        <button
          onClick={() => setActiveTab('analytics')}
          className={`flex flex-col items-center justify-center py-1 px-2 rounded-xl transition-colors ${
            activeTab === 'analytics' ? 'text-[#006B4F] font-bold' : 'text-gray-500'
          }`}
        >
          <BarChart2 className="w-5 h-5" />
          <span className="text-[10px] mt-1">Painel</span>
        </button>
      </div>
    </nav>
  );
};

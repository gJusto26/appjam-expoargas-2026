import React, { useState } from 'react';
import { Product, ActiveTab } from '../types';
import { Search, ShoppingBag, Sparkles, MapPin, ArrowRight, ShieldCheck, Zap, Compass, CheckCircle2, ChevronRight, Tag } from 'lucide-react';

interface HomeViewProps {
  products: Product[];
  setActiveTab: (tab: ActiveTab) => void;
  onSearchQuerySubmit: (query: string) => void;
  onSelectCategory: (category: string) => void;
  onStartDemo: () => void;
  onOpenAIPrompt: () => void;
  productsOnList: Product[];
  onAddProductToList: (product: Product) => void;
  onSelectProduct: (product: Product) => void;
}

export const HomeView: React.FC<HomeViewProps> = ({
  products,
  setActiveTab,
  onSearchQuerySubmit,
  onSelectCategory,
  onStartDemo,
  onOpenAIPrompt,
  productsOnList,
  onAddProductToList,
  onSelectProduct,
}) => {
  const [searchInput, setSearchInput] = useState('');

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchInput.trim()) {
      onSearchQuerySubmit(searchInput.trim());
    }
  };

  const featuredOffers = products.filter((p) => p.promotion).slice(0, 3);

  const categories = [
    { name: 'Massas e Grãos', icon: '🌾', aisle: 'Corredor 2' },
    { name: 'Laticínios', icon: '🧀', aisle: 'Corredor 4' },
    { name: 'Bebidas', icon: '☕', aisle: 'Corredor 3' },
    { name: 'Carnes', icon: '🥩', aisle: 'Corredor 5' },
    { name: 'Limpeza', icon: '🧹', aisle: 'Corredor 6' },
    { name: 'Higiene', icon: '🧴', aisle: 'Corredor 7' },
    { name: 'Padaria', icon: '🥖', aisle: 'Corredor 1' },
    { name: 'Hortifruti', icon: '🍎', aisle: 'Corredor 1' },
  ];

  return (
    <div className="space-y-8 pb-12">
      {/* HERO BANNER SECTION */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#006B4F] via-[#00523C] to-[#17211D] rounded-3xl p-6 sm:p-10 text-white shadow-xl">
        <div className="relative z-10 max-w-2xl space-y-5">
          <span className="inline-flex items-center gap-1.5 bg-amber-400/20 text-amber-300 border border-amber-400/40 px-3 py-1 rounded-full text-xs font-semibold backdrop-blur-xs">
            <Compass className="w-3.5 h-3.5" /> GPS Interno de Supermercado
          </span>

          <h1 className="text-3xl sm:text-4xl md:text-5xl font-black tracking-tight leading-tight">
            Encontre seus produtos sem perder tempo.
          </h1>

          <p className="text-emerald-100 text-sm sm:text-base leading-relaxed">
            Pesquise um produto, monte sua lista e receba a rota mais eficiente dentro dos corredores do supermercado.
          </p>

          {/* MAIN HERO SEARCH BAR */}
          <form onSubmit={handleSearchSubmit} className="pt-2">
            <div className="relative flex items-center bg-white rounded-2xl shadow-lg p-2 border border-emerald-900/10 focus-within:ring-2 focus-within:ring-[#F4B400]">
              <Search className="w-5 h-5 text-gray-400 ml-3 shrink-0" />
              <input
                type="text"
                placeholder="Pesquise por Arroz, Leite, Café, Sabão..."
                value={searchInput}
                onChange={(e) => setSearchInput(e.target.value)}
                className="w-full pl-3 pr-4 py-2.5 text-gray-900 placeholder-gray-400 bg-transparent text-sm sm:text-base focus:outline-none"
              />
              <button
                type="submit"
                className="bg-[#006B4F] hover:bg-[#00523C] text-white font-bold px-5 py-2.5 rounded-xl text-sm transition-all shrink-0 flex items-center gap-1.5 cursor-pointer"
              >
                Buscar
              </button>
            </div>
          </form>

          {/* Quick Action Buttons */}
          <div className="pt-2 flex flex-wrap items-center gap-3">
            <button
              onClick={() => setActiveTab('search')}
              className="bg-white/10 hover:bg-white/20 text-white font-medium text-xs sm:text-sm py-2 px-4 rounded-xl backdrop-blur-xs border border-white/20 transition-all flex items-center gap-2 cursor-pointer"
            >
              <Search className="w-4 h-4 text-amber-300" />
              Encontrar Produto
            </button>

            <button
              onClick={() => setActiveTab('list')}
              className="bg-white/10 hover:bg-white/20 text-white font-medium text-xs sm:text-sm py-2 px-4 rounded-xl backdrop-blur-xs border border-white/20 transition-all flex items-center gap-2 cursor-pointer"
            >
              <ShoppingBag className="w-4 h-4 text-amber-300" />
              Criar Lista de Compras
            </button>

            <button
              onClick={onOpenAIPrompt}
              className="bg-amber-400 hover:bg-amber-300 text-emerald-950 font-bold text-xs sm:text-sm py-2 px-4 rounded-xl shadow-sm transition-all flex items-center gap-2 cursor-pointer"
            >
              <Sparkles className="w-4 h-4 text-emerald-900" />
              Busca por Linguagem Natural
            </button>
          </div>
        </div>

        {/* Decorative Grid SVG background */}
        <div className="absolute -right-12 -bottom-12 w-96 h-96 opacity-10 pointer-events-none">
          <svg viewBox="0 0 200 200" className="w-full h-full stroke-current text-white">
            <path d="M 0,20 H 200 M 0,60 H 200 M 0,100 H 200 M 0,140 H 200 M 0,180 H 200" strokeWidth="1" />
            <path d="M 20,0 V 200 M 60,0 V 200 M 100,0 V 200 M 140,0 V 200 M 180,0 V 200" strokeWidth="1" />
          </svg>
        </div>
      </section>

      {/* ACTIVE LIST SUMMARY WIDGET (IF LIST IS NOT EMPTY) */}
      {productsOnList.length > 0 && (
        <section className="bg-amber-50 border border-amber-200 rounded-2xl p-4 sm:p-5 flex flex-wrap items-center justify-between gap-4 shadow-2xs">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-xl bg-[#F4B400] text-emerald-950 flex items-center justify-center font-extrabold text-lg shadow-sm">
              {productsOnList.length}
            </div>
            <div>
              <h3 className="font-bold text-gray-900 text-base">Sua Lista de Compras está pronta!</h3>
              <p className="text-xs text-gray-600">
                {productsOnList.slice(0, 3).map((p) => p.name).join(', ')}
                {productsOnList.length > 3 ? ` e mais ${productsOnList.length - 3} itens.` : ''}
              </p>
            </div>
          </div>

          <button
            onClick={() => setActiveTab('map')}
            className="bg-[#006B4F] hover:bg-[#00523C] text-white font-bold text-sm py-2.5 px-5 rounded-xl shadow-sm transition-all flex items-center gap-2 cursor-pointer"
          >
            <Compass className="w-4 h-4 text-amber-300" />
            Ver Rota Otimizada no Mapa
            <ArrowRight className="w-4 h-4" />
          </button>
        </section>
      )}

      {/* EXPOAGAS DEMO SCENARIO PROMOTION CARD */}
      <section className="bg-white border border-emerald-900/10 rounded-2xl p-5 sm:p-6 shadow-xs flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="space-y-2 max-w-xl">
          <div className="flex items-center gap-2">
            <span className="bg-emerald-100 text-[#006B4F] font-bold text-xs px-2.5 py-0.5 rounded-full border border-emerald-200">
              Caso de Uso AppJam
            </span>
            <span className="text-xs text-gray-500 font-medium">Expoagas 2026 Prova de Conceito</span>
          </div>
          <h2 className="text-lg font-bold text-gray-900">
            Experimente o cenário completo de navegação em segundos
          </h2>
          <p className="text-xs sm:text-sm text-gray-600">
            Carregue automaticamente uma lista de compras típica (Arroz, Leite, Café, Queijo, Sabão) e visualize a rota otimizada calculada em tempo real para os corredores da loja.
          </p>
        </div>

        <button
          onClick={onStartDemo}
          className="w-full md:w-auto bg-[#006B4F] hover:bg-[#00523C] text-white font-bold text-sm py-3 px-6 rounded-xl shadow-md transition-all flex items-center justify-center gap-2 cursor-pointer shrink-0"
        >
          <Zap className="w-4 h-4 text-[#F4B400] fill-[#F4B400]" />
          Carregar Demonstração Expoagas
        </button>
      </section>

      {/* CATEGORIES SHORTCUTS GRID */}
      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-xl font-bold text-gray-900">Navegue por Categorias e Corredores</h2>
            <p className="text-xs text-gray-500">Selecione uma seção para encontrar produtos rapidamente</p>
          </div>
          <button
            onClick={() => setActiveTab('search')}
            className="text-xs font-semibold text-[#006B4F] hover:underline flex items-center gap-1"
          >
            Ver todos <ChevronRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-3">
          {categories.map((cat) => (
            <button
              key={cat.name}
              onClick={() => onSelectCategory(cat.name)}
              className="bg-white border border-gray-200/80 hover:border-[#006B4F] p-3.5 rounded-2xl text-center flex flex-col items-center gap-1.5 transition-all hover:shadow-md group cursor-pointer"
            >
              <span className="text-2xl group-hover:scale-110 transition-transform">{cat.icon}</span>
              <span className="font-semibold text-xs text-gray-800 line-clamp-1">{cat.name}</span>
              <span className="text-[10px] text-gray-500 bg-gray-50 px-2 py-0.5 rounded-md font-medium">
                {cat.aisle}
              </span>
            </button>
          ))}
        </div>
      </section>

      {/* FEATURED RETAIL MEDIA OFFERS */}
      {featuredOffers.length > 0 && (
        <section className="space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="w-7 h-7 rounded-lg bg-[#F4B400] text-emerald-950 flex items-center justify-center font-bold">
                <Tag className="w-4 h-4" />
              </div>
              <div>
                <h2 className="text-xl font-bold text-gray-900">Ofertas de Retail Media</h2>
                <p className="text-xs text-gray-500">Descontos exclusivos em destaque no supermercado</p>
              </div>
            </div>

            <button
              onClick={() => setActiveTab('offers')}
              className="text-xs font-semibold text-[#006B4F] hover:underline flex items-center gap-1"
            >
              Ver todas ofertas <ChevronRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {featuredOffers.map((item) => (
              <div
                key={item.id}
                className="bg-white border border-amber-200/80 rounded-2xl p-4 shadow-2xs hover:shadow-md transition-shadow flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <span className="bg-amber-100 text-amber-900 font-bold text-[10px] px-2 py-0.5 rounded-full">
                      -{item.discountPercentage} OFF
                    </span>
                    <span className="text-xs font-medium text-gray-500">{item.aisle}</span>
                  </div>

                  <h3
                    onClick={() => onSelectProduct(item)}
                    className="font-bold text-gray-900 text-base hover:text-[#006B4F] cursor-pointer line-clamp-1"
                  >
                    {item.name}
                  </h3>
                  <p className="text-xs text-gray-500">{item.brand} · {item.shelf}</p>

                  <div className="mt-3 flex items-baseline gap-2">
                    <span className="text-lg font-black text-[#006B4F]">R$ {item.price.toFixed(2)}</span>
                    {item.oldPrice && (
                      <span className="text-xs text-gray-400 line-through">R$ {item.oldPrice.toFixed(2)}</span>
                    )}
                  </div>
                </div>

                <div className="mt-4 pt-3 border-t border-gray-100 flex items-center gap-2">
                  <button
                    onClick={() => onAddProductToList(item)}
                    className="flex-1 bg-[#006B4F] hover:bg-[#00523C] text-white text-xs font-bold py-2 rounded-xl transition-colors flex items-center justify-center gap-1 cursor-pointer"
                  >
                    <ShoppingBag className="w-3.5 h-3.5" />
                    + Lista
                  </button>
                  <button
                    onClick={() => {
                      onSelectProduct(item);
                      setActiveTab('map');
                    }}
                    className="bg-gray-100 hover:bg-gray-200 text-gray-800 text-xs font-semibold py-2 px-3 rounded-xl transition-colors cursor-pointer"
                  >
                    Ver Mapa
                  </button>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* HOW IT WORKS EDUCATIONAL EXPLANATION CARD */}
      <section className="bg-white border border-gray-200/80 rounded-3xl p-6 sm:p-8 space-y-6 shadow-2xs">
        <div className="text-center max-w-xl mx-auto space-y-1">
          <h2 className="text-xl sm:text-2xl font-bold text-gray-900">Como o MarketWay Funciona</h2>
          <p className="text-xs sm:text-sm text-gray-500">Navegação inteligente sem complicações em 3 passos simples</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-[#F7F9F8] p-5 rounded-2xl border border-gray-200/60 space-y-3">
            <div className="w-10 h-10 rounded-xl bg-emerald-100 text-[#006B4F] font-bold text-base flex items-center justify-center">
              1
            </div>
            <h3 className="font-bold text-gray-900 text-base">Monte sua Lista ou Busque</h3>
            <p className="text-xs text-gray-600 leading-relaxed">
              Pesquise itens individuais ou descreva em linguagem natural o que deseja (ex: "ingredientes para churrasco").
            </p>
          </div>

          <div className="bg-[#F7F9F8] p-5 rounded-2xl border border-gray-200/60 space-y-3">
            <div className="w-10 h-10 rounded-xl bg-amber-100 text-amber-900 font-bold text-base flex items-center justify-center">
              2
            </div>
            <h3 className="font-bold text-gray-900 text-base">Rota Inteligente Otimizada</h3>
            <p className="text-xs text-gray-600 leading-relaxed">
              O sistema calcula o menor trajeto entre os corredores, evitando voltas desnecessárias e perda de tempo.
            </p>
          </div>

          <div className="bg-[#F7F9F8] p-5 rounded-2xl border border-gray-200/60 space-y-3">
            <div className="w-10 h-10 rounded-xl bg-sky-100 text-sky-900 font-bold text-base flex items-center justify-center">
              3
            </div>
            <h3 className="font-bold text-gray-900 text-base">Navegue até os Caixas</h3>
            <p className="text-xs text-gray-600 leading-relaxed">
              Siga as instruções passo a passo, marque os itens conforme os pega nas prateleiras e finalize direto no caixa.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
};

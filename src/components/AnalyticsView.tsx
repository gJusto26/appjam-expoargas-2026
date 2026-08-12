import React from 'react';
import { BarChart2, TrendingUp, Clock, Search, Layers, ShieldAlert, Award } from 'lucide-react';

export const AnalyticsView: React.FC = () => {
  const topSearchedProducts = [
    { name: 'Arroz 5kg', count: 1420, category: 'Massas e Grãos', aisle: 'Corredor 2' },
    { name: 'Leite Integral 1L', count: 1280, category: 'Laticínios', aisle: 'Corredor 4' },
    { name: 'Café 500g', count: 990, category: 'Bebidas', aisle: 'Corredor 3' },
    { name: 'Queijo Mussarela', count: 850, category: 'Laticínios', aisle: 'Corredor 4' },
    { name: 'Sabão em Pó', count: 760, category: 'Limpeza', aisle: 'Corredor 6' },
  ];

  const categoryShare = [
    { name: 'Massas e Grãos', percentage: 28, color: 'bg-[#006B4F]' },
    { name: 'Laticínios', percentage: 24, color: 'bg-purple-600' },
    { name: 'Bebidas & Matinais', percentage: 20, color: 'bg-sky-500' },
    { name: 'Carnes & Açougue', percentage: 15, color: 'bg-red-500' },
    { name: 'Limpeza e Higiene', percentage: 13, color: 'bg-emerald-500' },
  ];

  const aisleCongestion = [
    { name: 'Corredor 2 (Grãos & Massas)', status: 'Alta Frequência', traffic: 88, color: 'bg-red-500' },
    { name: 'Corredor 4 (Laticínios)', status: 'Média-Alta', traffic: 72, color: 'bg-amber-500' },
    { name: 'Corredor 3 (Bebidas)', status: 'Frequência Regular', traffic: 54, color: 'bg-emerald-500' },
    { name: 'Corredor 6 (Limpeza)', status: 'Fluxo Livre', traffic: 32, color: 'bg-sky-500' },
  ];

  return (
    <div className="space-y-6 pb-12">
      {/* Header */}
      <div className="bg-gradient-to-r from-slate-900 via-gray-900 to-[#004230] text-white rounded-3xl p-6 sm:p-8 shadow-md">
        <div className="space-y-2 max-w-2xl">
          <span className="bg-[#F4B400] text-emerald-950 font-bold text-[11px] uppercase tracking-wider px-3 py-1 rounded-full inline-flex items-center gap-1">
            <Award className="w-3.5 h-3.5" /> Painel Analytics do Varejo
          </span>
          <h1 className="text-2xl sm:text-3xl font-black tracking-tight">
            Indicadores de Desempenho e Comportamento
          </h1>
          <p className="text-xs sm:text-sm text-gray-300">
            Métricas estratégicas do supermercado para otimização do layout, prevenção de gargalos e Retail Media.
          </p>
        </div>
      </div>

      {/* Metric Cards Top Row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white border border-gray-200/80 rounded-2xl p-5 shadow-2xs space-y-2">
          <div className="flex items-center justify-between text-gray-500 text-xs">
            <span>Redução Tempo de Busca</span>
            <Clock className="w-4 h-4 text-[#006B4F]" />
          </div>
          <p className="text-3xl font-black text-[#006B4F]">-64%</p>
          <p className="text-[11px] text-gray-500">De 12 min para ~4 min por compra</p>
        </div>

        <div className="bg-white border border-gray-200/80 rounded-2xl p-5 shadow-2xs space-y-2">
          <div className="flex items-center justify-between text-gray-500 text-xs">
            <span>Listas Otimizadas Criadas</span>
            <Layers className="w-4 h-4 text-amber-500" />
          </div>
          <p className="text-3xl font-black text-gray-900">3.420</p>
          <p className="text-[11px] text-gray-500">Listas processadas neste mês</p>
        </div>

        <div className="bg-white border border-gray-200/80 rounded-2xl p-5 shadow-2xs space-y-2">
          <div className="flex items-center justify-between text-gray-500 text-xs">
            <span>Precisão de Navegação</span>
            <TrendingUp className="w-4 h-4 text-emerald-600" />
          </div>
          <p className="text-3xl font-black text-gray-900">98.2%</p>
          <p className="text-[11px] text-gray-500">Sucesso na localização na 1ª tentativa</p>
        </div>

        <div className="bg-white border border-gray-200/80 rounded-2xl p-5 shadow-2xs space-y-2">
          <div className="flex items-center justify-between text-gray-500 text-xs">
            <span>Conversão de Ofertas</span>
            <BarChart2 className="w-4 h-4 text-sky-600" />
          </div>
          <p className="text-3xl font-black text-gray-900">31.5%</p>
          <p className="text-[11px] text-gray-500">Adição de itens da Retail Media</p>
        </div>
      </div>

      {/* Main Charts & Tables */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Top Searched Products Table */}
        <div className="bg-white border border-gray-200/80 rounded-3xl p-6 space-y-4 shadow-2xs">
          <div className="flex items-center justify-between">
            <h3 className="font-bold text-gray-900 text-base flex items-center gap-2">
              <Search className="w-4 h-4 text-[#006B4F]" /> Produtos Mais Buscados no App
            </h3>
            <span className="text-[10px] text-gray-400 font-semibold">Top 5</span>
          </div>

          <div className="space-y-3">
            {topSearchedProducts.map((p, idx) => (
              <div
                key={p.name}
                className="flex items-center justify-between p-3 rounded-xl bg-gray-50 border border-gray-100 text-xs"
              >
                <div className="flex items-center gap-3">
                  <span className="w-6 h-6 rounded-lg bg-[#006B4F] text-white font-bold text-xs flex items-center justify-center">
                    {idx + 1}
                  </span>
                  <div>
                    <p className="font-bold text-gray-900">{p.name}</p>
                    <p className="text-[10px] text-gray-500">{p.category} · {p.aisle}</p>
                  </div>
                </div>
                <span className="font-black text-gray-800 bg-white px-2.5 py-1 rounded-lg border border-gray-200">
                  {p.count} buscas
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Category Share Progress */}
        <div className="bg-white border border-gray-200/80 rounded-3xl p-6 space-y-4 shadow-2xs">
          <h3 className="font-bold text-gray-900 text-base flex items-center gap-2">
            <Layers className="w-4 h-4 text-[#F4B400]" /> Distribuição de Buscas por Categoria
          </h3>

          <div className="space-y-4 pt-1">
            {categoryShare.map((cat) => (
              <div key={cat.name} className="space-y-1.5">
                <div className="flex items-center justify-between text-xs font-semibold text-gray-700">
                  <span>{cat.name}</span>
                  <span className="text-gray-900 font-bold">{cat.percentage}%</span>
                </div>
                <div className="w-full bg-gray-100 h-2.5 rounded-full overflow-hidden">
                  <div
                    className={`${cat.color} h-full rounded-full transition-all duration-500`}
                    style={{ width: `${cat.percentage}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Heatmap / Aisle Flow Index */}
      <div className="bg-white border border-gray-200/80 rounded-3xl p-6 space-y-4 shadow-2xs">
        <h3 className="font-bold text-gray-900 text-base flex items-center gap-2">
          <ShieldAlert className="w-4 h-4 text-amber-500" /> Fluxo e Ocupação dos Corredores (Heatmap)
        </h3>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 pt-2">
          {aisleCongestion.map((aisle) => (
            <div key={aisle.name} className="p-4 rounded-2xl bg-gray-50 border border-gray-200 space-y-2">
              <span className="text-xs font-bold text-gray-800">{aisle.name}</span>
              <div className="flex items-center justify-between text-xs pt-1">
                <span className="text-gray-500">Densidade:</span>
                <span className="font-extrabold text-gray-900">{aisle.status}</span>
              </div>
              <div className="w-full bg-gray-200 h-2 rounded-full overflow-hidden">
                <div
                  className={`${aisle.color} h-full rounded-full`}
                  style={{ width: `${aisle.traffic}%` }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

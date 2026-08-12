import React, { useState } from 'react';
import { ShoppingListItem, Product } from '../types';
import { Trash2, Plus, Minus, Check, MapPin, Navigation, Sparkles, ShoppingBag, ArrowRight, RotateCcw } from 'lucide-react';
import { calculateOptimizedRoute } from '../utils/routeOptimizer';

interface ShoppingListViewProps {
  listItems: ShoppingListItem[];
  onUpdateQuantity: (productId: number, delta: number) => void;
  onRemoveItem: (productId: number) => void;
  onToggleItemCompleted: (productId: number) => void;
  onClearList: () => void;
  onGenerateRoute: () => void;
  onStartStepNavigation: () => void;
  onLoadPresetList: () => void;
  onOpenSearch: () => void;
}

export const ShoppingListView: React.FC<ShoppingListViewProps> = ({
  listItems,
  onUpdateQuantity,
  onRemoveItem,
  onToggleItemCompleted,
  onClearList,
  onGenerateRoute,
  onStartStepNavigation,
  onLoadPresetList,
  onOpenSearch,
}) => {
  const [sortBy, setSortBy] = useState<'route' | 'name' | 'price'>('route');

  const productsOnList = listItems.map((item) => item.product);
  const routeSummary = calculateOptimizedRoute(productsOnList);

  const totalEstimatedPrice = listItems.reduce(
    (sum, item) => sum + item.product.price * item.quantity,
    0
  );

  const completedCount = listItems.filter((i) => i.completed).length;

  // Sorting
  const sortedItems = [...listItems].sort((a, b) => {
    if (sortBy === 'route') {
      const idxA = routeSummary.sortedProducts.findIndex((p) => p.id === a.product.id);
      const idxB = routeSummary.sortedProducts.findIndex((p) => p.id === b.product.id);
      return idxA - idxB;
    }
    if (sortBy === 'name') {
      return a.product.name.localeCompare(b.product.name);
    }
    return b.product.price - a.product.price;
  });

  return (
    <div className="space-y-6 pb-12">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-black text-gray-900 tracking-tight">Minha Lista de Compras</h1>
          <p className="text-xs sm:text-sm text-gray-500">
            {listItems.length} {listItems.length === 1 ? 'item' : 'itens'} na lista · {completedCount} pegos
          </p>
        </div>

        <div className="flex items-center gap-2">
          {listItems.length > 0 && (
            <button
              onClick={onClearList}
              className="text-xs font-semibold text-red-600 hover:text-red-800 hover:bg-red-50 py-2 px-3 rounded-xl border border-red-200 transition-colors flex items-center gap-1 cursor-pointer"
            >
              <Trash2 className="w-3.5 h-3.5" />
              Limpar Lista
            </button>
          )}

          <button
            onClick={onLoadPresetList}
            className="bg-amber-100 hover:bg-amber-200 text-amber-900 font-bold text-xs py-2 px-3 rounded-xl border border-amber-300 transition-colors flex items-center gap-1 cursor-pointer"
          >
            <Sparkles className="w-3.5 h-3.5 text-amber-800" />
            Preset Expoagas 2026
          </button>
        </div>
      </div>

      {listItems.length > 0 ? (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Main List Column */}
          <div className="lg:col-span-2 space-y-4">
            {/* Sort controls bar */}
            <div className="bg-white p-3 rounded-2xl border border-gray-200/80 flex items-center justify-between text-xs text-gray-600">
              <span className="font-semibold text-gray-700">Ordenar por:</span>
              <div className="flex items-center gap-1">
                <button
                  onClick={() => setSortBy('route')}
                  className={`py-1 px-3 rounded-xl font-bold transition-colors cursor-pointer ${
                    sortBy === 'route' ? 'bg-[#006B4F] text-white' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  📍 Ordem do Percurso
                </button>
                <button
                  onClick={() => setSortBy('name')}
                  className={`py-1 px-3 rounded-xl font-bold transition-colors cursor-pointer ${
                    sortBy === 'name' ? 'bg-[#006B4F] text-white' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  Nome
                </button>
              </div>
            </div>

            {/* List items */}
            <div className="space-y-3">
              {sortedItems.map((item, index) => {
                const itemTotal = item.product.price * item.quantity;

                return (
                  <div
                    key={item.product.id}
                    className={`bg-white rounded-2xl p-4 border transition-all flex flex-col sm:flex-row sm:items-center justify-between gap-3 ${
                      item.completed
                        ? 'border-emerald-200 bg-emerald-50/30 opacity-75'
                        : 'border-gray-200/80 shadow-2xs hover:shadow-xs'
                    }`}
                  >
                    <div className="flex items-start gap-3">
                      {/* Checkbox button */}
                      <button
                        onClick={() => onToggleItemCompleted(item.product.id)}
                        className={`w-6 h-6 rounded-lg border flex items-center justify-center shrink-0 transition-colors mt-0.5 cursor-pointer ${
                          item.completed
                            ? 'bg-[#2E8B57] border-[#2E8B57] text-white'
                            : 'border-gray-300 hover:border-[#006B4F] text-transparent'
                        }`}
                        aria-label={item.completed ? 'Desmarcar produto' : 'Marcar produto como pego'}
                      >
                        <Check className="w-4 h-4 stroke-[3]" />
                      </button>

                      <div>
                        <div className="flex items-center gap-2">
                          <span className="bg-emerald-50 text-[#006B4F] font-bold text-[10px] px-2 py-0.5 rounded-md uppercase border border-emerald-200">
                            #{index + 1} · {item.product.aisle}
                          </span>
                          <span className="text-[11px] font-medium text-gray-500">
                            {item.product.section} · {item.product.shelf}
                          </span>
                        </div>

                        <h3
                          className={`font-bold text-base mt-1 ${
                            item.completed ? 'line-through text-gray-400' : 'text-gray-900'
                          }`}
                        >
                          {item.product.name}
                        </h3>
                        <p className="text-xs text-gray-500">{item.product.brand}</p>
                      </div>
                    </div>

                    {/* Quantity & Price Controls */}
                    <div className="flex items-center justify-between sm:justify-end gap-4 pt-2 sm:pt-0 border-t sm:border-0 border-gray-100">
                      <div className="flex items-center border border-gray-200 rounded-xl bg-gray-50 p-1">
                        <button
                          onClick={() => onUpdateQuantity(item.product.id, -1)}
                          className="w-7 h-7 rounded-lg bg-white hover:bg-gray-200 text-gray-700 flex items-center justify-center font-bold text-xs shadow-2xs cursor-pointer"
                          aria-label="Diminuir quantidade"
                        >
                          <Minus className="w-3.5 h-3.5" />
                        </button>
                        <span className="w-8 text-center font-bold text-xs text-gray-800">
                          {item.quantity}
                        </span>
                        <button
                          onClick={() => onUpdateQuantity(item.product.id, 1)}
                          className="w-7 h-7 rounded-lg bg-white hover:bg-gray-200 text-gray-700 flex items-center justify-center font-bold text-xs shadow-2xs cursor-pointer"
                          aria-label="Aumentar quantidade"
                        >
                          <Plus className="w-3.5 h-3.5" />
                        </button>
                      </div>

                      <div className="text-right min-w-[80px]">
                        <span className="block font-black text-sm text-[#006B4F]">
                          R$ {itemTotal.toFixed(2)}
                        </span>
                        <span className="text-[10px] text-gray-400">
                          (R$ {item.product.price.toFixed(2)} un)
                        </span>
                      </div>

                      <button
                        onClick={() => onRemoveItem(item.product.id)}
                        className="text-gray-400 hover:text-red-600 p-1.5 rounded-lg transition-colors cursor-pointer ml-1"
                        title="Remover produto"
                        aria-label="Remover produto"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>

            <button
              onClick={onOpenSearch}
              className="w-full py-3 border-2 border-dashed border-gray-300 hover:border-[#006B4F] text-gray-600 hover:text-[#006B4F] font-bold text-sm rounded-2xl transition-colors flex items-center justify-center gap-2 cursor-pointer"
            >
              <Plus className="w-4 h-4" />
              Adicionar Mais Produtos à Lista
            </button>
          </div>

          {/* Route Summary & Checkout Side Card */}
          <div className="space-y-4">
            <div className="bg-white border border-gray-200/80 rounded-3xl p-5 shadow-xs space-y-5 sticky top-24">
              <div className="border-b border-gray-100 pb-4">
                <span className="bg-emerald-50 text-[#006B4F] font-bold text-[10px] uppercase tracking-wider px-2.5 py-1 rounded-full border border-emerald-200">
                  Resumo da Rota Inteligente
                </span>
                <h3 className="text-lg font-bold text-gray-900 mt-2">Sua Compra Otimizada</h3>
              </div>

              <div className="space-y-3 text-xs">
                <div className="flex justify-between py-1 border-b border-gray-50">
                  <span className="text-gray-500">Total de produtos:</span>
                  <span className="font-bold text-gray-900">{listItems.length} itens</span>
                </div>
                <div className="flex justify-between py-1 border-b border-gray-50">
                  <span className="text-gray-500">Distância aproximada:</span>
                  <span className="font-bold text-gray-900">{routeSummary.totalDistanceMeters} metros</span>
                </div>
                <div className="flex justify-between py-1 border-b border-gray-50">
                  <span className="text-gray-500">Tempo estimado de percurso:</span>
                  <span className="font-bold text-gray-900">~{routeSummary.estimatedTimeMinutes} minutos</span>
                </div>
                <div className="flex justify-between py-2 text-sm pt-2">
                  <span className="font-bold text-gray-800">Total Estimado:</span>
                  <span className="font-black text-xl text-[#006B4F]">
                    R$ {totalEstimatedPrice.toFixed(2)}
                  </span>
                </div>
              </div>

              <div className="space-y-2 pt-2">
                <button
                  onClick={onStartStepNavigation}
                  className="w-full bg-[#006B4F] hover:bg-[#00523C] text-white font-bold text-sm py-3 px-4 rounded-xl shadow-md transition-all flex items-center justify-center gap-2 cursor-pointer"
                >
                  <Navigation className="w-4 h-4 text-amber-300" />
                  Iniciar Navegação Guiada
                </button>

                <button
                  onClick={onGenerateRoute}
                  className="w-full bg-amber-400 hover:bg-amber-300 text-emerald-950 font-bold text-sm py-2.5 px-4 rounded-xl transition-all flex items-center justify-center gap-2 cursor-pointer"
                >
                  <MapPin className="w-4 h-4" />
                  Ver Rota Otimizada no Mapa
                </button>
              </div>

              <div className="bg-emerald-50/50 p-3 rounded-2xl border border-emerald-100 text-[11px] text-emerald-900 leading-snug">
                💡 <strong>Dica MarketWay:</strong> A rota é organizada para você visitar os corredores na sequência perfeita, sem ter que voltar no mesmo lugar.
              </div>
            </div>
          </div>
        </div>
      ) : (
        /* Empty State */
        <div className="bg-white border border-gray-200/80 rounded-3xl p-10 text-center max-w-lg mx-auto space-y-4 shadow-2xs">
          <div className="w-16 h-16 bg-amber-100 text-amber-900 rounded-full flex items-center justify-center mx-auto text-2xl font-bold">
            <ShoppingBag className="w-8 h-8 text-[#006B4F]" />
          </div>
          <h3 className="text-xl font-bold text-gray-900">Sua lista de compras está vazia</h3>
          <p className="text-xs text-gray-500 leading-relaxed">
            Adicione produtos pesquisando ou experimente o preset pronto de demonstração para a AppJam Expoagas 2026.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
            <button
              onClick={onOpenSearch}
              className="w-full sm:w-auto bg-[#006B4F] hover:bg-[#00523C] text-white font-bold text-xs sm:text-sm py-2.5 px-5 rounded-xl shadow-xs transition-all flex items-center justify-center gap-2 cursor-pointer"
            >
              <Plus className="w-4 h-4" />
              Adicionar Produtos
            </button>

            <button
              onClick={onLoadPresetList}
              className="w-full sm:w-auto bg-amber-400 hover:bg-amber-300 text-emerald-950 font-bold text-xs sm:text-sm py-2.5 px-5 rounded-xl transition-all flex items-center justify-center gap-2 cursor-pointer"
            >
              <Sparkles className="w-4 h-4 text-emerald-900" />
              Carregar Preset Expoagas
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

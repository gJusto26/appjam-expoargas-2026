import React from 'react';
import { Product } from '../types';
import { Tag, ShoppingBag, MapPin, Sparkles, Percent } from 'lucide-react';

interface OffersViewProps {
  products: Product[];
  onAddProductToList: (product: Product) => void;
  onViewProductOnMap: (product: Product) => void;
  productsOnList: Product[];
}

export const OffersView: React.FC<OffersViewProps> = ({
  products,
  onAddProductToList,
  onViewProductOnMap,
  productsOnList,
}) => {
  const promotionalProducts = products.filter((p) => p.promotion || p.oldPrice);

  return (
    <div className="space-y-6 pb-12">
      {/* Header */}
      <div className="bg-gradient-to-r from-amber-500 via-[#F4B400] to-amber-600 rounded-3xl p-6 sm:p-8 text-emerald-950 shadow-md flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="space-y-2 max-w-xl">
          <span className="bg-emerald-950 text-amber-300 font-extrabold text-[11px] uppercase tracking-wider px-3 py-1 rounded-full inline-flex items-center gap-1">
            <Percent className="w-3.5 h-3.5" /> Retail Media & Ofertas do Dia
          </span>
          <h1 className="text-2xl sm:text-3xl font-black leading-tight">
            Economize tempo e dinheiro nas suas compras
          </h1>
          <p className="text-xs sm:text-sm font-medium opacity-90">
            Produtos selecionados em promoção especial no Supermercado Modelo. Adicione direto à sua lista com rota otimizada!
          </p>
        </div>

        <div className="bg-white/90 backdrop-blur-xs p-4 rounded-2xl border border-amber-300/50 shadow-xs text-center shrink-0 w-full md:w-auto">
          <span className="block text-2xl font-black text-[#006B4F]">{promotionalProducts.length}</span>
          <span className="text-xs font-bold text-gray-700">Ofertas Ativas Hoje</span>
        </div>
      </div>

      {/* Offers Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {promotionalProducts.map((product) => {
          const isAlreadyOnList = productsOnList.some((p) => p.id === product.id);

          return (
            <div
              key={product.id}
              className="bg-white border-2 border-amber-200/80 hover:border-amber-400 rounded-2xl p-5 shadow-2xs hover:shadow-md transition-all flex flex-col justify-between space-y-4"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="bg-amber-100 text-amber-900 font-black text-xs px-2.5 py-0.5 rounded-full flex items-center gap-1">
                    <Tag className="w-3.5 h-3.5" />
                    -{product.discountPercentage || '15%'} OFF
                  </span>
                  <span className="bg-emerald-50 text-[#006B4F] font-bold text-[10px] px-2 py-0.5 rounded-md uppercase">
                    {product.aisle}
                  </span>
                </div>

                <h3 className="font-bold text-gray-900 text-lg mt-3 line-clamp-1">{product.name}</h3>
                <p className="text-xs text-gray-500">{product.brand} · {product.section}</p>

                <div className="mt-3 bg-gray-50 border border-gray-100 p-2.5 rounded-xl flex items-center justify-between text-xs">
                  <span className="text-gray-500 font-medium">Local:</span>
                  <span className="font-bold text-gray-800">{product.shelf}</span>
                </div>

                <div className="mt-4 flex items-baseline gap-2">
                  <span className="text-2xl font-black text-[#006B4F]">
                    R$ {product.price.toFixed(2)}
                  </span>
                  {product.oldPrice && (
                    <span className="text-sm text-gray-400 line-through">
                      R$ {product.oldPrice.toFixed(2)}
                    </span>
                  )}
                </div>
              </div>

              <div className="pt-3 border-t border-gray-100 flex items-center gap-2">
                <button
                  onClick={() => onAddProductToList(product)}
                  className={`flex-1 font-bold text-xs py-2.5 px-3 rounded-xl transition-all flex items-center justify-center gap-1.5 cursor-pointer ${
                    isAlreadyOnList
                      ? 'bg-emerald-100 text-[#006B4F]'
                      : 'bg-[#006B4F] hover:bg-[#00523C] text-white shadow-xs'
                  }`}
                >
                  <ShoppingBag className="w-4 h-4" />
                  {isAlreadyOnList ? 'Na Lista' : 'Adicionar Oferta'}
                </button>

                <button
                  onClick={() => onViewProductOnMap(product)}
                  className="bg-amber-400 hover:bg-amber-300 text-emerald-950 font-bold text-xs py-2.5 px-3 rounded-xl transition-all flex items-center justify-center gap-1 cursor-pointer"
                >
                  <MapPin className="w-4 h-4" />
                  Mapa
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

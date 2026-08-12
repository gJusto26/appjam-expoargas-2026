import React from 'react';
import { Product } from '../types';
import { MapPin, Plus, Check, X, Sparkles, Tag, ShieldCheck, ArrowRight } from 'lucide-react';

interface ProductDetailModalProps {
  product: Product | null;
  onClose: () => void;
  onAddToList: (product: Product) => void;
  onViewOnMap: (product: Product) => void;
  allProducts: Product[];
  productsOnList: Product[];
}

export const ProductDetailModal: React.FC<ProductDetailModalProps> = ({
  product,
  onClose,
  onAddToList,
  onViewOnMap,
  allProducts,
  productsOnList,
}) => {
  if (!product) return null;

  const isAlreadyOnList = productsOnList.some((p) => p.id === product.id);

  // Generate smart recommendations based on product name/category
  const recommendations = allProducts.filter((p) => {
    if (p.id === product.id) return false;
    if (product.name.includes('Macarrão')) return p.name.includes('Molho') || p.name.includes('Parmesão');
    if (product.name.includes('Café')) return p.name.includes('Filtro') || p.name.includes('Açúcar');
    if (product.name.includes('Leite')) return p.name.includes('Pão') || p.name.includes('Manteiga');
    if (product.category === product.category) return true;
    return false;
  }).slice(0, 2);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-xs animate-in fade-in duration-200">
      <div className="bg-white rounded-3xl max-w-lg w-full overflow-hidden shadow-2xl border border-gray-100 flex flex-col max-h-[90vh]">
        {/* Modal Header */}
        <div className="px-6 py-4 border-b border-gray-100 flex items-center justify-between bg-emerald-900/5">
          <div className="flex items-center gap-2">
            <span className="bg-[#006B4F] text-white text-[10px] font-bold px-2.5 py-0.5 rounded-full uppercase">
              {product.aisle}
            </span>
            <span className="text-xs text-gray-500 font-medium">{product.category}</span>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-gray-100 hover:bg-gray-200 text-gray-500 flex items-center justify-center transition-colors cursor-pointer"
            aria-label="Fechar"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6 overflow-y-auto space-y-5">
          <div>
            {product.promotion && (
              <span className="bg-amber-100 text-amber-900 font-bold text-xs px-2.5 py-0.5 rounded-full inline-flex items-center gap-1 mb-2">
                <Tag className="w-3 h-3" />
                Oferta Especial -{product.discountPercentage}
              </span>
            )}
            <h2 className="text-2xl font-black text-gray-900 leading-tight">{product.name}</h2>
            <p className="text-xs text-gray-500 mt-0.5">Marca: {product.brand}</p>
          </div>

          <div className="flex items-baseline gap-3">
            <span className="text-3xl font-black text-[#006B4F]">R$ {product.price.toFixed(2)}</span>
            {product.oldPrice && (
              <span className="text-sm text-gray-400 line-through">R$ {product.oldPrice.toFixed(2)}</span>
            )}
            <span className="ml-auto text-xs font-semibold text-emerald-700 bg-emerald-50 border border-emerald-200 px-2.5 py-0.5 rounded-full flex items-center gap-1">
              <ShieldCheck className="w-3.5 h-3.5" />
              {product.available ? 'Disponível em estoque' : 'Esgotado'}
            </span>
          </div>

          {product.description && (
            <p className="text-xs sm:text-sm text-gray-600 leading-relaxed bg-gray-50 p-3.5 rounded-2xl border border-gray-100">
              {product.description}
            </p>
          )}

          {/* Location Box */}
          <div className="bg-emerald-50/70 border border-emerald-200/80 rounded-2xl p-4 space-y-2">
            <h4 className="text-xs font-bold text-[#006B4F] uppercase tracking-wider flex items-center gap-1.5">
              <MapPin className="w-4 h-4 text-[#006B4F]" /> Localização exata no supermercado
            </h4>
            <div className="grid grid-cols-3 gap-2 text-center pt-1">
              <div className="bg-white p-2 rounded-xl border border-emerald-100">
                <span className="block text-[10px] text-gray-400 font-medium">Corredor</span>
                <span className="font-bold text-gray-900 text-xs">{product.aisle}</span>
              </div>
              <div className="bg-white p-2 rounded-xl border border-emerald-100">
                <span className="block text-[10px] text-gray-400 font-medium">Seção</span>
                <span className="font-bold text-gray-900 text-xs">{product.section}</span>
              </div>
              <div className="bg-white p-2 rounded-xl border border-emerald-100">
                <span className="block text-[10px] text-gray-400 font-medium">Local</span>
                <span className="font-bold text-gray-900 text-xs">{product.shelf}</span>
              </div>
            </div>
          </div>

          {/* Smart Recommendations */}
          {recommendations.length > 0 && (
            <div className="space-y-2 pt-2 border-t border-gray-100">
              <div className="flex items-center gap-1.5 text-xs font-bold text-gray-800">
                <Sparkles className="w-4 h-4 text-[#F4B400]" /> Recomendações Inteligentes
              </div>
              <div className="grid grid-cols-2 gap-2">
                {recommendations.map((rec) => (
                  <div
                    key={rec.id}
                    className="bg-gray-50 p-2.5 rounded-xl border border-gray-200/80 flex items-center justify-between text-xs"
                  >
                    <div className="truncate mr-1">
                      <p className="font-bold text-gray-900 truncate">{rec.name}</p>
                      <p className="text-[10px] text-gray-500">R$ {rec.price.toFixed(2)}</p>
                    </div>
                    <button
                      onClick={() => onAddToList(rec)}
                      className="bg-[#006B4F] text-white p-1.5 rounded-lg hover:bg-[#00523C] shrink-0 cursor-pointer"
                      title="Adicionar à lista"
                    >
                      <Plus className="w-3.5 h-3.5" />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Modal Actions */}
        <div className="p-4 bg-gray-50 border-t border-gray-100 flex items-center gap-3">
          <button
            onClick={() => onAddToList(product)}
            className={`flex-1 font-bold text-sm py-3 px-4 rounded-xl transition-all flex items-center justify-center gap-2 cursor-pointer ${
              isAlreadyOnList
                ? 'bg-emerald-100 text-[#006B4F]'
                : 'bg-[#006B4F] hover:bg-[#00523C] text-white shadow-sm'
            }`}
          >
            {isAlreadyOnList ? <Check className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
            {isAlreadyOnList ? 'Na Minha Lista' : 'Adicionar à Lista'}
          </button>

          <button
            onClick={() => {
              onViewOnMap(product);
              onClose();
            }}
            className="bg-amber-400 hover:bg-amber-300 text-emerald-950 font-bold text-sm py-3 px-4 rounded-xl transition-all flex items-center justify-center gap-1.5 cursor-pointer shrink-0"
          >
            <MapPin className="w-4 h-4" />
            Mostrar Rota
          </button>
        </div>
      </div>
    </div>
  );
};

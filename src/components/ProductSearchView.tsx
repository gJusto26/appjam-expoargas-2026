import React, { useState, useMemo } from 'react';
import { Product } from '../types';
import { Search, Filter, MapPin, Plus, Check, Eye, Sparkles, Tag } from 'lucide-react';

interface ProductSearchViewProps {
  products: Product[];
  initialCategory?: string;
  onSelectProduct: (product: Product) => void;
  onAddProductToList: (product: Product) => void;
  onViewProductOnMap: (product: Product) => void;
  productsOnList: Product[];
  onOpenAIPrompt: () => void;
}

export const ProductSearchView: React.FC<ProductSearchViewProps> = ({
  products,
  initialCategory = 'Todas',
  onSelectProduct,
  onAddProductToList,
  onViewProductOnMap,
  productsOnList,
  onOpenAIPrompt,
}) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>(initialCategory);

  const exampleSearches = [
    'Leite',
    'Arroz',
    'Café',
    'Sabão em pó',
    'Papel higiênico',
    'Refrigerante',
    'Queijo',
    'Macarrão',
  ];

  const categories = [
    'Todas',
    'Massas e Grãos',
    'Laticínios',
    'Bebidas',
    'Carnes',
    'Limpeza',
    'Higiene',
    'Bebês',
    'Padaria',
    'Hortifruti',
  ];

  const filteredProducts = useMemo(() => {
    return products.filter((prod) => {
      const matchesSearch =
        prod.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        prod.brand.toLowerCase().includes(searchTerm.toLowerCase()) ||
        prod.section.toLowerCase().includes(searchTerm.toLowerCase()) ||
        prod.aisle.toLowerCase().includes(searchTerm.toLowerCase());

      const matchesCategory =
        selectedCategory === 'Todas' || prod.category === selectedCategory;

      return matchesSearch && matchesCategory;
    });
  }, [products, searchTerm, selectedCategory]);

  return (
    <div className="space-y-6 pb-12">
      {/* Header Title */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-black text-gray-900 tracking-tight">Encontrar Produto no Mercado</h1>
          <p className="text-xs sm:text-sm text-gray-500">
            Descubra a localização exata por corredor, seção e prateleira
          </p>
        </div>

        <button
          onClick={onOpenAIPrompt}
          className="bg-emerald-50 hover:bg-emerald-100 text-[#006B4F] border border-emerald-200 font-bold text-xs sm:text-sm py-2 px-4 rounded-xl transition-all flex items-center gap-2 shadow-2xs self-start sm:self-auto cursor-pointer"
        >
          <Sparkles className="w-4 h-4 text-[#006B4F]" />
          Busca Inteligente por IA
        </button>
      </div>

      {/* Main Search Input & Category Bar */}
      <div className="bg-white p-4 sm:p-5 rounded-2xl border border-gray-200/80 shadow-2xs space-y-4">
        <div className="relative">
          <Search className="w-5 h-5 text-gray-400 absolute left-3.5 top-3.5" />
          <input
            type="text"
            placeholder="Digite o nome do produto, marca ou corredor..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-11 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#006B4F] focus:bg-white transition-all text-gray-900"
          />
          {searchTerm && (
            <button
              onClick={() => setSearchTerm('')}
              className="absolute right-3.5 top-3.5 text-xs text-gray-400 hover:text-gray-600 font-bold"
            >
              Limpar
            </button>
          )}
        </div>

        {/* Quick Example Tags */}
        <div className="flex flex-wrap items-center gap-1.5 text-xs text-gray-500">
          <span className="font-semibold text-gray-600">Buscas frequentes:</span>
          {exampleSearches.map((ex) => (
            <button
              key={ex}
              onClick={() => setSearchTerm(ex)}
              className="bg-gray-100 hover:bg-emerald-50 hover:text-[#006B4F] text-gray-700 py-1 px-2.5 rounded-lg font-medium transition-colors cursor-pointer"
            >
              {ex}
            </button>
          ))}
        </div>

        {/* Category Pills */}
        <div className="flex items-center gap-2 overflow-x-auto pb-1 pt-2 no-scrollbar border-t border-gray-100">
          <Filter className="w-4 h-4 text-gray-400 shrink-0 mr-1" />
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`py-1.5 px-3.5 rounded-xl text-xs font-semibold whitespace-nowrap transition-all cursor-pointer ${
                selectedCategory === cat
                  ? 'bg-[#006B4F] text-white shadow-xs'
                  : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Results Count Bar */}
      <div className="flex items-center justify-between text-xs text-gray-500 px-1">
        <span>
          Exibindo <strong className="text-gray-900">{filteredProducts.length}</strong> produtos
          {selectedCategory !== 'Todas' ? ` em "${selectedCategory}"` : ''}
        </span>
      </div>

      {/* Product Cards Grid */}
      {filteredProducts.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredProducts.map((product) => {
            const isAlreadyOnList = productsOnList.some((p) => p.id === product.id);

            return (
              <div
                key={product.id}
                className="bg-white border border-gray-200/80 rounded-2xl p-4 shadow-2xs hover:shadow-md transition-shadow flex flex-col justify-between space-y-3"
              >
                <div>
                  <div className="flex items-start justify-between gap-2">
                    <span className="bg-emerald-50 text-[#006B4F] border border-emerald-200 font-bold text-[10px] px-2.5 py-0.5 rounded-full uppercase tracking-wider">
                      {product.aisle}
                    </span>
                    {product.promotion && (
                      <span className="bg-amber-100 text-amber-900 font-bold text-[10px] px-2 py-0.5 rounded-full flex items-center gap-1">
                        <Tag className="w-3 h-3" />
                        -{product.discountPercentage}
                      </span>
                    )}
                  </div>

                  <h3
                    onClick={() => onSelectProduct(product)}
                    className="font-bold text-gray-900 text-base mt-2 hover:text-[#006B4F] cursor-pointer line-clamp-1"
                  >
                    {product.name}
                  </h3>

                  <p className="text-xs text-gray-500 mt-0.5">
                    {product.brand} · {product.section}
                  </p>

                  <div className="mt-2 bg-gray-50 border border-gray-100 rounded-xl p-2.5 space-y-1">
                    <div className="flex items-center justify-between text-xs">
                      <span className="text-gray-500">Localização:</span>
                      <span className="font-bold text-gray-800">{product.shelf}</span>
                    </div>
                    <div className="flex items-center justify-between text-xs">
                      <span className="text-gray-500">Status:</span>
                      <span className="font-semibold text-emerald-700 flex items-center gap-1">
                        <span className="w-2 h-2 rounded-full bg-emerald-500 inline-block"></span>
                        {product.available ? 'Disponível' : 'Esgotado'}
                      </span>
                    </div>
                  </div>

                  <div className="mt-3 flex items-baseline gap-2">
                    <span className="text-xl font-black text-[#006B4F]">R$ {product.price.toFixed(2)}</span>
                    {product.oldPrice && (
                      <span className="text-xs text-gray-400 line-through">R$ {product.oldPrice.toFixed(2)}</span>
                    )}
                  </div>
                </div>

                <div className="pt-3 border-t border-gray-100 flex items-center gap-2">
                  <button
                    onClick={() => onAddProductToList(product)}
                    className={`flex-1 text-xs font-bold py-2 px-3 rounded-xl transition-colors flex items-center justify-center gap-1.5 cursor-pointer ${
                      isAlreadyOnList
                        ? 'bg-emerald-100 text-[#006B4F]'
                        : 'bg-[#006B4F] hover:bg-[#00523C] text-white shadow-xs'
                    }`}
                  >
                    {isAlreadyOnList ? (
                      <>
                        <Check className="w-3.5 h-3.5" /> Na Lista
                      </>
                    ) : (
                      <>
                        <Plus className="w-3.5 h-3.5" /> Adicionar
                      </>
                    )}
                  </button>

                  <button
                    onClick={() => onViewProductOnMap(product)}
                    className="bg-amber-400 hover:bg-amber-300 text-emerald-950 text-xs font-bold py-2 px-3 rounded-xl transition-colors flex items-center justify-center gap-1 cursor-pointer"
                  >
                    <MapPin className="w-3.5 h-3.5" /> Ver Mapa
                  </button>

                  <button
                    onClick={() => onSelectProduct(product)}
                    className="bg-gray-100 hover:bg-gray-200 text-gray-700 p-2 rounded-xl transition-colors cursor-pointer"
                    title="Detalhes do Produto"
                    aria-label="Ver detalhes do produto"
                  >
                    <Eye className="w-4 h-4" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        <div className="bg-white border border-gray-200/80 rounded-2xl p-10 text-center space-y-3">
          <div className="w-12 h-12 rounded-full bg-gray-100 text-gray-400 flex items-center justify-center mx-auto">
            <Search className="w-6 h-6" />
          </div>
          <h3 className="font-bold text-gray-900 text-base">Nenhum produto encontrado</h3>
          <p className="text-xs text-gray-500 max-w-md mx-auto">
            Não encontramos resultados para "{searchTerm}". Tente buscar por categorias como Arroz, Leite, Café, ou use a Busca por IA.
          </p>
          <button
            onClick={() => {
              setSearchTerm('');
              setSelectedCategory('Todas');
            }}
            className="bg-gray-100 hover:bg-gray-200 text-gray-800 text-xs font-bold py-2 px-4 rounded-xl transition-colors cursor-pointer"
          >
            Limpar Filtros
          </button>
        </div>
      )}
    </div>
  );
};

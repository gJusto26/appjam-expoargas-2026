import React, { useState } from 'react';
import { Product, AISearchResult } from '../types';
import { Sparkles, Search, Plus, Check, X, ArrowRight, Lightbulb, ShoppingBag } from 'lucide-react';

interface NaturalLanguageModalProps {
  onClose: () => void;
  allProducts: Product[];
  onAddMultipleToList: (products: Product[]) => void;
  onSelectProduct: (product: Product) => void;
}

export const NaturalLanguageModal: React.FC<NaturalLanguageModalProps> = ({
  onClose,
  allProducts,
  onAddMultipleToList,
  onSelectProduct,
}) => {
  const [queryInput, setQueryInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [aiResult, setAiResult] = useState<AISearchResult | null>(null);
  const [foundProducts, setFoundProducts] = useState<Product[]>([]);
  const [addedAll, setAddedAll] = useState(false);

  const samplePrompts = [
    'Quero ingredientes para fazer lasanha',
    'Preciso comprar produtos para um café da manhã',
    'Onde encontro produtos de limpeza?',
    'Quero fazer churrasco para 6 pessoas',
  ];

  const runLocalAISearchFallback = (inputQuery: string): { result: AISearchResult; matchedProducts: Product[] } => {
    const q = inputQuery.toLowerCase();
    let tips = 'Produtos selecionados com base na sua descrição e mapeados aos corredores do supermercado.';
    let intent = `Itens relacionados a "${inputQuery}"`;
    let suggestedNames: string[] = [];

    if (q.includes('lasanha') || q.includes('massa') || q.includes('italiana')) {
      intent = 'Ingredientes para Receita de Lasanha';
      tips = 'Encontramos a massa, o molho de tomate, queijo mussarela e carne moída dispostos em sequência nos Corredores 2 e 4.';
      suggestedNames = ['massa', 'molho', 'queijo', 'carne', 'arroz'];
    } else if (q.includes('churrasco') || q.includes('carne') || q.includes('assado')) {
      intent = 'Produtos para Churrasco Completo';
      tips = 'Açougue e Setor de Bebidas estão próximos na entrada lateral do supermercado.';
      suggestedNames = ['carne', 'cerveja', 'refrigerante', 'arroz', 'carvão'];
    } else if (q.includes('café') || q.includes('matinal') || q.includes('manhã')) {
      intent = 'Itens para Café da Manhã e Lanche';
      tips = 'Leite, café, pão e manteiga estão localizados nos Corredores 3 e 4.';
      suggestedNames = ['café', 'leite', 'queijo', 'pão', 'manteiga', 'biscoito'];
    } else if (q.includes('limpeza') || q.includes('casa') || q.includes('sabão')) {
      intent = 'Produtos para Limpeza e Higiene Doméstica';
      tips = 'Todos os produtos de limpeza estão concentrados no Corredor 6 para rápido acesso.';
      suggestedNames = ['sabão', 'detergente', 'amaciante', 'papel'];
    } else {
      suggestedNames = q.split(' ').filter((w) => w.length > 2);
    }

    const matched = allProducts.filter((p) =>
      suggestedNames.some(
        (s) =>
          p.name.toLowerCase().includes(s) ||
          s.includes(p.name.toLowerCase()) ||
          p.category.toLowerCase().includes(s)
      )
    );

    const finalProducts = matched.length > 0 ? matched : allProducts.slice(0, 4);

    return {
      result: {
        interpretedIntent: intent,
        suggestedProducts: finalProducts.map((p) => p.name),
        tips,
      },
      matchedProducts: finalProducts,
    };
  };

  const handleRunAISearch = async (inputQuery: string) => {
    if (!inputQuery.trim()) return;
    setLoading(true);
    setAddedAll(false);

    try {
      const response = await fetch('/api/ai-search', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ query: inputQuery }),
      });

      if (!response.ok) throw new Error(`HTTP error ${response.status}`);
      const data = await response.json();

      if (data.success && data.data) {
        setAiResult(data.data);

        // Match suggested names against registered product database
        const suggestions: string[] = data.data.suggestedProducts || [];
        const matched = allProducts.filter((p) =>
          suggestions.some(
            (s) =>
              p.name.toLowerCase().includes(s.toLowerCase()) ||
              s.toLowerCase().includes(p.name.toLowerCase()) ||
              p.category.toLowerCase().includes(s.toLowerCase())
          )
        );

        setFoundProducts(matched.length > 0 ? matched : allProducts.slice(0, 4));
      } else {
        throw new Error('API response failed');
      }
    } catch (err) {
      console.warn('Backend API unavailable, using client-side fallback:', err);
      const fallback = runLocalAISearchFallback(inputQuery);
      setAiResult(fallback.result);
      setFoundProducts(fallback.matchedProducts);
    } finally {
      setLoading(false);
    }
  };

  const handleAddAllToShoppingList = () => {
    if (foundProducts.length > 0) {
      onAddMultipleToList(foundProducts);
      setAddedAll(true);
      setTimeout(() => {
        onClose();
      }, 1200);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs animate-in fade-in duration-200">
      <div className="bg-white rounded-3xl max-w-2xl w-full overflow-hidden shadow-2xl border border-gray-100 flex flex-col max-h-[90vh]">
        {/* Header */}
        <div className="bg-gradient-to-r from-[#006B4F] to-[#00523C] text-white px-6 py-5 flex items-center justify-between gap-4">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-amber-400 text-emerald-950 flex items-center justify-center font-bold">
              <Sparkles className="w-5 h-5 fill-emerald-950" />
            </div>
            <div>
              <h2 className="text-lg font-bold leading-tight">Busca por Linguagem Natural</h2>
              <p className="text-xs text-emerald-100">Inteligência Artificial aplicada às suas compras</p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors cursor-pointer"
            aria-label="Fechar"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Body */}
        <div className="p-6 overflow-y-auto space-y-6">
          {/* Input Area */}
          <div className="space-y-3">
            <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider">
              Descreva o que você precisa ou a receita que deseja preparar:
            </label>

            <div className="relative flex items-center">
              <input
                type="text"
                placeholder="Ex: Ingredientes para churrasco ou café da manhã..."
                value={queryInput}
                onChange={(e) => setQueryInput(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') handleRunAISearch(queryInput);
                }}
                className="w-full pl-4 pr-24 py-3 bg-gray-50 border border-gray-200 rounded-2xl text-sm focus:outline-none focus:ring-2 focus:ring-[#006B4F] text-gray-900 font-medium"
              />

              <button
                onClick={() => handleRunAISearch(queryInput)}
                disabled={loading || !queryInput.trim()}
                className="absolute right-2 bg-[#006B4F] hover:bg-[#00523C] text-white font-bold text-xs py-2 px-4 rounded-xl shadow-xs transition-all flex items-center gap-1.5 disabled:opacity-50 cursor-pointer"
              >
                {loading ? 'Analisando...' : 'Analisar'}
                <Sparkles className="w-3.5 h-3.5" />
              </button>
            </div>

            {/* Quick Prompts */}
            <div className="space-y-1.5">
              <span className="text-[11px] text-gray-400 font-semibold">Exemplos prontos de busca:</span>
              <div className="flex flex-wrap gap-1.5">
                {samplePrompts.map((prompt) => (
                  <button
                    key={prompt}
                    onClick={() => {
                      setQueryInput(prompt);
                      handleRunAISearch(prompt);
                    }}
                    className="bg-emerald-50 hover:bg-emerald-100 text-[#006B4F] text-xs font-semibold py-1.5 px-3 rounded-xl border border-emerald-200/80 transition-colors cursor-pointer"
                  >
                    "{prompt}"
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* AI Result View */}
          {loading && (
            <div className="bg-gray-50 border border-gray-200 rounded-2xl p-8 text-center space-y-3 animate-pulse">
              <Sparkles className="w-8 h-8 text-[#006B4F] mx-auto animate-spin" />
              <p className="font-bold text-gray-800 text-sm">
                A IA está identificando os produtos no catálogo do supermercado...
              </p>
            </div>
          )}

          {aiResult && !loading && (
            <div className="space-y-5 animate-in fade-in duration-300">
              {/* Intent Summary Box */}
              <div className="bg-emerald-50 border border-emerald-200/80 rounded-2xl p-4 space-y-2">
                <span className="bg-[#006B4F] text-white font-bold text-[10px] px-2.5 py-0.5 rounded-full uppercase">
                  Interpretação da IA
                </span>
                <h3 className="font-extrabold text-gray-900 text-base">{aiResult.interpretedIntent}</h3>
                <p className="text-xs text-gray-600 flex items-start gap-1.5 pt-1">
                  <Lightbulb className="w-4 h-4 text-amber-500 shrink-0 mt-0.5" />
                  <span>{aiResult.tips}</span>
                </p>
              </div>

              {/* Matched Products List */}
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-gray-800">
                    {foundProducts.length} produtos sugeridos encontrados:
                  </span>
                </div>

                <div className="space-y-2">
                  {foundProducts.map((product) => (
                    <div
                      key={product.id}
                      className="bg-white border border-gray-200 p-3 rounded-xl flex items-center justify-between gap-3 shadow-2xs"
                    >
                      <div>
                        <span className="bg-gray-100 text-gray-700 font-bold text-[10px] px-2 py-0.5 rounded-md">
                          {product.aisle} · {product.shelf}
                        </span>
                        <h4 className="font-bold text-gray-900 text-xs mt-1">{product.name}</h4>
                        <p className="text-[10px] text-gray-500">R$ {product.price.toFixed(2)}</p>
                      </div>

                      <button
                        onClick={() => onSelectProduct(product)}
                        className="text-xs font-semibold text-[#006B4F] hover:underline"
                      >
                        Ver Detalhes
                      </button>
                    </div>
                  ))}
                </div>

                <button
                  onClick={handleAddAllToShoppingList}
                  disabled={addedAll}
                  className={`w-full py-3 px-4 rounded-xl font-bold text-sm shadow-md transition-all flex items-center justify-center gap-2 cursor-pointer ${
                    addedAll
                      ? 'bg-emerald-100 text-[#006B4F]'
                      : 'bg-[#006B4F] hover:bg-[#00523C] text-white'
                  }`}
                >
                  {addedAll ? (
                    <>
                      <Check className="w-4 h-4" /> Todos adicionados à Lista!
                    </>
                  ) : (
                    <>
                      <ShoppingBag className="w-4 h-4" /> Adicionar Todos os {foundProducts.length} Produtos à Minha Lista
                    </>
                  )}
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

import React, { useState, useEffect } from 'react';
import { Product, ShoppingListItem, ActiveTab } from './types';
import { SAMPLE_PRODUCTS } from './data/products';
import { Header } from './components/Header';
import { Navigation } from './components/Navigation';
import { ExpoagasBanner } from './components/ExpoagasBanner';
import { HomeView } from './components/HomeView';
import { ProductSearchView } from './components/ProductSearchView';
import { ShoppingListView } from './components/ShoppingListView';
import { StoreMap } from './components/StoreMap';
import { OffersView } from './components/OffersView';
import { AnalyticsView } from './components/AnalyticsView';
import { ProductDetailModal } from './components/ProductDetailModal';
import { RouteNavigationModal } from './components/RouteNavigationModal';
import { NaturalLanguageModal } from './components/NaturalLanguageModal';

export default function App() {
  const [activeTab, setActiveTab] = useState<ActiveTab>('home');
  const [shoppingList, setShoppingList] = useState<ShoppingListItem[]>(() => {
    try {
      const saved = localStorage.getItem('marketway_shopping_list');
      if (saved) return JSON.parse(saved);
    } catch (e) {
      console.warn('Could not parse saved shopping list:', e);
    }
    return [];
  });

  const [selectedCategoryFilter, setSelectedCategoryFilter] = useState<string>('Todas');
  const [highlightProductForMap, setHighlightProductForMap] = useState<Product | null>(null);
  const [selectedDetailProduct, setSelectedDetailProduct] = useState<Product | null>(null);
  const [isNavigationModalOpen, setIsNavigationModalOpen] = useState(false);
  const [isAIPromptOpen, setIsAIPromptOpen] = useState(false);
  const [completedProductIds, setCompletedProductIds] = useState<number[]>([]);

  // LocalStorage persistence for list items
  useEffect(() => {
    try {
      localStorage.setItem('marketway_shopping_list', JSON.stringify(shoppingList));
    } catch (e) {
      console.warn('Could not save shopping list:', e);
    }
  }, [shoppingList]);

  // List Handlers
  const handleAddProductToList = (product: Product) => {
    setShoppingList((prev) => {
      const existing = prev.find((item) => item.product.id === product.id);
      if (existing) {
        return prev.map((item) =>
          item.product.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [
        ...prev,
        {
          product,
          quantity: 1,
          completed: false,
          addedAt: new Date(),
        },
      ];
    });
  };

  const handleAddMultipleToList = (products: Product[]) => {
    products.forEach((p) => handleAddProductToList(p));
  };

  const handleUpdateQuantity = (productId: number, delta: number) => {
    setShoppingList((prev) =>
      prev
        .map((item) => {
          if (item.product.id === productId) {
            const newQty = item.quantity + delta;
            return newQty > 0 ? { ...item, quantity: newQty } : null;
          }
          return item;
        })
        .filter((item): item is ShoppingListItem => item !== null)
    );
  };

  const handleRemoveItem = (productId: number) => {
    setShoppingList((prev) => prev.filter((item) => item.product.id !== productId));
    setCompletedProductIds((prev) => prev.filter((id) => id !== productId));
  };

  const handleToggleCompleted = (productId: number) => {
    setCompletedProductIds((prev) =>
      prev.includes(productId) ? prev.filter((id) => id !== productId) : [...prev, productId]
    );

    setShoppingList((prev) =>
      prev.map((item) =>
        item.product.id === productId ? { ...item, completed: !item.completed } : item
      )
    );
  };

  const handleClearList = () => {
    setShoppingList([]);
    setCompletedProductIds([]);
  };

  // View item on map
  const handleViewProductOnMap = (product: Product) => {
    setHighlightProductForMap(product);
    setActiveTab('map');
  };

  // Preset Demo Scenario for AppJam Expoagas 2026
  const handleStartExpoagasDemo = () => {
    // Preset demo items: Arroz 5kg, Leite Integral 1L, Café 500g, Queijo Mussarela, Sabão em Pó
    const demoProductIds = [1, 2, 3, 4, 7];
    const demoProducts = SAMPLE_PRODUCTS.filter((p) => demoProductIds.includes(p.id));

    // Reset and populate list
    setShoppingList(
      demoProducts.map((p) => ({
        product: p,
        quantity: 1,
        completed: false,
        addedAt: new Date(),
      }))
    );
    setCompletedProductIds([]);
    setHighlightProductForMap(null);
    setActiveTab('map');
    setIsNavigationModalOpen(true);
  };

  const productsOnList = shoppingList.map((item) => item.product);

  return (
    <div className="min-h-screen bg-[#F7F9F8] text-[#17211D] flex flex-col font-sans antialiased">
      {/* Event Header Banner */}
      <ExpoagasBanner onStartDemo={handleStartExpoagasDemo} />

      {/* Primary Navigation Header */}
      <Header
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        listCount={shoppingList.length}
        onOpenAIPrompt={() => setIsAIPromptOpen(true)}
      />

      {/* Main Container */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 pt-6 pb-20 md:pb-10">
        {activeTab === 'home' && (
          <HomeView
            products={SAMPLE_PRODUCTS}
            setActiveTab={setActiveTab}
            onSearchQuerySubmit={(query) => {
              setActiveTab('search');
            }}
            onSelectCategory={(cat) => {
              setSelectedCategoryFilter(cat);
              setActiveTab('search');
            }}
            onStartDemo={handleStartExpoagasDemo}
            onOpenAIPrompt={() => setIsAIPromptOpen(true)}
            productsOnList={productsOnList}
            onAddProductToList={handleAddProductToList}
            onSelectProduct={(p) => setSelectedDetailProduct(p)}
          />
        )}

        {activeTab === 'search' && (
          <ProductSearchView
            products={SAMPLE_PRODUCTS}
            initialCategory={selectedCategoryFilter}
            onSelectProduct={(p) => setSelectedDetailProduct(p)}
            onAddProductToList={handleAddProductToList}
            onViewProductOnMap={handleViewProductOnMap}
            productsOnList={productsOnList}
            onOpenAIPrompt={() => setIsAIPromptOpen(true)}
          />
        )}

        {activeTab === 'list' && (
          <ShoppingListView
            listItems={shoppingList}
            onUpdateQuantity={handleUpdateQuantity}
            onRemoveItem={handleRemoveItem}
            onToggleItemCompleted={handleToggleCompleted}
            onClearList={handleClearList}
            onGenerateRoute={() => setActiveTab('map')}
            onStartStepNavigation={() => setIsNavigationModalOpen(true)}
            onLoadPresetList={handleStartExpoagasDemo}
            onOpenSearch={() => setActiveTab('search')}
          />
        )}

        {activeTab === 'map' && (
          <div className="space-y-6 pb-12">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h1 className="text-2xl font-black text-gray-900 tracking-tight">Mapa e Rota Inteligente</h1>
                <p className="text-xs sm:text-sm text-gray-500">
                  {highlightProductForMap
                    ? `Destacando corredor de "${highlightProductForMap.name}"`
                    : productsOnList.length > 0
                    ? `Trajeto otimizado para os ${productsOnList.length} itens da sua lista`
                    : 'Visualize a disposição dos corredores no supermercado'}
                </p>
              </div>

              {productsOnList.length > 0 && (
                <button
                  onClick={() => setIsNavigationModalOpen(true)}
                  className="bg-[#006B4F] hover:bg-[#00523C] text-white font-bold text-xs sm:text-sm py-2.5 px-5 rounded-xl shadow-md transition-all flex items-center justify-center gap-2 cursor-pointer self-start sm:self-auto"
                >
                  🚀 Iniciar Navegação Passo a Passo
                </button>
              )}
            </div>

            <StoreMap
              productsOnList={productsOnList}
              highlightProduct={highlightProductForMap}
              completedProductIds={completedProductIds}
              onSelectProduct={(p) => setSelectedDetailProduct(p)}
              onToggleCompleteProduct={handleToggleCompleted}
            />
          </div>
        )}

        {activeTab === 'offers' && (
          <OffersView
            products={SAMPLE_PRODUCTS}
            onAddProductToList={handleAddProductToList}
            onViewProductOnMap={handleViewProductOnMap}
            productsOnList={productsOnList}
          />
        )}

        {activeTab === 'analytics' && <AnalyticsView />}
      </main>

      {/* Mobile Bottom Bar */}
      <Navigation
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        listCount={shoppingList.length}
      />

      {/* Product Detail Modal */}
      {selectedDetailProduct && (
        <ProductDetailModal
          product={selectedDetailProduct}
          onClose={() => setSelectedDetailProduct(null)}
          onAddToList={handleAddProductToList}
          onViewOnMap={(p) => handleViewProductOnMap(p)}
          allProducts={SAMPLE_PRODUCTS}
          productsOnList={productsOnList}
        />
      )}

      {/* Guided Turn-by-Turn Navigation Modal */}
      {isNavigationModalOpen && (
        <RouteNavigationModal
          productsOnList={productsOnList}
          onClose={() => setIsNavigationModalOpen(false)}
          completedProductIds={completedProductIds}
          onToggleCompleteProduct={handleToggleCompleted}
        />
      )}

      {/* AI Natural Language Search Modal */}
      {isAIPromptOpen && (
        <NaturalLanguageModal
          onClose={() => setIsAIPromptOpen(false)}
          allProducts={SAMPLE_PRODUCTS}
          onAddMultipleToList={handleAddMultipleToList}
          onSelectProduct={(p) => setSelectedDetailProduct(p)}
        />
      )}
    </div>
  );
}

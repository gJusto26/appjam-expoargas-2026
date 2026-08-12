import React, { useState } from 'react';
import { Product, StoreAisle } from '../types';
import { STORE_AISLES_DATA } from '../data/products';
import { calculateOptimizedRoute } from '../utils/routeOptimizer';
import { MapPin, Navigation, ZoomIn, ZoomOut, RotateCcw, Check, ShoppingBag, Eye } from 'lucide-react';

interface StoreMapProps {
  productsOnList?: Product[];
  highlightProduct?: Product | null;
  activeStepIndex?: number;
  completedProductIds?: number[];
  onSelectProduct?: (product: Product) => void;
  onToggleCompleteProduct?: (productId: number) => void;
  isNavigationMode?: boolean;
}

export const StoreMap: React.FC<StoreMapProps> = ({
  productsOnList = [],
  highlightProduct = null,
  activeStepIndex = 0,
  completedProductIds = [],
  onSelectProduct,
  onToggleCompleteProduct,
  isNavigationMode = false,
}) => {
  const [zoomLevel, setZoomLevel] = useState<number>(1);
  const [selectedProductPopup, setSelectedProductPopup] = useState<Product | null>(highlightProduct);

  const routeSummary = calculateOptimizedRoute(productsOnList);

  // Determine current simulated position if in step-by-step navigation mode
  const currentStep = routeSummary.steps[activeStepIndex] || routeSummary.steps[0];
  const currentCoords = currentStep ? currentStep.coordinates : { x: 100, y: 520 };

  const handleZoomIn = () => setZoomLevel((prev) => Math.min(prev + 0.25, 2.0));
  const handleZoomOut = () => setZoomLevel((prev) => Math.max(prev - 0.25, 0.8));
  const handleResetZoom = () => setZoomLevel(1);

  // Generate SVG path strings for route waypoints
  const generateRoutePathString = (): string => {
    if (routeSummary.routeWaypoints.length < 2) return '';
    return routeSummary.routeWaypoints.reduce((acc, wp, idx) => {
      return idx === 0 ? `M ${wp.x} ${wp.y}` : `${acc} L ${wp.x} ${wp.y}`;
    }, '');
  };

  return (
    <div className="bg-white rounded-2xl border border-gray-200/80 shadow-sm overflow-hidden flex flex-col w-full">
      {/* Map Header & Controls */}
      <div className="px-5 py-3.5 bg-emerald-900/5 border-b border-emerald-900/10 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-lg bg-[#006B4F] text-white flex items-center justify-center shadow-sm">
            <Navigation className="w-4 h-4" />
          </div>
          <div>
            <h3 className="font-semibold text-gray-900 text-sm md:text-base leading-tight">
              Planta Baixa Interativa MarketWay
            </h3>
            <p className="text-xs text-gray-500">
              {highlightProduct
                ? `Localização de "${highlightProduct.name}"`
                : productsOnList.length > 0
                ? `Rota com ${productsOnList.length} itens (${routeSummary.totalDistanceMeters}m · ~${routeSummary.estimatedTimeMinutes} min)`
                : 'Selecione um produto ou monte sua lista para ver o trajeto'}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-1.5 bg-white p-1 rounded-xl border border-gray-200 shadow-2xs">
          <button
            onClick={handleZoomIn}
            className="p-1.5 hover:bg-gray-100 rounded-lg text-gray-600 transition-colors"
            title="Aumentar Zoom"
            aria-label="Aumentar Zoom"
          >
            <ZoomIn className="w-4 h-4" />
          </button>
          <button
            onClick={handleZoomOut}
            className="p-1.5 hover:bg-gray-100 rounded-lg text-gray-600 transition-colors"
            title="Diminuir Zoom"
            aria-label="Diminuir Zoom"
          >
            <ZoomOut className="w-4 h-4" />
          </button>
          <button
            onClick={handleResetZoom}
            className="p-1.5 hover:bg-gray-100 rounded-lg text-gray-600 transition-colors text-xs font-medium px-2"
            title="Resetar Zoom"
          >
            <RotateCcw className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* SVG Map Container */}
      <div className="relative w-full overflow-hidden bg-[#F7F9F8] min-h-[360px] md:min-h-[440px] flex items-center justify-center p-2">
        <div
          className="transition-transform duration-300 ease-out origin-center w-full max-w-4xl"
          style={{ transform: `scale(${zoomLevel})` }}
        >
          <svg
            viewBox="0 0 950 600"
            className="w-full h-auto drop-shadow-xs rounded-xl select-none"
            aria-label="Mapa do supermercado"
          >
            <defs>
              {/* Pattern for store grid tiles */}
              <pattern id="storeTile" width="30" height="30" patternUnits="userSpaceOnUse">
                <path d="M 30 0 L 0 0 0 30" fill="none" stroke="#E2E8F0" strokeWidth="0.8" />
              </pattern>

              {/* Pulse animation beacon filter */}
              <filter id="glow">
                <feGaussianBlur stdDeviation="3" result="coloredBlur" />
                <feMerge>
                  <feMergeNode in="coloredBlur" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
            </defs>

            {/* Background Floor */}
            <rect x="20" y="20" width="910" height="560" rx="16" fill="#F8FAFC" stroke="#CBD5E1" strokeWidth="2" />
            <rect x="20" y="20" width="910" height="560" rx="16" fill="url(#storeTile)" opacity="0.6" />

            {/* Perimeter Walls / Decorative Store Outline */}
            <rect x="35" y="35" width="880" height="530" rx="12" fill="none" stroke="#006B4F" strokeWidth="3" strokeDasharray="8 4" opacity="0.3" />

            {/* Entrance Zone (Entrada) */}
            <g transform="translate(45, 480)">
              <rect x="0" y="0" width="110" height="70" rx="10" fill="#2E8B57" opacity="0.15" stroke="#2E8B57" strokeWidth="2" />
              <text x="55" y="30" textAnchor="middle" fill="#006B4F" fontSize="13" fontWeight="bold">
                🚪 ENTRADA
              </text>
              <text x="55" y="48" textAnchor="middle" fill="#2E8B57" fontSize="10">
                Ponto Inicial
              </text>
            </g>

            {/* Checkout Counters Zone (Caixas) */}
            <g transform="translate(750, 480)">
              <rect x="0" y="0" width="150" height="70" rx="10" fill="#F4B400" opacity="0.15" stroke="#F4B400" strokeWidth="2" />
              <text x="75" y="30" textAnchor="middle" fill="#92400E" fontSize="13" fontWeight="bold">
                🛒 CAIXAS (1-10)
              </text>
              <text x="75" y="48" textAnchor="middle" fill="#B45309" fontSize="10">
                Pagamento & Saída
              </text>
            </g>

            {/* Aisle Shelves (Corredores) */}
            {STORE_AISLES_DATA.map((aisle: StoreAisle) => {
              const isTargetAisle =
                highlightProduct?.aisle === aisle.name ||
                productsOnList.some((p) => p.aisle === aisle.name);

              return (
                <g key={aisle.id} className="cursor-pointer group">
                  {/* Outer corridor boundary shadow */}
                  <rect
                    x={aisle.x}
                    y={aisle.y}
                    width={aisle.width}
                    height={aisle.height}
                    rx="8"
                    fill={isTargetAisle ? `${aisle.color}15` : '#FFFFFF'}
                    stroke={isTargetAisle ? aisle.color : '#CBD5E1'}
                    strokeWidth={isTargetAisle ? '2.5' : '1.5'}
                    className="transition-all duration-200"
                  />

                  {/* Aisle Banner Title */}
                  <rect
                    x={aisle.x}
                    y={aisle.y}
                    width={aisle.width}
                    height="32"
                    rx="8"
                    fill={aisle.color}
                  />
                  <text
                    x={aisle.x + aisle.width / 2}
                    y={aisle.y + 20}
                    textAnchor="middle"
                    fill="#FFFFFF"
                    fontSize="11"
                    fontWeight="bold"
                  >
                    {aisle.name}
                  </text>

                  {/* Aisle Category Label */}
                  <text
                    x={aisle.x + aisle.width / 2}
                    y={aisle.y + 55}
                    textAnchor="middle"
                    fill="#334155"
                    fontSize="10"
                    fontWeight="600"
                  >
                    {aisle.title}
                  </text>

                  {/* Decorative Shelf Lines */}
                  <line x1={aisle.x + 12} y1={aisle.y + 80} x2={aisle.x + aisle.width - 12} y2={aisle.y + 80} stroke="#E2E8F0" strokeWidth="2" />
                  <line x1={aisle.x + 12} y1={aisle.y + 130} x2={aisle.x + aisle.width - 12} y2={aisle.y + 130} stroke="#E2E8F0" strokeWidth="2" />
                  <line x1={aisle.x + 12} y1={aisle.y + 180} x2={aisle.x + aisle.width - 12} y2={aisle.y + 180} stroke="#E2E8F0" strokeWidth="2" />
                  <line x1={aisle.x + 12} y1={aisle.y + 220} x2={aisle.x + aisle.width - 12} y2={aisle.y + 220} stroke="#E2E8F0" strokeWidth="2" />
                </g>
              );
            })}

            {/* ROUTE LINE (DRAWING OPTIMIZED ROUTE POLYLINE) */}
            {productsOnList.length > 0 && generateRoutePathString() && (
              <g>
                {/* Glow underlay */}
                <path
                  d={generateRoutePathString()}
                  fill="none"
                  stroke="#F4B400"
                  strokeWidth="8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  opacity="0.35"
                />
                {/* Animated dash line */}
                <path
                  d={generateRoutePathString()}
                  fill="none"
                  stroke="#006B4F"
                  strokeWidth="3.5"
                  strokeDasharray="8 6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </g>
            )}

            {/* ROUTE WAYPOINTS (NUMBERED BADGES) FOR SHOPPING LIST */}
            {routeSummary.sortedProducts.map((product, idx) => {
              const isCompleted = completedProductIds.includes(product.id);
              const isSelected = highlightProduct?.id === product.id;

              return (
                <g
                  key={`wp-${product.id}`}
                  transform={`translate(${product.coordinates.x}, ${product.coordinates.y})`}
                  className="cursor-pointer transition-transform duration-200 hover:scale-125"
                  onClick={() => {
                    setSelectedProductPopup(product);
                    if (onSelectProduct) onSelectProduct(product);
                  }}
                >
                  {/* Pulse radar for active/highlighted item */}
                  {isSelected && (
                    <circle r="22" fill="#F4B400" opacity="0.3" filter="url(#glow)">
                      <animate attributeName="r" values="14;26;14" dur="1.8s" repeatCount="indefinite" />
                      <animate attributeName="opacity" values="0.6;0.1;0.6" dur="1.8s" repeatCount="indefinite" />
                    </circle>
                  )}

                  {/* Marker Pin Circle */}
                  <circle
                    r="14"
                    fill={isCompleted ? '#2E8B57' : isSelected ? '#F4B400' : '#006B4F'}
                    stroke="#FFFFFF"
                    strokeWidth="2.5"
                    className="shadow-md"
                  />

                  {/* Waypoint Number or Checkmark */}
                  {isCompleted ? (
                    <text x="0" y="4" textAnchor="middle" fill="#FFFFFF" fontSize="11" fontWeight="bold">
                      ✓
                    </text>
                  ) : (
                    <text x="0" y="4" textAnchor="middle" fill={isSelected ? '#17211D' : '#FFFFFF'} fontSize="11" fontWeight="bold">
                      {idx + 1}
                    </text>
                  )}

                  {/* Mini Product Label Bubble */}
                  <g transform="translate(0, -22)">
                    <rect
                      x="-38"
                      y="-11"
                      width="76"
                      height="16"
                      rx="8"
                      fill="#17211D"
                      opacity="0.85"
                    />
                    <text x="0" y="0" textAnchor="middle" fill="#FFFFFF" fontSize="8" fontWeight="bold">
                      {product.name.length > 12 ? product.name.slice(0, 11) + '…' : product.name}
                    </text>
                  </g>
                </g>
              );
            })}

            {/* SINGLE PRODUCT HIGHLIGHT MARKER (IF NOT IN LIST) */}
            {highlightProduct && !productsOnList.some((p) => p.id === highlightProduct.id) && (
              <g
                transform={`translate(${highlightProduct.coordinates.x}, ${highlightProduct.coordinates.y})`}
                className="cursor-pointer"
                onClick={() => {
                  setSelectedProductPopup(highlightProduct);
                  if (onSelectProduct) onSelectProduct(highlightProduct);
                }}
              >
                <circle r="28" fill="#F4B400" opacity="0.35" filter="url(#glow)">
                  <animate attributeName="r" values="18;32;18" dur="1.5s" repeatCount="indefinite" />
                </circle>
                <circle r="16" fill="#F4B400" stroke="#FFFFFF" strokeWidth="3" />
                <text x="0" y="5" textAnchor="middle" fill="#17211D" fontSize="13" fontWeight="bold">
                  📍
                </text>
                <g transform="translate(0, -28)">
                  <rect x="-45" y="-13" width="90" height="18" rx="9" fill="#006B4F" />
                  <text x="0" y="0" textAnchor="middle" fill="#FFFFFF" fontSize="9" fontWeight="bold">
                    {highlightProduct.name}
                  </text>
                </g>
              </g>
            )}

            {/* SIMULATED CLIENT USER POSITION (STEP-BY-STEP MODE) */}
            {isNavigationMode && (
              <g transform={`translate(${currentCoords.x}, ${currentCoords.y})`}>
                <circle r="24" fill="#0284C7" opacity="0.25">
                  <animate attributeName="r" values="16;30;16" dur="1.2s" repeatCount="indefinite" />
                </circle>
                <circle r="12" fill="#0284C7" stroke="#FFFFFF" strokeWidth="3" />
                <circle r="4" fill="#FFFFFF" />
                <g transform="translate(0, 24)">
                  <rect x="-35" y="-10" width="70" height="16" rx="8" fill="#0284C7" />
                  <text x="0" y="1" textAnchor="middle" fill="#FFFFFF" fontSize="9" fontWeight="bold">
                    VOCÊ AQUI
                  </text>
                </g>
              </g>
            )}
          </svg>
        </div>

        {/* Selected Product Interactive Popup Card */}
        {selectedProductPopup && (
          <div className="absolute bottom-3 left-3 right-3 md:left-auto md:right-3 md:w-80 bg-white/95 backdrop-blur-md p-3.5 rounded-xl border border-emerald-900/15 shadow-xl flex flex-col gap-2 z-20 transition-all">
            <div className="flex items-start justify-between">
              <div>
                <span className="text-[10px] font-bold text-[#006B4F] uppercase tracking-wider bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-200">
                  {selectedProductPopup.aisle} · {selectedProductPopup.section}
                </span>
                <h4 className="font-bold text-gray-900 text-sm mt-1">{selectedProductPopup.name}</h4>
                <p className="text-xs text-gray-500">{selectedProductPopup.shelf} · R$ {selectedProductPopup.price.toFixed(2)}</p>
              </div>
              <button
                onClick={() => setSelectedProductPopup(null)}
                className="text-gray-400 hover:text-gray-600 p-1 text-xs"
              >
                ✕
              </button>
            </div>

            <div className="flex items-center gap-2 mt-1 pt-2 border-t border-gray-100">
              <button
                onClick={() => {
                  if (onSelectProduct) onSelectProduct(selectedProductPopup);
                }}
                className="flex-1 bg-[#006B4F] text-white text-xs font-semibold py-1.5 px-2.5 rounded-lg hover:bg-[#00523C] transition-colors flex items-center justify-center gap-1.5"
              >
                <Eye className="w-3.5 h-3.5" />
                Ver Detalhes
              </button>
              {onToggleCompleteProduct && productsOnList.some((p) => p.id === selectedProductPopup.id) && (
                <button
                  onClick={() => onToggleCompleteProduct(selectedProductPopup.id)}
                  className={`text-xs font-semibold py-1.5 px-2.5 rounded-lg border transition-colors flex items-center gap-1 ${
                    completedProductIds.includes(selectedProductPopup.id)
                      ? 'bg-emerald-50 text-emerald-700 border-emerald-300'
                      : 'bg-amber-50 text-amber-800 border-amber-300'
                  }`}
                >
                  <Check className="w-3.5 h-3.5" />
                  {completedProductIds.includes(selectedProductPopup.id) ? 'Pegado' : 'Marcar Pego'}
                </button>
              )}
            </div>
          </div>
        )}
      </div>

      {/* Map Footer Legend */}
      <div className="px-5 py-3 bg-gray-50 border-t border-gray-200/80 flex flex-wrap items-center justify-between gap-3 text-xs text-gray-600">
        <div className="flex flex-wrap items-center gap-4">
          <span className="flex items-center gap-1.5">
            <span className="w-3 h-3 rounded-full bg-[#2E8B57] inline-block border border-white"></span>
            Entrada
          </span>
          <span className="flex items-center gap-1.5">
            <span className="w-3 h-3 rounded-full bg-[#F4B400] inline-block border border-white"></span>
            Caixas
          </span>
          <span className="flex items-center gap-1.5">
            <span className="w-3 h-3 rounded-full bg-[#006B4F] inline-block border border-white"></span>
            Item na Lista
          </span>
          <span className="flex items-center gap-1.5">
            <span className="w-3 h-3 rounded-full bg-[#0284C7] inline-block border border-white"></span>
            Sua Posição
          </span>
        </div>
        <p className="text-[11px] text-gray-400">Clique nos pontos do mapa para interagir</p>
      </div>
    </div>
  );
};

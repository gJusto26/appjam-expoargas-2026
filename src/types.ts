export interface Product {
  id: number;
  name: string;
  brand: string;
  category: StoreCategory;
  aisle: string; // e.g. "Corredor 2"
  section: string; // e.g. "Massas e Grãos"
  shelf: string; // e.g. "Prateleira 3"
  price: number;
  available: boolean;
  image?: string;
  promotion?: boolean;
  oldPrice?: number;
  discountPercentage?: string;
  description?: string;
  coordinates: { x: number; y: number }; // Relative position on the SVG map (0-1000 coordinate space)
}

export type StoreCategory =
  | 'Massas e Grãos'
  | 'Laticínios'
  | 'Bebidas'
  | 'Carnes'
  | 'Limpeza'
  | 'Higiene'
  | 'Bebês'
  | 'Padaria'
  | 'Hortifruti'
  | 'Caixas';

export interface ShoppingListItem {
  product: Product;
  quantity: number;
  completed: boolean;
  addedAt: Date;
}

export interface StoreAisle {
  id: string; // "corredor-1", "corredor-2", etc.
  name: string; // "Corredor 1"
  category: StoreCategory;
  title: string; // "Padaria & Hortifruti"
  x: number;
  y: number;
  width: number;
  height: number;
  color: string;
  sequenceOrder: number; // For route optimization priority (1..N)
}

export interface RouteNavigationStep {
  stepIndex: number;
  title: string;
  description: string;
  aisleName: string;
  targetProductIds: number[];
  coordinates: { x: number; y: number };
}

export interface AnalyticsMetric {
  mostSearchedProducts: { name: string; count: number; category: string }[];
  mostSearchedCategories: { category: string; percentage: number }[];
  avgTimeSavedMinutes: number;
  navigationSuccessRate: number;
  totalListsCreated: number;
  highTrafficAisles: { aisle: string; congestion: 'Baixa' | 'Média' | 'Alta' }[];
}

export type ActiveTab = 'home' | 'search' | 'list' | 'map' | 'offers' | 'analytics';

export interface AISearchResult {
  interpretedIntent: string;
  suggestedProducts: string[];
  tips: string;
}

import { Product, RouteNavigationStep } from '../types';
import { STORE_AISLES_DATA } from '../data/products';

export interface RouteSummary {
  sortedProducts: Product[];
  totalDistanceMeters: number;
  estimatedTimeMinutes: number;
  routeWaypoints: { x: number; y: number; label: string; productId?: number }[];
  steps: RouteNavigationStep[];
}

export function calculateOptimizedRoute(products: Product[]): RouteSummary {
  if (products.length === 0) {
    return {
      sortedProducts: [],
      totalDistanceMeters: 0,
      estimatedTimeMinutes: 0,
      routeWaypoints: [{ x: 100, y: 520, label: 'Entrada' }],
      steps: [],
    };
  }

  // Map aisle name ("Corredor 1") to sequence order number (1..7)
  const aisleOrderMap: Record<string, number> = {};
  STORE_AISLES_DATA.forEach((aisle) => {
    aisleOrderMap[aisle.name] = aisle.sequenceOrder;
  });

  // Sort products strictly by aisle sequence order to minimize backtracking
  const sorted = [...products].sort((a, b) => {
    const orderA = aisleOrderMap[a.aisle] || 99;
    const orderB = aisleOrderMap[b.aisle] || 99;
    if (orderA !== orderB) return orderA - orderB;
    return a.coordinates.y - b.coordinates.y;
  });

  // Build waypoints starting at Entrance (100, 520)
  const waypoints: { x: number; y: number; label: string; productId?: number }[] = [
    { x: 100, y: 520, label: 'Entrada' },
  ];

  // Group items by aisle for steps
  const aisleGroups: Record<string, Product[]> = {};

  sorted.forEach((prod) => {
    waypoints.push({
      x: prod.coordinates.x,
      y: prod.coordinates.y,
      label: prod.name,
      productId: prod.id,
    });

    if (!aisleGroups[prod.aisle]) {
      aisleGroups[prod.aisle] = [];
    }
    aisleGroups[prod.aisle].push(prod);
  });

  // End point: Checkout / Caixas (800, 520)
  waypoints.push({ x: 800, y: 520, label: 'Caixas de Atendimento' });

  // Calculate Euclidean path distance in canvas units, convert to meters
  let canvasDistance = 0;
  for (let i = 0; i < waypoints.length - 1; i++) {
    const dx = waypoints[i + 1].x - waypoints[i].x;
    const dy = waypoints[i + 1].y - waypoints[i].y;
    canvasDistance += Math.sqrt(dx * dx + dy * dy);
  }

  // 1 canvas unit ~ 0.2 meters
  const totalDistanceMeters = Math.round(canvasDistance * 0.22);

  // Time: walking (1.1 m/s) + ~25 seconds per product pickup
  const walkingSeconds = totalDistanceMeters / 1.1;
  const pickupSeconds = products.length * 25;
  const totalSeconds = walkingSeconds + pickupSeconds;
  const estimatedTimeMinutes = Math.max(2, Math.round(totalSeconds / 60));

  // Build turn-by-turn steps
  const steps: RouteNavigationStep[] = [
    {
      stepIndex: 1,
      title: 'Ponto de Partida',
      description: 'Você está na Entrada do supermercado. Pegue seu carrinho ou cesta.',
      aisleName: 'Entrada',
      targetProductIds: [],
      coordinates: { x: 100, y: 520 },
    },
  ];

  let stepCounter = 2;
  const sortedAisles = Object.keys(aisleGroups).sort(
    (a, b) => (aisleOrderMap[a] || 99) - (aisleOrderMap[b] || 99)
  );

  sortedAisles.forEach((aisleName) => {
    const items = aisleGroups[aisleName];
    const itemNames = items.map((i) => `${i.name} (${i.shelf})`).join(', ');
    const firstCoords = items[0].coordinates;

    steps.push({
      stepIndex: stepCounter++,
      title: `Vá até o ${aisleName}`,
      description: `Localize na seçaõ: ${itemNames}.`,
      aisleName,
      targetProductIds: items.map((i) => i.id),
      coordinates: firstCoords,
    });
  });

  steps.push({
    stepIndex: stepCounter,
    title: 'Finalizar Compras nos Caixas',
    description: 'Siga para os Caixas de atendimento para efetuar o pagamento. Boa compra!',
    aisleName: 'Caixas',
    targetProductIds: [],
    coordinates: { x: 800, y: 520 },
  });

  return {
    sortedProducts: sorted,
    totalDistanceMeters,
    estimatedTimeMinutes,
    routeWaypoints: waypoints,
    steps,
  };
}

import {
  INVENTORY_CATALOG,
  estimateHighwayDistanceKm,
  type CityName,
} from '../data/inventoryCatalog';

export type FloorAccess = 'ground_or_lift' | 'floor_1_2' | 'floor_3_plus';
export type MoveMode = 'dedicated' | 'shared';

export interface QuoteCalcInput {
  fromCity: CityName;
  toCity: CityName;
  quantities: Record<string, number>;
  pickupFloor: FloorAccess;
  dropFloor: FloorAccess;
  moveMode: MoveMode;
  includeInsurance: boolean;
  declaredValue: number; // in INR
}

export interface SelectedInventoryLine {
  id: string;
  name: string;
  qty: number;
  cftTotal: number;
  isFragile: boolean;
}

export interface QuoteBreakdown {
  distanceKm: number;
  totalItems: number;
  totalCft: number;
  fragileCount: number;
  recommendedTruck: string;
  packingCost: number;
  transportCost: number;
  labourFloorCost: number;
  insuranceCost: number;
  subtotal: number;
  gstAmount: number;
  totalEstimate: number;
  itemsList: SelectedInventoryLine[];
}

export function recommendTruckByCft(cft: number): string {
  if (cft <= 590) return '14 ft Closed Container';
  if (cft <= 770) return '17 ft Closed Container';
  if (cft <= 1125) return '20 ft Heavy Container';
  return '32 ft SXL/MXL Container';
}

function floorCharge(access: FloorAccess, totalItems: number): number {
  if (totalItems === 0 || access === 'ground_or_lift') return 0;
  if (access === 'floor_1_2') return Math.max(800, totalItems * 65);
  return Math.max(1500, totalItems * 120);
}

export function calculateDetailedQuote(input: QuoteCalcInput): QuoteBreakdown {
  const distanceKm = estimateHighwayDistanceKm(input.fromCity, input.toCity);

  const itemsList: SelectedInventoryLine[] = [];
  let totalItems = 0;
  let totalCft = 0;
  let fragileCount = 0;

  for (const spec of INVENTORY_CATALOG) {
    const qty = input.quantities[spec.id] ?? 0;
    if (qty > 0) {
      totalItems += qty;
      const cftTotal = qty * spec.cft;
      totalCft += cftTotal;
      if (spec.isFragile) fragileCount += qty;
      itemsList.push({
        id: spec.id,
        name: spec.name,
        qty,
        cftTotal,
        isFragile: Boolean(spec.isFragile),
      });
    }
  }

  const recommendedTruck = recommendTruckByCft(totalCft);

  if (totalItems === 0) {
    return {
      distanceKm,
      totalItems: 0,
      totalCft: 0,
      fragileCount: 0,
      recommendedTruck,
      packingCost: 0,
      transportCost: 0,
      labourFloorCost: 0,
      insuranceCost: 0,
      subtotal: 0,
      gstAmount: 0,
      totalEstimate: 0,
      itemsList: [],
    };
  }

  // 5-layer packing material + crating for fragile goods
  const packingCost = Math.round(totalCft * 8.5 + fragileCount * 220);

  // Base transport: dedicated vs shared part-load
  const basePerKm =
    totalCft <= 590 ? 18 : totalCft <= 770 ? 22 : totalCft <= 1125 ? 27 : 34;
  const rawTransport =
    distanceKm <= 40
      ? 3500 + totalCft * 6
      : 3200 + distanceKm * basePerKm;
  const transportCost = Math.round(
    input.moveMode === 'shared' ? rawTransport * 0.72 : rawTransport
  );

  // Loading/unloading + floor surcharge
  const baseLabour = Math.max(1800, totalItems * 110);
  const labourFloorCost =
    baseLabour +
    floorCharge(input.pickupFloor, totalItems) +
    floorCharge(input.dropFloor, totalItems);

  // Optional All-Risk Transit Insurance (2% of declared value)
  const insuranceCost = input.includeInsurance
    ? Math.round(input.declaredValue * 0.02)
    : 0;

  const subtotal = packingCost + transportCost + labourFloorCost + insuranceCost;
  // 5% GST for logistics/GTA or 12% for full-service packing; use 5% GTA standard
  const gstAmount = Math.round(subtotal * 0.05);
  const totalEstimate = subtotal + gstAmount;

  return {
    distanceKm,
    totalItems,
    totalCft,
    fragileCount,
    recommendedTruck,
    packingCost,
    transportCost,
    labourFloorCost,
    insuranceCost,
    subtotal,
    gstAmount,
    totalEstimate,
    itemsList,
  };
}

export interface SavedQuoteRecord {
  id: string;
  createdAt: string;
  fromCity: string;
  toCity: string;
  distanceKm: number;
  recommendedTruck: string;
  moveMode: MoveMode;
  pickupFloor: FloorAccess;
  dropFloor: FloorAccess;
  includeInsurance: boolean;
  declaredValue: number;
  breakdown: QuoteBreakdown;
}

const STORAGE_KEY = 'gatiway_saved_quotes_v1';

export function loadSavedQuotes(): SavedQuoteRecord[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function saveQuoteRecord(record: SavedQuoteRecord): SavedQuoteRecord[] {
  const existing = loadSavedQuotes().filter((q) => q.id !== record.id);
  const updated = [record, ...existing].slice(0, 10);
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
  } catch {
    // Ignore storage quota errors
  }
  return updated;
}

export function deleteSavedQuote(id: string): SavedQuoteRecord[] {
  const updated = loadSavedQuotes().filter((q) => q.id !== id);
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
  } catch {
    // Ignore
  }
  return updated;
}

export function formatINR(amount: number): string {
  return `₹${amount.toLocaleString('en-IN')}`;
}

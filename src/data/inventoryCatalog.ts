export type RoomCategory =
  | 'Living Room'
  | 'Bedroom'
  | 'Kitchen & Dining'
  | 'Appliances & Vehicles';

export interface InventoryItemSpec {
  id: string;
  name: string;
  category: RoomCategory;
  cft: number;
  isFragile?: boolean;
}

export const ROOM_CATEGORIES: RoomCategory[] = [
  'Living Room',
  'Bedroom',
  'Kitchen & Dining',
  'Appliances & Vehicles',
];

export const INVENTORY_CATALOG: InventoryItemSpec[] = [
  // Living Room
  { id: 'sofa-3', name: '3-Seater Sofa', category: 'Living Room', cft: 45 },
  { id: 'sofa-2', name: '2-Seater / Loveseat', category: 'Living Room', cft: 30 },
  { id: 'coffee-table', name: 'Center / Coffee Table', category: 'Living Room', cft: 15, isFragile: true },
  { id: 'tv-unit', name: 'TV Cabinet / Console', category: 'Living Room', cft: 22 },
  { id: 'led-tv', name: 'LED / Smart TV (43"–65")', category: 'Living Room', cft: 12, isFragile: true },
  { id: 'bookshelf', name: 'Bookshelf / Showcase', category: 'Living Room', cft: 25 },
  { id: 'ac-split', name: 'Split / Window AC', category: 'Living Room', cft: 16, isFragile: true },

  // Bedroom
  { id: 'king-bed', name: 'King / Queen Bed (Dismantled)', category: 'Bedroom', cft: 55 },
  { id: 'single-bed', name: 'Single Bed', category: 'Bedroom', cft: 30 },
  { id: 'mattress', name: 'Mattress (Double/Single)', category: 'Bedroom', cft: 18 },
  { id: 'wardrobe', name: '2-Door / 3-Door Almirah', category: 'Bedroom', cft: 48 },
  { id: 'dressing-table', name: 'Dressing Table with Mirror', category: 'Bedroom', cft: 22, isFragile: true },
  { id: 'study-desk', name: 'Study Table & Office Chair', category: 'Bedroom', cft: 24 },

  // Kitchen & Dining
  { id: 'dining-4', name: '4-Seater Dining Set', category: 'Kitchen & Dining', cft: 45, isFragile: true },
  { id: 'dining-6', name: '6-Seater Dining Set', category: 'Kitchen & Dining', cft: 65, isFragile: true },
  { id: 'fridge-double', name: 'Double-Door Refrigerator', category: 'Kitchen & Dining', cft: 32, isFragile: true },
  { id: 'microwave', name: 'Microwave / OTG Oven', category: 'Kitchen & Dining', cft: 8, isFragile: true },
  { id: 'gas-stove', name: 'Gas Stove & Cylinder', category: 'Kitchen & Dining', cft: 10 },
  { id: 'carton-box', name: 'Standard Packed Carton (Utensils/Clothes)', category: 'Kitchen & Dining', cft: 6 },

  // Appliances & Vehicles
  { id: 'washing-machine', name: 'Washing Machine (Front/Top)', category: 'Appliances & Vehicles', cft: 22, isFragile: true },
  { id: 'inverter', name: 'Inverter + Battery Set', category: 'Appliances & Vehicles', cft: 12 },
  { id: 'ro-purifier', name: 'RO Water Purifier', category: 'Appliances & Vehicles', cft: 5, isFragile: true },
  { id: 'two-wheeler', name: 'Scooter / Motorcycle', category: 'Appliances & Vehicles', cft: 55, isFragile: true },
  { id: 'hatchback-car', name: 'Hatchback / Sedan Car', category: 'Appliances & Vehicles', cft: 280, isFragile: true },
];

export const CITIES = [
  'Delhi NCR / Noida',
  'Gurugram',
  'Jaipur',
  'Chandigarh',
  'Ludhiana',
  'Lucknow',
  'Ahmedabad',
  'Indore',
  'Mumbai',
  'Pune',
  'Bengaluru',
  'Hyderabad',
  'Chennai',
  'Kolkata',
] as const;

export type CityName = (typeof CITIES)[number];

const CITY_COORDS: Record<CityName, [number, number]> = {
  'Delhi NCR / Noida': [28.58, 77.33],
  Gurugram: [28.46, 77.03],
  Jaipur: [26.91, 75.79],
  Chandigarh: [30.73, 76.78],
  Ludhiana: [30.9, 75.86],
  Lucknow: [26.85, 80.95],
  Ahmedabad: [23.02, 72.57],
  Indore: [22.72, 75.86],
  Mumbai: [19.08, 72.88],
  Pune: [18.52, 73.86],
  Bengaluru: [12.97, 77.59],
  Hyderabad: [17.39, 78.49],
  Chennai: [13.08, 80.27],
  Kolkata: [22.57, 88.36],
};

/**
 * Computes approximate road distance in km (haversine * 1.22 highway factor).
 */
export function estimateHighwayDistanceKm(from: CityName, to: CityName): number {
  if (from === to) return 25; // Local city move
  const [lat1, lon1] = CITY_COORDS[from];
  const [lat2, lon2] = CITY_COORDS[to];
  const toRad = (deg: number) => (deg * Math.PI) / 180;
  const R = 6371;
  const dLat = toRad(lat2 - lat1);
  const dLon = toRad(lon2 - lon1);
  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLon / 2) ** 2;
  const straightKm = 2 * R * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return Math.round((straightKm * 1.22) / 10) * 10;
}

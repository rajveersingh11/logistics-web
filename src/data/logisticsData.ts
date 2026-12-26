import { assetUrl } from '../config/brand';

export interface ServiceItem {
  id: string;
  title: string;
  description: string;
  badges: string[];
  defaultQuoteTab: 'packers' | 'freight';
  defaultHomeSize?: string;
  iconName: 'home' | 'building' | 'car' | 'truck';
}

export interface FleetTruck {
  id: string;
  name: string;
  dimensions: string;
  payload: string;
  bodyType: 'Closed Container' | 'Open / Container';
  bestFor: string;
  idealVolume: string;
  imageSrc: string;
}

export interface PackagingLayer {
  layer: number;
  name: string;
  material: string;
  purpose: string;
}

export interface PricingRow {
  homeSize: string;
  local: string;
  upTo300: string;
  km300to1000: string;
  above1000: string;
}

export interface RouteCorridor {
  from: string;
  to: string;
  transitTime: string;
  startingRate: string;
}

export interface ProcessStep {
  step: string;
  title: string;
  description: string;
}

export interface ReviewItem {
  id: string;
  name: string;
  routeTag: string;
  rating: number;
  quote: string;
  verifiedDate: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface TrackingEvent {
  status: string;
  location: string;
  timestamp: string;
  completed: boolean;
}

export interface TrackingRecord {
  lrNumber: string;
  route: string;
  vehicle: string;
  eta: string;
  currentStatus: string;
  events: TrackingEvent[];
}

export const CORE_SERVICES: ServiceItem[] = [
  {
    id: 'house-shifting',
    title: 'House & Local Shifting',
    description:
      'Complete room-by-room packing with multi-layer bubble wrap, 5-ply cartons, furniture dismantling, and careful placement at your new home.',
    badges: ['Insured', 'Zero Hidden Fees'],
    defaultQuoteTab: 'packers',
    defaultHomeSize: '2 BHK',
    iconName: 'home',
  },
  {
    id: 'intercity-relocation',
    title: 'Intercity & Domestic Relocation',
    description:
      'Door-to-door domestic household & office moves across 28 states in weather-proof closed container trucks with real-time GPS tracking.',
    badges: ['GPS Enabled', 'Door-to-Door'],
    defaultQuoteTab: 'packers',
    defaultHomeSize: '3 BHK',
    iconName: 'building',
  },
  {
    id: 'vehicle-transport',
    title: 'Car & Bike Transport',
    description:
      'Scratch-free relocation using hydraulic enclosed car carriers, wheel chocks, and foam-wrapped two-wheeler crating with condition reports.',
    badges: ['Enclosed Carrier', 'Insured'],
    defaultQuoteTab: 'packers',
    defaultHomeSize: 'Vehicle',
    iconName: 'car',
  },
  {
    id: 'b2b-freight',
    title: 'B2B Logistics & Full Truck Load',
    description:
      'Dedicated 14ft to 32ft closed containers and open trucks for commercial cargo, factory dispatches, palletized goods, and return loads.',
    badges: ['GST Invoice', 'GPS Enabled'],
    defaultQuoteTab: 'freight',
    iconName: 'truck',
  },
];

export const FLEET_TRUCKS: FleetTruck[] = [
  {
    id: '14ft',
    name: '14 ft Closed Container (Eicher)',
    dimensions: '14 × 6.5 × 6.5 ft',
    payload: '3.5 – 4.0 Tons',
    bodyType: 'Closed Container',
    bestFor: '1 BHK / 2 BHK shifting or light commercial electronics & FMCG cartons.',
    idealVolume: 'Up to 590 cu. ft.',
    imageSrc: assetUrl('images/fleet-14ft.png'),
  },
  {
    id: '17ft',
    name: '17 ft Closed Container',
    dimensions: '17 × 6.5 × 7.0 ft',
    payload: '5.0 – 6.0 Tons',
    bodyType: 'Closed Container',
    bestFor: 'Complete 2 BHK / compact 3 BHK homes or mid-size B2B wholesale dispatches.',
    idealVolume: 'Up to 770 cu. ft.',
    imageSrc: assetUrl('images/fleet-17ft.png'),
  },
  {
    id: '20ft',
    name: '20 ft Heavy Container',
    dimensions: '20 × 7.5 × 7.5 ft',
    payload: '7.0 – 9.0 Tons',
    bodyType: 'Closed Container',
    bestFor: '3 BHK / 4 BHK villas, office setups, and industrial machinery parts.',
    idealVolume: 'Up to 1,125 cu. ft.',
    imageSrc: assetUrl('images/fleet-20ft.png'),
  },
  {
    id: '32ft',
    name: '32 ft SXL / MXL Container & Open',
    dimensions: '32 × 8.0 × 8.0 ft',
    payload: '9.0 – 15.0 Tons',
    bodyType: 'Open / Container',
    bestFor: 'High-volume B2B FTL cargo, palletized e-commerce, and multi-home consolidations.',
    idealVolume: 'Up to 2,048 cu. ft.',
    imageSrc: assetUrl('images/fleet-32ft.png'),
  },
];

export const PACKAGING_LAYERS: PackagingLayer[] = [
  {
    layer: 1,
    name: 'Soft Foam Guard',
    material: 'EPE Foam Sheets & Corner Protectors',
    purpose: 'Cushions wood polish, glass edges, and appliance corners against surface scuffs.',
  },
  {
    layer: 2,
    name: 'Air-Cushion Bubble Wrap',
    material: 'Heavy-Duty Double-Layer Bubble Roll',
    purpose: 'Absorbs road vibration for LED TVs, crockery, mirrors, and fragile electronics.',
  },
  {
    layer: 3,
    name: 'Corrugated Sheet Roll',
    material: '3-Ply Kraft Corrugated Wrapping',
    purpose: 'Adds rigid structural armor around refrigerators, washing machines, and sofas.',
  },
  {
    layer: 4,
    name: 'Waterproof Stretch Lamination',
    material: 'LDPE Shrink & Stretch Film',
    purpose: 'Seals out monsoon moisture, highway dust, and humidity during long-haul transit.',
  },
  {
    layer: 5,
    name: 'Tamper-Proof Strapping & Tape',
    material: 'BOPP Branded Tape & Nylon Straps',
    purpose: 'Locks every carton with numbered inventory stickers for zero-loss unloading.',
  },
];

export const PRICING_TABLE: PricingRow[] = [
  {
    homeSize: '1 BHK',
    local: '₹4,500 – ₹7,500',
    upTo300: '₹8,500 – ₹13,500',
    km300to1000: '₹14,000 – ₹21,000',
    above1000: '₹20,000 – ₹29,000',
  },
  {
    homeSize: '2 BHK',
    local: '₹7,000 – ₹11,500',
    upTo300: '₹13,000 – ₹19,500',
    km300to1000: '₹20,000 – ₹31,000',
    above1000: '₹28,000 – ₹42,000',
  },
  {
    homeSize: '3 BHK',
    local: '₹10,500 – ₹16,500',
    upTo300: '₹18,000 – ₹27,000',
    km300to1000: '₹27,000 – ₹41,000',
    above1000: '₹38,000 – ₹56,000',
  },
  {
    homeSize: '4 BHK / Villa',
    local: '₹14,500 – ₹22,000',
    upTo300: '₹24,000 – ₹36,000',
    km300to1000: '₹36,000 – ₹54,000',
    above1000: '₹50,000 – ₹74,000',
  },
];

export const POPULAR_ROUTES: RouteCorridor[] = [
  { from: 'Delhi NCR / Noida', to: 'Jaipur', transitTime: '1 Day', startingRate: '₹8,500' },
  { from: 'Delhi NCR / Noida', to: 'Mumbai', transitTime: '3–4 Days', startingRate: '₹21,000' },
  { from: 'Delhi NCR / Noida', to: 'Pune', transitTime: '3–4 Days', startingRate: '₹22,500' },
  { from: 'Delhi NCR / Noida', to: 'Bengaluru', transitTime: '4–5 Days', startingRate: '₹26,000' },
  { from: 'Delhi NCR / Noida', to: 'Hyderabad', transitTime: '3–4 Days', startingRate: '₹23,500' },
  { from: 'Delhi NCR / Noida', to: 'Ahmedabad', transitTime: '2–3 Days', startingRate: '₹16,500' },
  { from: 'Delhi NCR / Noida', to: 'Ludhiana', transitTime: '1 Day', startingRate: '₹9,500' },
  { from: 'Delhi NCR / Noida', to: 'Chandigarh', transitTime: '1 Day', startingRate: '₹8,000' },
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    step: '01',
    title: 'Share Details / Video Survey',
    description:
      'Submit your move route online or book a quick 10-minute WhatsApp video walkthrough of your items.',
  },
  {
    step: '02',
    title: 'Get Written Fixed Quote',
    description:
      'Receive an itemized GST-compliant quote with zero hidden floor, packing, or toll surprises.',
  },
  {
    step: '03',
    title: 'Safe Packing & GPS Transit',
    description:
      'Our uniformed crew packs with 5-layer protection and dispatches in GPS-tracked closed containers.',
  },
  {
    step: '04',
    title: 'On-Time Delivery & Unpacking',
    description:
      'Doorstep delivery on schedule with carton unpacking, appliance placement, and debris clearance.',
  },
];

export const CUSTOMER_REVIEWS: ReviewItem[] = [
  {
    id: 'rev-1',
    name: 'Ankit Verma',
    routeTag: 'Noida → Bengaluru • 2 BHK',
    rating: 5,
    quote:
      'Booked after a 10-minute WhatsApp video survey. Everything including my 55-inch TV and glass dining table reached Whitefield in 4 days without a single scratch.',
    verifiedDate: 'Nov 2026',
  },
  {
    id: 'rev-2',
    name: 'Priya Nair',
    routeTag: 'Gurugram → Pune • 3 BHK + Car',
    rating: 5,
    quote:
      'Transparent written quote—no last-minute labour or packing surcharge like local movers. The live GPS link kept us stress-free throughout transit.',
    verifiedDate: 'Dec 2026',
  },
  {
    id: 'rev-3',
    name: 'Sandeep Bansal (B2B)',
    routeTag: 'Delhi NCR → Ahmedabad • 20ft FTL',
    rating: 5,
    quote:
      'We use Gatiway for weekly commercial carton dispatches. Trucks report on time, LR copies are clean for GST input credit, and rates are very fair.',
    verifiedDate: 'Dec 2026',
  },
  {
    id: 'rev-4',
    name: 'Megha Kapoor',
    routeTag: 'Indirapuram → Chandigarh • 1 BHK',
    rating: 5,
    quote:
      'Same-night loading and next-afternoon delivery in Sector 22. The crew was polite, fast, and reassembled our bed and washing machine cleanly.',
    verifiedDate: 'Oct 2026',
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    question: 'Is transit insurance included or optional?',
    answer:
      'We offer comprehensive all-risk transit insurance (typically 1.5%–3% of declared goods value) with official policy documentation, as well as carrier-risk coverage. Our coordinator explains both options transparently before booking.',
  },
  {
    question: 'How early should I book my shifting or truck?',
    answer:
      'For local city shifting or B2B FTL trucks, 24–48 hours advance notice is ideal. For intercity domestic moves—especially month-ends and weekends—we recommend booking 4–7 days in advance to lock your preferred slot.',
  },
  {
    question: 'How do you protect fragile items, TVs, and appliances?',
    answer:
      'All fragile goods undergo our 5-layer packing protocol: EPE foam guard, double-layer bubble wrap, 3-ply corrugated sheet, waterproof stretch lamination, and dedicated wooden/heavy-duty carton crating for LED TVs and marble tops.',
  },
  {
    question: 'What is your cancellation or rescheduling policy?',
    answer:
      'Free rescheduling is available up to 24 hours before the scheduled pickup slot. If you cancel more than 48 hours prior, 100% of any token advance is refunded within 3–5 business days.',
  },
  {
    question: 'What are the payment terms? Do you accept UPI or GST billing?',
    answer:
      'You pay only a small booking token (10%) to block the vehicle, 70% upon loading & LR generation, and the final 20% at safe delivery. We accept UPI, NEFT/RTGS, and issue full GST tax invoices for corporate reimbursements and B2B clients.',
  },
];

export const SAMPLE_TRACKING_RECORDS: Record<string, TrackingRecord> = {
  'LR-2026-8841': {
    lrNumber: 'LR-2026-8841',
    route: 'Noida Sector 62 → Bengaluru (Whitefield)',
    vehicle: '17 ft Closed Container • HR-55-AN-4821',
    eta: 'Arriving Tomorrow, 11:30 AM',
    currentStatus: 'In Transit — Crossing Nagpur Hub',
    events: [
      {
        status: 'Packing Completed & LR Issued',
        location: 'Noida Sector 62, UP',
        timestamp: '24 Dec, 02:15 PM',
        completed: true,
      },
      {
        status: 'Dispatched via Agra–Gwalior Expressway',
        location: 'Agra Toll Plaza, UP',
        timestamp: '24 Dec, 08:40 PM',
        completed: true,
      },
      {
        status: 'In Transit — GPS Checkpoint Cleared',
        location: 'Nagpur Logistics Hub, MH',
        timestamp: '26 Dec, 10:15 AM',
        completed: true,
      },
      {
        status: 'Out for Doorstep Delivery & Unpacking',
        location: 'Whitefield, Bengaluru, KA',
        timestamp: 'Expected 27 Dec, 11:30 AM',
        completed: false,
      },
    ],
  },
  'LR-2026-9102': {
    lrNumber: 'LR-2026-9102',
    route: 'Gurugram Udyog Vihar → Mumbai (Andheri East)',
    vehicle: '20 ft Closed Container • DL-1L-AB-7714',
    eta: 'Delivered Successfully',
    currentStatus: 'Delivered & POD Signed',
    events: [
      {
        status: 'B2B Palletized Cargo Loaded',
        location: 'Gurugram, HR',
        timestamp: '22 Dec, 04:00 PM',
        completed: true,
      },
      {
        status: 'Crossed Vadodara Transit Hub',
        location: 'Vadodara, GJ',
        timestamp: '24 Dec, 06:30 AM',
        completed: true,
      },
      {
        status: 'Reached Bhiwandi Distribution Center',
        location: 'Bhiwandi, MH',
        timestamp: '25 Dec, 09:20 AM',
        completed: true,
      },
      {
        status: 'Delivered & Digital POD Signed',
        location: 'Andheri East, Mumbai, MH',
        timestamp: '25 Dec, 02:45 PM',
        completed: true,
      },
    ],
  },
};

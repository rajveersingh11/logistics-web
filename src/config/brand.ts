export const BRAND = {
  name: 'Gatiway Logistics & Packers',
  shortName: 'Gatiway',
  tagline: 'Packers, Movers & B2B Freight Across India',
  gstin: '07AAACB8421M1Z5',
  pan: 'AAACB8421M',
  phoneDisplay: '+91 98100 45210',
  phoneRaw: '+919810045210',
  whatsappNumber: '919810045210',
  email: 'dispatch@gatiway.in',
  managerName: 'Rajesh Sharma (Operations Head)',
  managerPhone: '+91 98100 45211',
  officeAddress:
    'Plot 42, Transport Nagar, Sector 62, Noida, Uttar Pradesh 201309',
  warehouseAddress:
    'Warehouse Hub B-14, NH-48 Logistics Park, Gurugram, Haryana 122004',
  googleRating: '4.9',
  reviewCount: '1,420+',
  totalMoves: '10,000+',
} as const;

export const NAV_LINKS = [
  { label: 'Home Shifting', href: '#services' },
  { label: 'Office Relocation', href: '#services' },
  { label: 'Vehicle Transport', href: '#services' },
  { label: 'B2B Freight', href: '#services' },
  { label: 'Fleet', href: '#fleet' },
  { label: 'Pricing', href: '#pricing' },
  { label: 'Calculator', href: '#calculator' },
  { label: 'Routes', href: '#routes' },
] as const;

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${BRAND.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export function assetUrl(path: string): string {
  return `${import.meta.env.BASE_URL}${path.replace(/^\/+/, '')}`;
}

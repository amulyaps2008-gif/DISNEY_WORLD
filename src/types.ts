export const FREE_SHIPPING_THRESHOLD = 1500;
export const STANDARD_SHIPPING_FEE = 149;
export const PROMO_CODE = 'DISNEY10';
export const PROMO_DISCOUNT_RATE = 0.1;

export type ProductCategory =
  | 'All'
  | 'Mickey & Friends'
  | 'Princesses'
  | 'Plush & Gifts';

export interface ProductEdition {
  id: string;
  label: string;
  swatch: string;
  accent?: string;
}

export interface Product {
  id: string;
  name: string;
  category: Exclude<ProductCategory, 'All'>;
  character?: string;
  keywords?: string[];
  highlight: string;
  description: string;
  price: number;
  rating: number;
  reviewCount: number;
  ageRange: string;
  featuredRank: number;
  tag?: string;
  image?: string;
  imageAlt: string;
  illustrationKey?:
    | 'velvet_debut'
    | 'riviera_cabana'
    | 'ribbon_accessories'
    | 'cinderella_slipper'
    | 'pooh_honey_bear';
  editions: ProductEdition[];
  whatsIncluded: string[];
  dimensions?: string;
}

export interface CartItem {
  key: string; // `${productId}::${editionId}`
  productId: string;
  editionId: string;
  quantity: number;
}

export interface CheckoutFormData {
  fullName: string;
  email: string;
  phone: string;
  address: string;
  city: string;
  pinCode: string;
  paymentMethod: 'upi' | 'card' | 'cod';
}

export interface OrderConfirmation {
  orderId: string;
  placedAt: string;
  estimatedDelivery: string;
  customer: CheckoutFormData;
  items: Array<{
    key: string;
    name: string;
    editionLabel: string;
    editionSwatch: string;
    quantity: number;
    unitPrice: number;
    lineTotal: number;
  }>;
  subtotal: number;
  discount: number;
  promoCodeApplied: string | null;
  shipping: number;
  total: number;
}

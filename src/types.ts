// Core types for the IRIS Footwear Store

export type Audience = 'women';

export type ShoeType =
  | 'sandals'
  | 'heels'
  | 'sneakers'
  | 'flats'
  | 'boots'
  | 'slippers'
  | 'wedges'
  | 'loafers';

export type Category =
  | 'casual'
  | 'formal'
  | 'sports'
  | 'traditional'
  | 'comfort';

export type ColorName =
  | 'black'
  | 'white'
  | 'red'
  | 'pink'
  | 'brown'
  | 'beige'
  | 'gold'
  | 'silver'
  | 'navy'
  | 'burgundy'
  | 'olive'
  | 'rose-gold';

export interface ProductImage {
  src: string;
  alt: string;
  width: number;
  height: number;
}

export interface ProductVariant {
  size: number; // Myanmar standard sizes (35-42 for women)
  color: ColorName;
  colorHex: string;
  sku: string;
  stock: number; // -1 means unlimited, 0 means out of stock
}

export interface Product {
  id: string;
  slug: string;
  sku: string;
  name: string;
  nameMy: string;
  shortDescription: string;
  description: string;
  brand: string;
  category: Category;
  audience: Audience;
  shoeType: ShoeType;
  tags: string[];
  images: ProductImage[];
  price: number; // in MMK (minor units not needed for MMK)
  compareAtPrice?: number;
  currency: 'MMK';
  variants: ProductVariant[];
  featured: boolean;
  isNew: boolean;
  isSale: boolean;
  active: boolean;
  materials: string[];
  careInstructions: string[];
  createdAt: string;
}

export interface CartItem {
  productId: string;
  variantSku: string;
  size: number;
  color: ColorName;
  quantity: number;
  unitPrice: number;
}

export interface Cart {
  version: 1;
  items: CartItem[];
  updatedAt: string;
}

export interface StoreConfig {
  name: string;
  nameMy: string;
  tagline: string;
  description: string;
  phone: string;
  email: string;
  telegram: string;
  viber: string;
  messenger: string;
  whatsapp: string;
  facebook: string;
  address: string;
  hours: string;
  currency: 'MMK';
  freeDeliveryThreshold: number;
  defaultDeliveryFee: number;
}

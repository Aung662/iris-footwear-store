// Search and filter utilities
import type { Product, Category, ShoeType, ColorName } from '@/types';

/**
 * Normalize search text for comparison
 */
export function normalizeSearch(text: string): string {
  return text
    .toLowerCase()
    .trim()
    .replace(/[^\w\s\u1000-\u109F-]/g, ''); // Keep Burmese unicode range
}

/**
 * Search products by text query
 * Searches name, nameMy, brand, category, tags, shoeType
 */
export function searchProducts(products: Product[], query: string): Product[] {
  if (!query.trim()) return products;
  
  const normalized = normalizeSearch(query);
  
  return products.filter(product => {
    const searchableText = [
      product.name,
      product.nameMy,
      product.brand,
      product.category,
      product.shoeType,
      ...product.tags,
    ]
      .join(' ')
      .toLowerCase();
    
    return normalizeSearch(searchableText).includes(normalized);
  });
}

export interface FilterOptions {
  category?: Category;
  shoeType?: ShoeType;
  color?: ColorName;
  minPrice?: number;
  maxPrice?: number;
  isNew?: boolean;
  isSale?: boolean;
  inStock?: boolean;
  sortBy?: 'featured' | 'newest' | 'price-low' | 'price-high' | 'name';
}

/**
 * Filter products by options
 */
export function filterProducts(products: Product[], options: FilterOptions): Product[] {
  let result = [...products];

  if (options.category) {
    result = result.filter(p => p.category === options.category);
  }

  if (options.shoeType) {
    result = result.filter(p => p.shoeType === options.shoeType);
  }

  if (options.color) {
    result = result.filter(p => 
      p.variants.some(v => v.color === options.color)
    );
  }

  if (options.minPrice !== undefined) {
    result = result.filter(p => p.price >= options.minPrice!);
  }

  if (options.maxPrice !== undefined) {
    result = result.filter(p => p.price <= options.maxPrice!);
  }

  if (options.isNew === true) {
    result = result.filter(p => p.isNew);
  }

  if (options.isSale === true) {
    result = result.filter(p => p.isSale);
  }

  if (options.inStock === true) {
    result = result.filter(p => 
      p.variants.some(v => v.stock > 0)
    );
  }

  // Sort
  result = sortProducts(result, options.sortBy || 'featured');

  return result;
}

/**
 * Sort products
 */
export function sortProducts(products: Product[], sortBy: string): Product[] {
  const sorted = [...products];

  switch (sortBy) {
    case 'newest':
      sorted.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
      break;
    case 'price-low':
      sorted.sort((a, b) => a.price - b.price);
      break;
    case 'price-high':
      sorted.sort((a, b) => b.price - a.price);
      break;
    case 'name':
      sorted.sort((a, b) => a.name.localeCompare(b.name));
      break;
    case 'featured':
    default:
      sorted.sort((a, b) => {
        if (a.featured && !b.featured) return -1;
        if (!a.featured && b.featured) return 1;
        return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
      });
      break;
  }

  return sorted;
}

/**
 * Get available sizes for a product
 */
export function getAvailableSizes(product: Product): number[] {
  const sizes = new Set<number>();
  product.variants.forEach(v => {
    if (v.stock > 0) sizes.add(v.size);
  });
  return Array.from(sizes).sort((a, b) => a - b);
}

/**
 * Get available colors for a product
 */
export function getAvailableColors(product: Product): { name: ColorName; hex: string }[] {
  const colors = new Map<string, { name: ColorName; hex: string }>();
  product.variants.forEach(v => {
    if (v.stock > 0 && !colors.has(v.color)) {
      colors.set(v.color, { name: v.color, hex: v.colorHex });
    }
  });
  return Array.from(colors.values());
}

/**
 * Check if a specific variant is in stock
 */
export function isVariantInStock(product: Product, size: number, color: ColorName): boolean {
  const variant = product.variants.find(v => v.size === size && v.color === color);
  return variant ? variant.stock > 0 : false;
}

/**
 * Parse URL search params into filter options
 */
export function parseFilterParams(params: URLSearchParams): FilterOptions {
  const options: FilterOptions = {};

  const category = params.get('category');
  if (category && isValidCategory(category)) options.category = category as Category;

  const shoeType = params.get('type');
  if (shoeType && isValidShoeType(shoeType)) options.shoeType = shoeType as ShoeType;

  const color = params.get('color');
  if (color && isValidColor(color)) options.color = color as ColorName;

  const minPrice = params.get('minPrice');
  if (minPrice) options.minPrice = parseInt(minPrice, 10);

  const maxPrice = params.get('maxPrice');
  if (maxPrice) options.maxPrice = parseInt(maxPrice, 10);

  const isNew = params.get('new');
  if (isNew === 'true') options.isNew = true;

  const isSale = params.get('sale');
  if (isSale === 'true') options.isSale = true;

  const inStock = params.get('instock');
  if (inStock === 'true') options.inStock = true;

  const sortBy = params.get('sort');
  if (sortBy) options.sortBy = sortBy as FilterOptions['sortBy'];

  return options;
}

// Validation helpers
const VALID_CATEGORIES: Category[] = ['casual', 'formal', 'sports', 'traditional', 'comfort'];
const VALID_SHOE_TYPES: ShoeType[] = ['sandals', 'heels', 'sneakers', 'flats', 'boots', 'slippers', 'wedges', 'loafers'];
const VALID_COLORS: ColorName[] = ['black', 'white', 'red', 'pink', 'brown', 'beige', 'gold', 'silver', 'navy', 'burgundy', 'olive', 'rose-gold'];

function isValidCategory(val: string): val is Category {
  return VALID_CATEGORIES.includes(val as Category);
}

function isValidShoeType(val: string): val is ShoeType {
  return VALID_SHOE_TYPES.includes(val as ShoeType);
}

function isValidColor(val: string): val is ColorName {
  return VALID_COLORS.includes(val as ColorName);
}

// Cart management with versioned localStorage persistence
// This runs client-side only

import type { Cart, CartItem } from '@/types';

const CART_STORAGE_KEY = 'iris_footwear_cart';
const CURRENT_CART_VERSION = 1 as const;
const MAX_QUANTITY = 10;

/**
 * Get cart from localStorage with safe parsing and migration
 */
export function getCart(): Cart {
  if (typeof window === 'undefined') {
    return { version: CURRENT_CART_VERSION, items: [], updatedAt: '' };
  }

  try {
    const raw = localStorage.getItem(CART_STORAGE_KEY);
    if (!raw) return { version: CURRENT_CART_VERSION, items: [], updatedAt: '' };

    const parsed = JSON.parse(raw);

    // Version migration: if schema changes in future, handle here
    if (!parsed || typeof parsed !== 'object') {
      return { version: CURRENT_CART_VERSION, items: [], updatedAt: '' };
    }

    // Migrate or validate
    if (parsed.version !== CURRENT_CART_VERSION) {
      // Future: add migration logic here
      console.warn('Cart version mismatch, resetting cart');
      localStorage.removeItem(CART_STORAGE_KEY);
      return { version: CURRENT_CART_VERSION, items: [], updatedAt: '' };
    }

    // Validate items array
    if (!Array.isArray(parsed.items)) {
      return { version: CURRENT_CART_VERSION, items: [], updatedAt: '' };
    }

    // Filter out invalid items
    const validItems = parsed.items.filter((item: CartItem) => isValidCartItem(item));

    return {
      version: CURRENT_CART_VERSION,
      items: validItems,
      updatedAt: parsed.updatedAt || new Date().toISOString(),
    };
  } catch {
    // Corrupt data — reset
    console.warn('Corrupt cart data, resetting');
    localStorage.removeItem(CART_STORAGE_KEY);
    return { version: CURRENT_CART_VERSION, items: [], updatedAt: '' };
  }
}

/**
 * Save cart to localStorage
 */
export function saveCart(cart: Cart): void {
  if (typeof window === 'undefined') return;
  try {
    localStorage.setItem(CART_STORAGE_KEY, JSON.stringify({
      ...cart,
      updatedAt: new Date().toISOString(),
    }));
  } catch {
    console.warn('Failed to save cart to localStorage');
  }
}

/**
 * Add item to cart
 */
export function addToCart(
  productId: string,
  variantSku: string,
  size: number,
  color: string,
  unitPrice: number,
  quantity: number = 1
): Cart {
  const cart = getCart();
  const existingIndex = cart.items.findIndex(
    item => item.variantSku === variantSku
  );

  if (existingIndex >= 0) {
    // Update quantity
    const newQty = Math.min(
      cart.items[existingIndex].quantity + quantity,
      MAX_QUANTITY
    );
    cart.items[existingIndex] = {
      ...cart.items[existingIndex],
      quantity: newQty,
    };
  } else {
    cart.items.push({
      productId,
      variantSku,
      size,
      color: color as CartItem['color'],
      quantity: Math.min(quantity, MAX_QUANTITY),
      unitPrice: Math.round(unitPrice),
    });
  }

  saveCart(cart);
  return cart;
}

/**
 * Update item quantity
 */
export function updateCartQuantity(variantSku: string, quantity: number): Cart {
  const cart = getCart();
  const item = cart.items.find(i => i.variantSku === variantSku);
  if (!item) return cart;

  if (quantity <= 0) {
    return removeFromCart(variantSku);
  }

  item.quantity = Math.min(Math.floor(quantity), MAX_QUANTITY);
  saveCart(cart);
  return cart;
}

/**
 * Remove item from cart
 */
export function removeFromCart(variantSku: string): Cart {
  const cart = getCart();
  cart.items = cart.items.filter(i => i.variantSku !== variantSku);
  saveCart(cart);
  return cart;
}

/**
 * Clear entire cart
 */
export function clearCart(): Cart {
  const cart: Cart = { version: CURRENT_CART_VERSION, items: [], updatedAt: '' };
  saveCart(cart);
  return cart;
}

/**
 * Get total number of items in cart
 */
export function getCartItemCount(): number {
  const cart = getCart();
  return cart.items.reduce((sum, item) => sum + item.quantity, 0);
}

/**
 * Validate cart item structure
 */
function isValidCartItem(item: unknown): item is CartItem {
  if (!item || typeof item !== 'object') return false;
  const i = item as Record<string, unknown>;
  return (
    typeof i.productId === 'string' &&
    typeof i.variantSku === 'string' &&
    typeof i.size === 'number' &&
    typeof i.color === 'string' &&
    typeof i.quantity === 'number' &&
    typeof i.unitPrice === 'number' &&
    i.quantity > 0 &&
    i.unitPrice >= 0
  );
}

export { MAX_QUANTITY };

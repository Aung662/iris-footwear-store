// Currency formatting and price utilities for Myanmar Kyat (MMK)

/**
 * Format price in MMK with proper formatting
 * Uses integer arithmetic to avoid floating-point issues
 */
export function formatPrice(priceInMMK: number): string {
  if (typeof priceInMMK !== 'number' || !isFinite(priceInMMK)) {
    return 'MMK 0';
  }
  // Ensure integer
  const price = Math.round(priceInMMK);
  const formatted = price.toLocaleString('en-US');
  return `MMK ${formatted}`;
}

/**
 * Calculate sale discount percentage
 */
export function getDiscountPercentage(price: number, compareAtPrice: number): number {
  if (!compareAtPrice || compareAtPrice <= price) return 0;
  const discount = Math.round(((compareAtPrice - price) / compareAtPrice) * 100);
  return Math.min(discount, 99); // Cap at 99%
}

/**
 * Calculate cart subtotal
 */
export function calculateSubtotal(items: Array<{ unitPrice: number; quantity: number }>): number {
  return items.reduce((sum, item) => {
    const itemTotal = Math.round(item.unitPrice) * Math.max(0, Math.floor(item.quantity));
    return sum + itemTotal;
  }, 0);
}

/**
 * Calculate delivery fee based on subtotal
 */
export function calculateDeliveryFee(subtotal: number, freeThreshold: number, defaultFee: number): number {
  if (subtotal >= freeThreshold) return 0;
  return defaultFee;
}

/**
 * Calculate total (subtotal + delivery fee)
 */
export function calculateTotal(subtotal: number, deliveryFee: number): number {
  return Math.round(subtotal) + Math.round(deliveryFee);
}

/**
 * Validate that sale price is genuinely lower than comparison price
 */
export function isValidSalePrice(price: number, compareAtPrice: number | undefined): boolean {
  if (!compareAtPrice) return false;
  return price > 0 && compareAtPrice > price;
}

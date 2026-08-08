// Order summary generation for messaging-based ordering (Mode A)
// Generates a human-readable order summary to copy and send via messaging apps

import type { CartItem } from '@/types';
import type { Product } from '@/types';
import { formatPrice, calculateSubtotal, calculateDeliveryFee, calculateTotal } from './format';

export interface OrderSummaryData {
  items: Array<{
    productName: string;
    productNameMy: string;
    size: number;
    color: string;
    quantity: number;
    unitPrice: number;
    subtotal: number;
  }>;
  subtotal: number;
  deliveryFee: number;
  total: number;
  itemCount: number;
}

/**
 * Generate order summary from cart items and product data
 */
export function generateOrderSummary(
  cartItems: CartItem[],
  products: Product[],
  freeDeliveryThreshold: number,
  defaultDeliveryFee: number
): OrderSummaryData {
  const items = cartItems.map(item => {
    const product = products.find(p => p.id === item.productId);
    return {
      productName: product?.name || 'Unknown Product',
      productNameMy: product?.nameMy || '',
      size: item.size,
      color: item.color,
      quantity: item.quantity,
      unitPrice: item.unitPrice,
      subtotal: Math.round(item.unitPrice) * item.quantity,
    };
  });

  const subtotal = calculateSubtotal(cartItems);
  const deliveryFee = calculateDeliveryFee(subtotal, freeDeliveryThreshold, defaultDeliveryFee);
  const total = calculateTotal(subtotal, deliveryFee);
  const itemCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  return { items, subtotal, deliveryFee, total, itemCount };
}

/**
 * Format order summary as Burmese-friendly text for messaging
 * Does NOT include customer personal info (name, phone, address)
 * Customer should send those separately inside the messaging app
 */
export function formatOrderSummaryText(summary: OrderSummaryData): string {
  const lines: string[] = [];
  
  lines.push('═══════════════════════');
  lines.push('🛍️ IRIS Footwear Store');
  lines.push('Order Summary / မှာယူရန်');
  lines.push('═══════════════════════');
  lines.push('');
  
  summary.items.forEach((item, index) => {
    lines.push(`${index + 1}. ${item.productNameMy || item.productName}`);
    lines.push(`   Size: ${item.size} | Color: ${item.color}`);
    lines.push(`   Qty: ${item.quantity} × ${formatPrice(item.unitPrice)} = ${formatPrice(item.subtotal)}`);
    lines.push('');
  });
  
  lines.push('───────────────────────');
  lines.push(`Item Count (ပစ္စည်းအရေအတွက်): ${summary.itemCount}`);
  lines.push(`Subtotal (ပေါင်းချုပ်): ${formatPrice(summary.subtotal)}`);
  
  if (summary.deliveryFee === 0) {
    lines.push(`Delivery Fee (ပို့ခ): FREE ✨`);
  } else {
    lines.push(`Delivery Fee (ပို့ခ): ${formatPrice(summary.deliveryFee)}`);
  }
  
  lines.push(`───────────────────────`);
  lines.push(`💰 TOTAL (စုစုပေါင်း): ${formatPrice(summary.total)}`);
  lines.push('');
  lines.push('📌 Please send your:');
  lines.push('• Name (အမည်)');
  lines.push('• Phone (ဖုန်းနံပါတ်)');
  lines.push('• Address (လိပ်စာ)');
  lines.push('• Preferred payment method');
  lines.push('');
  lines.push('⏳ Order will be confirmed by shop after stock check.');
  lines.push('═══════════════════════');
  
  return lines.join('\n');
}

/**
 * Get messaging channel URL
 * Note: Does NOT include PII in URL parameters
 */
export function getChannelUrl(
  channel: 'telegram' | 'viber' | 'messenger' | 'whatsapp',
  telegramUrl: string,
  viberUrl: string,
  messengerUrl: string,
  whatsappUrl: string
): string {
  switch (channel) {
    case 'telegram':
      return telegramUrl;
    case 'viber':
      return viberUrl;
    case 'messenger':
      return messengerUrl;
    case 'whatsapp':
      // WhatsApp: open chat, user will paste the order text manually
      return whatsappUrl;
    default:
      return messengerUrl;
  }
}

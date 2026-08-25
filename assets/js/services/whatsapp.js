/**
 * BETTER MADE — WhatsApp Order & Message Builder Service
 */

import { CONFIG } from '../config.js';

function getSanitizedNumber() {
  return CONFIG.WHATSAPP_NUMBER.replace(/[^0-9]/g, '');
}

/**
 * Builds a direct single-item order WhatsApp deep-link
 */
export function createSingleOrderWhatsAppUrl(variant, quantity = 1, customerDetails = {}) {
  const itemTotal = variant.price * quantity;
  const lines = [
    `✨ *NEW ORDER INQUIRY — ${CONFIG.BRAND_NAME}*`,
    `━━━━━━━━━━━━━━━━━━━━━━━━━━━`,
    `*Product:* ${CONFIG.PRODUCT_NAME} (${CONFIG.PRODUCT_CATEGORY})`,
    `*Variant:* ${variant.name}`,
    `*Packaging:* ${variant.packaging} (${variant.weight})`,
    `*Option:* ${variant.sugarType}`,
    `*Quantity:* ${quantity}`,
    `*Unit Price:* ${CONFIG.CURRENCY_SYMBOL} ${variant.price.toLocaleString()}`,
    `*Estimated Total:* ${CONFIG.CURRENCY_SYMBOL} ${itemTotal.toLocaleString()}`,
    `━━━━━━━━━━━━━━━━━━━━━━━━━━━`
  ];

  if (customerDetails.name) {
    lines.push(`*Customer Name:* ${customerDetails.name}`);
  }
  if (customerDetails.city) {
    lines.push(`*Delivery Location:* ${customerDetails.city}`);
  }
  if (customerDetails.note) {
    lines.push(`*Special Request:* ${customerDetails.note}`);
  }

  lines.push(
    `━━━━━━━━━━━━━━━━━━━━━━━━━━━`,
    `Kindly confirm delivery timeline and payment details. Thank you!`
  );

  const message = lines.join('\n');
  const targetNumber = getSanitizedNumber();
  return `https://wa.me/${targetNumber}?text=${encodeURIComponent(message)}`;
}

/**
 * Builds a multi-item cart bag WhatsApp checkout deep-link
 */
export function createCartCheckoutWhatsAppUrl(cartItems, customerDetails = {}) {
  const subtotal = cartItems.reduce((sum, item) => sum + (item.variant.price * item.quantity), 0);
  
  const formattedItems = cartItems.map((item, index) => {
    const itemTotal = item.variant.price * item.quantity;
    return `${index + 1}. *${item.variant.name}*\n   Qty: ${item.quantity} × ${CONFIG.CURRENCY_SYMBOL}${item.variant.price.toLocaleString()} = ${CONFIG.CURRENCY_SYMBOL}${itemTotal.toLocaleString()}`;
  }).join('\n\n');

  const lines = [
    `🛍️ *NEW BAG CHECKOUT — ${CONFIG.BRAND_NAME}*`,
    `━━━━━━━━━━━━━━━━━━━━━━━━━━━`,
    `*Product:* ${CONFIG.PRODUCT_NAME} (${CONFIG.PRODUCT_CATEGORY})`,
    `*Selected Items:*`,
    formattedItems,
    `━━━━━━━━━━━━━━━━━━━━━━━━━━━`,
    `*Bag Total:* ${CONFIG.CURRENCY_SYMBOL} ${subtotal.toLocaleString()}`,
    `━━━━━━━━━━━━━━━━━━━━━━━━━━━`
  ];

  if (customerDetails.name) {
    lines.push(`*Customer Name:* ${customerDetails.name}`);
  }
  if (customerDetails.city) {
    lines.push(`*Delivery City/Address:* ${customerDetails.city}`);
  }
  if (customerDetails.note) {
    lines.push(`*Customer Note:* ${customerDetails.note}`);
  }

  lines.push(
    `━━━━━━━━━━━━━━━━━━━━━━━━━━━`,
    `Please share bank transfer / cash on delivery confirmation. Thank you!`
  );

  const message = lines.join('\n');
  const targetNumber = getSanitizedNumber();
  return `https://wa.me/${targetNumber}?text=${encodeURIComponent(message)}`;
}

/**
 * General concierge chat link
 */
export function createConciergeWhatsAppUrl(inquiry = '') {
  const text = inquiry 
    ? `Hello ${CONFIG.BRAND_NAME}, I have a question regarding: ${inquiry}`
    : `Hello ${CONFIG.BRAND_NAME}, I would like to inquire about the ${CONFIG.PRODUCT_NAME} collection.`;

  const targetNumber = getSanitizedNumber();
  return `https://wa.me/${targetNumber}?text=${encodeURIComponent(text)}`;
}

/**
 * BETTER MADE — Main Application Entry Point
 */

import { CartDrawer } from './components/cartDrawer.js';
import { QuickOrderModal } from './components/quickOrder.js';
import { VariantSelector } from './components/variantSelector.js';
import { initNavigation } from './components/navigation.js';

document.addEventListener('DOMContentLoaded', () => {
  // Initialize Bag Drawer
  const cartDrawer = new CartDrawer();
  window.cartDrawer = cartDrawer;

  // Initialize Quick Order Modal
  const quickOrderModal = new QuickOrderModal();
  window.quickOrderModal = quickOrderModal;

  // Initialize 4-Variant Interactive Explorer
  const variantSelector = new VariantSelector(cartDrawer, quickOrderModal);
  window.variantSelector = variantSelector;

  // Initialize Navigation, FAQs & Scroll Reveals
  initNavigation();

  console.log("BETTER MADE — Luxury E-Commerce Engine Initialized.");
});

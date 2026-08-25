/**
 * BETTER MADE — Bag Drawer & WhatsApp Cart Checkout Component
 */

import { CONFIG } from '../config.js';
import { createCartCheckoutWhatsAppUrl } from '../services/whatsapp.js';

export class CartDrawer {
  constructor() {
    this.items = []; // [{ variant, quantity }]
    this.initElements();
    this.attachEvents();
    this.loadState();
    this.render();
  }

  initElements() {
    this.drawer = document.getElementById('cartDrawer');
    this.overlay = document.getElementById('drawerOverlay');
    this.triggerBtns = document.querySelectorAll('[data-cart-trigger]');
    this.closeBtn = document.getElementById('cartDrawerCloseBtn');
    this.itemsContainer = document.getElementById('cartItemsList');
    this.subtotalElement = document.getElementById('cartSubtotal');
    this.badgeCounters = document.querySelectorAll('.bag-badge-count');
    this.whatsappCheckoutBtn = document.getElementById('cartWhatsAppCheckoutBtn');
    this.customerNameInput = document.getElementById('cartCustomerName');
    this.customerCityInput = document.getElementById('cartCustomerCity');
  }

  attachEvents() {
    this.triggerBtns.forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.preventDefault();
        this.open();
      });
    });

    if (this.closeBtn) {
      this.closeBtn.addEventListener('click', () => this.close());
    }

    if (this.overlay) {
      this.overlay.addEventListener('click', () => this.close());
    }

    if (this.whatsappCheckoutBtn) {
      this.whatsappCheckoutBtn.addEventListener('click', (e) => {
        e.preventDefault();
        if (this.items.length === 0) {
          alert('Your bag is currently empty. Please select a product variant to order.');
          return;
        }

        const customerInfo = {
          name: this.customerNameInput ? this.customerNameInput.value.trim() : '',
          city: this.customerCityInput ? this.customerCityInput.value.trim() : ''
        };

        const whatsappUrl = createCartCheckoutWhatsAppUrl(this.items, customerInfo);
        window.open(whatsappUrl, '_blank');
      });
    }
  }

  open() {
    if (this.drawer) this.drawer.classList.add('active');
    if (this.overlay) this.overlay.classList.add('active');
    document.body.style.overflow = 'hidden';
  }

  close() {
    if (this.drawer) this.drawer.classList.remove('active');
    if (this.overlay) this.overlay.classList.remove('active');
    document.body.style.overflow = '';
  }

  addItem(variant, quantity = 1) {
    const existingIndex = this.items.findIndex(item => item.variant.id === variant.id);
    if (existingIndex > -1) {
      this.items[existingIndex].quantity += quantity;
    } else {
      this.items.push({ variant, quantity });
    }
    this.saveState();
    this.render();
    this.open();
  }

  updateQuantity(variantId, newQuantity) {
    if (newQuantity <= 0) {
      this.removeItem(variantId);
      return;
    }
    const item = this.items.find(i => i.variant.id === variantId);
    if (item) {
      item.quantity = newQuantity;
      this.saveState();
      this.render();
    }
  }

  removeItem(variantId) {
    this.items = this.items.filter(i => i.variant.id !== variantId);
    this.saveState();
    this.render();
  }

  saveState() {
    try {
      localStorage.setItem('bm_cart', JSON.stringify(this.items));
    } catch (e) {
      // Storage unavailable fallback
    }
  }

  loadState() {
    try {
      const saved = localStorage.getItem('bm_cart');
      if (saved) {
        this.items = JSON.parse(saved);
      }
    } catch (e) {
      this.items = [];
    }
  }

  getTotalCount() {
    return this.items.reduce((total, item) => total + item.quantity, 0);
  }

  getSubtotal() {
    return this.items.reduce((total, item) => total + (item.variant.price * item.quantity), 0);
  }

  render() {
    const totalCount = this.getTotalCount();
    const subtotal = this.getSubtotal();

    // Update badges
    this.badgeCounters.forEach(b => {
      b.textContent = totalCount;
      b.style.display = totalCount > 0 ? 'inline-flex' : 'none';
    });

    if (this.subtotalElement) {
      this.subtotalElement.textContent = `${CONFIG.CURRENCY_SYMBOL} ${subtotal.toLocaleString()}`;
    }

    if (!this.itemsContainer) return;

    if (this.items.length === 0) {
      this.itemsContainer.innerHTML = `
        <div style="text-align:center;padding:40px 20px;color:var(--color-text-muted);">
          <svg style="width:48px;height:48px;margin-bottom:12px;opacity:0.4;" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z"/><path d="M3 6h18"/><path d="M16 10a4 4 0 0 1-8 0"/></svg>
          <p style="font-family:var(--font-serif);font-size:1.1rem;color:var(--color-cocoa-900);">Your bag is empty</p>
          <p style="font-size:0.875rem;">Select your preferred Kurakkan Cocoa variant to begin your order.</p>
        </div>
      `;
      return;
    }

    this.itemsContainer.innerHTML = this.items.map(item => `
      <div class="cart-item-card">
        <img class="cart-item-thumb" src="${item.variant.image}" alt="${item.variant.name}" />
        <div class="cart-item-info">
          <h5>${item.variant.name}</h5>
          <p>${CONFIG.CURRENCY_SYMBOL} ${item.variant.price.toLocaleString()}</p>
          <div style="display:flex;align-items:center;gap:6px;">
            <button onclick="window.cartDrawer.updateQuantity('${item.variant.id}', ${item.quantity - 1})" style="width:24px;height:24px;border:1px solid var(--color-sand);border-radius:4px;display:flex;align-items:center;justify-content:center;font-size:14px;background:#fff;">-</button>
            <span style="font-size:14px;font-weight:600;min-width:20px;text-align:center;">${item.quantity}</span>
            <button onclick="window.cartDrawer.updateQuantity('${item.variant.id}', ${item.quantity + 1})" style="width:24px;height:24px;border:1px solid var(--color-sand);border-radius:4px;display:flex;align-items:center;justify-content:center;font-size:14px;background:#fff;">+</button>
          </div>
        </div>
        <div style="text-align:right;">
          <span style="font-weight:700;font-size:0.95rem;color:var(--color-cocoa-900);display:block;margin-bottom:8px;">
            ${CONFIG.CURRENCY_SYMBOL} ${(item.variant.price * item.quantity).toLocaleString()}
          </span>
          <button class="cart-item-remove" onclick="window.cartDrawer.removeItem('${item.variant.id}')">Remove</button>
        </div>
      </div>
    `).join('');
  }
}

/**
 * BETTER MADE — Quick WhatsApp Order Modal Component
 */

import { CONFIG } from '../config.js';
import { createSingleOrderWhatsAppUrl } from '../services/whatsapp.js';

export class QuickOrderModal {
  constructor() {
    this.activeVariant = null;
    this.quantity = 1;
    this.initElements();
    this.attachEvents();
  }

  initElements() {
    this.modal = document.getElementById('quickOrderModal');
    this.overlay = document.getElementById('modalOverlay');
    this.closeBtn = document.getElementById('quickOrderCloseBtn');
    this.variantSummary = document.getElementById('quickOrderVariantSummary');
    this.priceSummary = document.getElementById('quickOrderPriceSummary');
    this.nameInput = document.getElementById('quickOrderName');
    this.cityInput = document.getElementById('quickOrderCity');
    this.noteInput = document.getElementById('quickOrderNote');
    this.submitBtn = document.getElementById('quickOrderSubmitBtn');
  }

  attachEvents() {
    if (this.closeBtn) {
      this.closeBtn.addEventListener('click', () => this.close());
    }

    if (this.overlay) {
      this.overlay.addEventListener('click', () => this.close());
    }

    if (this.submitBtn) {
      this.submitBtn.addEventListener('click', (e) => {
        e.preventDefault();
        if (!this.activeVariant) return;

        const customerDetails = {
          name: this.nameInput ? this.nameInput.value.trim() : '',
          city: this.cityInput ? this.cityInput.value.trim() : '',
          note: this.noteInput ? this.noteInput.value.trim() : ''
        };

        const whatsappUrl = createSingleOrderWhatsAppUrl(
          this.activeVariant,
          this.quantity,
          customerDetails
        );

        this.close();
        window.open(whatsappUrl, '_blank');
      });
    }
  }

  open(variant, quantity = 1) {
    this.activeVariant = variant;
    this.quantity = quantity;

    if (this.variantSummary) {
      this.variantSummary.textContent = `${variant.name} (${quantity} unit${quantity > 1 ? 's' : ''})`;
    }

    if (this.priceSummary) {
      const total = variant.price * quantity;
      this.priceSummary.textContent = `${CONFIG.CURRENCY_SYMBOL} ${total.toLocaleString()}`;
    }

    if (this.modal) this.modal.classList.add('active');
    if (this.overlay) this.overlay.classList.add('active');
    document.body.style.overflow = 'hidden';
  }

  close() {
    if (this.modal) this.modal.classList.remove('active');
    if (this.overlay) this.overlay.classList.remove('active');
    document.body.style.overflow = '';
  }
}

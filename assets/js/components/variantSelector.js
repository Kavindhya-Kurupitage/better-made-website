/**
 * BETTER MADE — Interactive 4-Variant Selector Component
 * Manages active size (50g / 300g) and sugar preference (With Sugar / Sugar Free)
 * Seamlessly updates image, price, tasting notes, benefits, and WhatsApp order triggers.
 */

import { PRODUCT_CATALOG } from '../data/products.js';
import { CONFIG } from '../config.js';
import { createSingleOrderWhatsAppUrl } from '../services/whatsapp.js';

export class VariantSelector {
  constructor(cartDrawer, quickOrderModal) {
    this.cartDrawer = cartDrawer;
    this.quickOrderModal = quickOrderModal;

    this.selectedSize = "300g";         // Default: 300g
    this.selectedSugar = "with-sugar";  // Default: with-sugar
    this.currentQuantity = 1;

    this.initElements();
    this.attachEvents();
    this.render();
  }

  initElements() {
    this.sizeButtons = document.querySelectorAll('[data-variant-size]');
    this.sugarButtons = document.querySelectorAll('[data-variant-sugar]');
    this.productImage = document.getElementById('productStageImg');
    this.productBadge = document.getElementById('productStageBadge');
    this.productTitle = document.getElementById('productStageTitle');
    this.productTagline = document.getElementById('productStageTagline');
    this.productDesc = document.getElementById('productStageDesc');
    this.productPrice = document.getElementById('productStagePrice');
    this.tastingNotesList = document.getElementById('productStageTastingNotes');
    this.benefitsList = document.getElementById('productStageBenefits');
    this.qtyInput = document.getElementById('productQtyInput');
    this.qtyMinusBtn = document.getElementById('qtyMinusBtn');
    this.qtyPlusBtn = document.getElementById('qtyPlusBtn');
    this.directWhatsAppBtn = document.getElementById('directWhatsAppOrderBtn');
    this.addToBagBtn = document.getElementById('addToBagBtn');
  }

  attachEvents() {
    this.sizeButtons.forEach(btn => {
      btn.addEventListener('click', (e) => {
        const size = e.currentTarget.getAttribute('data-variant-size');
        this.setSize(size);
      });
    });

    this.sugarButtons.forEach(btn => {
      btn.addEventListener('click', (e) => {
        const sugar = e.currentTarget.getAttribute('data-variant-sugar');
        this.setSugar(sugar);
      });
    });

    if (this.qtyMinusBtn) {
      this.qtyMinusBtn.addEventListener('click', () => {
        if (this.currentQuantity > 1) {
          this.currentQuantity--;
          this.updateQtyDisplay();
        }
      });
    }

    if (this.qtyPlusBtn) {
      this.qtyPlusBtn.addEventListener('click', () => {
        if (this.currentQuantity < 50) {
          this.currentQuantity++;
          this.updateQtyDisplay();
        }
      });
    }

    if (this.directWhatsAppBtn) {
      this.directWhatsAppBtn.addEventListener('click', (e) => {
        e.preventDefault();
        const activeVariant = this.getActiveVariant();
        if (this.quickOrderModal) {
          this.quickOrderModal.open(activeVariant, this.currentQuantity);
        } else {
          const url = createSingleOrderWhatsAppUrl(activeVariant, this.currentQuantity);
          window.open(url, '_blank');
        }
      });
    }

    if (this.addToBagBtn) {
      this.addToBagBtn.addEventListener('click', () => {
        const activeVariant = this.getActiveVariant();
        this.cartDrawer.addItem(activeVariant, this.currentQuantity);
        this.addToBagBtn.textContent = 'Added to Bag ✓';
        setTimeout(() => {
          this.addToBagBtn.innerHTML = `Add to Bag <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z"/><path d="M3 6h18"/><path d="M16 10a4 4 0 0 1-8 0"/></svg>`;
        }, 1500);
      });
    }
  }

  setSize(size) {
    this.selectedSize = size;
    this.sizeButtons.forEach(b => {
      b.classList.toggle('active', b.getAttribute('data-variant-size') === size);
    });
    this.render();
  }

  setSugar(sugar) {
    this.selectedSugar = sugar;
    this.sugarButtons.forEach(b => {
      b.classList.toggle('active', b.getAttribute('data-variant-sugar') === sugar);
    });
    this.render();
  }

  getActiveVariant() {
    return PRODUCT_CATALOG.variants.find(
      v => v.sizeKey === this.selectedSize && v.sugarKey === this.selectedSugar
    ) || PRODUCT_CATALOG.variants[0];
  }

  updateQtyDisplay() {
    if (this.qtyInput) {
      this.qtyInput.value = this.currentQuantity;
    }
  }

  render() {
    const variant = this.getActiveVariant();
    if (!variant) return;

    // Smooth image transition
    if (this.productImage) {
      this.productImage.style.opacity = '0.4';
      this.productImage.style.transform = 'scale(0.98)';
      setTimeout(() => {
        this.productImage.src = variant.image;
        this.productImage.alt = variant.name;
        this.productImage.style.opacity = '1';
        this.productImage.style.transform = 'scale(1)';
      }, 150);
    }

    if (this.productBadge) {
      this.productBadge.textContent = `${variant.weight} • ${variant.sugarType}`;
    }

    if (this.productTitle) {
      this.productTitle.textContent = variant.name;
    }

    if (this.productTagline) {
      this.productTagline.textContent = variant.tagline;
    }

    if (this.productDesc) {
      this.productDesc.textContent = variant.description;
    }

    if (this.productPrice) {
      this.productPrice.textContent = `${CONFIG.CURRENCY_SYMBOL} ${variant.price.toLocaleString()}`;
    }

    if (this.tastingNotesList) {
      this.tastingNotesList.innerHTML = variant.tastingNotes
        .map(note => `<span class="tasting-chip">${note}</span>`)
        .join('');
    }

    if (this.benefitsList) {
      this.benefitsList.innerHTML = variant.benefits
        .map(b => `<li style="display:flex;align-items:center;gap:8px;font-size:0.875rem;color:var(--color-text-secondary);margin-bottom:6px;">
          <svg style="color:var(--color-gold-500);flex-shrink:0;" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="20 6 9 17 4 12"/></svg>
          ${b}
        </li>`)
        .join('');
    }
  }
}

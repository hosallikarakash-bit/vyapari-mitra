// Promotion, Coupon Campaign & WhatsApp Marketing Generator
window.Promotions = {
  selectedPromoId: null,
  selectedProductId: null,

  init() {
    this.bindEvents();
  },

  bindEvents() {
    const promoForm = document.getElementById("promotionForm");
    if (promoForm) {
      promoForm.addEventListener("submit", (e) => {
        e.preventDefault();
        this.handleCreatePromotion();
      });
    }

    const promoSelect = document.getElementById("waPromoSelect");
    if (promoSelect) {
      promoSelect.addEventListener("change", (e) => {
        this.selectedPromoId = e.target.value;
        this.updateMarketingPreview();
      });
    }

    const prodSelect = document.getElementById("waProductSelect");
    if (prodSelect) {
      prodSelect.addEventListener("change", (e) => {
        this.selectedProductId = e.target.value;
        this.updateMarketingPreview();
      });
    }
  },

  render() {
    const vendor = window.Store.getCurrentVendor();
    if (!vendor) return;

    const lang = window.I18N.currentLang;
    const isKn = lang === "kn";

    // 1. Render active promotions list
    const container = document.getElementById("activePromotionsList");
    const promos = vendor.promotions || [];

    if (container) {
      if (promos.length === 0) {
        container.innerHTML = `
          <div class="p-6 text-center text-gray-500 bg-white rounded-xl border border-dashed border-gray-300">
            <p>${isKn ? "ಯಾವುದೇ ಸಕ್ರಿಯ ಪ್ರಚಾರಗಳಿಲ್ಲ. ಹೊಸ ರಿಯಾಯಿತಿ ಪ್ರಚಾರ ರಚಿಸಿ!" : "No active promotions found. Create your first campaign!"}</p>
          </div>
        `;
      } else {
        container.innerHTML = promos.map(promo => {
          const title = isKn && promo.titleKn ? promo.titleKn : promo.title;
          const desc = isKn && promo.descriptionKn ? promo.descriptionKn : promo.description;
          const discountLabel = promo.discountType === "percentage" 
            ? `${promo.discountValue}% OFF` 
            : `₹${promo.discountValue} FLAT OFF`;

          return `
            <div class="bg-gradient-to-br from-amber-500/10 via-white to-orange-500/10 rounded-xl p-5 border border-amber-200 shadow-xs hover:shadow-md transition">
              <div class="flex items-start justify-between">
                <div>
                  <span class="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-bold bg-amber-100 text-amber-900 border border-amber-300 mb-2">
                    ${discountLabel}
                  </span>
                  <h3 class="text-base font-bold text-gray-900">${title}</h3>
                  <p class="text-xs text-gray-600 mt-1 leading-relaxed">${desc}</p>
                </div>
                <div class="text-right">
                  <div class="bg-amber-100/80 border-2 border-dashed border-amber-400 px-3 py-1 rounded-lg text-amber-900 font-mono font-bold text-sm">
                    ${promo.code}
                  </div>
                </div>
              </div>

              <div class="mt-4 pt-3 border-t border-amber-100 flex items-center justify-between text-xs text-gray-600">
                <div class="flex items-center space-x-4">
                  <span>📅 ${isKn ? "ಕೊನೆ ದಿನ:" : "Expires:"} <strong>${promo.validUntil}</strong></span>
                  <span>👥 ${isKn ? "ತಲುಪಿದವರು:" : "Reach:"} <strong>${promo.reachCount || 120}+</strong></span>
                  <span>🔄 ${isKn ? "ಶೇರ್:" : "Shares:"} <strong>${promo.sharesCount || 14}</strong></span>
                </div>
                <button 
                  onclick="window.Promotions.quickSharePromo('${promo.id}')"
                  class="bg-emerald-600 hover:bg-emerald-700 text-white px-3 py-1.5 rounded-lg font-semibold flex items-center space-x-1 transition shadow-xs"
                >
                  <i data-lucide="share-2" class="w-3.5 h-3.5"></i>
                  <span>${window.I18N.t("shareWhatsApp")}</span>
                </button>
              </div>
            </div>
          `;
        }).join("");
      }
    }

    // 2. Populate Dropdowns for WhatsApp Marketing Generator
    this.populateGeneratorDropdowns(vendor);

    // 3. Update preview
    this.updateMarketingPreview();

    if (window.lucide) window.lucide.createIcons();
  },

  populateGeneratorDropdowns(vendor) {
    const promoSelect = document.getElementById("waPromoSelect");
    const prodSelect = document.getElementById("waProductSelect");
    if (!promoSelect || !prodSelect) return;

    const promos = vendor.promotions || [];
    const prods = vendor.products || [];
    const isKn = window.I18N.currentLang === "kn";

    promoSelect.innerHTML = promos.map(p => `
      <option value="${p.id}" ${p.id === this.selectedPromoId ? "selected" : ""}>
        ${isKn && p.titleKn ? p.titleKn : p.title} (${p.code})
      </option>
    `).join("");

    prodSelect.innerHTML = prods.map(p => `
      <option value="${p.id}" ${p.id === this.selectedProductId ? "selected" : ""}>
        ${isKn && p.titleKn ? p.titleKn : p.title} - ₹${p.price}
      </option>
    `).join("");

    if (!this.selectedPromoId && promos.length > 0) this.selectedPromoId = promos[0].id;
    if (!this.selectedProductId && prods.length > 0) this.selectedProductId = prods[0].id;
  },

  updateMarketingPreview() {
    const vendor = window.Store.getCurrentVendor();
    if (!vendor) return;

    const promo = (vendor.promotions || []).find(p => p.id === this.selectedPromoId) || (vendor.promotions || [])[0];
    const prod = (vendor.products || []).find(p => p.id === this.selectedProductId) || (vendor.products || [])[0];

    const copyBox = document.getElementById("whatsappCopyPreview");
    const bannerBox = document.getElementById("visualBannerPreview");

    const isKn = window.I18N.currentLang === "kn";

    if (!promo || !prod) {
      if (copyBox) copyBox.textContent = "Please create at least one product and promotion to generate campaign marketing.";
      return;
    }

    const businessTitle = isKn && vendor.businessNameKn ? vendor.businessNameKn : vendor.businessName;
    const prodTitle = isKn && prod.titleKn ? prod.titleKn : prod.title;
    const promoTitle = isKn && promo.titleKn ? promo.titleKn : promo.title;
    const discountText = promo.discountType === "percentage" ? `${promo.discountValue}%` : `₹${promo.discountValue}`;

    // Generate bilingual copy
    const messageText = `✨ *${promoTitle}* ✨
🏪 *${businessTitle}* (${vendor.city || "Karnataka"})

🎉 ಗ್ರಾಹಕರಿಗಾಗಿ ವಿಶೇಷ ಹಬ್ಬದ ಕೊಡುಗೆ / Special Offer!
🛍️ *ಉತ್ಪನ್ನ / Product:* ${prodTitle}
💰 *ವಿಶೇಷ ರಿಯಾಯಿತಿ ಬೆಲೆ / Offer Price:* ₹${prod.price} (MRP: ₹${prod.mrp || prod.price})
🏷️ *ಕೂಪನ್ ಕೋಡ್ / Promo Code:* *${promo.code}* (${discountText} Discount!)

✅ 100% ಅಸಲಿ ಮತ್ತು ಗುಣಮಟ್ಟದ ಖಾತರಿ (Authentic Quality)
🚚 ಮನೆ ಬಾಗಿಲಿಗೆ ಡೆಲಿವರಿ ಲಭ್ಯ (Home Delivery Available across Karnataka)

📲 *ಆರ್ಡರ್ ಮಾಡಲು ಈಗಲೇ ಸಂಪರ್ಕಿಸಿ / Order now:*
WhatsApp: wa.me/${vendor.whatsapp || "919845012345"}
📞 Phone: ${vendor.phone || "+91 98450 12345"}
📍 Shop Address: ${vendor.address || vendor.city}

_ವ್ಯಾಪಾರ ಮಿತ್ರ - ಸಣ್ಣ ಉದ್ಯಮಗಳನ್ನು ಪ್ರೋತ್ಸಾಹಿಸಿ | Support Local Small Businesses!_`;

    if (copyBox) copyBox.value = messageText;

    // Visual Status Card Preview
    if (bannerBox) {
      bannerBox.innerHTML = `
        <div class="relative rounded-2xl overflow-hidden shadow-lg border-2 border-amber-300 bg-gradient-to-b from-amber-700 via-amber-900 to-stone-900 text-white p-5">
          <!-- Sparkle decoration -->
          <div class="absolute -top-10 -right-10 w-32 h-32 bg-amber-400/20 rounded-full blur-xl"></div>
          
          <div class="flex items-center justify-between border-b border-amber-500/30 pb-3 mb-3">
            <div>
              <p class="text-[11px] font-semibold tracking-wider text-amber-300 uppercase">${vendor.category || "Authentic Karnataka"}</p>
              <h4 class="text-lg font-black text-white leading-tight">${businessTitle}</h4>
            </div>
            <span class="bg-amber-400 text-stone-900 font-extrabold text-xs px-2.5 py-1 rounded-full shadow-sm">
              ${discountText} OFF
            </span>
          </div>

          <div class="flex items-center space-x-4 my-3">
            <img 
              src="${prod.image}" 
              alt="${prodTitle}" 
              class="w-24 h-24 object-cover rounded-xl border border-amber-400/40 shadow-md"
              onerror="this.src='https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?auto=format&fit=crop&w=600&q=80'"
            />
            <div class="flex-1">
              <span class="text-xs text-amber-300 font-medium block">🎉 ${promoTitle}</span>
              <h5 class="text-sm font-bold text-white leading-snug">${prodTitle}</h5>
              <div class="mt-2 flex items-baseline space-x-2">
                <span class="text-xl font-extrabold text-amber-300">₹${prod.price}</span>
                ${prod.mrp ? `<span class="text-xs text-gray-400 line-through">₹${prod.mrp}</span>` : ""}
              </div>
            </div>
          </div>

          <div class="mt-4 pt-3 border-t border-amber-500/30 flex items-center justify-between text-xs">
            <div>
              <span class="text-gray-300 text-[10px] block">${isKn ? "ಕೂಪನ್ ಕೋಡ್ ಬಳಸಿ:" : "Use Coupon Code:"}</span>
              <span class="font-mono font-black text-amber-300 tracking-wider text-sm bg-black/40 px-2 py-0.5 rounded border border-amber-400/30">${promo.code}</span>
            </div>
            <div class="text-right">
              <span class="text-[10px] text-gray-300 block">${isKn ? "ವಾಟ್ಸಾಪ್ ಆರ್ಡರ್:" : "WhatsApp Orders:"}</span>
              <span class="font-bold text-white text-xs">${vendor.phone}</span>
            </div>
          </div>
        </div>
      `;
    }
  },

  copyMarketingMessage() {
    const copyBox = document.getElementById("whatsappCopyPreview");
    if (!copyBox) return;

    copyBox.select();
    navigator.clipboard.writeText(copyBox.value).then(() => {
      window.App.showToast(window.I18N.t("copiedSuccess"), "success");
    }).catch(() => {
      document.execCommand("copy");
      window.App.showToast(window.I18N.t("copiedSuccess"), "success");
    });
  },

  shareOnWhatsApp() {
    const copyBox = document.getElementById("whatsappCopyPreview");
    if (!copyBox) return;
    const text = encodeURIComponent(copyBox.value);
    
    // Register share increment in store
    if (this.selectedPromoId) {
      window.Store.incrementPromoShare(this.selectedPromoId);
    }

    const url = `https://wa.me/?text=${text}`;
    window.open(url, "_blank");
    window.App.showToast(window.I18N.t("saveSuccess"), "info");
    this.render();
  },

  quickSharePromo(promoId) {
    this.selectedPromoId = promoId;
    this.updateMarketingPreview();
    this.shareOnWhatsApp();
  },

  openPromoModal() {
    const modal = document.getElementById("promotionModal");
    if (modal) {
      modal.classList.remove("hidden");
      modal.classList.add("flex");
    }
  },

  closePromoModal() {
    const modal = document.getElementById("promotionModal");
    if (modal) {
      modal.classList.add("hidden");
      modal.classList.remove("flex");
    }
  },

  handleCreatePromotion() {
    const titleEn = document.getElementById("promoTitleEn").value.trim();
    const titleKn = document.getElementById("promoTitleKn").value.trim();
    const code = document.getElementById("promoCodeInput").value.trim().toUpperCase();
    const discountType = document.getElementById("promoDiscountType").value;
    const discountValue = parseFloat(document.getElementById("promoDiscountValue").value) || 10;
    const validUntil = document.getElementById("promoValidUntil").value || "2026-12-31";
    const descEn = document.getElementById("promoDescEn").value.trim();
    const descKn = document.getElementById("promoDescKn").value.trim();

    if (!code || (!titleEn && !titleKn)) {
      alert("Please provide Campaign Title and Coupon Code.");
      return;
    }

    window.Store.addPromotion({
      title: titleEn || titleKn,
      titleKn: titleKn || titleEn,
      code,
      discountType,
      discountValue,
      validUntil,
      description: descEn,
      descriptionKn: descKn
    });

    window.App.showToast(window.I18N.t("promoCreatedSuccess"), "success");
    this.closePromoModal();
    this.render();
    if (window.Dashboard) window.Dashboard.render();
  }
};

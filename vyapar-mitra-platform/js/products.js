// Products & Inventory Catalog Management
window.Products = {
  currentCategoryFilter: "all",
  searchQuery: "",
  editingProductId: null,

  init() {
    this.bindEvents();
  },

  bindEvents() {
    const searchInput = document.getElementById("productSearchInput");
    if (searchInput) {
      searchInput.addEventListener("input", (e) => {
        this.searchQuery = e.target.value.toLowerCase();
        this.render();
      });
    }

    const catFilter = document.getElementById("productCategoryFilter");
    if (catFilter) {
      catFilter.addEventListener("change", (e) => {
        this.currentCategoryFilter = e.target.value;
        this.render();
      });
    }

    const addProductBtn = document.getElementById("openAddProductModalBtn");
    if (addProductBtn) {
      addProductBtn.addEventListener("click", () => {
        this.openProductModal();
      });
    }

    const productForm = document.getElementById("productForm");
    if (productForm) {
      productForm.addEventListener("submit", (e) => {
        e.preventDefault();
        this.handleSaveProduct();
      });
    }
  },

  render() {
    const vendor = window.Store.getCurrentVendor();
    const container = document.getElementById("productsGridContainer");
    if (!container || !vendor) return;

    const lang = window.I18N.currentLang;
    const isKn = lang === "kn";

    let prods = vendor.products || [];

    // Filter by category
    if (this.currentCategoryFilter && this.currentCategoryFilter !== "all") {
      prods = prods.filter(p => (p.category || "").toLowerCase() === this.currentCategoryFilter.toLowerCase());
    }

    // Filter by search
    if (this.searchQuery) {
      prods = prods.filter(p => {
        const titleEn = (p.title || "").toLowerCase();
        const titleKn = (p.titleKn || "").toLowerCase();
        const sku = (p.sku || "").toLowerCase();
        return titleEn.includes(this.searchQuery) || titleKn.includes(this.searchQuery) || sku.includes(this.searchQuery);
      });
    }

    // Update Category Filter Dropdown options
    this.updateCategoryOptions(vendor.products || []);

    if (prods.length === 0) {
      container.innerHTML = `
        <div class="col-span-full py-12 text-center text-gray-500 bg-white rounded-xl border border-dashed border-gray-300">
          <i data-lucide="package-search" class="w-12 h-12 mx-auto text-amber-500 mb-2"></i>
          <p class="font-medium text-base">${window.I18N.t("noProductsFound")}</p>
          <button onclick="window.Products.openProductModal()" class="mt-4 px-4 py-2 bg-amber-600 hover:bg-amber-700 text-white rounded-lg text-sm font-semibold transition">
            ${window.I18N.t("addProductBtn")}
          </button>
        </div>
      `;
      if (window.lucide) window.lucide.createIcons();
      return;
    }

    container.innerHTML = prods.map(prod => {
      const discountPct = prod.mrp && prod.mrp > prod.price 
        ? Math.round(((prod.mrp - prod.price) / prod.mrp) * 100) 
        : 0;

      const title = isKn && prod.titleKn ? prod.titleKn : prod.title;
      const desc = isKn && prod.descriptionKn ? prod.descriptionKn : prod.description;
      const cat = isKn && prod.categoryKn ? prod.categoryKn : prod.category;

      let badgeBg = "bg-emerald-100 text-emerald-800 border-emerald-200";
      let statusText = isKn ? "ದಾಸ್ತಾನು ಲಭ್ಯ" : "In Stock";

      if (prod.status === "low_stock" || (prod.stock <= 5 && prod.stock > 0)) {
        badgeBg = "bg-amber-100 text-amber-800 border-amber-200";
        statusText = isKn ? "ಕಡಿಮೆ ದಾಸ್ತಾನು" : "Low Stock";
      } else if (prod.status === "out_of_stock" || prod.stock <= 0) {
        badgeBg = "bg-rose-100 text-rose-800 border-rose-200";
        statusText = isKn ? "ಖಾಲಿಯಾಗಿದೆ" : "Out of Stock";
      }

      return `
        <div class="bg-white rounded-xl shadow-xs border border-gray-200 overflow-hidden flex flex-col hover:shadow-md transition">
          <div class="relative h-48 w-full bg-gray-100 overflow-hidden">
            <img 
              src="${prod.image || 'https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?auto=format&fit=crop&w=600&q=80'}" 
              alt="${title}"
              class="w-full h-full object-cover hover:scale-105 transition duration-300"
              onerror="this.src='https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?auto=format&fit=crop&w=600&q=80'"
            />
            ${discountPct > 0 ? `
              <span class="absolute top-2 left-2 bg-rose-600 text-white text-xs font-bold px-2 py-0.5 rounded-full shadow-sm">
                ${discountPct}% ${isKn ? "ರಿಯಾಯಿತಿ" : "OFF"}
              </span>
            ` : ""}
            <span class="absolute top-2 right-2 border text-[11px] font-semibold px-2 py-0.5 rounded-full ${badgeBg}">
              ${statusText} (${prod.stock})
            </span>
          </div>

          <div class="p-4 flex-1 flex flex-col justify-between">
            <div>
              <div class="flex items-center justify-between text-xs text-amber-700 font-medium mb-1">
                <span>${cat}</span>
                <span class="text-gray-400 font-mono text-[11px]">${prod.sku || ""}</span>
              </div>
              <h3 class="font-bold text-gray-900 text-base leading-snug line-clamp-2">${title}</h3>
              <p class="text-xs text-gray-600 mt-1 line-clamp-2 leading-relaxed">${desc}</p>
            </div>

            <div class="mt-4 pt-3 border-t border-gray-100">
              <div class="flex items-baseline justify-between mb-3">
                <div>
                  <span class="text-lg font-bold text-gray-900">₹${prod.price.toLocaleString("en-IN")}</span>
                  ${prod.mrp && prod.mrp > prod.price ? `
                    <span class="text-xs text-gray-400 line-through ml-1.5">₹${prod.mrp.toLocaleString("en-IN")}</span>
                  ` : ""}
                </div>
                <div class="text-[11px] text-gray-500">
                  <span class="font-semibold text-gray-700">${prod.sales || 0}</span> ${isKn ? "ಮಾರಾಟ" : "sold"}
                </div>
              </div>

              <div class="grid grid-cols-2 gap-2">
                <button 
                  onclick="window.Products.openProductModal('${prod.id}')"
                  class="w-full text-center py-1.5 px-3 border border-gray-300 hover:border-amber-500 hover:bg-amber-50 rounded-lg text-xs font-semibold text-gray-700 hover:text-amber-800 transition flex items-center justify-center space-x-1"
                >
                  <i data-lucide="edit-3" class="w-3.5 h-3.5"></i>
                  <span>${window.I18N.t("edit")}</span>
                </button>
                <button 
                  onclick="window.Products.deleteProduct('${prod.id}')"
                  class="w-full text-center py-1.5 px-3 border border-rose-200 hover:border-rose-400 hover:bg-rose-50 rounded-lg text-xs font-semibold text-rose-700 transition flex items-center justify-center space-x-1"
                >
                  <i data-lucide="trash-2" class="w-3.5 h-3.5"></i>
                  <span>${window.I18N.t("delete")}</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      `;
    }).join("");

    if (window.lucide) window.lucide.createIcons();
  },

  updateCategoryOptions(products) {
    const catSelect = document.getElementById("productCategoryFilter");
    if (!catSelect) return;
    const categories = Array.from(new Set(products.map(p => p.category).filter(Boolean)));
    const current = catSelect.value;

    let options = `<option value="all">${window.I18N.t("filterAll")}</option>`;
    categories.forEach(cat => {
      options += `<option value="${cat}" ${cat === current ? "selected" : ""}>${cat}</option>`;
    });
    catSelect.innerHTML = options;
  },

  openProductModal(productId = null) {
    this.editingProductId = productId;
    const modal = document.getElementById("productModal");
    const form = document.getElementById("productForm");
    const titleEl = document.getElementById("productModalTitle");
    if (!modal || !form) return;

    form.reset();

    if (productId) {
      const vendor = window.Store.getCurrentVendor();
      const prod = vendor.products.find(p => p.id === productId);
      if (prod) {
        if (titleEl) titleEl.textContent = window.I18N.t("edit") + ": " + (prod.titleKn || prod.title);
        document.getElementById("prodTitleEn").value = prod.title || "";
        document.getElementById("prodTitleKn").value = prod.titleKn || "";
        document.getElementById("prodCategory").value = prod.category || "";
        document.getElementById("prodCategoryKn").value = prod.categoryKn || "";
        document.getElementById("prodPrice").value = prod.price || "";
        document.getElementById("prodMrp").value = prod.mrp || "";
        document.getElementById("prodStock").value = prod.stock || "";
        document.getElementById("prodSku").value = prod.sku || "";
        document.getElementById("prodImage").value = prod.image || "";
        document.getElementById("prodDescEn").value = prod.description || "";
        document.getElementById("prodDescKn").value = prod.descriptionKn || "";
      }
    } else {
      if (titleEl) titleEl.textContent = window.I18N.t("addProductBtn");
    }

    modal.classList.remove("hidden");
    modal.classList.add("flex");
  },

  closeProductModal() {
    const modal = document.getElementById("productModal");
    if (modal) {
      modal.classList.add("hidden");
      modal.classList.remove("flex");
    }
    this.editingProductId = null;
  },

  handleSaveProduct() {
    const titleEn = document.getElementById("prodTitleEn").value.trim();
    const titleKn = document.getElementById("prodTitleKn").value.trim();
    const price = parseFloat(document.getElementById("prodPrice").value);
    const mrp = parseFloat(document.getElementById("prodMrp").value) || price;
    const stock = parseInt(document.getElementById("prodStock").value, 10) || 0;
    const category = document.getElementById("prodCategory").value.trim() || "General";
    const categoryKn = document.getElementById("prodCategoryKn").value.trim() || category;
    const sku = document.getElementById("prodSku").value.trim();
    const image = document.getElementById("prodImage").value.trim();
    const descEn = document.getElementById("prodDescEn").value.trim();
    const descKn = document.getElementById("prodDescKn").value.trim();

    if (!titleEn && !titleKn) {
      alert("Please provide at least an English or Kannada product title.");
      return;
    }

    const payload = {
      title: titleEn || titleKn,
      titleKn: titleKn || titleEn,
      price,
      mrp,
      stock,
      category,
      categoryKn,
      sku,
      image,
      description: descEn,
      descriptionKn: descKn
    };

    if (this.editingProductId) {
      window.Store.updateProduct(this.editingProductId, payload);
      window.App.showToast(window.I18N.t("saveSuccess"), "success");
    } else {
      window.Store.addProduct(payload);
      window.App.showToast(window.I18N.t("productAddedSuccess"), "success");
    }

    this.closeProductModal();
    this.render();
    if (window.Dashboard) window.Dashboard.render();
  },

  deleteProduct(productId) {
    const isKn = window.I18N.currentLang === "kn";
    const msg = isKn ? "ಖಚಿತವಾಗಿ ಈ ಉತ್ಪನ್ನವನ್ನು ಅಳಿಸಲು ಬಯಸುವಿರಾ?" : "Are you sure you want to delete this product?";
    if (confirm(msg)) {
      window.Store.deleteProduct(productId);
      window.App.showToast(window.I18N.t("productDeletedSuccess"), "info");
      this.render();
      if (window.Dashboard) window.Dashboard.render();
    }
  }
};

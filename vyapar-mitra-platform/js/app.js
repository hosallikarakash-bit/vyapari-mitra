// Main Application Controller & View Routing
window.App = {
  activeTab: "dashboard",

  init() {
    window.I18N.init();
    window.Store.init();

    this.bindNavigation();
    this.bindGlobalEvents();

    if (window.Auth) window.Auth.init();
    if (window.Products) window.Products.init();
    if (window.Promotions) window.Promotions.init();
    if (window.KannadaSupport) window.KannadaSupport.init();

    // Render active view
    this.switchTab("dashboard");
    this.renderNotifications();

    if (window.lucide) window.lucide.createIcons();
  },

  bindNavigation() {
    const navItems = document.querySelectorAll(".nav-tab-btn");
    navItems.forEach(btn => {
      btn.addEventListener("click", () => {
        const tab = btn.getAttribute("data-tab");
        if (tab) this.switchTab(tab);
      });
    });

    const langBtn = document.getElementById("langToggleBtn");
    if (langBtn) {
      langBtn.addEventListener("click", () => {
        window.I18N.toggleLanguage();
      });
    }

    // React to language changed event
    window.addEventListener("languageChanged", () => {
      this.refreshCurrentView();
    });
  },

  bindGlobalEvents() {
    // Notification toggle
    const notifBtn = document.getElementById("notifDropdownBtn");
    const notifMenu = document.getElementById("notifDropdownMenu");
    if (notifBtn && notifMenu) {
      notifBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        notifMenu.classList.toggle("hidden");
      });
      document.addEventListener("click", () => {
        notifMenu.classList.add("hidden");
      });
    }

    // Quick Vendor Switcher dropdown
    const vendorSwitcher = document.getElementById("demoVendorSwitcher");
    if (vendorSwitcher) {
      vendorSwitcher.addEventListener("change", (e) => {
        const selectedId = e.target.value;
        if (selectedId) {
          window.Store.setCurrentVendor(selectedId);
          const vendor = window.Store.getCurrentVendor();
          if (vendor) {
            window.Auth.updateVendorUI(vendor);
            this.refreshCurrentView();
            this.showToast(`Switched to ${vendor.businessName}`, "info");
          }
        }
      });
    }

    // CSV Export button
    const exportBtn = document.getElementById("exportOrdersCsvBtn");
    if (exportBtn) {
      exportBtn.addEventListener("click", () => this.exportOrdersCsv());
    }
  },

  switchTab(tabName) {
    this.activeTab = tabName;

    // Update nav button active states
    document.querySelectorAll(".nav-tab-btn").forEach(btn => {
      const isTarget = btn.getAttribute("data-tab") === tabName;
      if (isTarget) {
        btn.classList.add("bg-amber-600", "text-white", "shadow-sm");
        btn.classList.remove("text-gray-600", "hover:bg-amber-50", "hover:text-amber-900");
      } else {
        btn.classList.remove("bg-amber-600", "text-white", "shadow-sm");
        btn.classList.add("text-gray-600", "hover:bg-amber-50", "hover:text-amber-900");
      }
    });

    // Toggle view panels
    document.querySelectorAll(".tab-pane").forEach(pane => {
      pane.classList.add("hidden");
    });

    const activePane = document.getElementById(`pane-${tabName}`);
    if (activePane) {
      activePane.classList.remove("hidden");
    }

    // Trigger tab-specific renders
    this.renderActiveTab(tabName);
    window.scrollTo({ top: 0, behavior: "smooth" });
  },

  renderActiveTab(tabName) {
    const vendor = window.Store.getCurrentVendor();
    if (!vendor) return;

    if (tabName === "dashboard" || tabName === "analytics") {
      if (window.Dashboard) window.Dashboard.render();
    } else if (tabName === "products") {
      if (window.Products) window.Products.render();
    } else if (tabName === "promotions") {
      if (window.Promotions) window.Promotions.render();
    } else if (tabName === "profile") {
      if (window.Auth) window.Auth.populateProfileTab(vendor);
    } else if (tabName === "orders") {
      this.renderOrdersTable(vendor);
    } else if (tabName === "kannada-support") {
      if (window.KannadaSupport) {
        window.KannadaSupport.renderTickets();
      }
    }

    if (window.lucide) window.lucide.createIcons();
  },

  refreshCurrentView() {
    const vendor = window.Store.getCurrentVendor();
    if (vendor && window.Auth) {
      window.Auth.updateVendorUI(vendor);
    }
    this.renderActiveTab(this.activeTab);
    this.renderNotifications();
  },

  renderOrdersTable(vendor) {
    const tbody = document.getElementById("allOrdersTableBody");
    if (!tbody || !vendor.orders) return;

    const isKn = window.I18N.currentLang === "kn";

    tbody.innerHTML = vendor.orders.map(o => `
      <tr class="hover:bg-amber-50/40 transition border-b border-gray-100">
        <td class="px-6 py-4 text-xs font-mono font-bold text-gray-700">${o.id}</td>
        <td class="px-6 py-4">
          <div class="text-sm font-bold text-gray-900">${o.customerName}</div>
          <div class="text-xs text-gray-500">${o.phone} • ${o.city}</div>
        </td>
        <td class="px-6 py-4 text-xs text-gray-800 font-medium">${o.productTitle}</td>
        <td class="px-6 py-4 text-xs text-center font-bold text-gray-700">${o.qty}</td>
        <td class="px-6 py-4 text-sm font-bold text-emerald-700">₹${o.total.toLocaleString("en-IN")}</td>
        <td class="px-6 py-4 text-xs text-gray-600">${o.date}</td>
        <td class="px-6 py-4">
          <span class="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-semibold ${
            o.status === "Delivered" ? "bg-emerald-100 text-emerald-800" :
            o.status === "Shipped" ? "bg-blue-100 text-blue-800" : "bg-amber-100 text-amber-800"
          }">
            ${isKn ? (o.status === "Delivered" ? "ತಲುಪಿದೆ" : o.status === "Shipped" ? "ರವಾನಿಸಲಾಗಿದೆ" : "ಪ್ರಕ್ರಿಯೆಯಲ್ಲಿದೆ") : o.status}
          </span>
        </td>
        <td class="px-6 py-4 text-xs text-gray-700 font-medium">${o.payment}</td>
      </tr>
    `).join("");
  },

  renderNotifications() {
    const listEl = document.getElementById("notifDropdownList");
    const countEl = document.getElementById("notifCountBadge");
    if (!listEl) return;

    const notes = window.Store.getNotifications();
    const isKn = window.I18N.currentLang === "kn";

    if (countEl) countEl.textContent = notes.length;

    listEl.innerHTML = notes.map(n => `
      <div class="p-3 border-b border-gray-100 hover:bg-amber-50/50 transition flex items-start space-x-3">
        <div class="p-1.5 bg-amber-100 text-amber-800 rounded-lg shrink-0 mt-0.5">
          <i data-lucide="${n.icon}" class="w-4 h-4"></i>
        </div>
        <div class="flex-1">
          <div class="flex items-center justify-between">
            <h6 class="text-xs font-bold text-gray-900">${isKn ? n.titleKn : n.titleEn}</h6>
            <span class="text-[10px] text-gray-400">${n.time}</span>
          </div>
          <p class="text-[11px] text-gray-600 mt-0.5 leading-tight">${isKn ? n.msgKn : n.msgEn}</p>
        </div>
      </div>
    `).join("");

    if (window.lucide) window.lucide.createIcons();
  },

  exportOrdersCsv() {
    const vendor = window.Store.getCurrentVendor();
    if (!vendor || !vendor.orders || vendor.orders.length === 0) {
      alert("No orders available to export.");
      return;
    }

    const headers = ["Order ID", "Customer Name", "Phone", "City", "Product", "Qty", "Total (INR)", "Date", "Status", "Payment"];
    const rows = vendor.orders.map(o => [
      `"${o.id}"`,
      `"${o.customerName}"`,
      `"${o.phone}"`,
      `"${o.city}"`,
      `"${o.productTitle}"`,
      o.qty,
      o.total,
      `"${o.date}"`,
      `"${o.status}"`,
      `"${o.payment}"`
    ]);

    const csvContent = "data:text/csv;charset=utf-8," + [headers.join(","), ...rows.map(r => r.join(","))].join("\n");
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", `VyaparMitra_Orders_${vendor.userId}_${new Date().toISOString().split("T")[0]}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    this.showToast("Sales report downloaded as CSV!", "success");
  },

  showToast(message, type = "info") {
    const container = document.getElementById("toastContainer");
    if (!container) return;

    const toast = document.createElement("div");
    let bg = "bg-stone-900 text-white border-stone-700";
    if (type === "success") bg = "bg-emerald-800 text-white border-emerald-600";
    if (type === "error") bg = "bg-rose-800 text-white border-rose-600";

    toast.className = `${bg} px-4 py-2.5 rounded-xl shadow-lg text-xs font-semibold flex items-center space-x-2 border transition-all duration-300 transform translate-y-2 opacity-0`;
    toast.innerHTML = `<span>${message}</span>`;
    container.appendChild(toast);

    setTimeout(() => {
      toast.classList.remove("translate-y-2", "opacity-0");
    }, 10);

    setTimeout(() => {
      toast.classList.add("opacity-0", "translate-y-2");
      setTimeout(() => toast.remove(), 300);
    }, 3200);
  }
};

window.addEventListener("DOMContentLoaded", () => {
  window.App.init();
});

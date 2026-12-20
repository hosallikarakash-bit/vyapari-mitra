// Dashboard & Analytics Engine with Chart.js
window.Dashboard = {
  charts: {},

  render() {
    const vendor = window.Store.getCurrentVendor();
    if (!vendor) return;

    const lang = window.I18N.currentLang;
    const isKn = lang === "kn";

    // 1. Populate KPI Cards
    const totalRevEl = document.getElementById("kpiTotalRevenueVal");
    const monthRevEl = document.getElementById("kpiMonthlyRevenueVal");
    const totalOrdersEl = document.getElementById("kpiTotalOrdersVal");
    const viewsEl = document.getElementById("kpiViewsVal");
    const convRateEl = document.getElementById("kpiConversionVal");
    const aovEl = document.getElementById("kpiAovVal");

    const stats = vendor.stats || {
      totalRevenue: 120000,
      monthlyRevenue: 38000,
      totalOrders: 48,
      profileViews: 3200,
      conversionRate: 3.2,
      avgOrderValue: 1850
    };

    if (totalRevEl) totalRevEl.textContent = `₹${stats.totalRevenue.toLocaleString("en-IN")}`;
    if (monthRevEl) monthRevEl.textContent = `₹${stats.monthlyRevenue.toLocaleString("en-IN")}`;
    if (totalOrdersEl) totalOrdersEl.textContent = stats.totalOrders;
    if (viewsEl) viewsEl.textContent = stats.profileViews.toLocaleString("en-IN");
    if (convRateEl) convRateEl.textContent = `${stats.conversionRate}%`;
    if (aovEl) aovEl.textContent = `₹${stats.avgOrderValue.toLocaleString("en-IN")}`;

    // 2. Growth Insights Box
    const insightsContainer = document.getElementById("growthInsightsContainer");
    if (insightsContainer) {
      insightsContainer.innerHTML = this.getInsightsHTML(vendor, isKn);
    }

    // 3. Render / Update Charts
    this.renderCharts(vendor, isKn);

    // 4. Render Recent Orders in Dashboard
    const recentOrdersTable = document.getElementById("dashboardRecentOrders");
    if (recentOrdersTable && vendor.orders) {
      recentOrdersTable.innerHTML = vendor.orders.slice(0, 4).map(o => `
        <tr class="hover:bg-amber-50/40 transition border-b border-gray-100">
          <td class="px-4 py-3 text-xs font-semibold text-gray-700">${o.id}</td>
          <td class="px-4 py-3 text-sm text-gray-900 font-medium">${o.customerName}</td>
          <td class="px-4 py-3 text-xs text-gray-600">${o.city}</td>
          <td class="px-4 py-3 text-xs text-gray-700">${o.productTitle}</td>
          <td class="px-4 py-3 text-xs font-bold text-emerald-700">₹${o.total.toLocaleString("en-IN")}</td>
          <td class="px-4 py-3">
            <span class="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium ${
              o.status === "Delivered" ? "bg-emerald-100 text-emerald-800" :
              o.status === "Shipped" ? "bg-blue-100 text-blue-800" : "bg-amber-100 text-amber-800"
            }">
              ${isKn ? (o.status === "Delivered" ? "ತಲುಪಿದೆ" : o.status === "Shipped" ? "ರವಾನಿಸಲಾಗಿದೆ" : "ಪ್ರಕ್ರಿಯೆಯಲ್ಲಿದೆ") : o.status}
            </span>
          </td>
        </tr>
      `).join("");
    }
  },

  getInsightsHTML(vendor, isKn) {
    if (isKn) {
      return `
        <div class="bg-gradient-to-r from-amber-50 to-orange-50 border border-amber-200 rounded-xl p-5 shadow-sm">
          <div class="flex items-center space-x-2 text-amber-900 font-bold text-base mb-3">
            <span class="text-xl">🚀</span>
            <span>ವ್ಯಾಪಾರ ವೃದ್ಧಿ ಸಲಹೆಗಳು (ಮಾರಾಟ ಸುಧಾರಣೆಗೆ ತಜ್ಞರ ಕಿವಿಮಾತು):</span>
          </div>
          <div class="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs leading-relaxed text-amber-950">
            <div class="bg-white/80 p-3 rounded-lg border border-amber-200/60 shadow-xs">
              <p class="font-bold text-amber-900 mb-1">📱 ವಾಟ್ಸಾಪ್ ಪ್ರಚಾರ ಶಕ್ತಿ:</p>
              <p>ನಿಮ್ಮ ಅಂಗಡಿಯ 48% ಮಾರಾಟವು ವಾಟ್ಸಾಪ್ ಹಂಚಿಕೆ ಮೂಲಕ ಬಂದಿದೆ! ಶುಕ್ರವಾರ ಮತ್ತು ಶನಿವಾರ ಸಂಜೆ ಹೊಸ ಕೊಡುಗೆ ಸಂದೇಶ ಹಂಚಿಕೊಳ್ಳುವುದರಿಂದ 30% ಹೆಚ್ಚು ವಿಚಾರಣೆಗಳು ಬರುತ್ತವೆ.</p>
            </div>
            <div class="bg-white/80 p-3 rounded-lg border border-amber-200/60 shadow-xs">
              <p class="font-bold text-amber-900 mb-1">🎁 ಹಬ್ಬದ ರಿಯಾಯಿತಿ ಕಾಂಬೋ:</p>
              <p>ಪ್ರಸ್ತುತ ಹಬ್ಬದ ಸೀಸನ್‌ನಲ್ಲಿ ಕಾಂಬೋ ಆಫರ್ (2 ಉತ್ಪನ್ನ ಒಟ್ಟಿಗೆ) ನೀಡಿದರೆ ಸರಾಸರಿ ಆರ್ಡರ್ ಮೌಲ್ಯ ₹350 ರಷ್ಟು ಹೆಚ್ಚಾಗುತ್ತದೆ.</p>
            </div>
            <div class="bg-white/80 p-3 rounded-lg border border-amber-200/60 shadow-xs">
              <p class="font-bold text-amber-900 mb-1">⚡ ತ್ವರಿತ ಪ್ರತಿಕ್ರಿಯೆ ಲಾಭ:</p>
              <p>ಗ್ರಾಹಕರು ವಿಚಾರಿಸಿದ 15 ನಿಮಿಷಗಳಲ್ಲಿ ವಾಟ್ಸಾಪ್ ಮೂಲಕ ಉತ್ತರಿಸಿದರೆ ಖರೀದಿ ಸಾಧ್ಯತೆ 70% ಹೆಚ್ಚಾಗುತ್ತದೆ.</p>
            </div>
          </div>
        </div>
      `;
    }

    return `
      <div class="bg-gradient-to-r from-amber-50 to-orange-50 border border-amber-200 rounded-xl p-5 shadow-sm">
        <div class="flex items-center space-x-2 text-amber-900 font-bold text-base mb-3">
          <span class="text-xl">🚀</span>
          <span>Actionable Sales Growth Insights for Small Business:</span>
        </div>
        <div class="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs leading-relaxed text-amber-950">
          <div class="bg-white/80 p-3 rounded-lg border border-amber-200/60 shadow-xs">
            <p class="font-bold text-amber-900 mb-1">📱 WhatsApp Sharing Power:</p>
            <p>48% of your total store conversions come from WhatsApp broadcast links. Sending updates on Friday & Saturday evenings generates 30% more inquiries.</p>
          </div>
          <div class="bg-white/80 p-3 rounded-lg border border-amber-200/60 shadow-xs">
            <p class="font-bold text-amber-900 mb-1">🎁 Festive Bundle Advantage:</p>
            <p>Creating festive bundles (e.g., Saree + Dupatta or Coffee + Pepper) increases your average order value (AOV) by over ₹350.</p>
          </div>
          <div class="bg-white/80 p-3 rounded-lg border border-amber-200/60 shadow-xs">
            <p class="font-bold text-amber-900 mb-1">⚡ Quick Lead Turnaround:</p>
            <p>Responding to customer WhatsApp inquiries within 15 minutes boosts order confirmation chances by up to 70%.</p>
          </div>
        </div>
      </div>
    `;
  },

  renderCharts(vendor, isKn) {
    if (!window.Chart) return;

    // Destroy existing charts to prevent canvas re-use errors
    Object.values(this.charts).forEach(c => {
      if (c && typeof c.destroy === "function") c.destroy();
    });
    this.charts = {};

    // Chart 1: Revenue & Inquiries Trend (6 months)
    const ctxRevenue = document.getElementById("chartRevenueTrend");
    if (ctxRevenue) {
      const labels = isKn ? ["ಮೇ", "ಜೂನ್", "ಜುಲೈ", "ಆಗಸ್ಟ್", "ಸೆಪ್ಟೆಂಬರ್", "ಅಕ್ಟೋಬರ್"] : ["May", "Jun", "Jul", "Aug", "Sep", "Oct"];
      const baseRev = (vendor.stats ? vendor.stats.monthlyRevenue : 35000);
      const dataPoints = [
        Math.round(baseRev * 0.65),
        Math.round(baseRev * 0.72),
        Math.round(baseRev * 0.84),
        Math.round(baseRev * 0.90),
        Math.round(baseRev * 1.15),
        baseRev
      ];

      this.charts.revenue = new Chart(ctxRevenue, {
        type: "line",
        data: {
          labels,
          datasets: [
            {
              label: isKn ? "ಮಾರಾಟ ಆದಾಯ (₹)" : "Revenue (₹)",
              data: dataPoints,
              borderColor: "#d97706",
              backgroundColor: "rgba(217, 119, 6, 0.12)",
              fill: true,
              tension: 0.38,
              borderWidth: 2.5,
              pointBackgroundColor: "#b45309",
              pointRadius: 4
            }
          ]
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          plugins: {
            legend: { position: "top", labels: { font: { family: "'Noto Sans Kannada', sans-serif" } } }
          },
          scales: {
            y: {
              beginAtZero: true,
              ticks: {
                callback: function(v) { return "₹" + (v >= 1000 ? (v / 1000) + "k" : v); }
              }
            }
          }
        }
      });
    }

    // Chart 2: Top Selling Products
    const ctxTopProducts = document.getElementById("chartTopProducts");
    if (ctxTopProducts && vendor.products) {
      const topProds = [...vendor.products].sort((a, b) => (b.sales || 0) - (a.sales || 0)).slice(0, 4);
      const labels = topProds.map(p => isKn ? (p.titleKn || p.title) : p.title);
      const salesCounts = topProds.map(p => p.sales || Math.floor(Math.random() * 20 + 5));

      this.charts.topProducts = new Chart(ctxTopProducts, {
        type: "bar",
        data: {
          labels: labels.map(l => l.length > 20 ? l.substring(0, 18) + "..." : l),
          datasets: [
            {
              label: isKn ? "ಮಾರಾಟವಾದ ಸಂಖ್ಯೆ (Units)" : "Units Sold",
              data: salesCounts,
              backgroundColor: ["#d97706", "#059669", "#2563eb", "#7c3aed"],
              borderRadius: 6
            }
          ]
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          plugins: {
            legend: { display: false }
          },
          scales: {
            y: { beginAtZero: true }
          }
        }
      });
    }

    // Chart 3: Discovery Channels / Traffic Sources
    const ctxSources = document.getElementById("chartTrafficSources");
    if (ctxSources) {
      const labels = isKn 
        ? ["ವಾಟ್ಸಾಪ್ ಶೇರ್ (46%)", "ಸ್ಥಳೀಯ ಹುಡುಕಾಟ (24%)", "ಇನ್‌ಸ್ಟಾಗ್ರಾಮ್ (18%)", "ನೇರ ಭೇಟಿ (12%)"]
        : ["WhatsApp Shares (46%)", "Local Search (24%)", "Instagram (18%)", "Direct Store Visits (12%)"];

      this.charts.sources = new Chart(ctxSources, {
        type: "doughnut",
        data: {
          labels,
          datasets: [
            {
              data: [46, 24, 18, 12],
              backgroundColor: ["#25D366", "#f59e0b", "#E1306C", "#3b82f6"]
            }
          ]
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          plugins: {
            legend: { position: "bottom", labels: { font: { family: "'Noto Sans Kannada', sans-serif", size: 11 } } }
          }
        }
      });
    }
  }
};

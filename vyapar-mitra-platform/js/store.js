// Local Storage & State Management for Vyapar Mitra Platform
window.Store = {
  STORAGE_KEY_VENDORS: "vyapar_vendors_data",
  STORAGE_KEY_CURRENT_USER: "vyapar_current_user_id",
  STORAGE_KEY_TICKETS: "vyapar_support_tickets",

  init() {
    let savedVendors = localStorage.getItem(this.STORAGE_KEY_VENDORS);
    if (!savedVendors) {
      localStorage.setItem(this.STORAGE_KEY_VENDORS, JSON.stringify(window.DEMO_VENDORS || []));
    }
    // Default logged in user if not set
    let currentUser = localStorage.getItem(this.STORAGE_KEY_CURRENT_USER);
    if (!currentUser && window.DEMO_VENDORS && window.DEMO_VENDORS.length > 0) {
      localStorage.setItem(this.STORAGE_KEY_CURRENT_USER, window.DEMO_VENDORS[0].userId);
    }
  },

  getAllVendors() {
    const raw = localStorage.getItem(this.STORAGE_KEY_VENDORS);
    try {
      return raw ? JSON.parse(raw) : (window.DEMO_VENDORS || []);
    } catch (e) {
      return window.DEMO_VENDORS || [];
    }
  },

  saveAllVendors(vendors) {
    localStorage.setItem(this.STORAGE_KEY_VENDORS, JSON.stringify(vendors));
  },

  getCurrentVendor() {
    const userId = localStorage.getItem(this.STORAGE_KEY_CURRENT_USER);
    if (!userId) return null;
    const vendors = this.getAllVendors();
    return vendors.find(v => v.userId.toLowerCase() === userId.toLowerCase()) || null;
  },

  setCurrentVendor(userId) {
    localStorage.setItem(this.STORAGE_KEY_CURRENT_USER, userId);
  },

  login(userId, password) {
    const cleanUser = (userId || "").trim().toLowerCase();
    const cleanPass = (password || "").trim();
    const vendors = this.getAllVendors();
    const match = vendors.find(v => v.userId.toLowerCase() === cleanUser && v.password === cleanPass);
    if (match) {
      this.setCurrentVendor(match.userId);
      return { success: true, vendor: match };
    }
    return { success: false, error: "Invalid credentials" };
  },

  logout() {
    localStorage.removeItem(this.STORAGE_KEY_CURRENT_USER);
  },

  registerVendor(data) {
    const vendors = this.getAllVendors();
    const exists = vendors.some(v => v.userId.toLowerCase() === data.userId.trim().toLowerCase());
    if (exists) {
      return { success: false, error: "User ID already exists. Please choose a different one." };
    }

    const newVendor = {
      userId: data.userId.trim(),
      password: data.password.trim(),
      businessName: data.businessName.trim(),
      businessNameKn: data.businessNameKn || data.businessName.trim(),
      ownerName: data.ownerName.trim(),
      phone: data.phone.trim(),
      whatsapp: data.phone.replace(/[^0-9]/g, ""),
      email: data.email || `${data.userId}@vyaparmitra.in`,
      category: data.category || "General Retail",
      categoryKn: data.categoryKn || "ಸಾಮಾನ್ಯ ಚಿಲ್ಲರೆ ವ್ಯಾಪಾರ",
      city: data.city || "Karnataka",
      district: data.city ? `${data.city}, Karnataka` : "Karnataka",
      address: data.address || `${data.businessName}, ${data.city}`,
      tagline: data.tagline || "Quality products at genuine prices",
      taglineKn: data.taglineKn || "ಗುಣಮಟ್ಟದ ಉತ್ಪನ್ನಗಳು ಮತ್ತು ನಂಬಿಕಸ್ಥ ಸೇವೆ",
      gstNo: data.gstNo || "29AAAAA0000A1Z5",
      udyamNo: data.udyamNo || "UDYAM-KR-00-0000000",
      yearEstablished: data.yearEstablished || "2024",
      avatar: "https://images.unsplash.com/photo-1578575437130-527eed3abbec?auto=format&fit=crop&w=300&q=80",
      banner: "https://images.unsplash.com/photo-1555421689-491a97ff2040?auto=format&fit=crop&w=1200&q=80",
      story: data.story || "We are passionate small business entrepreneurs dedicated to serving customers with authentic quality products.",
      storyKn: data.storyKn || "ನಾವು ಗ್ರಾಹಕರಿಗೆ ಉತ್ತಮ ಗುಣಮಟ್ಟದ ಉತ್ಪನ್ನಗಳನ್ನು ನೇರವಾಗಿ ಒದಗಿಸುವ ಸಣ್ಣ ಉದ್ಯಮಿಗಳು.",
      stats: {
        totalRevenue: 24500,
        monthlyRevenue: 12000,
        totalOrders: 18,
        profileViews: 650,
        conversionRate: 2.8,
        avgOrderValue: 1360
      },
      products: [
        {
          id: "prod_new_1",
          title: "Featured Starter Product",
          titleKn: "ಪ್ರಮುಖ ಆರಂಭಿಕ ಉತ್ಪನ್ನ",
          category: data.category || "General",
          categoryKn: data.categoryKn || "ಸಾಮಾನ್ಯ",
          price: 999,
          mrp: 1299,
          stock: 20,
          sku: "START-01",
          status: "in_stock",
          image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=600&q=80",
          description: "Top quality handcrafted product with premium finish.",
          descriptionKn: "ಅತ್ಯುತ್ತಮ ಗುಣಮಟ್ಟದ ಉತ್ಪನ್ನ.",
          views: 120,
          sales: 5
        }
      ],
      promotions: [
        {
          id: "promo_welcome",
          title: "Grand Opening Special Discount",
          titleKn: "ಹೊಸ ಅಂಗಡಿ ಉದ್ಘಾಟನಾ ರಿಯಾಯಿತಿ",
          code: "WELCOME10",
          discountType: "percentage",
          discountValue: 10,
          validUntil: "2026-12-31",
          status: "active",
          reachCount: 210,
          sharesCount: 35,
          description: "10% off for all initial customers!",
          descriptionKn: "ಎಲ್ಲಾ ಆರಂಭಿಕ ಗ್ರಾಹಕರಿಗೆ 10% ವಿಶೇಷ ರಿಯಾಯಿತಿ!"
        }
      ],
      orders: [
        {
          id: "ORD-1001",
          customerName: "Basavaraj Gowda",
          phone: "+91 98451 99887",
          city: data.city || "Bengaluru",
          date: new Date().toISOString().split("T")[0],
          productTitle: "Featured Starter Product",
          qty: 1,
          total: 999,
          status: "Delivered",
          payment: "UPI"
        }
      ]
    };

    vendors.push(newVendor);
    this.saveAllVendors(vendors);
    this.setCurrentVendor(newVendor.userId);
    return { success: true, vendor: newVendor };
  },

  updateVendorProfile(updatedData) {
    const vendors = this.getAllVendors();
    const curr = this.getCurrentVendor();
    if (!curr) return false;

    const idx = vendors.findIndex(v => v.userId.toLowerCase() === curr.userId.toLowerCase());
    if (idx !== -1) {
      vendors[idx] = { ...vendors[idx], ...updatedData };
      this.saveAllVendors(vendors);
      return true;
    }
    return false;
  },

  // Products
  addProduct(productData) {
    const vendors = this.getAllVendors();
    const curr = this.getCurrentVendor();
    if (!curr) return null;

    const idx = vendors.findIndex(v => v.userId.toLowerCase() === curr.userId.toLowerCase());
    if (idx === -1) return null;

    const newProduct = {
      id: "prod_" + Date.now(),
      title: productData.title,
      titleKn: productData.titleKn || productData.title,
      category: productData.category || "General",
      categoryKn: productData.categoryKn || productData.category || "ಸಾಮಾನ್ಯ",
      price: Number(productData.price) || 0,
      mrp: Number(productData.mrp) || Number(productData.price) || 0,
      stock: Number(productData.stock) || 0,
      sku: productData.sku || `SKU-${Math.floor(Math.random() * 9000 + 1000)}`,
      status: Number(productData.stock) > 5 ? "in_stock" : (Number(productData.stock) > 0 ? "low_stock" : "out_of_stock"),
      image: productData.image || "https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?auto=format&fit=crop&w=600&q=80",
      description: productData.description || "",
      descriptionKn: productData.descriptionKn || productData.description || "",
      views: 0,
      sales: 0
    };

    if (!vendors[idx].products) vendors[idx].products = [];
    vendors[idx].products.unshift(newProduct);
    this.saveAllVendors(vendors);
    return newProduct;
  },

  updateProduct(productId, productData) {
    const vendors = this.getAllVendors();
    const curr = this.getCurrentVendor();
    if (!curr) return false;

    const vIdx = vendors.findIndex(v => v.userId.toLowerCase() === curr.userId.toLowerCase());
    if (vIdx === -1) return false;

    const pIdx = vendors[vIdx].products.findIndex(p => p.id === productId);
    if (pIdx === -1) return false;

    const existing = vendors[vIdx].products[pIdx];
    const stock = Number(productData.stock !== undefined ? productData.stock : existing.stock);
    const status = stock > 5 ? "in_stock" : (stock > 0 ? "low_stock" : "out_of_stock");

    vendors[vIdx].products[pIdx] = {
      ...existing,
      ...productData,
      price: Number(productData.price || existing.price),
      mrp: Number(productData.mrp || existing.mrp),
      stock: stock,
      status: status
    };

    this.saveAllVendors(vendors);
    return true;
  },

  deleteProduct(productId) {
    const vendors = this.getAllVendors();
    const curr = this.getCurrentVendor();
    if (!curr) return false;

    const vIdx = vendors.findIndex(v => v.userId.toLowerCase() === curr.userId.toLowerCase());
    if (vIdx === -1) return false;

    vendors[vIdx].products = vendors[vIdx].products.filter(p => p.id !== productId);
    this.saveAllVendors(vendors);
    return true;
  },

  // Promotions
  addPromotion(promoData) {
    const vendors = this.getAllVendors();
    const curr = this.getCurrentVendor();
    if (!curr) return null;

    const vIdx = vendors.findIndex(v => v.userId.toLowerCase() === curr.userId.toLowerCase());
    if (vIdx === -1) return null;

    const newPromo = {
      id: "promo_" + Date.now(),
      title: promoData.title,
      titleKn: promoData.titleKn || promoData.title,
      code: (promoData.code || "SAVE10").toUpperCase(),
      discountType: promoData.discountType || "percentage",
      discountValue: Number(promoData.discountValue) || 10,
      validUntil: promoData.validUntil || "2026-12-31",
      status: "active",
      reachCount: 150,
      sharesCount: 12,
      description: promoData.description || "",
      descriptionKn: promoData.descriptionKn || promoData.description || ""
    };

    if (!vendors[vIdx].promotions) vendors[vIdx].promotions = [];
    vendors[vIdx].promotions.unshift(newPromo);
    this.saveAllVendors(vendors);
    return newPromo;
  },

  incrementPromoShare(promoId) {
    const vendors = this.getAllVendors();
    const curr = this.getCurrentVendor();
    if (!curr) return;
    const vIdx = vendors.findIndex(v => v.userId.toLowerCase() === curr.userId.toLowerCase());
    if (vIdx === -1) return;

    const promo = vendors[vIdx].promotions.find(p => p.id === promoId);
    if (promo) {
      promo.sharesCount = (promo.sharesCount || 0) + 1;
      promo.reachCount = (promo.reachCount || 0) + 25;
      this.saveAllVendors(vendors);
    }
  },

  // Tickets
  getTickets() {
    const curr = this.getCurrentVendor();
    if (!curr) return [];
    const all = JSON.parse(localStorage.getItem(this.STORAGE_KEY_TICKETS) || "[]");
    return all.filter(t => t.userId.toLowerCase() === curr.userId.toLowerCase());
  },

  addTicket(subject, desc) {
    const curr = this.getCurrentVendor();
    if (!curr) return null;
    const all = JSON.parse(localStorage.getItem(this.STORAGE_KEY_TICKETS) || "[]");
    const newTicket = {
      id: "TKT-" + Math.floor(Math.random() * 89999 + 10000),
      userId: curr.userId,
      subject,
      desc,
      status: "Open (ಸ್ವೀಕರಿಸಲಾಗಿದೆ)",
      date: new Date().toLocaleDateString("en-IN"),
      replyKn: "ನಿಮ್ಮ ಕೋರಿಕೆಯನ್ನು ನಮ್ಮ ಕನ್ನಡ ಗ್ರಾಹಕ ಸೇವಾ ತಂಡ ಪರಿಶೀಲಿಸುತ್ತಿದೆ. ಶೀಘ್ರದಲ್ಲೇ ಪರಿಹಾರ ಸಿಗಲಿದೆ."
    };
    all.unshift(newTicket);
    localStorage.setItem(this.STORAGE_KEY_TICKETS, JSON.stringify(all));
    return newTicket;
  },

  // Notifications
  getNotifications() {
    const curr = this.getCurrentVendor();
    if (!curr) return [];
    const lang = window.I18N ? window.I18N.currentLang : "kn";

    const notes = [
      {
        id: "note_1",
        time: "10 mins ago",
        titleEn: "New WhatsApp Inquiry Received",
        titleKn: "ಹೊಸ ವಾಟ್ಸಾಪ್ ವಿಚಾರಣೆ ಬಂದಿದೆ",
        msgEn: "Customer Ravi Kumar inquired about your festive sarees / products.",
        msgKn: "ಗ್ರಾಹಕ ರವಿ ಕುಮಾರ್ ಅವರು ನಿಮ್ಮ ಹಬ್ಬದ ಕೊಡುಗೆಯ ಬಗ್ಗೆ ವಿಚಾರಿಸಿದ್ದಾರೆ.",
        icon: "message-circle"
      },
      {
        id: "note_2",
        time: "2 hours ago",
        titleEn: "Dasara Promotion Trending!",
        titleKn: "ದಸರಾ ಪ್ರಚಾರ ಜನಪ್ರಿಯವಾಗಿದೆ!",
        msgEn: "Your coupon code was shared 35 times across Karnataka today.",
        msgKn: "ನಿಮ್ಮ ಕೂಪನ್ ಕೋಡ್ ಅನ್ನು ಇಂದು 35 ಜನ ವಾಟ್ಸಾಪ್‌ನಲ್ಲಿ ಹಂಚಿಕೊಂಡಿದ್ದಾರೆ.",
        icon: "trending-up"
      },
      {
        id: "note_3",
        time: "1 day ago",
        titleEn: "Inventory Alert",
        titleKn: "ದಾಸ್ತಾನು ಎಚ್ಚರಿಕೆ",
        msgEn: "2 products have low stock. Update inventory to avoid missing sales.",
        msgKn: "2 ಉತ್ಪನ್ನಗಳ ದಾಸ್ತಾನು ಕಡಿಮೆಯಾಗಿದೆ. ಮಾರಾಟ ತಪ್ಪದಿರಲು ಸ್ಟಾಕ್ ನವೀಕರಿಸಿ.",
        icon: "alert-triangle"
      }
    ];

    return notes;
  }
};

window.Store.init();

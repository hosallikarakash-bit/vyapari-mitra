// Vendor Authentication, Registration & Profile Management
window.Auth = {
  init() {
    this.bindEvents();
    this.checkSession();
  },

  bindEvents() {
    // Login form
    const loginForm = document.getElementById("loginForm");
    if (loginForm) {
      loginForm.addEventListener("submit", (e) => {
        e.preventDefault();
        this.handleLogin();
      });
    }

    // Register form
    const registerForm = document.getElementById("registerForm");
    if (registerForm) {
      registerForm.addEventListener("submit", (e) => {
        e.preventDefault();
        this.handleRegister();
      });
    }

    // Profile form
    const profileForm = document.getElementById("profileEditForm");
    if (profileForm) {
      profileForm.addEventListener("submit", (e) => {
        e.preventDefault();
        this.handleSaveProfile();
      });
    }
  },

  checkSession() {
    const vendor = window.Store.getCurrentVendor();
    if (vendor) {
      this.updateVendorUI(vendor);
      this.hideAuthModal();
    } else {
      this.showAuthModal();
    }
  },

  showAuthModal(isRegister = false) {
    const modal = document.getElementById("authModal");
    if (!modal) return;

    const loginSection = document.getElementById("authLoginSection");
    const regSection = document.getElementById("authRegisterSection");

    if (isRegister) {
      loginSection.classList.add("hidden");
      regSection.classList.remove("hidden");
    } else {
      loginSection.classList.remove("hidden");
      regSection.classList.add("hidden");
    }

    modal.classList.remove("hidden");
    modal.classList.add("flex");
  },

  hideAuthModal() {
    const modal = document.getElementById("authModal");
    if (modal) {
      modal.classList.add("hidden");
      modal.classList.remove("flex");
    }
  },

  handleLogin() {
    const userEl = document.getElementById("loginUserId");
    const passEl = document.getElementById("loginPassword");
    if (!userEl || !passEl) return;

    const userId = userEl.value.trim();
    const password = passEl.value.trim();

    const result = window.Store.login(userId, password);
    if (result.success) {
      window.App.showToast(window.I18N.t("loginSuccess"), "success");
      this.hideAuthModal();
      this.updateVendorUI(result.vendor);
      window.App.refreshCurrentView();
    } else {
      window.App.showToast(window.I18N.t("loginError"), "error");
    }
  },

  quickLogin(userId, password) {
    const userEl = document.getElementById("loginUserId");
    const passEl = document.getElementById("loginPassword");
    if (userEl) userEl.value = userId;
    if (passEl) passEl.value = password;
    this.handleLogin();
  },

  handleRegister() {
    const bName = document.getElementById("regBusinessName").value.trim();
    const bNameKn = document.getElementById("regBusinessNameKn").value.trim() || bName;
    const oName = document.getElementById("regOwnerName").value.trim();
    const uId = document.getElementById("regUserId").value.trim().toLowerCase();
    const pass = document.getElementById("regPassword").value.trim();
    const phone = document.getElementById("regPhone").value.trim();
    const cat = document.getElementById("regCategory").value.trim();
    const catKn = document.getElementById("regCategoryKn").value.trim() || cat;
    const city = document.getElementById("regCity").value.trim();

    if (!bName || !uId || !pass || !phone) {
      alert("Please fill in all required fields (Shop Name, User ID, Password, Phone).");
      return;
    }

    const res = window.Store.registerVendor({
      businessName: bName,
      businessNameKn: bNameKn,
      ownerName: oName,
      userId: uId,
      password: pass,
      phone,
      category: cat,
      categoryKn: catKn,
      city
    });

    if (res.success) {
      window.App.showToast(window.I18N.t("saveSuccess"), "success");
      this.hideAuthModal();
      this.updateVendorUI(res.vendor);
      window.App.refreshCurrentView();
    } else {
      window.App.showToast(res.error, "error");
    }
  },

  logout() {
    window.Store.logout();
    window.App.showToast(window.I18N.t("logoutSuccess"), "info");
    this.showAuthModal(false);
  },

  updateVendorUI(vendor) {
    const isKn = window.I18N.currentLang === "kn";
    const bName = isKn && vendor.businessNameKn ? vendor.businessNameKn : vendor.businessName;

    // Header updates
    const vendorNameEl = document.getElementById("headerVendorName");
    const vendorAvatarEl = document.getElementById("headerVendorAvatar");
    const vendorCityEl = document.getElementById("headerVendorCity");

    if (vendorNameEl) vendorNameEl.textContent = bName;
    if (vendorCityEl) vendorCityEl.textContent = vendor.city || "Karnataka";
    if (vendorAvatarEl) vendorAvatarEl.src = vendor.avatar || "https://images.unsplash.com/photo-1578575437130-527eed3abbec?auto=format&fit=crop&w=300&q=80";

    // Populate Profile Tab
    this.populateProfileTab(vendor);
  },

  populateProfileTab(vendor) {
    const isKn = window.I18N.currentLang === "kn";

    // View elements
    const pBanner = document.getElementById("profileBannerImg");
    const pAvatar = document.getElementById("profileAvatarImg");
    const pTitle = document.getElementById("profileBusinessTitle");
    const pTagline = document.getElementById("profileBusinessTagline");
    const pCategory = document.getElementById("profileCategoryBadge");
    const pOwner = document.getElementById("profileOwnerName");
    const pPhone = document.getElementById("profilePhone");
    const pEmail = document.getElementById("profileEmail");
    const pAddress = document.getElementById("profileAddress");
    const pGst = document.getElementById("profileGst");
    const pUdyam = document.getElementById("profileUdyam");
    const pStory = document.getElementById("profileStoryText");

    if (pBanner) pBanner.src = vendor.banner || "https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?auto=format&fit=crop&w=1200&q=80";
    if (pAvatar) pAvatar.src = vendor.avatar || "https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=300&q=80";
    if (pTitle) pTitle.textContent = isKn && vendor.businessNameKn ? vendor.businessNameKn : vendor.businessName;
    if (pTagline) pTagline.textContent = isKn && vendor.taglineKn ? vendor.taglineKn : vendor.tagline;
    if (pCategory) pCategory.textContent = isKn && vendor.categoryKn ? vendor.categoryKn : vendor.category;
    if (pOwner) pOwner.textContent = vendor.ownerName;
    if (pPhone) pPhone.textContent = vendor.phone;
    if (pEmail) pEmail.textContent = vendor.email;
    if (pAddress) pAddress.textContent = vendor.address;
    if (pGst) pGst.textContent = vendor.gstNo;
    if (pUdyam) pUdyam.textContent = vendor.udyamNo;
    if (pStory) pStory.textContent = isKn && vendor.storyKn ? vendor.storyKn : vendor.story;

    // Fill form fields
    const fNameEn = document.getElementById("editProfileNameEn");
    const fNameKn = document.getElementById("editProfileNameKn");
    const fOwner = document.getElementById("editProfileOwner");
    const fTaglineEn = document.getElementById("editProfileTaglineEn");
    const fTaglineKn = document.getElementById("editProfileTaglineKn");
    const fPhone = document.getElementById("editProfilePhone");
    const fEmail = document.getElementById("editProfileEmail");
    const fCity = document.getElementById("editProfileCity");
    const fAddress = document.getElementById("editProfileAddress");
    const fGst = document.getElementById("editProfileGst");
    const fUdyam = document.getElementById("editProfileUdyam");
    const fAvatar = document.getElementById("editProfileAvatar");
    const fBanner = document.getElementById("editProfileBanner");
    const fStoryEn = document.getElementById("editProfileStoryEn");
    const fStoryKn = document.getElementById("editProfileStoryKn");

    if (fNameEn) fNameEn.value = vendor.businessName || "";
    if (fNameKn) fNameKn.value = vendor.businessNameKn || "";
    if (fOwner) fOwner.value = vendor.ownerName || "";
    if (fTaglineEn) fTaglineEn.value = vendor.tagline || "";
    if (fTaglineKn) fTaglineKn.value = vendor.taglineKn || "";
    if (fPhone) fPhone.value = vendor.phone || "";
    if (fEmail) fEmail.value = vendor.email || "";
    if (fCity) fCity.value = vendor.city || "";
    if (fAddress) fAddress.value = vendor.address || "";
    if (fGst) fGst.value = vendor.gstNo || "";
    if (fUdyam) fUdyam.value = vendor.udyamNo || "";
    if (fAvatar) fAvatar.value = vendor.avatar || "";
    if (fBanner) fBanner.value = vendor.banner || "";
    if (fStoryEn) fStoryEn.value = vendor.story || "";
    if (fStoryKn) fStoryKn.value = vendor.storyKn || "";
  },

  handleSaveProfile() {
    const updated = {
      businessName: document.getElementById("editProfileNameEn").value.trim(),
      businessNameKn: document.getElementById("editProfileNameKn").value.trim(),
      ownerName: document.getElementById("editProfileOwner").value.trim(),
      tagline: document.getElementById("editProfileTaglineEn").value.trim(),
      taglineKn: document.getElementById("editProfileTaglineKn").value.trim(),
      phone: document.getElementById("editProfilePhone").value.trim(),
      whatsapp: document.getElementById("editProfilePhone").value.replace(/[^0-9]/g, ""),
      email: document.getElementById("editProfileEmail").value.trim(),
      city: document.getElementById("editProfileCity").value.trim(),
      address: document.getElementById("editProfileAddress").value.trim(),
      gstNo: document.getElementById("editProfileGst").value.trim(),
      udyamNo: document.getElementById("editProfileUdyam").value.trim(),
      avatar: document.getElementById("editProfileAvatar").value.trim(),
      banner: document.getElementById("editProfileBanner").value.trim(),
      story: document.getElementById("editProfileStoryEn").value.trim(),
      storyKn: document.getElementById("editProfileStoryKn").value.trim()
    };

    window.Store.updateVendorProfile(updated);
    window.App.showToast(window.I18N.t("saveSuccess"), "success");
    const vendor = window.Store.getCurrentVendor();
    this.updateVendorUI(vendor);
  },

  openStorefrontModal() {
    const modal = document.getElementById("storefrontModal");
    const vendor = window.Store.getCurrentVendor();
    if (!modal || !vendor) return;

    const isKn = window.I18N.currentLang === "kn";
    const sfTitle = document.getElementById("sfStoreTitle");
    const sfTagline = document.getElementById("sfStoreTagline");
    const sfAddress = document.getElementById("sfStoreAddress");
    const sfPhone = document.getElementById("sfStorePhone");
    const sfProducts = document.getElementById("sfProductsGrid");

    if (sfTitle) sfTitle.textContent = isKn && vendor.businessNameKn ? vendor.businessNameKn : vendor.businessName;
    if (sfTagline) sfTagline.textContent = isKn && vendor.taglineKn ? vendor.taglineKn : vendor.tagline;
    if (sfAddress) sfAddress.textContent = vendor.address || vendor.city;
    if (sfPhone) sfPhone.textContent = `WhatsApp: ${vendor.phone}`;

    if (sfProducts) {
      sfProducts.innerHTML = (vendor.products || []).map(p => `
        <div class="border rounded-xl p-3 bg-white shadow-2xs hover:shadow-sm">
          <img src="${p.image}" class="w-full h-32 object-cover rounded-lg mb-2" onerror="this.src='https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?auto=format&fit=crop&w=600&q=80'">
          <h5 class="text-xs font-bold text-gray-900">${isKn && p.titleKn ? p.titleKn : p.title}</h5>
          <div class="flex items-center justify-between mt-2">
            <span class="text-sm font-bold text-emerald-700">₹${p.price}</span>
            <a href="https://wa.me/${vendor.whatsapp}?text=Hello! I want to order: ${encodeURIComponent(p.title)}" target="_blank" class="px-2.5 py-1 bg-emerald-600 hover:bg-emerald-700 text-white text-[11px] rounded font-semibold">
              Order via WA
            </a>
          </div>
        </div>
      `).join("");
    }

    modal.classList.remove("hidden");
    modal.classList.add("flex");
  },

  closeStorefrontModal() {
    const modal = document.getElementById("storefrontModal");
    if (modal) {
      modal.classList.add("hidden");
      modal.classList.remove("flex");
    }
  }
};

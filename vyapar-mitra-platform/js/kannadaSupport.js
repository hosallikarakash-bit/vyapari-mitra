// Dedicated Kannada Support & Business Mentorship System
window.KannadaSupport = {
  currentUtterance: null,
  chatHistory: [],

  knowledgeBase: [
    {
      keywords: ["ಮಾರಾಟ", "ಹೆಚ್ಚಿಸ", "ವ್ಯಾಪಾರ", "sale", "increase", "grow", "boost", "customer"],
      answerKn: `ಸಣ್ಣ ಉದ್ಯಮಗಳ ಮಾರಾಟವನ್ನು ಹೆಚ್ಚಿಸಲು 5 ಪ್ರಮುಖ ಮಾರ್ಗಗಳು:
1. **ವಾಟ್ಸಾಪ್ ಬ್ರಾಡ್‌ಕಾಸ್ಟ್ ಪಟ್ಟಿ**: ನಿಮ್ಮ ಹಳೆಯ ಮತ್ತು ಹೊಸ ಗ್ರಾಹಕರ ವಾಟ್ಸಾಪ್ ಪಟ್ಟಿ ರಚಿಸಿ. ವಾರಕ್ಕೆ 1 ಅಥವಾ 2 ಬಾರಿ ಮಾತ್ರ ಹೊಸ ಕೊಡುಗೆಗಳನ್ನು ಹಂಚಿಕೊಳ್ಳಿ.
2. **ಹಬ್ಬದ ರಿಯಾಯಿತಿ (Combo Offer)**: ಸಿಂಗಲ್ ಪ್ರಾಡಕ್ಟ್ ಬದಲಿಗೆ 'ಜೋಡಿ ಕೊಡುಗೆ' (ಉದಾ: ರೇಷ್ಮೆ ಸೀರೆ + ಕಸೂತಿ ದುಪಟ್ಟಾ ಅಥವಾ ಕಾಫಿ + ಕರಿಮೆಣಸು) ನೀಡಿ.
3. **ಸ್ಪಷ್ಟ ಫೋಟೋ ಮತ್ತು ಬೆಲೆ ವಿವರ**: ಗ್ರಾಹಕರಿಗೆ ಉತ್ಪನ್ನದ ಸ್ಪಷ್ಟ ಚಿತ್ರ ಹಾಗೂ MRP ಮತ್ತು ರಿಯಾಯಿತಿ ಬೆಲೆಯನ್ನು ನಮೂದಿಸಿ.
4. **ತ್ವರಿತ ಪ್ರತಿಕ್ರಿಯೆ**: ಗ್ರಾಹಕರು ವಾಟ್ಸಾಪ್‌ನಲ್ಲಿ ವಿಚಾರಿಸಿದಾಗ 15 ನಿಮಿಷಗಳಲ್ಲಿ ಉತ್ತರಿಸಿದರೆ ಖರೀದಿ ಸಾಧ್ಯತೆ ದ್ವಿಗುಣವಾಗುತ್ತದೆ.
5. **ಗ್ರಾಹಕರ ನಂಬಿಕೆ**: 'ಕ್ಯಾಶ್ ಆನ್ ಡೆಲಿವರಿ' ಅಥವಾ ಗೂಗಲ್ ಪೇ/ಫೋನ್ ಪೇ ಸುಲಭ ಪಾವತಿ ಆಯ್ಕೆ ಒದಗಿಸಿ.`,
      answerEn: `5 Proven Ways to Boost Small Business Sales:
1. **WhatsApp Broadcast List**: Create segmented broadcast lists of local customers. Send weekly updates on Fridays or Saturdays.
2. **Festive Combo Offers**: Bundle complementary products (e.g. Saree + Dupatta, or Coffee + Pepper) with 10-15% discount.
3. **Clear Photos & Transparent Pricing**: Provide crisp photos and show both MRP and your discounted price.
4. **15-Minute Response Time**: Replying quickly to WhatsApp leads boosts order confirmation by 70%.
5. **Multiple Payment Methods**: Offer UPI (PhonePe, GPay) and Cash on Delivery for maximum trust.`
    },
    {
      keywords: ["ಉತ್ಪನ್ನ", "ಸೇರಿಸ", "product", "add", "catalog", "ಸ್ಟಾಕ್", "stock"],
      answerKn: `ಹೊಸ ಉತ್ಪನ್ನವನ್ನು ಸೇರಿಸುವ ಸರಳ ಹಂತಗಳು:
1. ಮೇಲಿನ ಮೆನುವಿನಲ್ಲಿ **'ಉತ್ಪನ್ನಗಳ ಪಟ್ಟಿ' (Product Catalog)** ಟ್ಯಾಬ್ ಕ್ಲಿಕ್ ಮಾಡಿ.
2. ಬಲಗಡೆ ಇರುವ **'+ ಹೊಸ ಉತ್ಪನ್ನ ಸೇರಿಸಿ'** ಹಸಿರು ಬಟನ್ ಒತ್ತಿ.
3. ಉತ್ಪನ್ನದ ಹೆಸರು (ಕನ್ನಡ ಮತ್ತು ಇಂಗ್ಲಿಷ್), ವರ್ಗ, ಮಾರಾಟ ಬೆಲೆ ಮತ್ತು ದಾಸ್ತಾನು (Stock) ಪ್ರಮಾಣ ನಮೂದಿಸಿ.
4. ಉತ್ಪನ್ನದ ಫೋಟೋ ಲಿಂಕ್ ಸೇರಿಸಿ **'ಉತ್ಪನ್ನ ಉಳಿಸಿ'** ಕ್ಲಿಕ್ ಮಾಡಿ.
5. ನಿಮ್ಮ ಉತ್ಪನ್ನವು ತಕ್ಷಣವೇ ನಿಮ್ಮ ಅಂಗಡಿ ಮತ್ತು ಪ್ರಚಾರ ಪಟ್ಟಿಯಲ್ಲಿ ಕಾಣಿಸಿಕೊಳ್ಳುತ್ತದೆ!`,
      answerEn: `Steps to Add a New Product:
1. Click on the **'Product Catalog'** tab in the main navigation.
2. Click the green **'+ Add New Product'** button.
3. Enter Product Name (English & Kannada), Category, Selling Price, and Stock Quantity.
4. Paste an image URL and click **'Save Product'**.
5. Your product will instantly appear in your catalog and is ready for WhatsApp promotion!`
    },
    {
      keywords: ["ವಾಟ್ಸಾಪ್", "ಪ್ರಚಾರ", "ಕೊಡುಗೆ", "whatsapp", "share", "promo", "coupon", "ಕೂಪನ್"],
      answerKn: `ವಾಟ್ಸಾಪ್‌ನಲ್ಲಿ ಕೊಡುಗೆ ಮತ್ತು ಜಾಹೀರಾತು ಹಂಚಿಕೊಳ್ಳುವುದು ಹೇಗೆ:
1. **'ಪ್ರಚಾರ & ಮಾರಾಟ ಕೊಡುಗೆ' (Promotions)** ಟ್ಯಾಬ್‌ಗೆ ಭೇಟಿ ನೀಡಿ.
2. ನಿಮ್ಮ ಸಕ್ರಿಯ ರಿಯಾಯಿತಿ ಕೂಪನ್ (ಉದಾ: DASARA20) ಮತ್ತು ಪ್ರಚಾರ ಮಾಡಬೇಕಾದ ಉತ್ಪನ್ನವನ್ನು ಆಯ್ಕೆ ಮಾಡಿ.
3. ನಮ್ಮ ಸಿಸ್ಟಮ್ ಸ್ವಯಂಚಾಲಿತವಾಗಿ ಆಕರ್ಷಕ ಕನ್ನಡ ಹಾಗೂ ಇಂಗ್ಲಿಷ್ ಸಂದೇಶವನ್ನು ರಚಿಸುತ್ತದೆ.
4. **'ನೇರ ವಾಟ್ಸಾಪ್ ಹಂಚಿಕೆ' (Share to WhatsApp)** ಬಟನ್ ಒತ್ತಿ ನಿಮ್ಮ ಗ್ರಾಹಕರಿಗೆ ಅಥವಾ ವಾಟ್ಸಾಪ್ ಗ್ರೂಪ್‌ಗಳಿಗೆ ಒಂದೇ ಕ್ಲಿಕ್‌ನಲ್ಲಿ ಕಳುಹಿಸಿ!`,
      answerEn: `How to Share Offers on WhatsApp:
1. Open the **'Promotions & Marketing'** tab.
2. Select your active campaign (e.g. DASARA20) and the product you wish to feature.
3. The system automatically creates a persuasive bilingual message with coupon codes and pricing.
4. Click **'One-Click WhatsApp Share'** to directly forward it to your customers or WhatsApp Status!`
    },
    {
      keywords: ["ಜಿಎಸ್‌ಟಿ", "ಉದ್ಯಮ್", "ನೋಂದಣಿ", "gst", "udyam", "msme", "registration", "ತೆರಿಗೆ"],
      answerKn: `ಕರ್ನಾಟಕದ ಸಣ್ಣ ವ್ಯಾಪಾರಿಗಳಿಗೆ ಜಿಎಸ್‌ಟಿ & ಉದ್ಯಮ್ ಮಾಹಿತಿ:
1. **ಜಿಎಸ್‌ಟಿ (GST)**: ವಾರ್ಷಿಕ ವಹಿವಾಟು ₹40 ಲಕ್ಷಕ್ಕಿಂತ ಕಡಿಮೆ ಇರುವ ಸರಕು ಮಾರಾಟಗಾರರಿಗೆ (ಸೇವೆಗಳಿಗೆ ₹20 ಲಕ್ಷ) ಜಿಎಸ್‌ಟಿ ನೋಂದಣಿ ಕಡ್ಡಾಯವಿಲ್ಲ. ಆದರೆ ರಾಜ್ಯದ ಹೊರಗೆ ಆನ್‌ಲೈನ್ ಮಾರಾಟ ಮಾಡಲು ಸರಳ ಜಿಎಸ್‌ಟಿ ಪ್ರಯೋಜನಕಾರಿ.
2. **ಉದ್ಯಮ್ ನೋಂದಣಿ (Udyam MSME)**: ಇದು ಸಂಪೂರ್ಣ ಉಚಿತವಾಗಿದೆ (udyamregistration.gov.in). ನಿಮ್ಮ ಆಧಾರ್ ಕಾರ್ಡ್ ಸಾಕು.
3. **ಸರ್ಕಾರಿ ಪ್ರಯೋಜನಗಳು**: ಉದ್ಯಮ್ ನೋಂದಣಿ ಹೊಂದಿರುವ ಸಣ್ಣ ವ್ಯಾಪಾರಿಗಳಿಗೆ ಮುದ್ರಾ ಸಾಲ (Mudra Loan), ಬ್ಯಾಂಕ್ ಬಡ್ಡಿಯಲ್ಲಿ 1% ರಿಯಾಯಿತಿ ಮತ್ತು ಸಬ್ಸಿಡಿ ಲಭ್ಯವಿದೆ.`,
      answerEn: `GST & Udyam MSME Guidance for Karnataka Vendors:
1. **GST Exemption**: Small businesses with annual turnover under ₹40 Lakhs (goods) are exempt from mandatory GST for intra-state sales.
2. **Udyam Registration**: 100% free government registration using your Aadhaar number at udyamregistration.gov.in.
3. **Benefits**: Eligible for Mudra collateral-free business loans, lower bank interest rates, and Karnataka MSME subsidies.`
    },
    {
      keywords: ["ಪಾವತಿ", "ಯುಪಿಐ", "payment", "upi", "qr", "qr code", "phonepe", "gpay", "ಹಣ"],
      answerKn: `ಆನ್‌ಲೈನ್ ಪಾವತಿ (UPI QR ಕೋಡ್) ವ್ಯವಸ್ಥೆ:
1. ನಿಮ್ಮ ಬ್ಯಾಂಕ್ ಖಾತೆಗೆ ಲಿಂಕ್ ಆಗಿರುವ Google Pay Business ಅಥವಾ PhonePe Business ಆಪ್ ಡೌನ್‌ಲೋಡ್ ಮಾಡಿ.
2. ನಿಮ್ಮ ಅಂಗಡಿಯ ಹೆಸರಿನಲ್ಲಿ ಉಚಿತ QR ಕೋಡ್ ಸ್ಟ್ಯಾಂಡಿ ಪಡೆಯಿರಿ.
3. ಗ್ರಾಹಕರಿಂದ ವಾಟ್ಸಾಪ್ ಆರ್ಡರ್ ಪಡೆದಾಗ ನಿಮ್ಮ UPI ಐಡಿ ಅಥವಾ QR ಕೋಡ್ ಫೋಟೋವನ್ನು ಕಳುಹಿಸಿ ಪಾವತಿ ಸ್ವೀಕರಿಸಿ.
4. ಯಾವುದೇ ಟ್ರಾನ್ಸಾಕ್ಷನ್ ಶುಲ್ಕವಿಲ್ಲದೆ ಹಣ ನೇರವಾಗಿ ನಿಮ್ಮ ಬ್ಯಾಂಕ್ ಖಾತೆಗೆ ಜಮೆಯಾಗುತ್ತದೆ.`,
      answerEn: `Setting up Instant Digital Payments (UPI QR):
1. Download Google Pay for Business or PhonePe Business app linked to your bank account.
2. Get your free merchant QR standee and digital UPI ID.
3. When customers place orders via WhatsApp, share your UPI handle or QR screenshot.
4. Zero merchant fees on standard UPI, and payments reflect directly in your bank account.`
    },
    {
      keywords: ["ಪ್ಯಾಕಿಂಗ್", "ಕೊರಿಯರ್", "ಡೆಲಿವರಿ", "pack", "courier", "delivery", "post"],
      answerKn: `ಕರ್ನಾಟಕದಾದ್ಯಂತ ಸರಕು ಕಳುಹಿಸಲು ಸರಳ ಕೊರಿಯರ್ ವಿಧಾನ:
1. **ಇಂಡಿಯಾ ಪೋಸ್ಟ್ (India Post Speed Post)**: ಅತಿ ಕಡಿಮೆ ದರದಲ್ಲಿ ರಾಜ್ಯದ ಪ್ರತಿಯೊಂದು ಹಳ್ಳಿಗೂ ತಲುಪಲು ಬೆಸ್ಟ್ ಆಯ್ಕೆ.
2. **ಸ್ಥಳೀಯ ಕೊರಿಯರ್‌ಗಳು**: Professional Couriers, DTDC, ST Couriers ಕರ್ನಾಟಕದಲ್ಲಿ 24-48 ಗಂಟೆಗಳಲ್ಲಿ ಡೆಲಿವರಿ ಮಾಡುತ್ತವೆ.
3. **ಸುರಕ್ಷಿತ ಪ್ಯಾಕಿಂಗ್**: ಬಟ್ಟೆಗಳಿಗೆ ವಾಟರ್‌ಪ್ರೂಫ್ ಪಾಲಿತಿನ್ ಕವರ್ ಬಳಸಿ. ಆಹಾರ ಪದಾರ್ಥಗಳಿಗೆ ಏರ್‌ಟೈಟ್ ಸೀಲಿಂಗ್ ಕಡ್ಡಾಯ.`,
      answerEn: `Packaging & Courier Delivery across Karnataka:
1. **India Post (Speed Post)**: Most economical option reaching every village and pincode in Karnataka.
2. **Private Couriers**: DTDC, Professional Couriers deliver within 24-48 hours across major Karnataka cities.
3. **Packaging Tips**: Use waterproof corrugated boxes for crafts and vacuum-sealed food-grade packs for delicacies.`
    }
  ],

  init() {
    this.bindEvents();
    this.renderTickets();
    this.initDefaultChat();
  },

  bindEvents() {
    const askBtn = document.getElementById("sendSupportQueryBtn");
    const askInput = document.getElementById("supportQueryInput");

    if (askBtn && askInput) {
      askBtn.addEventListener("click", () => this.handleUserQuery());
      askInput.addEventListener("keydown", (e) => {
        if (e.key === "Enter") this.handleUserQuery();
      });
    }

    const ttsBtn = document.getElementById("listenAudioBtn");
    if (ttsBtn) {
      ttsBtn.addEventListener("click", () => this.toggleSpeech());
    }

    const ticketForm = document.getElementById("supportTicketForm");
    if (ticketForm) {
      ticketForm.addEventListener("submit", (e) => {
        e.preventDefault();
        this.handleSubmitTicket();
      });
    }
  },

  initDefaultChat() {
    const chatContainer = document.getElementById("supportChatMessages");
    if (!chatContainer) return;

    const isKn = window.I18N.currentLang === "kn";
    chatContainer.innerHTML = `
      <div class="flex items-start space-x-3 mb-4">
        <div class="w-8 h-8 rounded-full bg-amber-600 flex items-center justify-center text-white font-bold text-sm shrink-0">
          ಮಿ
        </div>
        <div class="bg-amber-50 border border-amber-200 rounded-2xl rounded-tl-none p-3.5 text-xs text-gray-800 leading-relaxed max-w-xl">
          <p class="font-bold text-amber-900 mb-1">
            ${isKn ? "ನಮಸ್ಕಾರ! ನಾನು ನಿಮ್ಮ 'ವ್ಯಾಪಾರ ಮಿತ್ರ' ಸಹಾಯಕ." : "Namaskara! I am your 'Vyapar Mitra' Business Assistant."}
          </p>
          <p>
            ${isKn 
              ? "ನಿಮ್ಮ ಅಂಗಡಿಯ ಮಾರಾಟ ಹೆಚ್ಚಿಸಲು, ವಾಟ್ಸಾಪ್ ಜಾಹೀರಾತು ರಚಿಸಲು, ಜಿಎಸ್‌ಟಿ/ಉದ್ಯಮ್ ಅಥವಾ ಉತ್ಪನ್ನ ಸೇರ್ಪಡೆಯ ಬಗ್ಗೆ ಯಾವುದೇ ಸಹಾಯ ಬೇಕಿದ್ದಲ್ಲಿ ಇಲ್ಲಿ ಕೇಳಿ. ಕೆಳಗಿನ ಜನಪ್ರಿಯ ಪ್ರಶ್ನೆಗಳನ್ನು ಕ್ಲಿಕ್ ಮಾಡಬಹುದು."
              : "Ask me anything in Kannada or English about boosting sales, WhatsApp marketing, product listings, GST, or UPI payments. You can also click the quick buttons below."}
          </p>
        </div>
      </div>
    `;
  },

  askQuickQuestion(questionText) {
    const input = document.getElementById("supportQueryInput");
    if (input) {
      input.value = questionText;
      this.handleUserQuery();
    }
  },

  handleUserQuery() {
    const input = document.getElementById("supportQueryInput");
    const chatContainer = document.getElementById("supportChatMessages");
    if (!input || !chatContainer) return;

    const query = input.value.trim();
    if (!query) return;

    const isKn = window.I18N.currentLang === "kn";

    // Append user message
    const userMsgHtml = `
      <div class="flex items-start justify-end space-x-3 mb-4">
        <div class="bg-amber-600 text-white rounded-2xl rounded-tr-none p-3 text-xs leading-relaxed max-w-lg shadow-xs">
          ${query}
        </div>
        <div class="w-8 h-8 rounded-full bg-gray-200 flex items-center justify-center text-gray-700 font-bold text-xs shrink-0">
          ${isKn ? "ನೀವು" : "You"}
        </div>
      </div>
    `;
    chatContainer.insertAdjacentHTML("beforeend", userMsgHtml);
    input.value = "";

    // Find best answer
    const qLower = query.toLowerCase();
    let bestMatch = null;
    let maxScore = 0;

    for (const item of this.knowledgeBase) {
      let score = 0;
      for (const kw of item.keywords) {
        if (qLower.includes(kw.toLowerCase())) {
          score += 2;
        }
      }
      if (score > maxScore) {
        maxScore = score;
        bestMatch = item;
      }
    }

    let responseText = "";
    if (bestMatch && maxScore > 0) {
      responseText = isKn ? bestMatch.answerKn : bestMatch.answerEn;
    } else {
      responseText = isKn 
        ? `ಧನ್ಯವಾದಗಳು! ನಿಮ್ಮ ಪ್ರಶ್ನೆಗೆ ಸಂಬಂಧಿಸಿದಂತೆ ನಮ್ಮ ತಜ್ಞರ ತಂಡವು ನಿಮಗೆ ಸಹಾಯ ಮಾಡಲು ಸಿದ್ಧವಿದೆ. ದಯವಿಟ್ಟು ನೇರವಾಗಿ ನಮ್ಮ ಟೋಲ್-ಫ್ರೀ ಸಹಾಯವಾಣಿ **1800-425-VYAPAR** ಗೆ ಕರೆ ಮಾಡಿ ಅಥವಾ ಕೆಳಗೆ ಟಿಕೆಟ್ ಸಲ್ಲಿಸಿ.`
        : `Thank you for your question. Our Karnataka vendor support team is ready to assist. Please call our toll-free helpline **1800-425-VYAPAR** or submit a support ticket below.`;
    }

    // Format markdown bold and numbers
    const formattedReply = responseText
      .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
      .replace(/\n/g, '<br/>');

    // Bot reply
    setTimeout(() => {
      const botMsgHtml = `
        <div class="flex items-start space-x-3 mb-4">
          <div class="w-8 h-8 rounded-full bg-amber-600 flex items-center justify-center text-white font-bold text-sm shrink-0">
            ಮಿ
          </div>
          <div class="bg-amber-50 border border-amber-200 rounded-2xl rounded-tl-none p-3.5 text-xs text-gray-800 leading-relaxed max-w-xl shadow-xs">
            <div class="prose prose-xs text-gray-800">${formattedReply}</div>
            <div class="mt-3 pt-2 border-t border-amber-200/80 flex items-center justify-between">
              <button 
                onclick="window.KannadaSupport.speakText(\`${responseText.replace(/"/g, "'").replace(/\n/g, " ")}\`)"
                class="text-[11px] font-semibold text-amber-800 hover:text-amber-950 flex items-center space-x-1"
              >
                <span>🔊 ${isKn ? "ಈ ಉತ್ತರವನ್ನು ಧ್ವನಿಯಲ್ಲಿ ಆಲಿಸಿ" : "Listen to this answer"}</span>
              </button>
            </div>
          </div>
        </div>
      `;
      chatContainer.insertAdjacentHTML("beforeend", botMsgHtml);
      chatContainer.scrollTop = chatContainer.scrollHeight;
    }, 300);
  },

  speakText(text) {
    if (!("speechSynthesis" in window)) {
      alert("Text-to-speech is not supported by your current browser.");
      return;
    }

    window.speechSynthesis.cancel();

    const cleanText = text.replace(/[*#]/g, "");
    const utterance = new SpeechSynthesisUtterance(cleanText);
    
    // Check if Kannada voice is available in the browser, otherwise fallback
    const voices = window.speechSynthesis.getVoices();
    const knVoice = voices.find(v => v.lang.includes("kn") || v.lang.includes("kn-IN"));
    const inVoice = voices.find(v => v.lang.includes("hi-IN") || v.lang.includes("en-IN"));

    if (knVoice) {
      utterance.voice = knVoice;
      utterance.lang = "kn-IN";
    } else if (inVoice) {
      utterance.voice = inVoice;
      utterance.lang = inVoice.lang;
    }

    utterance.rate = 0.92; // Slightly measured pace for shopkeepers
    this.currentUtterance = utterance;

    const ttsBtn = document.getElementById("listenAudioBtn");
    if (ttsBtn) {
      ttsBtn.innerHTML = `<span>⏹️ ${window.I18N.t("stopAudioBtn")}</span>`;
    }

    utterance.onend = () => {
      if (ttsBtn) {
        ttsBtn.innerHTML = `<span>🔊 ${window.I18N.t("listenAudioBtn")}</span>`;
      }
    };

    window.speechSynthesis.speak(utterance);
  },

  toggleSpeech() {
    if (window.speechSynthesis.speaking) {
      window.speechSynthesis.cancel();
      const ttsBtn = document.getElementById("listenAudioBtn");
      if (ttsBtn) {
        ttsBtn.innerHTML = `<span>🔊 ${window.I18N.t("listenAudioBtn")}</span>`;
      }
    } else {
      const isKn = window.I18N.currentLang === "kn";
      const sampleText = isKn 
        ? "ವ್ಯಾಪಾರ ಮಿತ್ರ ಕರ್ನಾಟಕದ ಸಣ್ಣ ವ್ಯಾಪಾರಿಗಳ ಮಾರಾಟ ಹೆಚ್ಚಿಸುವ ವೇದಿಕೆ. ನಿಮ್ಮ ಉತ್ಪನ್ನಗಳನ್ನು ಸೇರಿಸಿ, ವಾಟ್ಸಾಪ್ ಮೂಲಕ ಗ್ರಾಹಕರಿಗೆ ರಿಯಾಯಿತಿ ಕೊಡುಗೆ ಹಂಚಿಕೊಳ್ಳಿ."
        : "Vyapar Mitra is a sales and promotion platform for small businesses. Add your products, create festive discounts, and share them directly on WhatsApp.";
      this.speakText(sampleText);
    }
  },

  handleSubmitTicket() {
    const subjectEl = document.getElementById("ticketSubjectInput");
    const descEl = document.getElementById("ticketDescInput");
    if (!subjectEl || !descEl) return;

    const subject = subjectEl.value.trim();
    const desc = descEl.value.trim();

    if (!subject || !desc) {
      alert("Please enter subject and description.");
      return;
    }

    window.Store.addTicket(subject, desc);
    window.App.showToast(window.I18N.t("ticketSuccess"), "success");

    subjectEl.value = "";
    descEl.value = "";
    this.renderTickets();
  },

  renderTickets() {
    const container = document.getElementById("supportTicketsList");
    if (!container) return;

    const tickets = window.Store.getTickets();
    const isKn = window.I18N.currentLang === "kn";

    if (tickets.length === 0) {
      container.innerHTML = `
        <div class="p-4 text-center text-gray-500 bg-white rounded-lg border border-dashed border-gray-200 text-xs">
          ${isKn ? "ಯಾವುದೇ ಸಕ್ರಿಯ ಟಿಕೆಟ್‌ಗಳಿಲ್ಲ." : "No active support tickets."}
        </div>
      `;
      return;
    }

    container.innerHTML = tickets.map(t => `
      <div class="bg-white p-3.5 rounded-xl border border-gray-200 shadow-2xs">
        <div class="flex items-center justify-between text-xs mb-1.5">
          <span class="font-mono font-bold text-amber-700">${t.id}</span>
          <span class="bg-emerald-100 text-emerald-800 px-2 py-0.5 rounded-full text-[10px] font-semibold">${t.status}</span>
        </div>
        <h5 class="text-xs font-bold text-gray-900">${t.subject}</h5>
        <p class="text-[11px] text-gray-600 mt-0.5 leading-relaxed">${t.desc}</p>
        <div class="mt-2 pt-2 border-t border-gray-100 bg-amber-50/60 p-2 rounded-lg text-[11px] text-amber-950">
          <p class="font-semibold text-amber-900">💬 ${isKn ? "ಬೆಂಬಲ ಪ್ರತಿಕ್ರಿಯೆ:" : "Support Response:"}</p>
          <p class="mt-0.5">${t.replyKn}</p>
        </div>
      </div>
    `).join("");
  }
};

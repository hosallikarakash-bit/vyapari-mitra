# ವ್ಯಾಪಾರ ಮಿತ್ರ • Vyapar Mitra
### Small Business Sales Promotion, Analytics & Multi-Vendor Platform (ಕರ್ನಾಟಕ ಸಣ್ಣ ಉದ್ಯಮಿಗಳ ವೇದಿಕೆ)

**Vyapar Mitra** is a comprehensive, bilingual (Kannada & English) digital platform built specifically to empower small business owners, local artisans, and merchants across Karnataka. It provides end-to-end tooling to **boost sales**, launch **festive discount campaigns**, generate high-converting **WhatsApp marketing messages**, analyze store **analytics and growth trends**, and access a dedicated **Kannada Support & Mentorship System**.

---

## 🌟 Key Features

### 1. 🔐 Multi-Vendor Authentication & Account Management
* **User ID & Password Login**: Secure login for distinct vendors with complete data isolation.
* **New Vendor Registration**: Quick onboarding form capturing Business Name, Owner Name, WhatsApp Number, Category, and City/Town.
* **Pre-Seeded Demo Accounts**: Instant 1-click login for demonstration:
  * **Mysore Heritage Silks** (`mysore_silks` / `password123`) - Textiles & Sarees (Mysuru)
  * **Malnad Organic Spices & Coffee** (`malnad_spices` / `password123`) - Plantation Coffee & Spices (Chikkamagaluru)
  * **Udupi Traditional Condiments** (`udupi_sweets` / `password123`) - Sweets & Snacks (Udupi / Mangaluru)
* **Quick Vendor Switcher**: Easily switch between accounts right from the top navigation bar to test multi-tenancy.

### 2. 🏪 Personal & Business Profile Page (ಖಾಸಗಿ ಪ್ರೊಫೈಲ್)
* **Business Information**: Shop Name in English & Kannada, Tagline, Business Category, Year Established.
* **Legal & MSME Compliance**: Display and edit GST Number and Udyam Registration (`UDYAM-KR-...`).
* **Contact & Location Details**: WhatsApp Number, Direct Calling Phone, Email, Physical Address, and District.
* **Brand Assets**: Custom avatar/logo and store banner.
* **Heritage & Business Story**: Storytelling section in Kannada and English to build emotional customer trust.
* **Customer Storefront Preview**: Interactive modal showing vendors exactly how their storefront looks to prospective shoppers.

### 3. 📦 Product Catalog & Inventory Management (ಉತ್ಪನ್ನಗಳ ಪಟ್ಟಿ & ದಾಸ್ತಾನು)
* **Visual Product Grid**: Display products with high-resolution imagery, SKU codes, pricing, and stock status.
* **Automatic Discount Calculation**: Displays strikethrough MRP and dynamic `% OFF` discount badges.
* **Add / Edit Product Modal**: Add new products or modify existing listings (Title EN/KN, Category, Price, MRP, Stock, SKU, Image URL, Description).
* **Stock Control**: Instant stock indicators (`In Stock`, `Low Stock`, `Out of Stock`).
* **Category Filtering & Search**: Instant real-time search across English titles, Kannada titles, and SKUs.

### 4. 🚀 Sales Promotion & WhatsApp Marketing Hub (ಪ್ರಚಾರ & ಮಾರಾಟ ಕೊಡುಗೆ)
* **Festive Discount Campaign Builder**: Create seasonal offers (Dasara Dhamaka, Deepavali, Ugadi, Weekend Flash Sales) with promo codes and date validity.
* **Instant Bilingual WhatsApp Marketing Generator**:
  * Select an active campaign and a product from your catalog.
  * System automatically formats a persuasive, emoji-enhanced message in Kannada and English with offer price, coupon code, and delivery terms.
  * **One-Click WhatsApp Share**: Directly launches WhatsApp (`https://wa.me/?text=...`) to broadcast to customer groups.
  * **One-Click Copy**: Copies marketing text to clipboard.
* **Promotional Flyer / Status Card Preview**: Visual card ready to be screenshotted for WhatsApp Status or Instagram Stories.

### 5. 📊 Sales Analytics & Performance Dashboard (ಮಾರಾಟ ವಿಶ್ಲೇಷಣೆ)
* **6 High-Level KPI Cards**: Total Revenue, Monthly Sales, Customer Orders/Leads, Storefront Views, Conversion Rate, and Average Order Value (AOV).
* **Revenue Trend Chart (Chart.js)**: 6-month historical revenue trajectory with growth curve.
* **Top Selling Products (Chart.js)**: Bar chart tracking units sold and best revenue drivers.
* **Customer Discovery Channels (Chart.js)**: Doughnut breakdown of lead origins (WhatsApp Broadcasts 46%, Local Search 24%, Instagram 18%, Direct 12%).
* **Actionable Small Business Growth Tips**: AI-driven practical recommendations tailored for Karnataka local retail.

### 6. 🌐 Dedicated Kannada Support System (ಕನ್ನಡ ಸಹಾಯವಾಣಿ & ಮಿತ್ರ)
* **Full Bilingual Interface**: Complete instant toggle between English and Kannada across every single screen, menu, badge, and tooltip.
* **Interactive AI Business Assistant (ಕನ್ನಡ ಆಪ್ತ ಸಹಾಯಕ)**:
  * Answers shopkeeper questions in natural Kannada regarding sales growth, WhatsApp campaigns, GST exemption limits, Udyam MSME loans, UPI QR setup, and courier packaging.
  * One-click chips for popular questions.
* **Audio Voice Guide (ಧ್ವನಿ ಮಾರ್ಗದರ್ಶಿ)**: Web Speech Synthesis integration that reads advice out loud in Kannada for merchants who prefer audio.
* **Karnataka Vendor Helpline**: Toll-free number (`1800-425-VYAPAR`) and direct WhatsApp support link.
* **Support Ticket Desk**: Form to submit queries with tracking and automated support agent replies.

### 7. 📑 Customer Orders & CSV Export
* Complete order tracking table with Order ID, Customer Name, Phone, City, Product, Qty, Total Amount, Status, and Payment method.
* **Export Sales Report (CSV)**: Generates and downloads a clean CSV file for accounting and bookkeeping.

---

## 💻 Tech Stack & Architecture

* **Frontend**: Modern HTML5, Tailwind CSS (via CDN), CSS3 animations, Lucide Icons, Chart.js.
* **Fonts**: Google Fonts (`Noto Sans Kannada` + `Inter`) for clean, authentic Kannada typography.
* **State & Persistence**: LocalStorage-backed state engine (`store.js`) ensuring all changes (products, promotions, tickets, profile edits) persist reliably across reloads.
* **Zero Dependency Setup**: Runs directly in any web browser without needing `npm install` or complex build tools.

---

## 🚀 How to Run the Platform

### Method 1: Direct Browser Launch (Easiest & Fastest)
Simply double-click `index.html` or open it in any web browser (Google Chrome, Microsoft Edge, etc.):
```
file:///C:/Users/hosal/.gemini/antigravity/scratch/vyapar-mitra-platform/index.html
```

### Method 2: Local Web Server via PowerShell
Open PowerShell in the project directory and run:
```powershell
powershell -ExecutionPolicy Bypass -File .\server.ps1
```
Then visit: `http://localhost:8080/`

---

## 🔑 Demo Vendor Logins

| Vendor Name | Category | User ID | Password | City |
| :--- | :--- | :--- | :--- | :--- |
| **Mysore Heritage Silks** | Textiles & Sarees | `mysore_silks` | `password123` | Mysuru |
| **Malnad Organic Spices** | Coffee & Spices | `malnad_spices` | `password123` | Chikkamagaluru |
| **Udupi Traditional Sweets** | Delicacies & Snacks | `udupi_sweets` | `password123` | Udupi |

---

*Built with pride to celebrate and promote local businesses across Karnataka.*

// أقسام الحلويات المعتمدة في المتجر
const SWEETS_CATEGORIES = [
  { name: "كيك وتورتات", icon: "🎂", desc: "تورتات فاخرة وتشيز كيك وكيكات المناسبات" },
  { name: "حلويات شرقية", icon: "🥮", desc: "كنافة نابلسية وبقلاوة ملكية بالفستق" },
  { name: "شوكولاتة وبراونيز", icon: "🍫", desc: "براونيز الكراميل وترافل الشوكولاتة البلجيكية" },
  { name: "مخبوزات وحلى قهوة", icon: "🥐", desc: "سينابون طازج وكوكيز مخبوز يومياً" },
  { name: "ماكرون وحلويات فرنسية", icon: "🍬", desc: "ماكرون فرنسي هش بنكهات الفستق والتوت" }
];

// أكواد الخصم الترويجية المتاحة للعملاء
const PROMO_CODES = {
  "SWEET15": { discountPercent: 15, label: "خصم 15% ترحيبي" },
  "MAKHZONAK20": { discountPercent: 20, label: "خصم 20% خاص لعملاء مخزونك" },
  "VIP10": { discountPercent: 10, label: "خصم 10% على جميع الحلويات" }
};

// البيانات الافتراضية لمتجر مخزونك للحلويات (10 منتجات موزعة على 5 أقسام بصور توضيحية مخصصة)
const DEFAULT_PRODUCTS = [
  {
    id: 1,
    name: "تورتة الشوكولاتة البلجيكية الفاخرة",
    category: "كيك وتورتات",
    image: "assets/choco_cake.svg",
    price: 135,
    stock: 14,
    minStock: 5,
    dailyRate: 3,
    desc: "طبقات غنية من الكيك الإسفنجي مع جناش الشوكولاتة البلجيكية الداكنة والكرز الطازج."
  },
  {
    id: 2,
    name: "تشيز كيك التوت البري",
    category: "كيك وتورتات",
    image: "assets/cheesecake.svg",
    price: 95,
    stock: 3,
    minStock: 4,
    dailyRate: 2,
    desc: "طبقة بسكويت مقرمشة مع كريمة الجبن الغنية وصلصة التوت الطبيعي."
  },
  {
    id: 3,
    name: "كيكة العسل الروسية (ميدوفيك)",
    category: "كيك وتورتات",
    image: "assets/honey_cake.svg",
    price: 88,
    stock: 9,
    minStock: 4,
    dailyRate: 2,
    desc: "ثماني طبقات رقيقة بنكهة العسل الطبيعي وكريمة الحليب المخفوقة."
  },
  {
    id: 4,
    name: "كنافة نابلسية بالقشطة الطازجة",
    category: "حلويات شرقية",
    image: "assets/kunafa.svg",
    price: 65,
    stock: 4,
    minStock: 6,
    dailyRate: 5,
    desc: "كنافة ذهبية مقرمشة محشوة بالقشطة البلدي ومزينة بالفستق الحلبي الفاخر."
  },
  {
    id: 5,
    name: "بقلاوة فستق ملكية مشكلة",
    category: "حلويات شرقية",
    image: "assets/baklava.svg",
    price: 110,
    stock: 22,
    minStock: 6,
    dailyRate: 3,
    desc: "تشكيلة فاخرة من البقلاوة المقرمشة المحشوة بأجود أنواع الفستق الحلبي المحمص."
  },
  {
    id: 6,
    name: "بوكس براونيز الكراميل المملح (12 قطعة)",
    category: "شوكولاتة وبراونيز",
    image: "assets/brownies.svg",
    price: 78,
    stock: 18,
    minStock: 5,
    dailyRate: 4,
    desc: "قطع براونيز طرية من الداخل ومقرمشة من الأعلى مع صوص الكراميل المملح."
  },
  {
    id: 7,
    name: "ترافل الشوكولاتة البلجيكية الفاخر (16 قطعة)",
    category: "شوكولاتة وبراونيز",
    image: "assets/truffles.svg",
    price: 92,
    stock: 11,
    minStock: 4,
    dailyRate: 3,
    desc: "كرات شوكولاتة بلجيكية محشوة بالبندق المحمص وكريمة الكاكاو الغنية."
  },
  {
    id: 8,
    name: "سينابون رولز بالقرفة والبيكان (6 قطع)",
    category: "مخبوزات وحلى قهوة",
    image: "assets/cinnabon.svg",
    price: 54,
    stock: 0,
    minStock: 5,
    dailyRate: 4,
    desc: "لفائف القرفة الطازجة المغطاة بكريمة الجبن وجوز البيكان المحمص."
  },
  {
    id: 9,
    name: "كوكيز الشوكولاتة الساخنة (8 قطع)",
    category: "مخبوزات وحلى قهوة",
    image: "assets/cookies.svg",
    price: 45,
    stock: 5,
    minStock: 5,
    dailyRate: 5,
    desc: "كوكيز مخبوز طازجاً بقطع شوكولاتة الحليب والدارك الذائبة."
  },
  {
    id: 10,
    name: "بوكس ماكرون فرنسي مشكل (12 قطعة)",
    category: "ماكرون وحلويات فرنسية",
    image: "assets/macarons.svg",
    price: 84,
    stock: 12,
    minStock: 4,
    dailyRate: 3,
    desc: "ماكرون فرنسي هش بنكهات الفستق، التوت الوردي، الفانيليا، والليمون."
  }
];

let products = JSON.parse(localStorage.getItem("makhzonak_products_v2")) || JSON.parse(JSON.stringify(DEFAULT_PRODUCTS));
let salesStats = JSON.parse(localStorage.getItem("makhzonak_sales_v2")) || { totalRevenue: 1420, ordersCount: 16 };
let ownerPhone = localStorage.getItem("makhzonak_owner_phone") || "966500000000";
let cart = [];
let activePromo = null;
let selectedCategoryFilter = "الكل";
let alertedProductIds = new Set();

// التهيئة عند تحميل الصفحة
document.addEventListener("DOMContentLoaded", () => {
  syncOwnerPhoneDisplays();
  renderAll();
  runSmartAIInspection();
});

function syncOwnerPhoneDisplays() {
  const inputEl = document.getElementById("owner-phone");
  const footerEl = document.getElementById("footer-owner-phone");
  if (inputEl) inputEl.value = ownerPhone;
  if (footerEl) footerEl.textContent = ownerPhone;
}

function saveState() {
  localStorage.setItem("makhzonak_products_v2", JSON.stringify(products));
  localStorage.setItem("makhzonak_sales_v2", JSON.stringify(salesStats));
}

function renderAll() {
  renderCategoriesShowcase();
  renderCategorizedProducts();
  renderInventoryTable();
  renderKPIs();
  renderAIAlerts();
  updateCartUI();
}

// التنقل بين التبويبات
function switchTab(tabId) {
  document.querySelectorAll(".view-section").forEach(sec => sec.classList.remove("active"));
  document.querySelectorAll(".tab-btn").forEach(btn => btn.classList.remove("active"));
  document.getElementById(tabId).classList.add("active");
  document.querySelector(`.tab-btn[data-tab="${tabId}"]`).classList.add("active");
  window.scrollTo({ top: 0, behavior: "smooth" });
}

// الانتقال السريع لحقل تعديل رقم المالك
function goToOwnerPhoneInput() {
  switchTab("dashboard-view");
  setTimeout(() => {
    const input = document.getElementById("owner-phone");
    if (input) {
      input.focus();
      input.select();
    }
  }, 200);
}

// اختيار قسم من الفوتر
function selectCategoryFromFooter(catName) {
  switchTab("store-view");
  selectedCategoryFilter = catName;
  renderAll();
  setTimeout(() => {
    document.getElementById("categories-anchor").scrollIntoView({ behavior: "smooth" });
  }, 150);
}

// عرض بطاقات أقسام الحلويات التفاعلية
function renderCategoriesShowcase() {
  const container = document.getElementById("categories-showcase");
  if (!container) return;

  const allCard = `
    <div class="cat-card ${selectedCategoryFilter === "الكل" ? "active" : ""}" onclick="selectCategoryFilter('الكل')">
      <span class="cat-icon">✨</span>
      <span class="cat-name">جميع الأقسام</span>
      <span class="cat-count">${products.length} أصناف</span>
    </div>
  `;

  const catCards = SWEETS_CATEGORIES.map(cat => {
    const count = products.filter(p => p.category === cat.name).length;
    return `
      <div class="cat-card ${selectedCategoryFilter === cat.name ? "active" : ""}" onclick="selectCategoryFilter('${cat.name}')">
        <span class="cat-icon">${cat.icon}</span>
        <span class="cat-name">${cat.name}</span>
        <span class="cat-count">${count} أصناف</span>
      </div>
    `;
  }).join("");

  container.innerHTML = allCard + catCards;
}

function selectCategoryFilter(catName) {
  selectedCategoryFilter = catName;
  renderCategoriesShowcase();
  renderCategorizedProducts();
}

// عرض المنتجات مقسمة حسب الأقسام مع الصور التوضيحية
function renderCategorizedProducts() {
  const container = document.getElementById("categorized-products-container");
  if (!container) return;

  const categoriesToShow = selectedCategoryFilter === "الكل"
    ? SWEETS_CATEGORIES
    : SWEETS_CATEGORIES.filter(c => c.name === selectedCategoryFilter);

  container.innerHTML = categoriesToShow.map(cat => {
    const catProducts = products.filter(p => p.category === cat.name);
    if (catProducts.length === 0) return "";

    const cardsHtml = catProducts.map(p => {
      let badgeClass = "stock-ok";
      let badgeText = `متوفر (${p.stock})`;
      if (p.stock === 0) {
        badgeClass = "stock-out";
        badgeText = "نفدت الكمية";
      } else if (p.stock <= p.minStock) {
        badgeClass = "stock-low";
        badgeText = `كمية محدودة (${p.stock})`;
      }

      return `
        <div class="product-card">
          <div class="product-visual">
            <img src="${p.image || 'assets/choco_cake.svg'}" alt="${p.name}" loading="lazy" />
            <span class="stock-badge ${badgeClass}">${badgeText}</span>
            <span class="category-tag">${p.category}</span>
          </div>
          <div class="product-body">
            <h4 class="product-title">${p.name}</h4>
            <p class="product-desc">${p.desc || "حلويات طازجة محضرة بأجود المكونات."}</p>
            <div class="product-footer">
              <div class="price-tag">${p.price} <small>ر.س</small></div>
              <button class="btn btn-primary" ${p.stock === 0 ? "disabled" : ""} onclick="addToCart(${p.id})">
                ${p.stock === 0 ? "غير متوفر" : "➕ أضف للسلة"}
              </button>
            </div>
          </div>
        </div>
      `;
    }).join("");

    return `
      <div class="category-section-block">
        <div class="category-section-heading">
          <h3>${cat.icon} قسم ${cat.name}</h3>
          <span style="font-size:0.86rem; color:var(--text-muted);">${cat.desc}</span>
        </div>
        <div class="products-grid">
          ${cardsHtml}
        </div>
      </div>
    `;
  }).join("");
}

// محرك الذكاء الاصطناعي المجاني لتحليل المخزون والتنبؤ
function analyzeProductWithAI(product) {
  const dailyRate = Math.max(1, Number(product.dailyRate) || 2);
  const daysLeft = product.stock === 0 ? 0 : +(product.stock / dailyRate).toFixed(1);
  const recommendedOrder = Math.max(product.minStock * 3, dailyRate * 7) - product.stock;

  let status = "healthy";
  let predictionText = `يكفي لمدة ${daysLeft} يوم تقريباً`;

  if (product.stock === 0) {
    status = "critical";
    predictionText = `نفد المخزون! يُنصح بطلب ${Math.max(10, recommendedOrder)} وحدة فوراً`;
  } else if (product.stock <= product.minStock) {
    status = "warning";
    predictionText = `وشك النفاد خلال ${daysLeft} يوم — اطلب ${Math.max(5, recommendedOrder)} وحدة`;
  }

  return { daysLeft, recommendedOrder: Math.max(0, recommendedOrder), status, predictionText };
}

// فحص الذكاء الاصطناعي وإظهار تنبيه فوري عند وجود نقص
function runSmartAIInspection() {
  const lowItems = products.filter(p => p.stock <= p.minStock);
  document.getElementById("nav-alert-count").textContent = lowItems.length;

  lowItems.forEach(item => {
    if (!alertedProductIds.has(`${item.id}-${item.stock}`)) {
      alertedProductIds.add(`${item.id}-${item.stock}`);
      const msg = item.stock === 0
        ? `🚨 تنبيه AI عاجل: نفد مخزون "${item.name}"! اضغط "واتساب المالك" لإرسال إشعار فوري.`
        : `⚠️ تنبيه AI: مخزون "${item.name}" منخفض (${item.stock} متبقي). يُنصح بإعادة الطلب.`;
      showToast(msg, true);
    }
  });
}

// عرض تنبيهات الذكاء الاصطناعي في لوحة التحكم
function renderAIAlerts() {
  const container = document.getElementById("ai-alerts-container");
  const lowItems = products.filter(p => p.stock <= p.minStock);

  if (lowItems.length === 0) {
    container.innerHTML = `
      <div class="alert-item healthy" style="grid-column: 1 / -1;">
        <div>
          <strong>✅ جميع أصناف الحلويات في المنطقة الآمنة!</strong>
          <p style="font-size:0.85rem; color:var(--text-muted);">الذكاء الاصطناعي يراقب حركة المبيعات لحظياً وسينبهك فور انخفاض أي منتج.</p>
        </div>
      </div>
    `;
    return;
  }

  container.innerHTML = lowItems.map(p => {
    const ai = analyzeProductWithAI(p);
    const isCritical = p.stock === 0;
    return `
      <div class="alert-item ${isCritical ? "" : "warning"}">
        <div>
          <strong style="color:${isCritical ? "var(--danger-red)" : "var(--warn-amber)"};">
            ${isCritical ? "🚨 نفاد تام:" : "⚠️ مخزون منخفض:"} ${p.name}
          </strong>
          <p style="font-size:0.84rem; color:var(--text-muted); margin-top:2px;">
            المتبقي: <strong>${p.stock}</strong> (الحد الأدنى: ${p.minStock}) | ${ai.predictionText}
          </p>
        </div>
        <button class="btn btn-whatsapp" style="padding:7px 12px; font-size:0.8rem; white-space:nowrap;" onclick="sendSingleProductWhatsApp(${p.id})">
          📲 واتساب المالك
        </button>
      </div>
    `;
  }).join("");
}

// عرض جدول إدارة المخزون
function renderInventoryTable() {
  const tbody = document.getElementById("inventory-table-body");
  const query = (document.getElementById("search-inventory")?.value || "").trim().toLowerCase();

  const filtered = products.filter(p =>
    p.name.toLowerCase().includes(query) || p.category.toLowerCase().includes(query)
  );

  tbody.innerHTML = filtered.map(p => {
    const ai = analyzeProductWithAI(p);
    let badgeClass = "stock-ok";
    let statusLabel = "آمن";
    if (p.stock === 0) { badgeClass = "stock-out"; statusLabel = "نافد"; }
    else if (p.stock <= p.minStock) { badgeClass = "stock-low"; statusLabel = "منخفض"; }

    return `
      <tr>
        <td>
          <div style="display:flex; align-items:center; gap:10px;">
            <img src="${p.image || 'assets/choco_cake.svg'}" alt="${p.name}" style="width:42px; height:32px; object-fit:cover; border-radius:6px;" />
            <strong>${p.name}</strong>
          </div>
        </td>
        <td>${p.category}</td>
        <td><strong>${p.price} ر.س</strong></td>
        <td>
          <div class="qty-control">
            <button class="qty-btn" onclick="changeStock(${p.id}, -1)">-</button>
            <strong style="min-width:24px; text-align:center;">${p.stock}</strong>
            <button class="qty-btn" onclick="changeStock(${p.id}, 1)">+</button>
          </div>
        </td>
        <td>${p.minStock}</td>
        <td style="font-size:0.85rem; color:var(--secondary-choco); font-weight:600;">🤖 ${ai.predictionText}</td>
        <td><span class="stock-badge ${badgeClass}" style="position:static;">${statusLabel}</span></td>
        <td>
          <div style="display:flex; gap:6px;">
            <button class="btn btn-outline" style="padding:5px 10px; font-size:0.8rem;" onclick="openProductModal(${p.id})">✏️</button>
            <button class="btn btn-danger" style="padding:5px 10px; font-size:0.8rem;" onclick="deleteProduct(${p.id})">🗑️</button>
          </div>
        </td>
      </tr>
    `;
  }).join("");
}

// تحديث مؤشرات الأداء KPIs
function renderKPIs() {
  const totalItems = products.length;
  const stockValue = products.reduce((sum, p) => sum + (p.price * p.stock), 0);
  const lowCount = products.filter(p => p.stock <= p.minStock).length;

  document.getElementById("kpi-total-items").textContent = totalItems;
  document.getElementById("kpi-stock-value").textContent = `${stockValue.toLocaleString("ar-SA")} ر.س`;
  document.getElementById("kpi-total-sales").textContent = `${salesStats.totalRevenue.toLocaleString("ar-SA")} ر.س`;
  document.getElementById("kpi-orders-count").textContent = `${salesStats.ordersCount} طلبات منفذة`;
  document.getElementById("kpi-low-stock").textContent = lowCount;
  document.getElementById("nav-alert-count").textContent = lowCount;
}

// تعديل الكمية السريع
function changeStock(id, delta) {
  const prod = products.find(p => p.id === id);
  if (!prod) return;
  prod.stock = Math.max(0, prod.stock + delta);
  saveState();
  renderAll();
  runSmartAIInspection();
}

// نسخ كود الخصم من الشريط العلوي
function copyPromoCode(code) {
  navigator.clipboard?.writeText(code);
  showToast(`🎁 تم نسخ كود الخصم (${code})! الصقه في سلة المشتريات للحصول على خصم 15%.`);
}

// إضافة للسلة
function addToCart(id) {
  const prod = products.find(p => p.id === id);
  if (!prod || prod.stock <= 0) return;

  const existing = cart.find(item => item.id === id);
  if (existing) {
    if (existing.qty >= prod.stock) {
      showToast("⚠️ وصلت للحد الأقصى المتوفر في المخزون لهذا المنتج.");
      return;
    }
    existing.qty += 1;
  } else {
    cart.push({ id: prod.id, name: prod.name, price: prod.price, qty: 1, image: prod.image });
  }
  updateCartUI();
  showToast(`✅ تمت إضافة "${prod.name}" إلى السلة.`);
}

function updateCartUI() {
  const totalQty = cart.reduce((sum, item) => sum + item.qty, 0);
  document.getElementById("cart-count").textContent = totalQty;
}

// تطبيق كود الخصم الترويجي
function applyPromoCode() {
  const input = document.getElementById("promo-code-input").value.trim().toUpperCase();
  const msgEl = document.getElementById("promo-status-msg");

  if (!input) {
    msgEl.style.color = "var(--danger-red)";
    msgEl.textContent = "يرجى إدخال كود الخصم أولاً.";
    return;
  }

  if (PROMO_CODES[input]) {
    activePromo = { code: input, ...PROMO_CODES[input] };
    msgEl.style.color = "var(--sage-green)";
    msgEl.textContent = `✅ تم تفعيل الكود (${input}): ${activePromo.label}`;
    openCartModal();
  } else {
    activePromo = null;
    msgEl.style.color = "var(--danger-red)";
    msgEl.textContent = "❌ كود الخصم غير صحيح. جرّب SWEET15 أو MAKHZONAK20";
    openCartModal();
  }
}

function openCartModal() {
  const container = document.getElementById("cart-items-container");
  const subtotalEl = document.getElementById("cart-subtotal-price");
  const discountRow = document.getElementById("cart-discount-row");
  const discountAmountEl = document.getElementById("cart-discount-amount");
  const totalEl = document.getElementById("cart-total-price");

  if (cart.length === 0) {
    container.innerHTML = `<p style="text-align:center; color:var(--text-muted); padding:20px;">السلة فارغة حالياً. أضف بعض الحلويات اللذيذة!</p>`;
    subtotalEl.textContent = "0 ر.س";
    discountRow.style.display = "none";
    totalEl.textContent = "0 ر.س";
  } else {
    let subtotal = 0;
    container.innerHTML = cart.map(item => {
      const sub = item.price * item.qty;
      subtotal += sub;
      return `
        <div style="display:flex; justify-content:space-between; align-items:center; padding:10px 0; border-bottom:1px dashed var(--border-light);">
          <div style="display:flex; align-items:center; gap:10px;">
            <img src="${item.image || 'assets/choco_cake.svg'}" alt="${item.name}" style="width:44px; height:34px; object-fit:cover; border-radius:6px;" />
            <div>
              <strong>${item.name}</strong>
              <div style="font-size:0.84rem; color:var(--text-muted);">${item.qty} × ${item.price} ر.س</div>
            </div>
          </div>
          <div style="display:flex; align-items:center; gap:8px;">
            <strong>${sub} ر.س</strong>
            <button class="btn btn-danger" style="padding:3px 8px; font-size:0.78rem;" onclick="removeFromCart(${item.id})">حذف</button>
          </div>
        </div>
      `;
    }).join("");

    subtotalEl.textContent = `${subtotal.toFixed(2)} ر.س`;

    let discountVal = 0;
    if (activePromo) {
      discountVal = +(subtotal * (activePromo.discountPercent / 100)).toFixed(2);
      discountRow.style.display = "flex";
      discountAmountEl.textContent = `- ${discountVal.toFixed(2)} ر.س (${activePromo.code})`;
    } else {
      discountRow.style.display = "none";
    }

    const finalTotal = Math.max(0, +(subtotal - discountVal).toFixed(2));
    totalEl.textContent = `${finalTotal} ر.س`;
  }
  document.getElementById("cart-modal").classList.add("open");
}

function closeCartModal() {
  document.getElementById("cart-modal").classList.remove("open");
}

function removeFromCart(id) {
  cart = cart.filter(item => item.id !== id);
  updateCartUI();
  openCartModal();
}

// إتمام الطلب، خصم المخزون، وإصدار فاتورة مبيعات قابلة للطباعة PDF
function checkoutCart() {
  if (cart.length === 0) return;

  let subtotal = 0;
  const purchasedItems = cart.map(item => {
    const prod = products.find(p => p.id === item.id);
    if (prod) {
      prod.stock = Math.max(0, prod.stock - item.qty);
    }
    const lineTotal = item.price * item.qty;
    subtotal += lineTotal;
    return { ...item, lineTotal };
  });

  const discountVal = activePromo ? +(subtotal * (activePromo.discountPercent / 100)).toFixed(2) : 0;
  const finalTotal = Math.max(0, +(subtotal - discountVal).toFixed(2));
  const usedPromoCode = activePromo ? activePromo.code : null;

  salesStats.totalRevenue += finalTotal;
  salesStats.ordersCount += 1;

  // تجهيز الفاتورة
  const invoiceNumber = "INV-" + Math.floor(100000 + Math.random() * 900000);
  const nowStr = new Date().toLocaleString("ar-SA");
  renderInvoiceModal({
    invoiceNumber,
    date: nowStr,
    items: purchasedItems,
    subtotal,
    discountVal,
    usedPromoCode,
    finalTotal
  });

  cart = [];
  activePromo = null;
  document.getElementById("promo-code-input").value = "";
  document.getElementById("promo-status-msg").textContent = "";

  saveState();
  closeCartModal();
  renderAll();
  showToast(`🎉 تم تأكيد الطلب (${invoiceNumber}) بقيمة ${finalTotal} ر.س وتحديث المخزون!`);
  runSmartAIInspection();
}

function renderInvoiceModal(inv) {
  const container = document.getElementById("invoice-content");
  const rowsHtml = inv.items.map(it => `
    <tr>
      <td style="padding:8px; border-bottom:1px solid #eee;">${it.name}</td>
      <td style="padding:8px; border-bottom:1px solid #eee; text-align:center;">${it.qty}</td>
      <td style="padding:8px; border-bottom:1px solid #eee; text-align:center;">${it.price} ر.س</td>
      <td style="padding:8px; border-bottom:1px solid #eee; text-align:left;"><strong>${it.lineTotal} ر.س</strong></td>
    </tr>
  `).join("");

  container.innerHTML = `
    <div class="invoice-header">
      <div>
        <h3 style="color:var(--primary-choco); font-size:1.25rem;">🍰 متجر مخزونك للحلويات الذكي</h3>
        <p style="font-size:0.82rem; color:var(--text-muted);">المملكة العربية السعودية | العملة: الريال السعودي (SAR)</p>
      </div>
      <div style="text-align:left;">
        <div style="font-weight:800; color:var(--primary-choco);">رقم الفاتورة: ${inv.invoiceNumber}</div>
        <div style="font-size:0.8rem; color:var(--text-muted);">${inv.date}</div>
      </div>
    </div>

    <table style="width:100%; border-collapse:collapse; min-width:auto; margin-bottom:12px;">
      <thead>
        <tr style="background:var(--bg-soft);">
          <th style="padding:8px;">الصنف</th>
          <th style="padding:8px; text-align:center;">الكمية</th>
          <th style="padding:8px; text-align:center;">السعر</th>
          <th style="padding:8px; text-align:left;">الإجمالي</th>
        </tr>
      </thead>
      <tbody>
        ${rowsHtml}
      </tbody>
    </table>

    <div style="border-top:2px dashed var(--border-light); padding-top:10px; font-size:0.95rem;">
      <div style="display:flex; justify-content:space-between; margin-bottom:4px;">
        <span>المجموع الفرعي:</span>
        <span>${inv.subtotal.toFixed(2)} ر.س</span>
      </div>
      ${inv.discountVal > 0 ? `
        <div style="display:flex; justify-content:space-between; color:var(--sage-green); font-weight:700; margin-bottom:4px;">
          <span>الخصم الترويجي (${inv.usedPromoCode}):</span>
          <span>- ${inv.discountVal.toFixed(2)} ر.س</span>
        </div>
      ` : ""}
      <div style="display:flex; justify-content:space-between; font-size:1.15rem; font-weight:900; color:var(--primary-choco); margin-top:6px;">
        <span>الإجمالي المدفوع:</span>
        <span>${inv.finalTotal} ر.س</span>
      </div>
    </div>

    <p style="text-align:center; font-size:0.8rem; color:var(--text-muted); margin-top:14px;">
      شكراً لتسوقكم من متجر مخزونك للحلويات — بخطوة ذكية.. مخزونك دائماً تحت السيطرة
    </p>
  `;
  document.getElementById("invoice-modal").classList.add("open");
}

function closeInvoiceModal() {
  document.getElementById("invoice-modal").classList.remove("open");
}

// حفظ رقم مالك المتجر
function saveOwnerPhone() {
  const input = document.getElementById("owner-phone").value.trim();
  if (!input) return;
  ownerPhone = input.replace(/[^0-9]/g, "");
  localStorage.setItem("makhzonak_owner_phone", ownerPhone);
  syncOwnerPhoneDisplays();
  showToast(`📱 تم حفظ رقم واتساب مالك المتجر (${ownerPhone}) بنجاح.`);
}

// فتح واتساب مالك المتجر مباشرة (مع ملخص حالة المخزون تلقائياً)
function openOwnerWhatsAppDirect() {
  const lowItems = products.filter(p => p.stock <= p.minStock);
  let text = `مرحباً مالك *متجر مخزونك للحلويات* 🍰،%0A`;
  if (lowItems.length > 0) {
    text += `يوجد حالياً *(${lowItems.length})* منتجات وصلت للحد الأدنى وتحتاج إعادة طلب:%0A` +
      lowItems.map((p, i) => `${i + 1}. ${p.name} (المتبقي: ${p.stock})`).join("%0A");
  } else {
    text += `جميع أصناف الحلويات في المتجر متوفرة حالياً بكميات آمنة ✅.`;
  }
  window.open(`https://wa.me/${ownerPhone}?text=${text}`, "_blank");
}

// إرسال تنبيه واتساب لمنتج واحد
function sendSingleProductWhatsApp(id) {
  const p = products.find(item => item.id === id);
  if (!p) return;
  const ai = analyzeProductWithAI(p);
  const text = `🔔 *تنبيه نظام مخزونك الذكي (AI)*%0A` +
    `مرحباً مالك المتجر،%0A` +
    `المنتج: *${p.name}* (${p.category})%0A` +
    `الكمية المتوفرة حالياً: *${p.stock}* (الحد الأدنى: ${p.minStock})%0A` +
    `توصية الذكاء الاصطناعي: ${ai.predictionText}`;

  window.open(`https://wa.me/${ownerPhone}?text=${text}`, "_blank");
}

// إرسال تقرير شامل بالنواقص لواتساب المالك
function sendWhatsAppSummary() {
  const lowItems = products.filter(p => p.stock <= p.minStock);
  if (lowItems.length === 0) {
    showToast("✅ لا توجد نواقص حالياً لإرسالها؛ جميع المنتجات متوفرة بكميات آمنة.");
    return;
  }

  let lines = lowItems.map((p, idx) => {
    const ai = analyzeProductWithAI(p);
    return `${idx + 1}. *${p.name}* — المتبقي: ${p.stock} | مقترح الطلب: ${ai.recommendedOrder}`;
  }).join("%0A");

  const message = `📊 *تقرير النواقص العاجل - متجر مخزونك للحلويات*%0A` +
    `رصد نظام الذكاء الاصطناعي (${lowItems.length}) منتجات تحتاج إعادة طلب:%0A%0A` +
    lines + `%0A%0A_بخطوة ذكية.. مخزونك دائماً تحت السيطرة_`;

  window.open(`https://wa.me/${ownerPhone}?text=${message}`, "_blank");
}

// محاكاة مبيعات يوم كامل لاختبار تنبيهات الذكاء الاصطناعي
function simulateDaySales() {
  let simRevenue = 0;
  products.forEach(p => {
    if (p.stock > 0) {
      const sold = Math.min(p.stock, Math.max(1, Math.floor(Math.random() * (p.dailyRate + 1))));
      p.stock -= sold;
      simRevenue += sold * p.price;
    }
  });
  salesStats.totalRevenue += simRevenue;
  salesStats.ordersCount += 4;
  saveState();
  renderAll();
  showToast(`⚡ تمت محاكاة مبيعات اليوم (+${simRevenue} ر.س) وتحديث توقعات AI.`);
  runSmartAIInspection();
}

// إدارة نافذة إضافة/تعديل منتج
function openProductModal(id = null) {
  const modal = document.getElementById("product-modal");
  const title = document.getElementById("product-modal-title");
  if (id) {
    const p = products.find(item => item.id === id);
    title.textContent = "✏️ تعديل بيانات المنتج";
    document.getElementById("prod-id").value = p.id;
    document.getElementById("prod-name").value = p.name;
    document.getElementById("prod-category").value = p.category;
    document.getElementById("prod-image").value = p.image || "assets/choco_cake.svg";
    document.getElementById("prod-price").value = p.price;
    document.getElementById("prod-daily-rate").value = p.dailyRate;
    document.getElementById("prod-stock").value = p.stock;
    document.getElementById("prod-min-stock").value = p.minStock;
    document.getElementById("prod-desc").value = p.desc;
  } else {
    title.textContent = "➕ إضافة منتج حلويات جديد";
    document.getElementById("product-form").reset();
    document.getElementById("prod-id").value = "";
    document.getElementById("prod-image").value = "assets/choco_cake.svg";
    document.getElementById("prod-daily-rate").value = 3;
  }
  modal.classList.add("open");
}

function closeProductModal() {
  document.getElementById("product-modal").classList.remove("open");
}

function saveProductForm(e) {
  e.preventDefault();
  const idVal = document.getElementById("prod-id").value;
  const prodData = {
    id: idVal ? Number(idVal) : Date.now(),
    name: document.getElementById("prod-name").value.trim(),
    category: document.getElementById("prod-category").value,
    image: document.getElementById("prod-image").value,
    price: Number(document.getElementById("prod-price").value),
    dailyRate: Number(document.getElementById("prod-daily-rate").value),
    stock: Number(document.getElementById("prod-stock").value),
    minStock: Number(document.getElementById("prod-min-stock").value),
    desc: document.getElementById("prod-desc").value.trim()
  };

  if (idVal) {
    const idx = products.findIndex(p => p.id === Number(idVal));
    if (idx !== -1) products[idx] = prodData;
    showToast(`✅ تم تحديث بيانات "${prodData.name}".`);
  } else {
    products.unshift(prodData);
    showToast(`🎉 تمت إضافة "${prodData.name}" إلى قسم ${prodData.category}.`);
  }

  saveState();
  closeProductModal();
  renderAll();
  runSmartAIInspection();
}

function deleteProduct(id) {
  if (!confirm("هل أنت متأكد من حذف هذا المنتج من المتجر؟")) return;
  products = products.filter(p => p.id !== id);
  saveState();
  renderAll();
  showToast("🗑️ تم حذف المنتج.");
}

function resetDemoData() {
  if (!confirm("هل تريد استعادة البيانات الافتراضية للمتجر التجريبي؟")) return;
  products = JSON.parse(JSON.stringify(DEFAULT_PRODUCTS));
  salesStats = { totalRevenue: 1420, ordersCount: 16 };
  alertedProductIds.clear();
  saveState();
  renderAll();
  showToast("🔄 تمت استعادة البيانات الافتراضية بنجاح.");
}

// تصدير البيانات إلى ملف Excel (.xlsx) حقيقي
function exportToExcel() {
  const rows = products.map(p => {
    const ai = analyzeProductWithAI(p);
    return {
      "رقم المنتج": p.id,
      "اسم المنتج": p.name,
      "القسم": p.category,
      "السعر (ر.س)": p.price,
      "الكمية المتوفرة": p.stock,
      "الحد الأدنى": p.minStock,
      "الاستهلاك اليومي": p.dailyRate,
      "الأيام المتبقية (AI)": ai.daysLeft,
      "الكمية المقترحة للطلب": ai.recommendedOrder,
      "حالة المخزون": p.stock === 0 ? "نافد" : (p.stock <= p.minStock ? "منخفض - يحتاج طلب" : "آمن")
    };
  });

  if (typeof XLSX !== "undefined") {
    const wb = XLSX.utils.book_new();
    const ws = XLSX.utils.json_to_sheet(rows);
    ws["!dir"] = "rtl";
    XLSX.utils.book_append_sheet(wb, ws, "مخزون_الحلويات");
    XLSX.writeFile(wb, "تقرير_مخزونك_للحلويات.xlsx");
    showToast("📊 تم تصدير ملف Excel (.xlsx) بنجاح!");
  } else {
    exportToCSV();
  }
}

// تصدير البيانات إلى ملف CSV متوافق مع العربية (UTF-8 BOM)
function exportToCSV() {
  const headers = ["رقم المنتج", "اسم المنتج", "القسم", "السعر (ر.س)", "الكمية المتوفرة", "الحد الأدنى", "توقع الذكاء الاصطناعي", "الحالة"];
  const csvRows = [headers.join(",")];

  products.forEach(p => {
    const ai = analyzeProductWithAI(p);
    const status = p.stock === 0 ? "نافد" : (p.stock <= p.minStock ? "منخفض" : "آمن");
    const row = [
      p.id,
      `"${p.name.replace(/"/g, '""')}"`,
      `"${p.category}"`,
      p.price,
      p.stock,
      p.minStock,
      `"${ai.predictionText}"`,
      `"${status}"`
    ];
    csvRows.push(row.join(","));
  });

  const csvContent = "﻿" + csvRows.join("
");
  const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
  const link = document.createElement("a");
  link.href = URL.createObjectURL(blob);
  link.download = "تقرير_مخزونك_للحلويات.csv";
  link.click();
  showToast("📄 تم تصدير ملف CSV بنجاح!");
}

// عرض الإشعارات المنبثقة داخل الموقع
function showToast(message, isAlert = false) {
  const container = document.getElementById("toast-container");
  const toast = document.createElement("div");
  toast.className = `toast ${isAlert ? "alert" : ""}`;
  toast.textContent = message;
  container.appendChild(toast);
  setTimeout(() => {
    toast.style.opacity = "0";
    setTimeout(() => toast.remove(), 300);
  }, 5000);
}

const WHATSAPP_NUMBER = "201203277711";
const FACEBOOK_URL = "https://www.facebook.com/profile.php?id=61596569369413&rdid=3ECwBUivY0zQuauw&share_url=https%3A%2F%2Fwww.facebook.com%2Fshare%2F1E5hcyio3Y%2F#";
const MAPS_URL = "https://maps.app.goo.gl/4tHGfPtpPRZtiFB1A";
const ADMIN_PASS = "mario123";
const STORAGE_KEY = "pizza_mario_menu_v3";

const IMG = {
  pizza: "https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=800&q=80",
  cheese: "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?auto=format&fit=crop&w=800&q=80",
  chicken: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?auto=format&fit=crop&w=800&q=80",
  meat: "https://images.unsplash.com/photo-1594007654729-407eedc4be65?auto=format&fit=crop&w=800&q=80",
  crepe: "https://images.unsplash.com/photo-1565299507177-b0ac66763828?auto=format&fit=crop&w=800&q=80",
  sweet: "https://images.unsplash.com/photo-1626700051175-6818013e1d4f?auto=format&fit=crop&w=800&q=80",
  pie: "https://images.unsplash.com/photo-1604382355076-af4b0eb60143?auto=format&fit=crop&w=800&q=80",
  drink: "https://images.unsplash.com/photo-1544145945-f90425340c7e?auto=format&fit=crop&w=800&q=80"
};

const item = (id, name, desc, extra, img = IMG.pizza) => ({ id, name, desc, img, ...extra });
const p3 = (S, M, L) => ({ prices: { S, M, L } });
const p2 = (M, L) => ({ prices: { M, L } });
const p1 = price => ({ price });

const DEFAULT_SECTIONS = [
  { id: "best", group: "best", title: "أطباقنا المميزة (الأكثر مبيعاً)", subtitle: "Best Sellers", type: "mixed", items: [
    item("b1", "بيتزا تشيكن رانش", "الطعم الإيطالي الأصلي — يبدأ من 135 ج.م", p1(135), IMG.chicken)
  ]},
  { id: "pizza-cheese", group: "pizza-it", title: "قسم الجبن (إيطالي)", subtitle: "Italian Pizza", type: "sizes3", items: [
    item("pc1", "مارجريتا", "صوص طماطم إيطالي وموتزاريلا", p3(95, 130, 185), IMG.cheese)
  ]},
  { id: "pizza-chicken", group: "pizza-it", title: "قسم الفراخ (إيطالي)", subtitle: "Italian Chicken", type: "sizes3", items: [
    item("pf1", "فونجي", "فراخ ومشروم", p3(110, 145, 200), IMG.chicken)
  ]},
  { id: "pizza-meat", group: "pizza-it", title: "قسم اللحوم (إيطالي)", subtitle: "Italian Meat", type: "sizes3", items: [
    item("pm1", "فنسيا", "لحوم إيطالية", p3(120, 165, 215), IMG.meat)
  ]},
  { id: "pizza-sea", group: "pizza-it", title: "قسم الأسماك (إيطالي)", subtitle: "Italian Seafood", type: "sizes2", items: [
    item("ps1", "سي رانش", "بحريات بصوص رانش", p2(310, 390), IMG.pizza)
  ]},
  { id: "pizza-mix", group: "pizza-it", title: "بيتزا إيطالي مكسات", subtitle: "Italian Mix", type: "sizes2", items: [
    item("px1", "مكس واو فراخ", "ميكس فراخ خاص", p2(175, 235), IMG.chicken)
  ]},
  { id: "sharqi-cheese", group: "pizza-east", title: "قسم الجبن (شرقي)", subtitle: "Sharqi Cheese", type: "sizes2", items: [
    item("sc1", "مشكل جبن", "تشكيلة جبن شرقي", p2(165, 215), IMG.cheese)
  ]},
  { id: "sharqi-chicken", group: "pizza-east", title: "قسم الفراخ (شرقي)", subtitle: "Sharqi Chicken", type: "sizes2", items: [
    item("sf1", "فراخ", "فراخ شرقي", p2(165, 225), IMG.chicken)
  ]},
  { id: "sharqi-meat", group: "pizza-east", title: "قسم اللحوم (شرقي)", subtitle: "Sharqi Meat", type: "sizes2", items: [
    item("sm1", "مكس لحوم", "ميكس لحوم شرقي", p2(175, 235), IMG.meat)
  ]},
  { id: "sharqi-sea", group: "pizza-east", title: "قسم الأسماك (شرقي)", subtitle: "Sharqi Seafood", type: "sizes2", items: [
    item("ss1", "سي رانش", "سي رانش شرقي", p2(330, 400), IMG.pizza)
  ]},
  { id: "crepe-savory", group: "crepe-savory", title: "كريب ماريو (الحادق)", subtitle: "Savory Crepe", type: "single", items: [
    item("cs1", "موتزريلا", "كريب جبن موتزريلا", p1(105), IMG.crepe)
  ]},
  { id: "crepe-sweet", group: "crepe-sweet", title: "كريب ماريو (الحلو)", subtitle: "Sweet Crepe", type: "single", items: [
    item("cw1", "كريب شوكولاتة", "شوكولاتة غنية", p1(80), IMG.sweet)
  ]},
  { id: "pie-savory", group: "pie-savory", title: "فطير حادق", subtitle: "Savory Pie", type: "sizes2", items: [
    item("psv1", "مشكل جبن", "فطير حادق", p2(165, 225), IMG.pie)
  ]},
  { id: "pie-mix", group: "pie-mix", title: "فطير ميكسات نصفين", subtitle: "Half & Half Pie", type: "sizes2", items: [
    item("pmx1", "سجق كيري وفراخ كيري", "نصفين ميكس", p2(215, 265), IMG.pie)
  ]},
  { id: "pie-sweet", group: "pie-sweet", title: "فطير الحلو الملكي", subtitle: "Royal Sweet Pie", type: "sizes2", items: [
    item("psw1", "سكر سادة", "فطير حلو", p2(70, 100), IMG.sweet)
  ]},
  { id: "watch", group: "watch", title: "الوتش المقرمش", subtitle: "Crispy Watch", type: "single", items: [
    item("w1", "مشكل لحوم", "الوتش المقرمش", p1(170), IMG.pie)
  ]},
  { id: "sides", group: "sides", title: "أطباق جانبية", subtitle: "Sides & Sauces", type: "single", items: [
    item("sd1", "باكت بطاطس", "بطاطس مقرمشة", p1(25), IMG.crepe)
  ]},
  { id: "drinks", group: "drinks", title: "المشروبات", subtitle: "Drinks", type: "single", items: [
    item("dr1", "سبيرو سباتس", "مشروب غازي", p1(20), IMG.drink)
  ]}
];

const TABS = [
  { id: "all", label: "الأكثر مبيعاً" },
  { id: "pizza-it", label: "بيتزا إيطالي" },
  { id: "pizza-east", label: "بيتزا شرقي" },
  { id: "crepe-savory", label: "كريب حادق" },
  { id: "crepe-sweet", label: "كريب حلو" },
  { id: "pie-savory", label: "فطير حادق" },
  { id: "pie-mix", label: "فطير ميكسات" },
  { id: "pie-sweet", label: "فطير حلو" },
  { id: "watch", label: "الوتش" },
  { id: "sides", label: "أطباق جانبية" },
  { id: "drinks", label: "المشروبات" }
];

let sections = loadSections();
let cart = [];
let activeTab = "all";
let searchTerm = "";
let adminSearchTerm = "";
let giveawayCount = 14;
let uploadedDeviceImageDataUrl = "";

function loadSections() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) return JSON.parse(raw);
  } catch {}
  if (Array.isArray(window.PIZZA_MARIO_MENU) && window.PIZZA_MARIO_MENU.length) {
    return structuredClone(window.PIZZA_MARIO_MENU);
  }
  return structuredClone(DEFAULT_SECTIONS);
}

function saveSections() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(sections));
    return true;
  } catch {
    showToast("مساحة التخزين ممتلئة، جرّب صورة أصغر");
    return false;
  }
}

const esc = (v = "") => String(v).replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;").replaceAll('"', "&quot;");

function showToast(text) {
  document.querySelector(".toast")?.remove();
  const el = document.createElement("div");
  el.className = "toast";
  el.textContent = text;
  document.body.appendChild(el);
  setTimeout(() => el.remove(), 2200);
}

function initScrollReveal() {
  const cards = document.querySelectorAll(".dish-card, .deals-card");
  cards.forEach(c => c.classList.add("reveal"));
  if (!("IntersectionObserver" in window)) return cards.forEach(c => c.classList.add("visible"));
  const obs = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) { e.target.classList.add("visible"); obs.unobserve(e.target); }
    });
  }, { threshold: 0.08 });
  cards.forEach(c => obs.observe(c));
}

function renderTabs() {
  const el = document.getElementById("category-tabs");
  el.innerHTML = TABS.map(t => `<button type="button" class="cat-tab ${activeTab === t.id ? "active" : ""}" data-id="${t.id}">${t.label}</button>`).join("");
  el.querySelectorAll(".cat-tab").forEach(btn => {
    btn.addEventListener("click", () => { activeTab = btn.dataset.id; renderTabs(); renderMenu(); });
  });
}

function renderPrices(sec, it) {
  if (it.price !== undefined) {
    return `<button type="button" class="single-add" onclick="addToCart('${esc(it.name)}', ${Number(it.price)})">🛒 ${Number(it.price)} ج.م</button>`;
  }
  const sizes = it.prices?.S !== undefined ? ["S", "M", "L"] : ["M", "L"];
  const cls = sizes.length === 3 ? "cols-3" : "cols-2";
  return `
    <div class="sizes-grid ${cls}">
      ${sizes.map(sz => `
        <div class="size-col">
          <div class="size-lbl">${sz}</div>
          <button type="button" class="size-price-btn" onclick="addToCart('${esc(it.name)} (${sz})', ${Number(it.prices?.[sz] || 0)})">${Number(it.prices?.[sz] || 0)}</button>
        </div>
      `).join("")}
    </div>
  `;
}

function renderMenu() {
  const wrap = document.getElementById("sections-container");
  const q = searchTerm.trim().toLowerCase();

  const visible = sections
    .filter(sec => activeTab === "all" || (activeTab === "best" && sec.group === "best") || sec.group === activeTab)
    .map(sec => ({
      ...sec,
      items: sec.items
        .filter(it => !q || it.name.toLowerCase().includes(q) || it.desc.toLowerCase().includes(q))
        .slice(0, 1)
    }))
    .filter(sec => sec.items.length > 0);

  wrap.innerHTML = visible.map(sec => `
    <section class="section-block">
      <div class="section-heading">
        <h2>${esc(sec.title)}</h2>
        <span>${esc(sec.subtitle || "")}</span>
        <div class="dashed-gold"></div>
      </div>
      <div class="menu-grid">
        ${sec.items.map(it => `
          <article class="dish-card">
            ${it.img ? `<img src="${esc(it.img)}" alt="${esc(it.name)}" loading="lazy" />` : ""}
            <div class="dish-body">
              <h3>${esc(it.name)}</h3>
              <p>${esc(it.desc)}</p>
              ${renderPrices(sec, it)}
            </div>
          </article>
        `).join("")}
      </div>
    </section>
  `).join("");

  initScrollReveal();
}

window.addToCart = (name, price) => {
  const ex = cart.find(x => x.name === name);
  if (ex) ex.qty += 1; else cart.push({ name, price, qty: 1 });
  updateCartUI();
  showToast(`تمت إضافة "${name}" للسلة`);
  const btn = document.getElementById("floating-cart-btn");
  btn.classList.remove("cart-bump"); void btn.offsetWidth; btn.classList.add("cart-bump");
};

function updateCartUI() {
  const totalQty = cart.reduce((s, x) => s + x.qty, 0);
  const totalPrice = cart.reduce((s, x) => s + x.price * x.qty, 0);
  document.getElementById("cart-count-top").textContent = totalQty;
  document.getElementById("cart-count-float").textContent = totalQty;
  document.getElementById("cart-total").textContent = `${totalPrice} ج.م`;
  document.getElementById("cart-items").innerHTML = cart.length
    ? cart.map((x, i) => `<div class="cart-row"><div><strong>${esc(x.name)}</strong><br/><small>${x.price} ج.م × ${x.qty}</small></div><button type="button" class="close-x" onclick="removeCart(${i})">✕</button></div>`).join("")
    : "<p>السلة فارغة حالياً.</p>";
}

window.removeCart = i => { cart.splice(i, 1); updateCartUI(); };

function compressImageFile(file, maxWidth = 850, quality = 0.76) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      const img = new Image();
      img.onload = () => {
        const scale = Math.min(1, maxWidth / img.width);
        const canvas = document.createElement("canvas");
        canvas.width = Math.round(img.width * scale);
        canvas.height = Math.round(img.height * scale);
        canvas.getContext("2d").drawImage(img, 0, 0, canvas.width, canvas.height);
        resolve(canvas.toDataURL("image/jpeg", quality));
      };
      img.onerror = reject;
      img.src = String(reader.result || "");
    };
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}

function populateAdminSectionsSelect() {
  document.getElementById("item-section").innerHTML = sections
    .map(s => `<option value="${s.id}">${esc(s.title)}</option>`).join("");
}

function resetAdminForm() {
  document.getElementById("admin-item-form").reset();
  document.getElementById("edit-section-id").value = "";
  document.getElementById("edit-item-id").value = "";
  document.getElementById("admin-form-title").textContent = "إضافة صنف جديد — Pizza Mario";
  document.getElementById("admin-submit-btn").textContent = "إضافة الصنف للمنيو";
  document.getElementById("cancel-edit-btn").classList.add("hidden");
  document.getElementById("item-preview-wrap").classList.add("hidden");
  uploadedDeviceImageDataUrl = "";
}

window.startEditItem = (secId, itemId) => {
  const sec = sections.find(s => s.id === secId);
  const it = sec?.items.find(i => i.id === itemId);
  if (!sec || !it) return;

  document.getElementById("edit-section-id").value = secId;
  document.getElementById("edit-item-id").value = itemId;
  document.getElementById("item-name").value = it.name;
  document.getElementById("item-section").value = secId;
  document.getElementById("item-desc").value = it.desc || "";
  document.getElementById("item-price-single").value = it.price ?? "";
  document.getElementById("item-s").value = it.prices?.S ?? "";
  document.getElementById("item-m").value = it.prices?.M ?? "";
  document.getElementById("item-l").value = it.prices?.L ?? "";

  uploadedDeviceImageDataUrl = it.img || "";
  if (it.img) {
    document.getElementById("item-img-preview").src = it.img;
    document.getElementById("item-preview-wrap").classList.remove("hidden");
  }

  document.getElementById("admin-form-title").textContent = `تعديل صنف: ${it.name}`;
  document.getElementById("admin-submit-btn").textContent = "حفظ التعديلات";
  document.getElementById("cancel-edit-btn").classList.remove("hidden");
  document.getElementById("admin-modal").scrollTo({ top: 0, behavior: "smooth" });
};

window.deleteAdminItem = (secId, itemId) => {
  const sec = sections.find(s => s.id === secId);
  if (!sec) return;
  sec.items = sec.items.filter(i => i.id !== itemId);
  saveSections();
  renderMenu();
  renderAdminList();
};

function renderAdminList() {
  const q = adminSearchTerm.trim().toLowerCase();
  const rows = sections.flatMap(sec =>
    sec.items
      .filter(it => !q || it.name.toLowerCase().includes(q) || sec.title.toLowerCase().includes(q))
      .map(it => `
        <div class="admin-row">
          <div style="display:flex;align-items:center;gap:0.55rem;">
            ${it.img ? `<img src="${esc(it.img)}" alt="" class="admin-thumb" />` : ""}
            <span><strong>${esc(it.name)}</strong> — ${esc(sec.title)}</span>
          </div>
          <div class="admin-row-actions">
            <button type="button" class="edit-btn" onclick="startEditItem('${sec.id}','${it.id}')">تعديل</button>
            <button type="button" class="close-x" onclick="deleteAdminItem('${sec.id}','${it.id}')">حذف</button>
          </div>
        </div>
      `)
  );
  document.getElementById("admin-items-list").innerHTML = rows.join("") || "<p>لا توجد أصناف مطابقة.</p>";
}

/* Events */
document.querySelectorAll("[data-close]").forEach(b => b.addEventListener("click", () => document.getElementById(b.dataset.close).classList.add("hidden")));
document.getElementById("open-cart-btn").addEventListener("click", () => document.getElementById("cart-drawer").classList.remove("hidden"));
document.getElementById("floating-cart-btn").addEventListener("click", () => document.getElementById("cart-drawer").classList.remove("hidden"));
document.getElementById("open-admin-btn").addEventListener("click", () => { document.getElementById("login-err").textContent = ""; document.getElementById("admin-login-modal").classList.remove("hidden"); });

document.getElementById("admin-login-form").addEventListener("submit", e => {
  e.preventDefault();
  if (document.getElementById("admin-pass").value === ADMIN_PASS) {
    document.getElementById("admin-login-modal").classList.add("hidden");
    populateAdminSectionsSelect();
    resetAdminForm();
    renderAdminList();
    document.getElementById("admin-modal").classList.remove("hidden");
    e.target.reset();
  } else {
    document.getElementById("login-err").textContent = "كلمة المرور غير صحيحة";
  }
});

document.getElementById("item-img-file").addEventListener("change", async e => {
  const file = e.target.files?.[0];
  if (!file) return;
  try {
    uploadedDeviceImageDataUrl = await compressImageFile(file);
    document.getElementById("item-img-preview").src = uploadedDeviceImageDataUrl;
    document.getElementById("item-preview-wrap").classList.remove("hidden");
  } catch {
    showToast("تعذر قراءة الصورة من الجهاز");
  }
});

document.getElementById("cancel-edit-btn").addEventListener("click", resetAdminForm);

document.getElementById("admin-item-form").addEventListener("submit", e => {
  e.preventDefault();
  const editSecId = document.getElementById("edit-section-id").value;
  const editItemId = document.getElementById("edit-item-id").value;
  const targetSecId = document.getElementById("item-section").value;
  const targetSec = sections.find(s => s.id === targetSecId);
  if (!targetSec) return;

  const singleVal = document.getElementById("item-price-single").value;
  const sVal = document.getElementById("item-s").value;
  const mVal = document.getElementById("item-m").value;
  const lVal = document.getElementById("item-l").value;

  const payload = {
    id: editItemId || `m-${Date.now()}`,
    name: document.getElementById("item-name").value.trim(),
    desc: document.getElementById("item-desc").value.trim(),
    img: uploadedDeviceImageDataUrl || IMG.pizza
  };

  if (singleVal !== "" && sVal === "" && mVal === "" && lVal === "") {
    payload.price = Number(singleVal);
  } else if (sVal !== "") {
    payload.prices = { S: Number(sVal), M: Number(mVal || sVal), L: Number(lVal || mVal || sVal) };
  } else {
    payload.prices = { M: Number(mVal || 150), L: Number(lVal || 200) };
  }

  if (editItemId) {
    const oldSec = sections.find(s => s.id === editSecId);
    if (oldSec) oldSec.items = oldSec.items.filter(i => i.id !== editItemId);
    targetSec.items.unshift(payload);
    showToast("تم تعديل الصنف بنجاح");
  } else {
    targetSec.items.unshift(payload);
    showToast("تمت إضافة الصنف للمنيو");
  }

  if (!saveSections()) return;
  renderMenu();
  renderAdminList();
  resetAdminForm();
});

document.getElementById("export-menu-btn").addEventListener("click", () => {
  const content = `window.PIZZA_MARIO_MENU = ${JSON.stringify(sections, null, 2)};`;
  const blob = new Blob([content], { type: "application/javascript" });
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = "menu-data.js";
  a.click();
  showToast("تم تحميل menu-data.js — ارفعه على GitHub ليظهر للجميع");
});

document.getElementById("admin-search").addEventListener("input", e => { adminSearchTerm = e.target.value; renderAdminList(); });
document.getElementById("search-input").addEventListener("input", e => { searchTerm = e.target.value; renderMenu(); });

document.getElementById("add-deal-btn").addEventListener("click", () => {
  addToCart("عرض الصحاب (2 بيتزا M + كريب بانيه)", 299);
  document.getElementById("cart-drawer").classList.remove("hidden");
});

document.getElementById("giveaway-form").addEventListener("submit", e => {
  e.preventDefault();
  giveawayCount += 1;
  document.getElementById("giveaway-count").textContent = `${giveawayCount} مشترك`;
  document.getElementById("giveaway-msg").textContent = "تم تسجيل رقمك في السحب الأسبوعي بنجاح!";
  e.target.reset();
});

document.getElementById("order-form").addEventListener("submit", e => {
  e.preventDefault();
  if (!cart.length) return showToast("السلة فارغة، أضف صنفاً أولاً");
  const name = document.getElementById("cust-name").value.trim();
  const phone = document.getElementById("cust-phone").value.trim();
  const address = document.getElementById("cust-address").value.trim();
  const lines = cart.map(x => `• ${x.name} (${x.qty}) = ${x.price * x.qty} ج.م`).join("\n");
  const total = cart.reduce((s, x) => s + x.price * x.qty, 0);
  const msg = encodeURIComponent(`طلب جديد - Pizza Mario\nالاسم: ${name}\nالموبايل: ${phone}\nالعنوان: ${address}\n\n${lines}\nالإجمالي: ${total} ج.م`);
  window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${msg}`, "_blank", "noopener");
});

document.querySelectorAll("[data-jump-tab]").forEach(link => {
  link.addEventListener("click", () => { activeTab = link.dataset.jumpTab; renderTabs(); renderMenu(); });
});

const waUrl = `https://wa.me/${WHATSAPP_NUMBER}`;
document.getElementById("wa-link").href = waUrl;
document.getElementById("float-wa").href = waUrl;
document.getElementById("tel-link").href = `tel:${WHATSAPP_NUMBER}`;
document.getElementById("fb-link").href = FACEBOOK_URL;
document.getElementById("float-fb").href = FACEBOOK_URL;
document.getElementById("map-link").href = MAPS_URL;
document.getElementById("float-map").href = MAPS_URL;

renderTabs();
renderMenu();
updateCartUI();
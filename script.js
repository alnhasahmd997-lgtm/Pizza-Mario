const WHATSAPP_NUMBER = "201203277711"; // غيّره لرقم مطعم Pizza Mario
const FACEBOOK_URL = "https://www.facebook.com/profile.php?id=61596569369413&rdid=3ECwBUivY0zQuauw&share_url=https%3A%2F%2Fwww.facebook.com%2Fshare%2F1E5hcyio3Y%2F#";
const MAPS_URL = "https://maps.app.goo.gl/4tHGfPtpPRZtiFB1A";
const ADMIN_PASS = "admin01203277711";
const STORAGE_KEY = "pizza_mario_menu_v2";

const DEFAULT_SECTIONS = [
  {
    id: "crepe",
    title: "قسم الكريب",
    subtitle: "(Mario Crepe)",
    type: "single",
    items: [
      {
        id: "c1",
        name: "كريب بانيه",
        desc: "قطع بانيه مقرمشة، كابوتشا، بطاطس، صوصات",
        price: 85,
        img: "https://images.unsplash.com/photo-1565299507177-b0ac66763828?auto=format&fit=crop&w=800&q=80"
      },
      {
        id: "c2",
        name: "كريب زنجر",
        desc: "استربس سبايسي، شيدر سايج، هالبينو، رانش",
        price: 95,
        img: "https://images.unsplash.com/photo-1626700051175-6818013e1d4f?auto=format&fit=crop&w=800&q=80"
      },
      {
        id: "c3",
        name: "كريب ميكس فراخ",
        desc: "بانيه + زنجر + شيش طاووق مع ميكس جبن",
        price: 110,
        img: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=800&q=80"
      }
    ]
  },
  {
    id: "eastern",
    title: "البيتزا الشرقي",
    subtitle: "(Eastern Pizza)",
    type: "sizes",
    items: [
      {
        id: "e1",
        name: "سجق شرقي",
        desc: "سجق بلدي، فلفل، طماطم، زيتون، ميكس جبن",
        prices: { S: 115, M: 155, L: 210 },
        img: "https://images.unsplash.com/photo-1594007654729-407eedc4be65?auto=format&fit=crop&w=800&q=80"
      },
      {
        id: "e2",
        name: "بسطرمة",
        desc: "بسطرمة بلدي، فلفل رومي، زيتون، موتزاريلا",
        prices: { S: 125, M: 165, L: 225 },
        img: "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?auto=format&fit=crop&w=800&q=80"
      },
      {
        id: "e3",
        name: "لحمة مفرومة",
        desc: "لحمة بلدي معصجة، بصل، طماطم، جبن",
        prices: { S: 115, M: 155, L: 210 },
        img: "https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=800&q=80"
      }
    ]
  },
  {
    id: "chicken-it",
    title: "قسم الفراخ",
    subtitle: "(إيطالي)",
    type: "sizes",
    items: [
      {
        id: "f1",
        name: "تشيكن رانش",
        desc: "قطع فراخ مشوية، صوص رانش، زيتون، موتزاريلا",
        prices: { S: 125, M: 165, L: 225 },
        img: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?auto=format&fit=crop&w=800&q=80"
      },
      {
        id: "f2",
        name: "تشيكن باربكيو",
        desc: "قطع فراخ، صوص باربكيو مدخن، فلفل ألوان، بصل",
        prices: { S: 120, M: 160, L: 215 },
        img: "https://images.unsplash.com/photo-1604382355076-af4b0eb60143?auto=format&fit=crop&w=800&q=80"
      },
      {
        id: "f3",
        name: "تشيكن مشروم",
        desc: "قطع فراخ متبلة مع مشروم فريش وموتزاريلا",
        prices: { S: 125, M: 170, L: 230 },
        img: "https://images.unsplash.com/photo-1548365328-8c6db3220e4c?auto=format&fit=crop&w=800&q=80"
      }
    ]
  },
  {
    id: "cheese-it",
    title: "البيتزا الإيطالي — قسم الجبن",
    subtitle: "(Italian Pizza)",
    type: "sizes",
    items: [
      {
        id: "g1",
        name: "مارجريتا",
        desc: "صوص طماطم إيطالي، جبنة موتزاريلا، زعتر",
        prices: { S: 95, M: 130, L: 175 },
        img: "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?auto=format&fit=crop&w=800&q=80"
      },
      {
        id: "g2",
        name: "ميكس جبن",
        desc: "موتزاريلا، شيدر، رومي، كيري",
        prices: { S: 110, M: 150, L: 205 },
        img: "https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=800&q=80"
      },
      {
        id: "g3",
        name: "تشيز لفرز",
        desc: "طبقة مضاعفة من أجود أنواع الجبن السائحة",
        prices: { S: 135, M: 180, L: 240 },
        img: "https://images.unsplash.com/photo-1590947132387-155cc02f3212?auto=format&fit=crop&w=800&q=80"
      }
    ]
  }
];

let sections = loadSections();
let cart = [];
let activeTab = "all";
let searchTerm = "";
let giveawayCount = 14;
let uploadedDeviceImageDataUrl = "";

function loadSections() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : structuredClone(DEFAULT_SECTIONS);
  } catch {
    return structuredClone(DEFAULT_SECTIONS);
  }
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

function esc(v = "") {
  return String(v)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

function showToast(text) {
  const old = document.querySelector(".toast");
  if (old) old.remove();
  const el = document.createElement("div");
  el.className = "toast";
  el.textContent = text;
  document.body.appendChild(el);
  setTimeout(() => el.remove(), 2200);
}

function initScrollReveal() {
  const cards = document.querySelectorAll(".dish-card, .deals-card");
  cards.forEach(c => c.classList.add("reveal"));
  if (!("IntersectionObserver" in window)) {
    cards.forEach(c => c.classList.add("visible"));
    return;
  }
  const observer = new IntersectionObserver(
    entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );
  cards.forEach(c => observer.observe(c));
}

function renderTabs() {
  const tabs = [
    { id: "all", label: "الأكثر مبيعاً" },
    { id: "cheese-it", label: "بيتزا إيطالي" },
    { id: "eastern", label: "بيتزا شرقي" },
    { id: "crepe", label: "كريب" },
    { id: "chicken-it", label: "فراخ إيطالي" }
  ];
  const el = document.getElementById("category-tabs");
  el.innerHTML = tabs
    .map(t => `<button type="button" class="cat-tab ${activeTab === t.id ? "active" : ""}" data-id="${t.id}">${t.label}</button>`)
    .join("");
  el.querySelectorAll(".cat-tab").forEach(btn => {
    btn.addEventListener("click", () => {
      activeTab = btn.dataset.id;
      renderTabs();
      renderMenu();
    });
  });
}

function renderMenu() {
  const wrap = document.getElementById("sections-container");
  const q = searchTerm.trim().toLowerCase();

  const visibleSections = sections
    .filter(sec => activeTab === "all" || sec.id === activeTab)
    .map(sec => ({
      ...sec,
      items: sec.items.filter(it => !q || it.name.toLowerCase().includes(q) || it.desc.toLowerCase().includes(q))
    }))
    .filter(sec => sec.items.length > 0);

  wrap.innerHTML = visibleSections
    .map(sec => `
      <section class="section-block">
        <div class="section-heading">
          <h2>${esc(sec.title)}</h2>
          <span>${esc(sec.subtitle)}</span>
          <div class="dashed-gold"></div>
        </div>
        <div class="menu-stack">
          ${sec.items.map(it => `
            <article class="dish-card">
              ${it.img ? `<div class="dish-img-wrap"><img src="${esc(it.img)}" alt="${esc(it.name)}" /></div>` : ""}
              <div class="dish-body">
                <h3>${esc(it.name)}</h3>
                <p>${esc(it.desc)}</p>
                ${
                  sec.type === "single"
                    ? `<button type="button" class="single-add" onclick="addToCart('${esc(it.name)}', ${Number(it.price)})">🛒 ${Number(it.price)} ج.م</button>`
                    : `
                      <div class="sizes-grid">
                        ${["S", "M", "L"].map(sz => `
                          <div class="size-col">
                            <div class="size-lbl">${sz}</div>
                            <button type="button" class="size-price-btn" onclick="addToCart('${esc(it.name)} (${sz})', ${Number(it.prices?.[sz] || 0)})">
                              ${Number(it.prices?.[sz] || 0)}
                            </button>
                          </div>
                        `).join("")}
                      </div>
                      <p class="size-hint">اضغط على السعر لإضافة الحجم مباشرة للسلة</p>
                    `
                }
              </div>
            </article>
          `).join("")}
        </div>
      </section>
    `)
    .join("");

  initScrollReveal();
}

window.addToCart = function (name, price) {
  const existing = cart.find(x => x.name === name);
  if (existing) existing.qty += 1;
  else cart.push({ name, price, qty: 1 });
  updateCartUI();
  showToast(`تمت إضافة "${name}" للسلة`);
  const cartBtn = document.getElementById("floating-cart-btn");
  cartBtn.classList.remove("cart-bump");
  void cartBtn.offsetWidth;
  cartBtn.classList.add("cart-bump");
};

function updateCartUI() {
  const totalQty = cart.reduce((s, x) => s + x.qty, 0);
  const totalPrice = cart.reduce((s, x) => s + x.price * x.qty, 0);
  document.getElementById("cart-count-top").textContent = totalQty;
  document.getElementById("cart-count-float").textContent = totalQty;
  document.getElementById("cart-total").textContent = `${totalPrice} ج.م`;

  const list = document.getElementById("cart-items");
  list.innerHTML = cart.length
    ? cart.map((x, idx) => `
      <div class="cart-row">
        <div>
          <strong>${esc(x.name)}</strong><br/>
          <small>${x.price} ج.م × ${x.qty}</small>
        </div>
        <button type="button" class="close-x" onclick="removeCart(${idx})">✕</button>
      </div>
    `).join("")
    : "<p>السلة فارغة حالياً.</p>";
}

window.removeCart = function (idx) {
  cart.splice(idx, 1);
  updateCartUI();
};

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
  if (!cart.length) {
    showToast("السلة فارغة، أضف صنفاً أولاً");
    return;
  }
  const name = document.getElementById("cust-name").value.trim();
  const phone = document.getElementById("cust-phone").value.trim();
  const address = document.getElementById("cust-address").value.trim();
  const lines = cart.map(x => `• ${x.name} (${x.qty}) = ${x.price * x.qty} ج.م`).join("\n");
  const total = cart.reduce((s, x) => s + x.price * x.qty, 0);
  const msg = encodeURIComponent(`طلب جديد - Pizza Mario\nالاسم: ${name}\nالموبايل: ${phone}\nالعنوان: ${address}\n\n${lines}\nالإجمالي: ${total} ج.م`);
  window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${msg}`, "_blank", "noopener");
});

/* ضغط الصورة المرفوعة من الجهاز لتناسب localStorage */
function compressImageFile(file, maxWidth = 900, quality = 0.78) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      const img = new Image();
      img.onload = () => {
        const scale = Math.min(1, maxWidth / img.width);
        const canvas = document.createElement("canvas");
        canvas.width = Math.round(img.width * scale);
        canvas.height = Math.round(img.height * scale);
        const ctx = canvas.getContext("2d");
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
        resolve(canvas.toDataURL("image/jpeg", quality));
      };
      img.onerror = reject;
      img.src = String(reader.result || "");
    };
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}

document.getElementById("item-img-file").addEventListener("change", async e => {
  const file = e.target.files?.[0];
  if (!file) return;
  try {
    uploadedDeviceImageDataUrl = await compressImageFile(file);
    const previewWrap = document.getElementById("item-preview-wrap");
    const previewImg = document.getElementById("item-img-preview");
    previewImg.src = uploadedDeviceImageDataUrl;
    previewWrap.classList.remove("hidden");
  } catch {
    showToast("تعذر قراءة الصورة من الجهاز");
  }
});

/* Drawer & Admin */
document.querySelectorAll("[data-close]").forEach(b => {
  b.addEventListener("click", () => document.getElementById(b.dataset.close).classList.add("hidden"));
});
document.getElementById("open-cart-btn").addEventListener("click", () => document.getElementById("cart-drawer").classList.remove("hidden"));
document.getElementById("floating-cart-btn").addEventListener("click", () => document.getElementById("cart-drawer").classList.remove("hidden"));

document.getElementById("open-admin-btn").addEventListener("click", () => {
  document.getElementById("login-err").textContent = "";
  document.getElementById("admin-login-modal").classList.remove("hidden");
});

document.getElementById("admin-login-form").addEventListener("submit", e => {
  e.preventDefault();
  if (document.getElementById("admin-pass").value === ADMIN_PASS) {
    document.getElementById("admin-login-modal").classList.add("hidden");
    renderAdminList();
    document.getElementById("admin-modal").classList.remove("hidden");
    e.target.reset();
  } else {
    document.getElementById("login-err").textContent = "كلمة المرور غير صحيحة";
  }
});

document.getElementById("admin-item-form").addEventListener("submit", e => {
  e.preventDefault();
  if (!uploadedDeviceImageDataUrl) {
    showToast("من فضلك اختر صورة من الجهاز أولاً");
    return;
  }

  const secId = document.getElementById("item-section").value;
  const sec = sections.find(s => s.id === secId);
  if (!sec) return;

  const newItem = {
    id: `m-${Date.now()}`,
    name: document.getElementById("item-name").value.trim(),
    desc: document.getElementById("item-desc").value.trim(),
    img: uploadedDeviceImageDataUrl
  };

  if (sec.type === "single") {
    newItem.price = Number(document.getElementById("item-price-single").value || 90);
  } else {
    newItem.prices = {
      S: Number(document.getElementById("item-s").value || 110),
      M: Number(document.getElementById("item-m").value || 150),
      L: Number(document.getElementById("item-l").value || 200)
    };
  }

  sec.items.unshift(newItem);
  if (!saveSections()) {
    sec.items.shift();
    return;
  }

  renderMenu();
  renderAdminList();
  showToast("تمت إضافة الصنف بصورته من الجهاز");
  e.target.reset();
  uploadedDeviceImageDataUrl = "";
  document.getElementById("item-preview-wrap").classList.add("hidden");
});

function renderAdminList() {
  const box = document.getElementById("admin-items-list");
  const rows = sections.flatMap(sec =>
    sec.items.map(it => `
      <div class="admin-row">
        <div style="display:flex;align-items:center;gap:0.55rem;">
          ${it.img ? `<img src="${esc(it.img)}" alt="" class="admin-thumb" />` : ""}
          <span><strong>${esc(it.name)}</strong> — ${esc(sec.title)}</span>
        </div>
        <button type="button" class="close-x" onclick="deleteAdminItem('${sec.id}','${it.id}')">حذف</button>
      </div>
    `)
  );
  box.innerHTML = rows.join("");
}

window.deleteAdminItem = function (secId, itemId) {
  const sec = sections.find(s => s.id === secId);
  if (!sec) return;
  sec.items = sec.items.filter(i => i.id !== itemId);
  saveSections();
  renderMenu();
  renderAdminList();
};

document.getElementById("search-input").addEventListener("input", e => {
  searchTerm = e.target.value;
  renderMenu();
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
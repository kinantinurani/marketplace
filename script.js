/**
 * Kinanti Telur - script.js
 * E-commerce cart logic, product rendering, form validation, multi-step checkout
 */

// ─── DATA PRODUK ────────────────────────────────────────────────────────────

const products = [
  {
    id: 1,
    name: "Telur Ayam Kampung",
    pricePerKg: 35000,
    emoji: "🥚",
    image: "telur-kampung.png",
    badge: "Terlaris",
    desc: "Telur ayam kampung asli, kaya nutrisi dan rasa lebih gurih.",
  },
  {
    id: 2,
    name: "Telur Ayam Negeri",
    pricePerKg: 25000,
    emoji: "🍳",
    image: "telur-negeri.png",
    badge: null,
    desc: "Telur segar pilihan, cocok untuk kebutuhan masak sehari-hari.",
  },
  {
    id: 3,
    name: "Telur Omega",
    pricePerKg: 45000,
    emoji: "💛",
    image: "telur-omega.png",
    badge: "Premium",
    desc: "Diperkaya omega-3, baik untuk kesehatan jantung dan otak.",
  },
  {
    id: 4,
    name: "Telur Bebek",
    pricePerKg: 40000,
    emoji: "🦆",
    image: "telur-bebek.png",
    badge: null,
    desc: "Telur bebek segar, cocok untuk asin atau masakan tradisional.",
  },
  {
    id: 5,
    name: "Telur Puyuh",
    pricePerKg: 30000,
    emoji: "🐦",
    image: "telur-puyuh.png",
    badge: null,
    desc: "Telur puyuh mungil kaya protein, cocok untuk lauk dan camilan.",
  },
];

const weightOptions = [1, 2, 3, 4, 5]; // kg

// ─── DATA JASA KIRIM ─────────────────────────────────────────────────────────

const shippingOptions = [
  { id: "gosend", name: "GoSend Instant", emoji: "🟢", eta: "1–3 jam", price: 15000 },
  { id: "jne", name: "JNE Reguler", emoji: "🔵", eta: "2–3 hari", price: 9000 },
  { id: "jnt", name: "J&T Express", emoji: "🔴", eta: "2–4 hari", price: 8000 },
  { id: "sicepat", name: "SiCepat HALU", emoji: "🟡", eta: "1–2 hari", price: 10000 },
  { id: "ambil", name: "Ambil Sendiri", emoji: "🏠", eta: "Sesuai janji", price: 0 },
];

// ─── DATA PEMBAYARAN ─────────────────────────────────────────────────────────

const paymentOptions = [
  { id: "transfer_bca", name: "Transfer BCA", emoji: "🏦", info: "a.n. Kinanti Telur — 1234567890" },
  { id: "transfer_bri", name: "Transfer BRI", emoji: "🏦", info: "a.n. Kinanti Telur — 0987654321" },
  { id: "gopay", name: "GoPay", emoji: "💚", info: "0812-3456-7890" },
  { id: "ovo", name: "OVO", emoji: "💜", info: "0812-3456-7890" },
  { id: "dana", name: "DANA", emoji: "💙", info: "0812-3456-7890" },
  { id: "cod", name: "Bayar di Tempat (COD)", emoji: "💵", info: "Hanya untuk area Jawa Tengah" },
];

// ─── STATE ───────────────────────────────────────────────────────────────────

let cart = loadCart();
let selectedShipping = null;
let selectedPayment = null;
let orderData = {};
// Menyimpan pilihan berat per produk: { productId: kg }
const selectedWeights = {};

// ─── UTILS ───────────────────────────────────────────────────────────────────

function formatRupiah(amount) {
  return "Rp " + amount.toLocaleString("id-ID");
}

function loadCart() {
  try {
    return JSON.parse(localStorage.getItem("kinanti_cart")) || [];
  } catch {
    return [];
  }
}

function saveCart() {
  localStorage.setItem("kinanti_cart", JSON.stringify(cart));
}

// ─── CART FUNCTIONS ──────────────────────────────────────────────────────────

function addToCart(productId, kg) {
  const product = products.find((p) => p.id === productId);
  if (!product || !kg) return;

  const price = product.pricePerKg * kg;
  // Unik per produk + berat
  const cartKey = `${productId}_${kg}`;
  const existing = cart.find((item) => item.cartKey === cartKey);

  if (existing) {
    existing.qty += 1;
  } else {
    cart.push({
      cartKey,
      id: productId,
      name: product.name,
      emoji: product.emoji,
      image: product.image,
      kg,
      price,
      qty: 1,
    });
  }

  saveCart();
  renderCart();
  updateCartCount();
  showToast(`${product.emoji} ${product.name} ${kg} kg ditambahkan ke keranjang!`);
}

function removeFromCart(cartKey) {
  cart = cart.filter((item) => item.cartKey !== cartKey);
  saveCart();
  renderCart();
  updateCartCount();
}

function changeQty(cartKey, delta) {
  const item = cart.find((i) => i.cartKey === cartKey);
  if (!item) return;

  item.qty += delta;
  if (item.qty <= 0) {
    removeFromCart(cartKey);
    return;
  }

  saveCart();
  renderCart();
  updateCartCount();
}

function calculateTotal() {
  return cart.reduce((sum, item) => sum + item.price * item.qty, 0);
}

function renderCart() {
  const container = document.getElementById("cart-items");
  const totalEl = document.getElementById("cart-total");

  if (cart.length === 0) {
    container.innerHTML = `
      <div class="flex flex-col items-center justify-center h-full text-gray-400 py-16">
        <span class="text-6xl mb-4">🛒</span>
        <p class="text-lg font-medium">Keranjang masih kosong</p>
        <p class="text-sm mt-1">Yuk, pilih produk dulu!</p>
      </div>`;
    totalEl.textContent = formatRupiah(0);
    updateOrderSummary();
    return;
  }

  container.innerHTML = cart
    .map(
      (item) => `
    <div class="flex items-center gap-3 bg-white rounded-xl p-3 shadow-sm">
      <img src="${item.image}" alt="${item.name}" class="w-12 h-12 rounded-xl object-cover flex-shrink-0"
        onerror="this.style.display='none';this.nextElementSibling.style.display='inline'" />
      <span class="text-3xl hidden">${item.emoji}</span>
      <div class="flex-1 min-w-0">
        <p class="font-semibold text-gray-800 text-sm truncate">${item.name}</p>
        <p class="text-xs text-gray-400">${item.kg} kg</p>
        <p class="text-primary text-sm font-medium">${formatRupiah(item.price)}</p>
      </div>
      <div class="flex items-center gap-2">
        <button onclick="changeQty('${item.cartKey}', -1)"
          class="w-7 h-7 rounded-full bg-background border border-secondary text-gray-700 font-bold hover:bg-secondary transition flex items-center justify-center text-sm">
          −
        </button>
        <span class="w-5 text-center font-semibold text-sm">${item.qty}</span>
        <button onclick="changeQty('${item.cartKey}', 1)"
          class="w-7 h-7 rounded-full bg-primary text-white font-bold hover:bg-secondary transition flex items-center justify-center text-sm">
          +
        </button>
      </div>
      <button onclick="removeFromCart('${item.cartKey}')"
        class="text-red-400 hover:text-red-600 transition ml-1 text-lg leading-none" aria-label="Hapus">
        &times;
      </button>
    </div>`
    )
    .join("");

  totalEl.textContent = formatRupiah(calculateTotal());
  updateOrderSummary();
}

function updateCartCount() {
  const countEl = document.getElementById("cart-count");
  const total = cart.reduce((sum, item) => sum + item.qty, 0);

  if (total > 0) {
    countEl.textContent = total > 99 ? "99+" : total;
    countEl.classList.remove("hidden");
    countEl.classList.add("cart-badge");
    setTimeout(() => countEl.classList.remove("cart-badge"), 300);
  } else {
    countEl.classList.add("hidden");
  }
}

// ─── ORDER SUMMARY (dalam form) ──────────────────────────────────────────────

function updateOrderSummary() {
  const summaryEl = document.getElementById("order-summary");
  const summaryItems = document.getElementById("summary-items");
  const summaryTotal = document.getElementById("summary-total");

  if (cart.length === 0) {
    summaryEl.classList.add("hidden");
    return;
  }

  summaryEl.classList.remove("hidden");
  summaryItems.innerHTML = cart
    .map(
      (item) =>
        `<div class="flex justify-between">
          <span>${item.emoji} ${item.name} ${item.kg}kg x${item.qty}</span>
          <span>${formatRupiah(item.price * item.qty)}</span>
        </div>`
    )
    .join("");
  summaryTotal.textContent = formatRupiah(calculateTotal());
}

// ─── PRODUCT RENDERING ───────────────────────────────────────────────────────

function renderProducts() {
  const grid = document.getElementById("product-grid");

  grid.innerHTML = products
    .map(
      (p) => `
    <div class="product-card bg-white rounded-2xl shadow-sm overflow-hidden flex flex-col border border-gray-100">

      <!-- Gambar produk -->
      <div class="relative bg-background overflow-hidden" style="height:160px">
        <img src="${p.image}" alt="${p.name}"
          class="w-full h-full object-cover"
          onerror="this.style.display='none';this.nextElementSibling.style.display='flex'" />
        <span class="text-6xl hidden w-full h-full items-center justify-center absolute inset-0 bg-background">${p.emoji}</span>
        ${p.badge ? `<span class="absolute top-2 right-2 bg-primary text-white text-xs font-bold px-2 py-0.5 rounded-full shadow">${p.badge}</span>` : ""}
      </div>

      <!-- Konten -->
      <div class="p-3 flex flex-col flex-1 gap-2">
        <h3 class="font-bold text-gray-800 text-sm leading-tight">${p.name}</h3>
        <p class="text-gray-400 text-xs leading-relaxed flex-1">${p.desc}</p>

        <!-- Pilih Berat -->
        <div>
          <p class="text-xs font-semibold text-gray-500 mb-1.5">Pilih Berat:</p>
          <div class="grid grid-cols-5 gap-1" id="weight-${p.id}">
            ${weightOptions.map((kg) => `
              <button onclick="selectWeight(${p.id}, ${kg})" id="w-${p.id}-${kg}"
                class="weight-btn border border-secondary rounded-md py-1 text-xs font-semibold text-gray-500 hover:border-primary hover:text-primary">
                ${kg}kg
              </button>`).join("")}
          </div>
        </div>

        <!-- Harga dinamis -->
        <div class="min-h-[26px] flex items-center">
          <span id="price-${p.id}" class="text-gray-300 text-xs italic">Pilih berat dulu</span>
        </div>

        <!-- Tombol tambah -->
        <button onclick="addSelectedToCart(${p.id})"
          class="w-full bg-primary text-white py-2 rounded-full font-semibold hover:bg-secondary transition text-xs mt-auto">
          + Keranjang
        </button>
      </div>
    </div>`
    )
    .join("");
}

// ─── WEIGHT SELECTION ────────────────────────────────────────────────────────

function selectWeight(productId, kg) {
  selectedWeights[productId] = kg;
  const product = products.find((p) => p.id === productId);

  // Update tombol aktif
  weightOptions.forEach((w) => {
    const btn = document.getElementById(`w-${productId}-${w}`);
    if (!btn) return;
    if (w === kg) {
      btn.classList.add("bg-primary", "text-white", "border-primary");
      btn.classList.remove("text-gray-600", "border-secondary");
    } else {
      btn.classList.remove("bg-primary", "text-white", "border-primary");
      btn.classList.add("text-gray-600", "border-secondary");
    }
  });

  // Update tampilan harga
  const priceEl = document.getElementById(`price-${productId}`);
  if (priceEl) {
    const total = product.pricePerKg * kg;
    priceEl.innerHTML = `<span class="text-primary font-bold text-lg">${formatRupiah(total)}</span>
      <span class="text-gray-400 text-xs">/ ${kg} kg</span>`;
  }
}

function addSelectedToCart(productId) {
  const kg = selectedWeights[productId];
  if (!kg) {
    showToast("⚠️ Pilih berat terlebih dahulu!");
    return;
  }
  addToCart(productId, kg);
}

// ─── TOAST NOTIFICATION ──────────────────────────────────────────────────────

function showToast(message) {
  const container = document.getElementById("toast-container");
  const toast = document.createElement("div");
  toast.className =
    "toast bg-primary text-white px-5 py-3 rounded-xl shadow-lg text-sm font-medium max-w-xs";
  toast.textContent = message;
  container.appendChild(toast);
  setTimeout(() => toast.remove(), 3200);
}

// ─── FORM VALIDATION ─────────────────────────────────────────────────────────

function validateForm() {
  let valid = true;

  const nama = document.getElementById("nama").value.trim();
  const alamat = document.getElementById("alamat").value.trim();
  const hp = document.getElementById("hp").value.trim();

  const namaError = document.getElementById("nama-error");
  const alamatError = document.getElementById("alamat-error");
  const hpError = document.getElementById("hp-error");

  namaError.classList.add("hidden");
  alamatError.classList.add("hidden");
  hpError.classList.add("hidden");

  if (!nama) { namaError.classList.remove("hidden"); valid = false; }
  if (!alamat) { alamatError.classList.remove("hidden"); valid = false; }
  if (!hp || hp.replace(/\D/g, "").length < 10) { hpError.classList.remove("hidden"); valid = false; }

  return valid;
}

// ─── CHECKOUT MULTI-STEP ─────────────────────────────────────────────────────

function openCheckoutModal() {
  selectedShipping = null;
  selectedPayment = null;
  renderShippingOptions();
  renderPaymentOptions();
  goToStep(1);
  document.getElementById("checkout-modal").classList.remove("hidden");
  document.body.style.overflow = "hidden";
}

function closeCheckoutModal() {
  document.getElementById("checkout-modal").classList.add("hidden");
  document.body.style.overflow = "";
}

function goToStep(step) {
  [1, 2, 3].forEach((n) => {
    document.getElementById(`step-${n}`).classList.add("hidden");
    const ind = document.getElementById(`step-${n}-ind`);
    ind.classList.remove("active", "done");
    if (n < step) ind.classList.add("done");
    else if (n === step) ind.classList.add("active");
  });
  document.getElementById(`step-${step}`).classList.remove("hidden");
}

// ─── RENDER SHIPPING OPTIONS ─────────────────────────────────────────────────

function renderShippingOptions() {
  const container = document.getElementById("shipping-options");
  container.innerHTML = shippingOptions
    .map(
      (s) => `
    <div class="shipping-card border-2 border-gray-200 rounded-xl p-3 flex items-center gap-3"
      data-id="${s.id}" onclick="selectShipping('${s.id}')">
      <span class="text-2xl">${s.emoji}</span>
      <div class="flex-1">
        <p class="font-semibold text-gray-800 text-sm">${s.name}</p>
        <p class="text-xs text-gray-500">Estimasi: ${s.eta}</p>
      </div>
      <span class="text-primary font-bold text-sm">${s.price === 0 ? "Gratis" : formatRupiah(s.price)}</span>
    </div>`
    )
    .join("");
}

function selectShipping(id) {
  selectedShipping = shippingOptions.find((s) => s.id === id);
  document.querySelectorAll(".shipping-card").forEach((el) => {
    el.classList.toggle("selected", el.dataset.id === id);
  });
  document.getElementById("shipping-error").classList.add("hidden");
}

// ─── RENDER PAYMENT OPTIONS ──────────────────────────────────────────────────

function renderPaymentOptions() {
  const container = document.getElementById("payment-options");
  container.innerHTML = paymentOptions
    .map(
      (p) => `
    <div class="payment-card border-2 border-gray-200 rounded-xl p-3 flex items-center gap-3"
      data-id="${p.id}" onclick="selectPayment('${p.id}')">
      <span class="text-2xl">${p.emoji}</span>
      <div class="flex-1">
        <p class="font-semibold text-gray-800 text-sm">${p.name}</p>
        <p class="text-xs text-gray-500">${p.info}</p>
      </div>
    </div>`
    )
    .join("");
}

function selectPayment(id) {
  selectedPayment = paymentOptions.find((p) => p.id === id);
  document.querySelectorAll(".payment-card").forEach((el) => {
    el.classList.toggle("selected", el.dataset.id === id);
  });
  document.getElementById("payment-error").classList.add("hidden");
}

// ─── RENDER CONFIRMATION ─────────────────────────────────────────────────────

function renderConfirmation() {
  const subtotal = calculateTotal();
  const shippingCost = selectedShipping ? selectedShipping.price : 0;
  const grandTotal = subtotal + shippingCost;

  const itemsHtml = cart
    .map(
      (item) =>
        `<div class="flex justify-between">
          <span>${item.emoji} ${item.name} ${item.kg}kg x${item.qty}</span>
          <span>${formatRupiah(item.price * item.qty)}</span>
        </div>`
    )
    .join("");

  document.getElementById("confirm-detail").innerHTML = `
    <div class="space-y-1 pb-2 border-b border-secondary">
      <p class="font-semibold text-gray-600 text-xs uppercase tracking-wide mb-1">Data Pemesan</p>
      <p>👤 ${orderData.nama}</p>
      <p>📍 ${orderData.alamat}</p>
      <p>📞 ${orderData.hp}</p>
    </div>
    <div class="space-y-1 py-2 border-b border-secondary">
      <p class="font-semibold text-gray-600 text-xs uppercase tracking-wide mb-1">Produk</p>
      ${itemsHtml}
    </div>
    <div class="space-y-1 py-2 border-b border-secondary">
      <p class="font-semibold text-gray-600 text-xs uppercase tracking-wide mb-1">Pengiriman</p>
      <div class="flex justify-between">
        <span>${selectedShipping.emoji} ${selectedShipping.name} (${selectedShipping.eta})</span>
        <span>${selectedShipping.price === 0 ? "Gratis" : formatRupiah(selectedShipping.price)}</span>
      </div>
    </div>
    <div class="space-y-1 py-2 border-b border-secondary">
      <p class="font-semibold text-gray-600 text-xs uppercase tracking-wide mb-1">Pembayaran</p>
      <p>${selectedPayment.emoji} ${selectedPayment.name}</p>
      <p class="text-gray-500 text-xs">${selectedPayment.info}</p>
    </div>
    <div class="flex justify-between font-bold text-primary text-base pt-1">
      <span>Total Pembayaran</span>
      <span>${formatRupiah(grandTotal)}</span>
    </div>
  `;
}

// ─── EVENT LISTENERS ─────────────────────────────────────────────────────────

document.addEventListener("DOMContentLoaded", () => {
  renderProducts();
  renderCart();
  updateCartCount();

  // ── Back to top ──────────────────────────────────────────────────────────
  const backToTop = document.getElementById("back-to-top");
  window.addEventListener("scroll", () => {
    if (window.scrollY > 400) {
      backToTop.classList.remove("hidden-btn");
    } else {
      backToTop.classList.add("hidden-btn");
    }
  });
  backToTop.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));

  // ── Fade-in on scroll ────────────────────────────────────────────────────
  const fadeEls = document.querySelectorAll(".fade-up");
  const observer = new IntersectionObserver(
    (entries) => entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("visible"); observer.unobserve(e.target); } }),
    { threshold: 0.15 }
  );
  fadeEls.forEach((el) => observer.observe(el));

  // Cart modal open
  document.getElementById("cart-btn").addEventListener("click", () => {
    document.getElementById("cart-modal").classList.remove("hidden");
    document.body.style.overflow = "hidden";
  });

  // Cart modal close (button)
  document.getElementById("close-cart").addEventListener("click", () => {
    document.getElementById("cart-modal").classList.add("hidden");
    document.body.style.overflow = "";
  });

  // Cart modal close (overlay)
  document.getElementById("cart-overlay").addEventListener("click", () => {
    document.getElementById("cart-modal").classList.add("hidden");
    document.body.style.overflow = "";
  });

  // Checkout button closes cart and scrolls to form
  document.getElementById("checkout-btn").addEventListener("click", () => {
    document.getElementById("cart-modal").classList.add("hidden");
    document.body.style.overflow = "";
  });

  // Mobile menu toggle
  document.getElementById("menu-btn").addEventListener("click", () => {
    document.getElementById("mobile-menu").classList.toggle("hidden");
  });

  // Close mobile menu on link click
  document.querySelectorAll("#mobile-menu a").forEach((link) => {
    link.addEventListener("click", () => {
      document.getElementById("mobile-menu").classList.add("hidden");
    });
  });

  // Order form submit → buka checkout modal
  document.getElementById("order-form").addEventListener("submit", (e) => {
    e.preventDefault();
    if (!validateForm()) return;
    if (cart.length === 0) {
      showToast("⚠️ Keranjang masih kosong. Pilih produk dulu!");
      return;
    }
    // Simpan data pemesan ke state
    orderData = {
      nama: document.getElementById("nama").value.trim(),
      alamat: document.getElementById("alamat").value.trim(),
      hp: document.getElementById("hp").value.trim(),
    };
    openCheckoutModal();
  });

  // Checkout modal close
  document.getElementById("close-checkout").addEventListener("click", closeCheckoutModal);
  document.getElementById("checkout-overlay").addEventListener("click", closeCheckoutModal);

  // Step 1 → Step 2
  document.getElementById("btn-to-payment").addEventListener("click", () => {
    if (!selectedShipping) {
      document.getElementById("shipping-error").classList.remove("hidden");
      return;
    }
    goToStep(2);
  });

  // Step 2 → Step 1
  document.getElementById("btn-back-shipping").addEventListener("click", () => goToStep(1));

  // Step 2 → Step 3
  document.getElementById("btn-to-confirm").addEventListener("click", () => {
    if (!selectedPayment) {
      document.getElementById("payment-error").classList.remove("hidden");
      return;
    }
    renderConfirmation();
    goToStep(3);
  });

  // Step 3 → Step 2
  document.getElementById("btn-back-payment").addEventListener("click", () => goToStep(2));

  // Konfirmasi akhir
  document.getElementById("btn-confirm-order").addEventListener("click", () => {
    closeCheckoutModal();
    showToast(`✅ Pesanan ${orderData.nama} berhasil dikonfirmasi!`);

    // Reset semua
    document.getElementById("order-form").reset();
    cart = [];
    saveCart();
    renderCart();
    updateCartCount();
    selectedShipping = null;
    selectedPayment = null;
    orderData = {};
  });
});

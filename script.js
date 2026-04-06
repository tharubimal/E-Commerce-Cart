const STORAGE_KEY = "advanced-cart-state-v1";
const FREE_SHIP_THRESHOLD = 500;
const BASE_SHIPPING = 12;
const TAX_RATE = 0.08;
const CURRENCY_RATES = {
  USD: 1,
  EUR: 0.92,
  INR: 83.4,
};
const FALLBACK_IMAGE =
  "https://images.unsplash.com/photo-1545239351-1141bd82e8a6?w=200&h=200&fit=crop";
const ALLOWED_SORTS = new Set(["default", "price-asc", "price-desc", "name-asc"]);
const ALLOWED_CURRENCIES = new Set(Object.keys(CURRENCY_RATES));

const catalogProducts = [
  {
    id: "speaker",
    name: "Portable Speaker",
    price: 59.99,
    image:
      "https://images.unsplash.com/photo-1589003077984-894e133dabab?w=200&h=200&fit=crop",
  },
  {
    id: "backpack",
    name: "Urban Backpack",
    price: 89.99,
    image:
      "https://images.unsplash.com/photo-1491637639811-60e2756cc1c7?w=200&h=200&fit=crop",
  },
  {
    id: "sunglasses",
    name: "Classic Sunglasses",
    price: 44.99,
    image:
      "https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=200&h=200&fit=crop",
  },
  {
    id: "hoodie",
    name: "Comfy Hoodie",
    price: 69.99,
    image:
      "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=200&h=200&fit=crop",
  },
  {
    id: "keyboard",
    name: "Mechanical Keyboard",
    price: 129.99,
    image:
      "https://images.unsplash.com/photo-1511467687858-23d96c32e4ae?w=200&h=200&fit=crop",
  },
  {
    id: "mouse",
    name: "Ergonomic Mouse",
    price: 49.99,
    image:
      "https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=200&h=200&fit=crop",
  },
  {
    id: "lamp",
    name: "Desk Lamp",
    price: 34.99,
    image:
      "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=200&h=200&fit=crop",
  },
  {
    id: "bottle",
    name: "Insulated Bottle",
    price: 24.99,
    image:
      "https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=200&h=200&fit=crop",
  },
  {
    id: "camera",
    name: "Instant Camera",
    price: 149.99,
    image:
      "https://images.unsplash.com/photo-1502920917128-1aa500764cbd?w=200&h=200&fit=crop",
  },
  {
    id: "earbuds",
    name: "Noise-Cancel Earbuds",
    price: 89.99,
    image:
      "https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=200&h=200&fit=crop",
  },
  {
    id: "notebook",
    name: "Premium Notebook",
    price: 12.99,
    image:
      "https://images.unsplash.com/photo-1531346878377-a5be20888e57?w=200&h=200&fit=crop",
  },
  {
    id: "chair",
    name: "Office Chair",
    price: 219.99,
    image:
      "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?w=200&h=200&fit=crop",
  },
  {
    id: "tablet",
    name: "Android Tablet",
    price: 279.99,
    image:
      "https://images.unsplash.com/photo-1546054454-aa26e2b734c7?w=200&h=200&fit=crop",
  },
  {
    id: "router",
    name: "Wi-Fi Router",
    price: 99.99,
    image:
      "https://images.unsplash.com/photo-1593152167544-085d3b9c4938?w=200&h=200&fit=crop",
  },
  {
    id: "tripod",
    name: "Camera Tripod",
    price: 54.99,
    image:
      "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=200&h=200&fit=crop",
  },
  {
    id: "mic",
    name: "USB Microphone",
    price: 79.99,
    image:
      "https://images.unsplash.com/photo-1590602847861-f357a9332bbc?w=200&h=200&fit=crop",
  },
  {
    id: "monitor",
    name: "27in Monitor",
    price: 249.99,
    image:
      "https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?w=200&h=200&fit=crop",
  },
  {
    id: "ssd",
    name: "Portable SSD",
    price: 119.99,
    image:
      "https://images.unsplash.com/photo-1591488320449-011701bb6704?w=200&h=200&fit=crop",
  },
  {
    id: "powerbank",
    name: "Fast Charge Power Bank",
    price: 39.99,
    image:
      "https://images.unsplash.com/photo-1615525137689-198778541af1?w=200&h=200&fit=crop",
  },
  {
    id: "gamepad",
    name: "Wireless Gamepad",
    price: 59.99,
    image:
      "https://images.unsplash.com/photo-1585079542156-2755d9c8affd?w=200&h=200&fit=crop",
  },
];

const defaultCart = {
  promoCode: "",
  currency: "USD",
  search: "",
  sort: "default",
  note: "",
  items: [
    {
      id: "headphones",
      name: "Wireless Headphones",
      price: 99.99,
      qty: 1,
      image:
        "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=200&h=200&fit=crop",
    },
    {
      id: "watch",
      name: "Smart Watch",
      price: 199.99,
      qty: 2,
      image:
        "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=200&h=200&fit=crop",
    },
    {
      id: "shoes",
      name: "Street Shoes",
      price: 79.99,
      qty: 1,
      image:
        "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=200&h=200&fit=crop",
    },
  ],
};

const promoRules = {
  SAVE10: {
    label: "10% discount applied",
    calculate(subtotal) {
      return subtotal * 0.1;
    },
  },
  FREESHIP: {
    label: "Shipping is now free",
    calculate() {
      return 0;
    },
  },
};

const itemCount = document.getElementById("itemCount");
const emptyCart = document.getElementById("emptyCart");
const cartItemsContainer = document.getElementById("cartItems");
const cartSummary = document.getElementById("cartSummary");
const template = document.getElementById("cartItemTemplate");
const subtotalEl = document.getElementById("subtotal");
const shippingEl = document.getElementById("shipping");
const taxEl = document.getElementById("tax");
const discountEl = document.getElementById("discount");
const totalEl = document.getElementById("total");
const shippingStatusEl = document.getElementById("shippingStatus");
const freeShipTargetEl = document.getElementById("freeShipTarget");
const meterFillEl = document.getElementById("meterFill");
const promoForm = document.getElementById("promoForm");
const promoCodeInput = document.getElementById("promoCode");
const promoMessageEl = document.getElementById("promoMessage");
const searchInput = document.getElementById("searchInput");
const sortSelect = document.getElementById("sortSelect");
const currencySelect = document.getElementById("currencySelect");
const customSelects = Array.from(document.querySelectorAll(".custom-select"));
const exportBtn = document.getElementById("exportBtn");
const listEmpty = document.getElementById("listEmpty");
const orderNote = document.getElementById("orderNote");
const noteCount = document.getElementById("noteCount");
const catalogGrid = document.getElementById("catalogGrid");
const catalogTemplate = document.getElementById("catalogItemTemplate");
const clearCartBtn = document.getElementById("clearCartBtn");
const checkoutBtn = document.getElementById("checkoutBtn");
const toastEl = document.getElementById("toast");
const toastMessageEl = document.getElementById("toastMessage");
const undoBtn = document.getElementById("undoBtn");

let state = loadState();
let undoItem = null;
let toastTimer = null;

function generateId() {
  return `item-${Date.now()}-${Math.random().toString(16).slice(2)}`;
}

function syncCustomSelect(selectId) {
  const nativeSelect = document.getElementById(selectId);
  const customSelect = document.querySelector(`.custom-select[data-target="${selectId}"]`);
  if (!nativeSelect || !customSelect) return;

  const trigger = customSelect.querySelector(".custom-select-trigger");
  if (!trigger) return;
  const options = Array.from(customSelect.querySelectorAll("li[data-value]"));
  const activeOption = options.find((option) => option.dataset.value === nativeSelect.value);
  const label = activeOption ? activeOption.textContent : nativeSelect.value;

  trigger.textContent = label;
  options.forEach((option) => {
    const isActive = option.dataset.value === nativeSelect.value;
    option.setAttribute("aria-selected", isActive ? "true" : "false");
  });
}

function closeCustomSelects() {
  customSelects.forEach((select) => {
    select.classList.remove("open");
    const trigger = select.querySelector(".custom-select-trigger");
    if (trigger) trigger.setAttribute("aria-expanded", "false");
  });
}

function initCustomSelects() {
  customSelects.forEach((customSelect) => {
    const targetId = customSelect.dataset.target;
    const nativeSelect = document.getElementById(targetId);
    const trigger = customSelect.querySelector(".custom-select-trigger");
    const options = Array.from(customSelect.querySelectorAll("li[data-value]"));

    if (!nativeSelect || !trigger || options.length === 0) return;

    trigger.addEventListener("click", (event) => {
      event.stopPropagation();
      const wasOpen = customSelect.classList.contains("open");
      closeCustomSelects();
      customSelect.classList.toggle("open", !wasOpen);
      trigger.setAttribute("aria-expanded", String(!wasOpen));
    });

    trigger.addEventListener("keydown", (event) => {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        trigger.click();
      }
      if (event.key === "Escape") {
        closeCustomSelects();
      }
    });

    options.forEach((option) => {
      option.tabIndex = 0;
      option.addEventListener("click", () => {
        const value = option.dataset.value;
        if (!value || value === nativeSelect.value) {
          closeCustomSelects();
          return;
        }

        nativeSelect.value = value;
        nativeSelect.dispatchEvent(new Event("change", { bubbles: true }));
        closeCustomSelects();
      });

      option.addEventListener("keydown", (event) => {
        if (event.key !== "Enter" && event.key !== " ") return;
        event.preventDefault();
        option.click();
      });
    });
  });

  document.addEventListener("click", () => {
    closeCustomSelects();
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      closeCustomSelects();
    }
  });

  syncCustomSelect("sortSelect");
  syncCustomSelect("currencySelect");
}

function loadState() {
  const saved = localStorage.getItem(STORAGE_KEY);
  if (!saved) return structuredClone(defaultCart);

  try {
    const parsed = JSON.parse(saved);
    if (!parsed || !Array.isArray(parsed.items)) {
      return structuredClone(defaultCart);
    }
    const normalized = {
      ...structuredClone(defaultCart),
      ...parsed,
      items: Array.isArray(parsed.items) ? parsed.items : structuredClone(defaultCart.items),
    };

    normalized.currency = ALLOWED_CURRENCIES.has(normalized.currency)
      ? normalized.currency
      : defaultCart.currency;
    normalized.sort = ALLOWED_SORTS.has(normalized.sort) ? normalized.sort : defaultCart.sort;
    normalized.search = typeof normalized.search === "string" ? normalized.search : "";
    normalized.note = typeof normalized.note === "string" ? normalized.note : "";
    normalized.promoCode =
      typeof normalized.promoCode === "string" && promoRules[normalized.promoCode]
        ? normalized.promoCode
        : "";

    normalized.items = normalized.items
      .filter((item) => item && typeof item.name === "string" && Number.isFinite(item.price))
      .map((item) => ({
        ...item,
        id: typeof item.id === "string" && item.id ? item.id : generateId(),
        qty: Number.isFinite(item.qty) ? Math.max(1, Math.floor(item.qty)) : 1,
      }));

    return normalized;
  } catch {
    return structuredClone(defaultCart);
  }
}

function saveState() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

function formatMoney(value) {
  return new Intl.NumberFormat(undefined, {
    style: "currency",
    currency: state.currency,
    maximumFractionDigits: 2,
  }).format(value * CURRENCY_RATES[state.currency]);
}

function applyImageWithFallback(imgEl, primarySrc, altText) {
  imgEl.alt = altText;
  imgEl.src = primarySrc;
  imgEl.onerror = () => {
    imgEl.onerror = null;
    imgEl.src = FALLBACK_IMAGE;
  };
}

function getVisibleItems() {
  const term = state.search.trim().toLowerCase();
  const filtered = term
    ? state.items.filter((item) => item.name.toLowerCase().includes(term))
    : [...state.items];

  const sorted = [...filtered];
  if (state.sort === "price-asc") {
    sorted.sort((a, b) => a.price - b.price);
  } else if (state.sort === "price-desc") {
    sorted.sort((a, b) => b.price - a.price);
  } else if (state.sort === "name-asc") {
    sorted.sort((a, b) => a.name.localeCompare(b.name));
  }

  return sorted;
}

function renderItems() {
  cartItemsContainer.innerHTML = "";
  const visibleItems = getVisibleItems();

  listEmpty.hidden = visibleItems.length !== 0;

  visibleItems.forEach((item, index) => {
    const node = template.content.firstElementChild.cloneNode(true);
    node.dataset.id = item.id;
    node.style.animationDelay = `${index * 50}ms`;

    const img = node.querySelector("img");
    applyImageWithFallback(img, item.image, item.name);

    node.querySelector("h3").textContent = item.name;
    node.querySelector(".item-price").textContent = `${formatMoney(item.price)} each`;
    node.querySelector(".quantity").textContent = item.qty;
    node.querySelector(".item-total").textContent = formatMoney(item.price * item.qty);

    cartItemsContainer.appendChild(node);
  });
}

function renderCatalog() {
  catalogGrid.innerHTML = "";
  catalogProducts.forEach((item) => {
    const node = catalogTemplate.content.firstElementChild.cloneNode(true);
    node.dataset.id = item.id;
    const catalogImg = node.querySelector("img");
    applyImageWithFallback(catalogImg, item.image, item.name);
    node.querySelector("h3").textContent = item.name;
    node.querySelector(".catalog-price").textContent = formatMoney(item.price);

    const isInCart = state.items.some((cartItem) => cartItem.id === item.id);
    const button = node.querySelector(".add-btn");
    button.disabled = isInCart;
    button.textContent = isInCart ? "In Cart" : "Add to Cart";

    catalogGrid.appendChild(node);
  });
}

function getCartSummary() {
  const subtotal = state.items.reduce((sum, item) => sum + item.price * item.qty, 0);
  const hasFreeShipping = subtotal >= FREE_SHIP_THRESHOLD;
  const promo = promoRules[state.promoCode] || null;

  const shippingBeforePromo = hasFreeShipping ? 0 : BASE_SHIPPING;
  const shipping = promo && state.promoCode === "FREESHIP" ? 0 : shippingBeforePromo;
  const tax = subtotal * TAX_RATE;

  let discount = 0;
  if (promo && state.promoCode === "SAVE10") {
    discount = promo.calculate(subtotal);
  }

  const total = Math.max(0, subtotal + shipping + tax - discount);
  return { subtotal, shipping, tax, discount, total, hasFreeShipping };
}

function renderSummary() {
  const uniqueItems = state.items.length;
  const totalUnits = state.items.reduce((sum, item) => sum + item.qty, 0);
  const summary = getCartSummary();

  itemCount.textContent = `${totalUnits} ${totalUnits === 1 ? "item" : "items"}`;

  subtotalEl.textContent = formatMoney(summary.subtotal);
  shippingEl.textContent = formatMoney(summary.shipping);
  taxEl.textContent = formatMoney(summary.tax);
  discountEl.textContent = `-${formatMoney(summary.discount)}`;
  totalEl.textContent = formatMoney(summary.total);

  const progress = Math.min((summary.subtotal / FREE_SHIP_THRESHOLD) * 100, 100);
  meterFillEl.style.width = `${progress}%`;
  freeShipTargetEl.textContent = `Target: ${formatMoney(FREE_SHIP_THRESHOLD)}`;

  if (summary.hasFreeShipping) {
    shippingStatusEl.textContent = "Free shipping unlocked";
  } else {
    const remaining = FREE_SHIP_THRESHOLD - summary.subtotal;
    shippingStatusEl.textContent = `${formatMoney(remaining)} away from free shipping`;
  }

  if (uniqueItems === 0) {
    emptyCart.style.display = "flex";
    cartItemsContainer.style.display = "none";
    cartSummary.style.display = "none";
  } else {
    emptyCart.style.display = "none";
    cartItemsContainer.style.display = "flex";
    cartSummary.style.display = "block";
  }

  checkoutBtn.disabled = uniqueItems === 0;
}

function renderPromoStatus() {
  promoCodeInput.value = state.promoCode;
  searchInput.value = state.search;
  sortSelect.value = state.sort;
  currencySelect.value = state.currency;
  syncCustomSelect("sortSelect");
  syncCustomSelect("currencySelect");
  orderNote.value = state.note;
  noteCount.textContent = state.note.length;

  if (!state.promoCode) {
    promoMessageEl.textContent = "";
    return;
  }

  const promo = promoRules[state.promoCode];
  if (promo) {
    promoMessageEl.textContent = promo.label;
    promoMessageEl.style.color = "#0d9f6e";
  }
}

function render() {
  renderItems();
  renderCatalog();
  renderSummary();
  renderPromoStatus();
  saveState();
}

function showToast(message) {
  toastMessageEl.textContent = message;
  toastEl.hidden = false;

  if (toastTimer) clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    undoItem = null;
    toastEl.hidden = true;
  }, 4000);
}

cartItemsContainer.addEventListener("click", (event) => {
  const btn = event.target.closest("button");
  if (!btn) return;

  const itemNode = event.target.closest(".cart-item");
  if (!itemNode) return;

  const itemId = itemNode.dataset.id;
  const item = state.items.find((entry) => entry.id === itemId);
  if (!item) return;

  if (btn.classList.contains("qty-btn")) {
    if (btn.dataset.action === "increase") {
      item.qty += 1;
    } else {
      item.qty = Math.max(1, item.qty - 1);
    }
    render();
    return;
  }

  if (btn.classList.contains("remove-btn")) {
    const index = state.items.findIndex((entry) => entry.id === itemId);
    undoItem = { ...item, index };
    state.items.splice(index, 1);
    render();
    showToast(`${item.name} removed`);
  }
});

catalogGrid.addEventListener("click", (event) => {
  const btn = event.target.closest(".add-btn");
  if (!btn) return;

  const card = event.target.closest(".catalog-item");
  if (!card) return;

  const product = catalogProducts.find((item) => item.id === card.dataset.id);
  if (!product) return;

  state.items.push({ ...product, qty: 1 });
  render();
  showToast(`${product.name} added to cart`);
});

promoForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const code = promoCodeInput.value.trim().toUpperCase();

  if (!code) {
    state.promoCode = "";
    promoMessageEl.style.color = "#5e6a85";
    promoMessageEl.textContent = "Promo removed";
    render();
    return;
  }

  if (!promoRules[code]) {
    promoMessageEl.style.color = "#c9364f";
    promoMessageEl.textContent = "Code is invalid. Try SAVE10 or FREESHIP.";
    return;
  }

  state.promoCode = code;
  render();
});

clearCartBtn.addEventListener("click", () => {
  if (state.items.length === 0) return;
  state.items = [];
  render();
});

searchInput.addEventListener("input", () => {
  state.search = searchInput.value;
  render();
});

sortSelect.addEventListener("change", () => {
  state.sort = sortSelect.value;
  render();
});

currencySelect.addEventListener("change", () => {
  state.currency = currencySelect.value;
  render();
});

orderNote.addEventListener("input", () => {
  state.note = orderNote.value;
  noteCount.textContent = state.note.length;
  saveState();
});

exportBtn.addEventListener("click", async () => {
  const summary = getCartSummary();
  const payload = {
    exportedAt: new Date().toISOString(),
    currency: state.currency,
    promoCode: state.promoCode || null,
    note: state.note || null,
    items: state.items,
    summary,
  };
  const jsonText = JSON.stringify(payload, null, 2);

  try {
    await navigator.clipboard.writeText(jsonText);
    const jsonBytes = new TextEncoder().encode(jsonText).length;
    const jsonSizeKb = (jsonBytes / 1024).toFixed(2);
    showToast(`Cart JSON copied (${jsonSizeKb} KB)`);
  } catch {
    showToast("Copy failed. Clipboard permission is blocked.");
  }
});

undoBtn.addEventListener("click", () => {
  if (!undoItem) return;

  const { index, ...itemData } = undoItem;
  state.items.splice(Math.min(index, state.items.length), 0, itemData);
  undoItem = null;
  toastEl.hidden = true;
  render();
});

checkoutBtn.addEventListener("click", () => {
  if (state.items.length === 0) return;
  showToast("Checkout flow can be connected to your backend next.");
});

initCustomSelects();
render();
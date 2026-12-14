/* =========================================================================
   1. PRODUCT CATALOG DATA (HEALTH, WELLNESS & HOUSEHOLD)
   Note: Place your downloaded email attachments inside the ./images/ folder.
   ========================================================================= */
const PRODUCTS = [
  // --- HEALTH CATEGORY (10 ITEMS) ---
  {
    id: "health-1",
    category: "Health",
    highlight: "120 Capsules",
    name: "Vitamin C 1000 mg Dietary Supplement (120 Capsules)",
    price: 550.00,
    image: "images/Vitamin C 1000 mg Dietary Supplement (120 Capsules).jpeg",
    description: "High-potency daily immune support and antioxidant supplement formulated for optimal absorption and collagen production."
  },
  {
    id: "health-2",
    category: "Health",
    highlight: "Backlit LCD",
    name: "Digital Upper Arm Blood Pressure Monitor",
    price: 1490.00,
    image: "images/Digital Upper Arm Blood Pressure Monitor.jpeg",
    description: "Automatic home blood pressure monitor featuring a large backlit LCD display, pulse rate detector, and adjustable wide-range arm cuff."
  },
  {
    id: "health-3",
    category: "Health",
    highlight: "120 Softgels",
    name: "Omega-3 Fish Oil 1000 mg (120 Softgels)",
    price: 895.00,
    image: "images/Omega-3 Fish Oil 1000 mg (120 Softgels).jpeg",
    description: "Purified deep-sea fish oil softgels rich in EPA and DHA fatty acids to support cardiovascular, brain, and joint health."
  },
  {
    id: "health-4",
    category: "Health",
    highlight: "1-Sec Readout",
    name: "Non-Contact Infrared Forehead Thermometer",
    price: 680.00,
    image: "images/Non-Contact Infrared Forehead Thermometer.jpeg",
    description: "Fast 1-second digital infrared thermometer with fever alarm and clear LCD readout for hygienic temperature checks."
  },
  {
    id: "health-5",
    category: "Health",
    highlight: "SpO2 + Pulse",
    name: "Fingertip Pulse Oximeter",
    price: 450.00,
    image: "images/Fingertip Pulse Oximeter.jpeg",
    description: "Portable LED-display fingertip oximeter that accurately measures blood oxygen saturation (SpO2) and pulse rate in seconds."
  },
  {
    id: "health-6",
    category: "Health",
    highlight: "50B CFU • 60 Caps",
    name: "Probiotic Daily 50 Billion CFU (60 Vegetarian Capsules)",
    price: 1250.00,
    image: "images/Probiotic Daily 50 Billion CFU (60 Vegetarian Capsules).jpeg",
    description: "Multi-strain probiotic and prebiotic digestive supplement formulated to restore gut flora balance and support daily immune defense."
  },
  {
    id: "health-7",
    category: "Health",
    highlight: "Travel Mesh",
    name: "Portable Ultrasonic Mesh Nebulizer",
    price: 1180.00,
    image: "images/Portable Ultrasonic Mesh Nebulizer.jpeg",
    description: "Quiet, handheld battery-powered mesh nebulizer producing fine mist particles for quick respiratory relief at home or while traveling."
  },
  {
    id: "health-8",
    category: "Health",
    highlight: "Travel Ready",
    name: "Compact Emergency First Aid Kit Pouch",
    price: 620.00,
    image: "images/Compact Emergency First Aid Kit Pouch.jpeg",
    description: "Water-resistant zippered medical kit stocked with bandages, antiseptic wipes, sterile gauze, medical tape, and emergency essentials."
  },
  {
    id: "health-9",
    category: "Health",
    highlight: "50 Test Strips",
    name: "Digital Blood Glucose Monitor Kit",
    price: 1150.00,
    image: "images/Digital Blood Glucose Monitor Kit.jpeg",
    description: "Fast, accurate blood sugar testing system featuring a large easy-to-read LCD screen, lancing device, and 50 test strips for daily diabetes management."
  },
  {
    id: "health-10",
    category: "Health",
    highlight: "Memory Foam",
    name: "Ergonomic Memory Foam Lumbar Support Cushion",
    price: 790.00,
    image: "images/Ergonomic Memory Foam Lumbar Support Cushion.jpeg",
    description: "Contoured high-density orthopedic back pillow with a breathable mesh cover and adjustable straps to relieve lower back pain and improve posture."
  },

  // --- WELLNESS CATEGORY (10 ITEMS) ---
  {
    id: "wellness-1",
    category: "Wellness",
    highlight: "Best Seller",
    name: "Ribbed Amber Glass Aroma Diffuser & Pure Lavender Oil Set",
    price: 1850.00,
    image: "images/Ribbed Amber Glass Aroma Diffuser & Pure Lavender Oil Set.jpeg",
    description: "Ultrasonic cool-mist diffuser crafted with a fluted amber glass cover and solid wood base, paired with 30 mL of steam-distilled lavender essential oil for calming bedroom or workspace aromatherapy."
  },
  {
    id: "wellness-2",
    category: "Wellness",
    highlight: "500 mL • Insulated",
    name: "Insulated Sage-Green Wellness Tumbler (500 mL)",
    price: 890.00,
    image: "images/Insulated Sage-Green Wellness Tumbler (500 mL).jpeg",
    description: "Double-wall vacuum-insulated 304 stainless steel hydration tumbler in a matte sage finish with a leak-resistant natural bamboo lid, keeping infused water hot for 8 hours or cold for 18 hours."
  },
  {
    id: "wellness-3",
    category: "Wellness",
    highlight: "Organic Linen",
    name: "Organic Linen Zafu Cushion & High-Density Cork Yoga Block Set",
    price: 1690.00,
    image: "images/Organic Linen Zafu Cushion & High-Density Cork Yoga Block Set.jpeg",
    description: "Breathable unbleached flax-linen meditation cushion filled with supportive buckwheat hulls, bundled with a sustainably harvested non-slip cork yoga block for posture alignment and restorative stretching."
  },
  {
    id: "wellness-4",
    category: "Wellness",
    highlight: "100 mL Mist",
    name: "Chamomile & Magnesium Calming Body Mist (100 mL)",
    price: 650.00,
    image: "images/Chamomile & Magnesium Calming Body Mist (100 mL).jpeg",
    description: "Transdermal magnesium chloride relaxation spray infused with Roman chamomile hydrosol in a frosted glass atomizer bottle to ease muscle tension and support restful sleep."
  },
  {
    id: "wellness-5",
    category: "Wellness",
    highlight: "Natural Stone",
    name: "Rose Quartz Gua Sha & Jade Facial Roller Set",
    price: 950.00,
    image: "images/Rose Quartz Gua Sha & Jade Facial Roller Set.jpeg",
    description: "Hand-carved natural rose quartz contour stone and dual-ended green jade roller with brass hardware for daily facial massage, lymphatic drainage, and de-puffing."
  },
  {
    id: "wellness-6",
    category: "Wellness",
    highlight: "Wheel-Thrown",
    name: "Speckled Stoneware Matcha Bowl & Bamboo Whisk Set",
    price: 1450.00,
    image: "images/Speckled Stoneware Matcha Bowl & Bamboo Whisk Set.jpeg",
    description: "Wheel-thrown matte ceramic chawan bowl paired with a handcrafted bamboo chasen whisk and scoop for whisking ceremonial green tea into a smooth, frothy cup."
  },
  {
    id: "wellness-7",
    category: "Wellness",
    highlight: "Mat + Bolster",
    name: "Charcoal Cotton Acupressure Mat & Neck Pillow Set",
    price: 1790.00,
    image: "images/Charcoal Cotton Acupressure Mat & Neck Pillow Set.jpeg",
    description: "Breathable linen-cotton mat and contoured bolster pillow outfitted with non-toxic pressure-point discs to relieve back and neck stiffness after workouts or desk work."
  },
  {
    id: "wellness-8",
    category: "Wellness",
    highlight: "450 g Jar",
    name: "Pink Himalayan & Calendula Bath Soak Jar (450 g)",
    price: 580.00,
    image: "images/Pink Himalayan & Calendula Bath Soak Jar (450 g).jpeg",
    description: "Mineral-rich coarse pink salt crystals blended with dried calendula blossoms in a reusable glass jar with a bamboo lid and wooden scoop for soothing warm baths."
  },
  {
    id: "wellness-9",
    category: "Wellness",
    highlight: "Hand-Glazed",
    name: "Ribbed Stoneware Essential Oil Burner",
    price: 780.00,
    image: "images/Ribbed Stoneware Essential Oil Burner.jpeg",
    description: "Hand-glazed cream ceramic oil warmer with vertical ribbing, a recessed tealight chamber, and a removable top dish for gentle aromatic diffusion."
  },
  {
    id: "wellness-10",
    category: "Wellness",
    highlight: "Weighted Linen",
    name: "Weighted Flaxseed & Lavender Eye Pillow",
    price: 620.00,
    image: "images/Weighted Flaxseed & Lavender Eye Pillow.jpeg",
    description: "Soft woven sand linen eye mask filled with organic flaxseeds and dried lavender buds to apply gentle, calming pressure during rest or yoga savasana."
  },

  // --- HOUSEHOLD CATEGORY (10 ITEMS) ---
  {
    id: "household-1",
    category: "Household",
    highlight: "Borosilicate Set",
    name: "Ribbed Ceramic Pour-Over Dripper & Glass Carafe Set",
    price: 1350.00,
    image: "images/Ribbed Ceramic Pour-Over Dripper & Glass Carafe Set.jpeg",
    description: "Fluted matte cream stoneware coffee dripper paired with a clear heat-resistant borosilicate glass server for clean, balanced manual brewing at home."
  },
  {
    id: "household-2",
    category: "Household",
    highlight: "Solid Acacia",
    name: "Acacia Wood Cutting Board & Stainless Chef Knife Set",
    price: 1590.00,
    image: "images/Acacia Wood Cutting Board & Stainless Chef Knife Set.jpeg",
    description: "Solid acacia hardwood prep board featuring warm natural grain alongside a balanced brushed stainless steel chef knife for everyday kitchen slicing and chopping."
  },
  {
    id: "household-3",
    category: "Household",
    highlight: "Refillable",
    name: "Fluted Amber Glass Soap Dispenser & Sisal Dish Brush",
    price: 720.00,
    image: "images/Fluted Amber Glass Soap Dispenser & Sisal Dish Brush.jpeg",
    description: "Refillable ribbed amber glass pump bottle with a brushed brass actuator and a contoured beechwood dish scrubber with plant-based sisal bristles."
  },
  {
    id: "household-4",
    category: "Household",
    highlight: "Hand-Braided",
    name: "Woven Seagrass Laundry Hamper with Rope Handles",
    price: 1950.00,
    image: "images/Woven Seagrass Laundry Hamper with Rope Handles.jpeg",
    description: "Hand-braided natural seagrass basket with a fitted lid and sturdy cotton rope side handles for tidy laundry storage in bedrooms or utility spaces."
  },
  {
    id: "household-5",
    category: "Household",
    highlight: "Set of 2 • Sealed",
    name: "Ribbed Stoneware Canisters with Acacia Lids (Set of 2)",
    price: 1480.00,
    image: "images/Ribbed Stoneware Canisters with Acacia Lids (Set of 2).jpeg",
    description: "Textured cream ceramic dry-goods containers fitted with warm acacia wood lids and silicone seals to keep coffee, sugar, or pantry staples fresh on open shelving."
  },
  {
    id: "household-6",
    category: "Household",
    highlight: "Organic Waffle",
    name: "Organic Cotton Waffle Towel Bundle (Sand & Sage)",
    price: 1120.00,
    image: "images/Organic Cotton Waffle Towel Bundle (Sand & Sage).jpeg",
    description: "Quick-drying honeycomb waffle-weave bath and hand towels in breathable unbleached sand and muted sage cotton for everyday bathroom and spa comfort."
  },
  {
    id: "household-7",
    category: "Household",
    highlight: "4.5 Qt Enameled",
    name: "Matte Slate-Blue Cast-Iron Dutch Oven (4.5 Qt)",
    price: 3450.00,
    image: "images/Matte Slate-Blue Cast-Iron Dutch Oven.jpeg",
    description: "Heavy-duty enameled cast-iron cocotte in muted slate blue with side loop handles and a solid brass knob for even heat retention on stovetops and ovens."
  },
  {
    id: "household-8",
    category: "Household",
    highlight: "Handwoven",
    name: "Handwoven Rattan Catchall Tray",
    price: 840.00,
    image: "images/Handwoven Rattan Catchall Tray.jpeg",
    description: "Structured rectangular rattan organizer tray with cut-out side handles for coralling keys, eyewear, small vessels, and daily essentials on entryways or desks."
  },
  {
    id: "household-9",
    category: "Household",
    highlight: "Linen Drum Shade",
    name: "Ribbed Stoneware Table Lamp with Linen Shade",
    price: 2650.00,
    image: "images/Ribbed Stoneware Table Lamp with Linen Shade.jpeg",
    description: "Textured cream ceramic lamp base paired with a warm oatmeal linen drum shade on a light oak side table, casting soft ambient light for bedside or living room tables."
  },
  {
    id: "household-10",
    category: "Household",
    highlight: "Stoneware + Acacia",
    name: "Sage-Glazed Ceramic Serving Bowls & Acacia Spoon Set",
    price: 1280.00,
    image: "images/Sage-Glazed Ceramic Serving Bowls & Acacia Spoon Set.jpeg",
    description: "Pair of matte sage-green glazed stoneware bowls with unglazed clay foot rings and a carved acacia wood serving spoon for salads, sides, and shared meals."
  }
];

const PASSWORD_MAX_LEN = 6;
const ALPHANUMERIC_MAX_6_REGEX = /^[A-Za-z0-9]{1,6}$/;

const EYE_OPEN_SVG = `
  <svg class="eye-icon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true">
    <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
    <circle cx="12" cy="12" r="3" />
  </svg>
`;

const EYE_CLOSED_SVG = `
  <svg class="eye-icon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true">
    <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94" />
    <path d="M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19" />
    <path d="M14.12 14.12a3 3 0 1 1-4.24-4.24" />
    <line x1="1" y1="1" x2="23" y2="23" />
  </svg>
`;

/* =========================================================================
   2. APPLICATION STATE & DOM REFERENCES
   ========================================================================= */
const state = {
  activeCategory: "All",
  searchQuery: "",
  sortBy: "featured",
  cart: JSON.parse(localStorage.getItem("aura_cart") || "[]"),
  savedIds: JSON.parse(localStorage.getItem("aura_saved") || "[]"),
  orders: JSON.parse(localStorage.getItem("aura_orders") || "[]"),
  users: JSON.parse(localStorage.getItem("aura_users") || "[]"),
  currentUserEmail: localStorage.getItem("aura_current_user") || "",
  activeModalProduct: null,
  modalQty: 1,
  lastFocusedElement: null
};

const dom = {
  productGrid: document.getElementById("productGrid"),
  resultCount: document.getElementById("resultCount"),
  searchInput: document.getElementById("searchInput"),
  sortSelect: document.getElementById("sortSelect"),
  navLinks: document.querySelectorAll(".nav-link"),
  filterPills: document.querySelectorAll(".pill"),
  quickCatTriggers: document.querySelectorAll("[data-quick-cat]"),
  // Header & count badges
  openSavedBtn: document.getElementById("openSavedBtn"),
  savedBadge: document.getElementById("savedBadge"),
  savedPillCount: document.getElementById("savedPillCount"),
  openOrdersBtn: document.getElementById("openOrdersBtn"),
  ordersBadge: document.getElementById("ordersBadge"),
  openAccountBtn: document.getElementById("openAccountBtn"),
  accountNavLabel: document.getElementById("accountNavLabel"),
  footerOrdersBtn: document.getElementById("footerOrdersBtn"),
  // Product modal elements
  productModal: document.getElementById("productModal"),
  closeModalBtn: document.getElementById("closeModalBtn"),
  modalImage: document.getElementById("modalImage"),
  modalCategory: document.getElementById("modalCategory"),
  modalHighlight: document.getElementById("modalHighlight"),
  modalTitle: document.getElementById("modalTitle"),
  modalPrice: document.getElementById("modalPrice"),
  modalDescription: document.getElementById("modalDescription"),
  modalQtyMinus: document.getElementById("modalQtyMinus"),
  modalQtyPlus: document.getElementById("modalQtyPlus"),
  modalQtyValue: document.getElementById("modalQtyValue"),
  modalAddToCartBtn: document.getElementById("modalAddToCartBtn"),
  modalSaveBtn: document.getElementById("modalSaveBtn"),
  // Auth modal elements
  authModal: document.getElementById("authModal"),
  closeAuthBtn: document.getElementById("closeAuthBtn"),
  tabLoginBtn: document.getElementById("tabLoginBtn"),
  tabSignupBtn: document.getElementById("tabSignupBtn"),
  loginForm: document.getElementById("loginForm"),
  loginEmail: document.getElementById("loginEmail"),
  loginPassword: document.getElementById("loginPassword"),
  loginErrorMessage: document.getElementById("loginErrorMessage"),
  signupForm: document.getElementById("signupForm"),
  signupLastName: document.getElementById("signupLastName"),
  signupFirstName: document.getElementById("signupFirstName"),
  signupMi: document.getElementById("signupMi"),
  signupEmail: document.getElementById("signupEmail"),
  signupPhone: document.getElementById("signupPhone"),
  signupAddress: document.getElementById("signupAddress"),
  signupPassword: document.getElementById("signupPassword"),
  signupConfirmPassword: document.getElementById("signupConfirmPassword"),
  signupErrorMessage: document.getElementById("signupErrorMessage"),
  // Profile modal elements
  profileModal: document.getElementById("profileModal"),
  closeProfileBtn: document.getElementById("closeProfileBtn"),
  profileEmailDisplay: document.getElementById("profileEmailDisplay"),
  profileForm: document.getElementById("profileForm"),
  profileLastName: document.getElementById("profileLastName"),
  profileFirstName: document.getElementById("profileFirstName"),
  profileMi: document.getElementById("profileMi"),
  profilePhone: document.getElementById("profilePhone"),
  profileAddress: document.getElementById("profileAddress"),
  profilePassword: document.getElementById("profilePassword"),
  profileErrorMessage: document.getElementById("profileErrorMessage"),
  logoutBtn: document.getElementById("logoutBtn"),
  // Checkout delivery form modal elements
  checkoutFormModal: document.getElementById("checkoutFormModal"),
  closeCheckoutFormBtn: document.getElementById("closeCheckoutFormBtn"),
  deliveryForm: document.getElementById("deliveryForm"),
  customerName: document.getElementById("customerName"),
  customerPhone: document.getElementById("customerPhone"),
  customerAddress: document.getElementById("customerAddress"),
  paymentMethod: document.getElementById("paymentMethod"),
  formErrorMessage: document.getElementById("formErrorMessage"),
  formItemCount: document.getElementById("formItemCount"),
  formOrderTotal: document.getElementById("formOrderTotal"),
  backToBagBtn: document.getElementById("backToBagBtn"),
  // Checkout confirmation modal elements
  checkoutModal: document.getElementById("checkoutModal"),
  closeCheckoutBtn: document.getElementById("closeCheckoutBtn"),
  continueShoppingBtn: document.getElementById("continueShoppingBtn"),
  checkoutRef: document.getElementById("checkoutRef"),
  checkoutCustomer: document.getElementById("checkoutCustomer"),
  checkoutPayment: document.getElementById("checkoutPayment"),
  checkoutItemCount: document.getElementById("checkoutItemCount"),
  checkoutTotal: document.getElementById("checkoutTotal"),
  // Recent orders modal elements
  ordersModal: document.getElementById("ordersModal"),
  closeOrdersBtn: document.getElementById("closeOrdersBtn"),
  ordersListContainer: document.getElementById("ordersListContainer"),
  // Cart drawer elements
  openCartBtn: document.getElementById("openCartBtn"),
  closeCartBtn: document.getElementById("closeCartBtn"),
  cartDrawer: document.getElementById("cartDrawer"),
  cartDrawerBackdrop: document.getElementById("cartDrawerBackdrop"),
  cartItemsContainer: document.getElementById("cartItemsContainer"),
  cartBadge: document.getElementById("cartBadge"),
  cartSubtotal: document.getElementById("cartSubtotal"),
  checkoutBtn: document.getElementById("checkoutBtn"),
  toast: document.getElementById("toast")
};

/* =========================================================================
   3. CURRENCY, STORAGE & ACCOUNT HELPERS
   ========================================================================= */
function formatPeso(amount) {
  return "₱" + amount.toLocaleString("en-PH", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2
  });
}

function saveSavedIds() {
  localStorage.setItem("aura_saved", JSON.stringify(state.savedIds));
}

function saveOrders() {
  localStorage.setItem("aura_orders", JSON.stringify(state.orders));
}

function saveUsers() {
  localStorage.setItem("aura_users", JSON.stringify(state.users));
}

function setCurrentUserEmail(email) {
  state.currentUserEmail = email || "";
  if (state.currentUserEmail) {
    localStorage.setItem("aura_current_user", state.currentUserEmail);
  } else {
    localStorage.removeItem("aura_current_user");
  }
  updateAccountButton();
}

function getCurrentUser() {
  if (!state.currentUserEmail) return null;
  return state.users.find((u) => u.email.toLowerCase() === state.currentUserEmail.toLowerCase()) || null;
}

function formatFullName({ lastName, firstName, mi }) {
  const cleanMi = (mi || "").trim();
  const formattedMi = cleanMi
    ? (cleanMi.endsWith(".") ? cleanMi : `${cleanMi}.`)
    : "";
  const base = `${(lastName || "").trim()}, ${(firstName || "").trim()}`;
  return formattedMi ? `${base} ${formattedMi}` : base;
}

function isValidMax6Alphanumeric(value) {
  return ALPHANUMERIC_MAX_6_REGEX.test(value);
}

function resetPasswordVisibility(inputId) {
  const input = document.getElementById(inputId);
  const btn = document.querySelector(`[data-target-password="${inputId}"]`);
  if (!input || !btn) return;
  input.type = "password";
  btn.classList.remove("is-visible");
  btn.setAttribute("aria-label", inputId === "signupConfirmPassword" ? "Show confirm password" : "Show password");
  btn.setAttribute("aria-pressed", "false");
  btn.innerHTML = EYE_OPEN_SVG;
}

function updateAccountButton() {
  const user = getCurrentUser();
  if (user) {
    dom.accountNavLabel.textContent = user.firstName || "Profile";
    dom.openAccountBtn.classList.add("signed-in");
    dom.openAccountBtn.setAttribute("aria-label", "Open customer profile");
  } else {
    dom.accountNavLabel.textContent = "Log In";
    dom.openAccountBtn.classList.remove("signed-in");
    dom.openAccountBtn.setAttribute("aria-label", "Log in or create account");
  }
}

let toastTimer;
function showToast(message) {
  dom.toast.textContent = message;
  dom.toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => dom.toast.classList.remove("show"), 2400);
}

function updateSavedBadges() {
  const count = state.savedIds.length;
  dom.savedBadge.textContent = count;
  dom.savedPillCount.textContent = count;
}

function updateOrdersBadge() {
  dom.ordersBadge.textContent = state.orders.length;
}

function escapeHtml(str) {
  return String(str)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

/* =========================================================================
   4. FILTERING, SORTING & RENDERING PRODUCT GRID
   ========================================================================= */
function getFilteredProducts() {
  let list = [...PRODUCTS];

  if (state.activeCategory === "Saved") {
    list = list.filter((item) => state.savedIds.includes(item.id));
  } else if (state.activeCategory !== "All") {
    list = list.filter((item) => item.category === state.activeCategory);
  }

  if (state.searchQuery.trim() !== "") {
    const q = state.searchQuery.toLowerCase();
    list = list.filter(
      (item) =>
        item.name.toLowerCase().includes(q) ||
        item.description.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q) ||
        item.highlight.toLowerCase().includes(q)
    );
  }

  if (state.sortBy === "price-asc") {
    list.sort((a, b) => a.price - b.price);
  } else if (state.sortBy === "price-desc") {
    list.sort((a, b) => b.price - a.price);
  } else if (state.sortBy === "name-asc") {
    list.sort((a, b) => a.name.localeCompare(b.name));
  }

  return list;
}

function renderProducts() {
  const items = getFilteredProducts();
  dom.resultCount.textContent = `Showing ${items.length} ${items.length === 1 ? "item" : "items"}`;
  updateSavedBadges();

  if (items.length === 0) {
    const isSavedEmpty = state.activeCategory === "Saved" && state.searchQuery.trim() === "";
    dom.productGrid.innerHTML = `
      <div class="empty-state-box">
        <h3>${isSavedEmpty ? "No saved items yet" : "No matching products found"}</h3>
        <p>
          ${
            isSavedEmpty
              ? "Tap the heart icon on any product card or quick-view modal to bookmark essentials for later."
              : "Try clearing your search keyword, switching categories, or resetting your active filters."
          }
        </p>
        <button type="button" id="resetFiltersBtn" class="btn btn-primary">Reset Filters</button>
      </div>
    `;
    return;
  }

  dom.productGrid.innerHTML = items
    .map((product) => {
      const isSaved = state.savedIds.includes(product.id);
      return `
        <article class="product-card">
          <div class="card-media" data-view-id="${product.id}">
            <span class="category-chip">${escapeHtml(product.category)}</span>
            <button
              type="button"
              class="wishlist-btn ${isSaved ? "saved" : ""}"
              data-save-id="${product.id}"
              aria-label="${isSaved ? `Remove ${escapeHtml(product.name)} from saved` : `Save ${escapeHtml(product.name)} for later`}"
              aria-pressed="${isSaved}"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="${isSaved ? "currentColor" : "none"}" stroke="currentColor" stroke-width="2" aria-hidden="true">
                <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
              </svg>
            </button>
            <img
              src="${escapeHtml(product.image)}"
              alt="${escapeHtml(product.name)}"
              loading="lazy"
              onerror="this.src='https://placehold.co/500x500/F2EEE8/2C2A29?text=${encodeURIComponent(product.category)}'"
            />
          </div>
          <div class="card-body">
            <div class="card-meta-top">
              <span class="highlight-tag">${escapeHtml(product.highlight)}</span>
            </div>
            <h3 class="card-title" data-view-id="${product.id}">${escapeHtml(product.name)}</h3>
            <p class="card-desc">${escapeHtml(product.description)}</p>
            <div class="card-footer">
              <span class="card-price">${formatPeso(product.price)}</span>
              <button type="button" class="btn-add-mini" data-add-id="${product.id}">+ Add to Bag</button>
            </div>
          </div>
        </article>
      `;
    })
    .join("");
}

function resetAllFilters() {
  state.activeCategory = "All";
  state.searchQuery = "";
  state.sortBy = "featured";

  dom.searchInput.value = "";
  dom.sortSelect.value = "featured";

  dom.navLinks.forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.category === "All");
  });

  dom.filterPills.forEach((pill) => {
    pill.classList.toggle("active", pill.dataset.category === "All");
  });

  renderProducts();
}

function setActiveCategory(category) {
  state.activeCategory = category;

  dom.navLinks.forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.category === category);
  });

  dom.filterPills.forEach((pill) => {
    pill.classList.toggle("active", pill.dataset.category === category);
  });

  renderProducts();
}

function toggleSavedItem(productId) {
  const index = state.savedIds.indexOf(productId);
  let nowSaved = false;

  if (index === -1) {
    state.savedIds.push(productId);
    nowSaved = true;
    showToast("Saved for later");
  } else {
    state.savedIds.splice(index, 1);
    nowSaved = false;
    showToast("Removed from saved");
  }

  saveSavedIds();
  renderProducts();
  syncModalSaveButton();
  return nowSaved;
}

/* =========================================================================
   5. MODAL & DRAWER FOCUS + OPEN/CLOSE CONTROLS
   ========================================================================= */
function captureTriggerFocus(triggerEl) {
  state.lastFocusedElement = triggerEl || document.activeElement;
}

function restoreTriggerFocus() {
  if (state.lastFocusedElement && typeof state.lastFocusedElement.focus === "function") {
    state.lastFocusedElement.focus();
  }
  state.lastFocusedElement = null;
}

function syncModalSaveButton() {
  if (!state.activeModalProduct) return;
  const isSaved = state.savedIds.includes(state.activeModalProduct.id);
  dom.modalSaveBtn.textContent = isSaved ? "Saved in Wishlist" : "Save for Later";
  dom.modalSaveBtn.classList.toggle("saved", isSaved);
  dom.modalSaveBtn.setAttribute("aria-pressed", String(isSaved));
}

function openProductModal(productId, triggerEl = null) {
  const product = PRODUCTS.find((p) => p.id === productId);
  if (!product) return;

  captureTriggerFocus(triggerEl);
  state.activeModalProduct = product;
  state.modalQty = 1;

  dom.modalImage.src = product.image;
  dom.modalImage.alt = product.name;
  dom.modalImage.onerror = () => {
    dom.modalImage.src = `https://placehold.co/600x600/F2EEE8/2C2A29?text=${encodeURIComponent(product.category)}`;
  };
  dom.modalCategory.textContent = product.category;
  dom.modalHighlight.textContent = product.highlight;
  dom.modalTitle.textContent = product.name;
  dom.modalPrice.textContent = formatPeso(product.price);
  dom.modalDescription.textContent = product.description;
  dom.modalQtyValue.textContent = "1";
  syncModalSaveButton();

  dom.productModal.classList.add("open");
  dom.productModal.setAttribute("aria-hidden", "false");
  dom.modalAddToCartBtn.focus();
}

function closeProductModal(restoreFocus = true) {
  dom.productModal.classList.remove("open");
  dom.productModal.setAttribute("aria-hidden", "true");
  state.activeModalProduct = null;
  if (restoreFocus) restoreTriggerFocus();
}

function switchAuthTab(mode) {
  const isLogin = mode === "login";
  dom.tabLoginBtn.classList.toggle("active", isLogin);
  dom.tabLoginBtn.setAttribute("aria-selected", String(isLogin));
  dom.tabSignupBtn.classList.toggle("active", !isLogin);
  dom.tabSignupBtn.setAttribute("aria-selected", String(!isLogin));

  dom.loginForm.classList.toggle("is-hidden", !isLogin);
  dom.signupForm.classList.toggle("is-hidden", isLogin);

  dom.loginErrorMessage.textContent = "";
  dom.signupErrorMessage.textContent = "";
  resetPasswordVisibility("loginPassword");
  resetPasswordVisibility("signupPassword");
  resetPasswordVisibility("signupConfirmPassword");

  if (isLogin) {
    dom.loginEmail.focus();
  } else {
    dom.signupLastName.focus();
  }
}

function openAuthModal(mode = "login", triggerEl = null) {
  if (triggerEl) captureTriggerFocus(triggerEl);
  dom.authModal.classList.add("open");
  dom.authModal.setAttribute("aria-hidden", "false");
  switchAuthTab(mode);
}

function closeAuthModal(restoreFocus = true) {
  dom.authModal.classList.remove("open");
  dom.authModal.setAttribute("aria-hidden", "true");
  dom.loginErrorMessage.textContent = "";
  dom.signupErrorMessage.textContent = "";
  resetPasswordVisibility("loginPassword");
  resetPasswordVisibility("signupPassword");
  resetPasswordVisibility("signupConfirmPassword");
  if (restoreFocus) restoreTriggerFocus();
}

function openProfileModal(triggerEl = null) {
  const user = getCurrentUser();
  if (!user) {
    openAuthModal("login", triggerEl);
    return;
  }

  if (triggerEl) captureTriggerFocus(triggerEl);
  dom.profileEmailDisplay.textContent = user.email;
  dom.profileLastName.value = user.lastName || "";
  dom.profileFirstName.value = user.firstName || "";
  dom.profileMi.value = user.mi || "";
  dom.profilePhone.value = user.phone || "";
  dom.profileAddress.value = user.address || "";
  dom.profilePassword.value = user.password || "";
  dom.profileErrorMessage.textContent = "";
  resetPasswordVisibility("profilePassword");

  dom.profileModal.classList.add("open");
  dom.profileModal.setAttribute("aria-hidden", "false");
  dom.profileLastName.focus();
}

function closeProfileModal(restoreFocus = true) {
  dom.profileModal.classList.remove("open");
  dom.profileModal.setAttribute("aria-hidden", "true");
  dom.profileErrorMessage.textContent = "";
  resetPasswordVisibility("profilePassword");
  if (restoreFocus) restoreTriggerFocus();
}

function openCheckoutFormModal(triggerEl = null) {
  if (state.cart.length === 0) {
    showToast("Your bag is empty");
    return;
  }

  if (triggerEl) captureTriggerFocus(triggerEl);

  const user = getCurrentUser();
  if (user) {
    dom.customerName.value = formatFullName(user);
    dom.customerPhone.value = user.phone || "";
    dom.customerAddress.value = user.address || "";
  }

  const itemCount = state.cart.reduce((sum, item) => sum + item.qty, 0);
  const subtotalAmount = state.cart.reduce((sum, entry) => {
    const product = PRODUCTS.find((p) => p.id === entry.id);
    return sum + (product ? product.price * entry.qty : 0);
  }, 0);

  dom.formItemCount.textContent = `${itemCount} ${itemCount === 1 ? "item" : "items"}`;
  dom.formOrderTotal.textContent = formatPeso(subtotalAmount);
  dom.formErrorMessage.textContent = "";

  dom.checkoutFormModal.classList.add("open");
  dom.checkoutFormModal.setAttribute("aria-hidden", "false");
  dom.customerName.focus();
}

function closeCheckoutFormModal(restoreFocus = true) {
  dom.checkoutFormModal.classList.remove("open");
  dom.checkoutFormModal.setAttribute("aria-hidden", "true");
  dom.formErrorMessage.textContent = "";
  if (restoreFocus) restoreTriggerFocus();
}

function openCheckoutModal(orderRecord) {
  dom.checkoutRef.textContent = orderRecord.ref;
  dom.checkoutCustomer.textContent = orderRecord.customerName;
  dom.checkoutPayment.textContent = orderRecord.paymentMethod;
  dom.checkoutItemCount.textContent = `${orderRecord.itemCount} ${orderRecord.itemCount === 1 ? "item" : "items"}`;
  dom.checkoutTotal.textContent = formatPeso(orderRecord.totalAmount);

  dom.checkoutModal.classList.add("open");
  dom.checkoutModal.setAttribute("aria-hidden", "false");
  dom.continueShoppingBtn.focus();
}

function closeCheckoutModal(restoreFocus = true) {
  dom.checkoutModal.classList.remove("open");
  dom.checkoutModal.setAttribute("aria-hidden", "true");
  if (restoreFocus) restoreTriggerFocus();
}

function renderOrdersHistory() {
  updateOrdersBadge();

  if (state.orders.length === 0) {
    dom.ordersListContainer.innerHTML = `
      <div class="cart-empty">
        <p>You have no recent orders yet.</p>
      </div>
    `;
    return;
  }

  dom.ordersListContainer.innerHTML = state.orders
    .map((order) => {
      const itemsText = order.items
        .map((item) => `${escapeHtml(item.name)} × ${item.qty}`)
        .join(" • ");

      return `
        <article class="order-card">
          <div class="order-card-top">
            <span class="order-ref">${escapeHtml(order.ref)}</span>
            <span class="order-date">${escapeHtml(order.dateLabel)}</span>
          </div>
          <p class="order-meta">
            ${escapeHtml(order.customerName)} • ${escapeHtml(order.paymentMethod)} • ${escapeHtml(order.address)}
          </p>
          <p class="order-items-preview">${itemsText}</p>
          <div class="order-card-bottom">
            <span>${order.itemCount} ${order.itemCount === 1 ? "item" : "items"}</span>
            <span class="order-total-val">${formatPeso(order.totalAmount)}</span>
          </div>
        </article>
      `;
    })
    .join("");
}

function openOrdersModal(triggerEl = null) {
  captureTriggerFocus(triggerEl);
  renderOrdersHistory();
  dom.ordersModal.classList.add("open");
  dom.ordersModal.setAttribute("aria-hidden", "false");
  dom.closeOrdersBtn.focus();
}

function closeOrdersModal(restoreFocus = true) {
  dom.ordersModal.classList.remove("open");
  dom.ordersModal.setAttribute("aria-hidden", "true");
  if (restoreFocus) restoreTriggerFocus();
}

/* =========================================================================
   6. SHOPPING BAG (CART) STATE & DRAWER RENDERING
   ========================================================================= */
function saveCart() {
  localStorage.setItem("aura_cart", JSON.stringify(state.cart));
}

function addToCart(productId, quantity = 1) {
  const existing = state.cart.find((item) => item.id === productId);
  if (existing) {
    existing.qty += quantity;
  } else {
    state.cart.push({ id: productId, qty: quantity });
  }
  saveCart();
  renderCart();
  showToast("Added to your bag");
}

function updateCartQty(productId, delta) {
  const index = state.cart.findIndex((item) => item.id === productId);
  if (index === -1) return;

  state.cart[index].qty += delta;
  if (state.cart[index].qty <= 0) {
    state.cart.splice(index, 1);
  }
  saveCart();
  renderCart();
}

function removeCartItem(productId) {
  state.cart = state.cart.filter((item) => item.id !== productId);
  saveCart();
  renderCart();
}

function renderCart() {
  const totalCount = state.cart.reduce((sum, item) => sum + item.qty, 0);
  dom.cartBadge.textContent = totalCount;

  if (state.cart.length === 0) {
    dom.cartItemsContainer.innerHTML = `
      <div class="cart-empty">
        <p>Your shopping bag is currently empty.</p>
      </div>
    `;
    dom.cartSubtotal.textContent = formatPeso(0);
    return;
  }

  let subtotal = 0;

  dom.cartItemsContainer.innerHTML = state.cart
    .map((entry) => {
      const product = PRODUCTS.find((p) => p.id === entry.id);
      if (!product) return "";
      const lineTotal = product.price * entry.qty;
      subtotal += lineTotal;

      return `
        <div class="cart-item">
          <img
            src="${escapeHtml(product.image)}"
            alt="${escapeHtml(product.name)}"
            onerror="this.src='https://placehold.co/150x150/F2EEE8/2C2A29?text=Item'"
          />
          <div>
            <div class="cart-item-title">${escapeHtml(product.name)}</div>
            <div class="cart-item-price">${formatPeso(product.price)}</div>
            <div class="cart-item-controls">
              <div class="mini-qty">
                <button type="button" data-cart-minus="${product.id}" aria-label="Decrease quantity">−</button>
                <span>${entry.qty}</span>
                <button type="button" data-cart-plus="${product.id}" aria-label="Increase quantity">+</button>
              </div>
              <button type="button" class="remove-item-btn" data-cart-remove="${product.id}">Remove</button>
            </div>
          </div>
        </div>
      `;
    })
    .join("");

  dom.cartSubtotal.textContent = formatPeso(subtotal);
}

function toggleCartDrawer(isOpen, triggerEl = null, restoreFocus = true) {
  if (isOpen) {
    captureTriggerFocus(triggerEl);
  }

  dom.cartDrawer.classList.toggle("open", isOpen);
  dom.cartDrawerBackdrop.classList.toggle("open", isOpen);
  dom.cartDrawer.setAttribute("aria-hidden", String(!isOpen));

  if (isOpen) {
    dom.closeCartBtn.focus();
  } else if (restoreFocus) {
    restoreTriggerFocus();
  }
}

/* =========================================================================
   7. EVENT LISTENERS & INITIALIZATION
   ========================================================================= */
function initEvents() {
  // Header & Toolbar Category Switches
  dom.navLinks.forEach((btn) =>
    btn.addEventListener("click", () => setActiveCategory(btn.dataset.category))
  );

  dom.filterPills.forEach((pill) =>
    pill.addEventListener("click", () => setActiveCategory(pill.dataset.category))
  );

  dom.quickCatTriggers.forEach((el) => {
    el.addEventListener("click", () => {
      setActiveCategory(el.dataset.quickCat);
      document.getElementById("catalog").scrollIntoView({ behavior: "smooth" });
    });

    if (el.getAttribute("role") === "button") {
      el.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          el.click();
        }
      });
    }
  });

  // Saved, Orders & Account Triggers
  dom.openSavedBtn.addEventListener("click", () => {
    setActiveCategory("Saved");
    document.getElementById("catalog").scrollIntoView({ behavior: "smooth" });
  });

  dom.openOrdersBtn.addEventListener("click", (e) => openOrdersModal(e.currentTarget));
  dom.footerOrdersBtn.addEventListener("click", (e) => openOrdersModal(e.currentTarget));

  dom.openAccountBtn.addEventListener("click", (e) => {
    if (getCurrentUser()) {
      openProfileModal(e.currentTarget);
    } else {
      openAuthModal("login", e.currentTarget);
    }
  });

  // Password Show/Hide Toggle Buttons
  document.querySelectorAll(".toggle-password-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const targetId = btn.dataset.targetPassword;
      const input = document.getElementById(targetId);
      if (!input) return;

      const showing = input.type === "text";
      const baseLabel = targetId === "signupConfirmPassword" ? "confirm password" : "password";
      input.type = showing ? "password" : "text";
      btn.classList.toggle("is-visible", !showing);
      btn.setAttribute("aria-pressed", String(!showing));
      btn.setAttribute("aria-label", showing ? `Show ${baseLabel}` : `Hide ${baseLabel}`);
      btn.innerHTML = showing ? EYE_OPEN_SVG : EYE_CLOSED_SVG;
    });
  });

  // Restrict 6-char alphanumeric password inputs cleanly while typing
  [dom.loginPassword, dom.signupPassword, dom.signupConfirmPassword, dom.profilePassword].forEach((pwdInput) => {
    pwdInput.addEventListener("input", () => {
      const cleaned = pwdInput.value.replace(/[^A-Za-z0-9]/g, "").slice(0, PASSWORD_MAX_LEN);
      if (pwdInput.value !== cleaned) {
        pwdInput.value = cleaned;
      }
    });
  });

  // Auth Modal Tabs & Submissions
  dom.tabLoginBtn.addEventListener("click", () => switchAuthTab("login"));
  dom.tabSignupBtn.addEventListener("click", () => switchAuthTab("signup"));
  dom.closeAuthBtn.addEventListener("click", () => closeAuthModal(true));
  dom.authModal.addEventListener("click", (e) => {
    if (e.target === dom.authModal) closeAuthModal(true);
  });

  dom.loginForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const email = dom.loginEmail.value.trim().toLowerCase();
    const password = dom.loginPassword.value;

    if (!email || !password) {
      dom.loginErrorMessage.textContent = "Please enter your email address and password.";
      return;
    }

    if (!isValidMax6Alphanumeric(password)) {
      dom.loginErrorMessage.textContent = "Password must contain at most 6 letters or numbers.";
      return;
    }

    const match = state.users.find(
      (u) => u.email.toLowerCase() === email && u.password === password
    );

    if (!match) {
      dom.loginErrorMessage.textContent = "Invalid email or password. Try creating an account first.";
      return;
    }

    setCurrentUserEmail(match.email);
    dom.loginForm.reset();
    closeAuthModal(false);
    showToast(`Welcome back, ${match.firstName}`);
    openProfileModal(dom.openAccountBtn);
  });

  dom.signupForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const lastName = dom.signupLastName.value.trim();
    const firstName = dom.signupFirstName.value.trim();
    const mi = dom.signupMi.value.trim();
    const email = dom.signupEmail.value.trim().toLowerCase();
    const phone = dom.signupPhone.value.trim();
    const address = dom.signupAddress.value.trim();
    const password = dom.signupPassword.value;
    const confirmPassword = dom.signupConfirmPassword.value;

    if (!lastName || !firstName || !email || !phone || !address || !password || !confirmPassword) {
      dom.signupErrorMessage.textContent = "Please complete all required fields, including confirm password.";
      return;
    }

    if (!isValidMax6Alphanumeric(password)) {
      dom.signupErrorMessage.textContent = "Password must contain at most 6 letters or numbers.";
      return;
    }

    if (password !== confirmPassword) {
      dom.signupErrorMessage.textContent = "Password and confirm password do not match.";
      return;
    }

    const exists = state.users.some((u) => u.email.toLowerCase() === email);
    if (exists) {
      dom.signupErrorMessage.textContent = "An account with this email already exists. Please log in.";
      return;
    }

    const newUser = {
      lastName,
      firstName,
      mi,
      email,
      phone,
      address,
      password
    };

    state.users.push(newUser);
    saveUsers();
    setCurrentUserEmail(newUser.email);

    dom.signupForm.reset();
    closeAuthModal(false);
    showToast("Account created");
    openProfileModal(dom.openAccountBtn);
  });

  // Customer Profile Modal Controls
  dom.closeProfileBtn.addEventListener("click", () => closeProfileModal(true));
  dom.profileModal.addEventListener("click", (e) => {
    if (e.target === dom.profileModal) closeProfileModal(true);
  });

  dom.profileForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const user = getCurrentUser();
    if (!user) return;

    const lastName = dom.profileLastName.value.trim();
    const firstName = dom.profileFirstName.value.trim();
    const mi = dom.profileMi.value.trim();
    const phone = dom.profilePhone.value.trim();
    const address = dom.profileAddress.value.trim();
    const password = dom.profilePassword.value;

    if (!lastName || !firstName || !phone || !address || !password) {
      dom.profileErrorMessage.textContent = "Please fill in your name, contact number, address, and password.";
      return;
    }

    if (!isValidMax6Alphanumeric(password)) {
      dom.profileErrorMessage.textContent = "Password must contain at most 6 letters or numbers.";
      return;
    }

    user.lastName = lastName;
    user.firstName = firstName;
    user.mi = mi;
    user.phone = phone;
    user.address = address;
    user.password = password;

    saveUsers();
    updateAccountButton();
    dom.profileErrorMessage.textContent = "";
    showToast("Profile updated");
  });

  dom.logoutBtn.addEventListener("click", () => {
    setCurrentUserEmail("");
    closeProfileModal(false);
    showToast("Signed out");
    dom.openAccountBtn.focus();
  });

  // Live Search & Sorting
  dom.searchInput.addEventListener("input", (e) => {
    state.searchQuery = e.target.value;
    renderProducts();
  });

  dom.sortSelect.addEventListener("change", (e) => {
    state.sortBy = e.target.value;
    renderProducts();
  });

  // Delegated Product Grid Clicks (Reset, Wishlist, Quick View & Add to Bag)
  dom.productGrid.addEventListener("click", (e) => {
    const resetBtn = e.target.closest("#resetFiltersBtn");
    if (resetBtn) {
      resetAllFilters();
      return;
    }

    const saveBtn = e.target.closest("[data-save-id]");
    if (saveBtn) {
      e.stopPropagation();
      toggleSavedItem(saveBtn.dataset.saveId);
      return;
    }

    const addBtn = e.target.closest("[data-add-id]");
    if (addBtn) {
      e.stopPropagation();
      addToCart(addBtn.dataset.addId, 1);
      return;
    }

    const viewTrigger = e.target.closest("[data-view-id]");
    if (viewTrigger) {
      openProductModal(viewTrigger.dataset.viewId, viewTrigger);
    }
  });

  // Product Modal Controls
  dom.closeModalBtn.addEventListener("click", () => closeProductModal(true));
  dom.productModal.addEventListener("click", (e) => {
    if (e.target === dom.productModal) closeProductModal(true);
  });

  dom.modalQtyMinus.addEventListener("click", () => {
    if (state.modalQty > 1) {
      state.modalQty -= 1;
      dom.modalQtyValue.textContent = state.modalQty;
    }
  });

  dom.modalQtyPlus.addEventListener("click", () => {
    state.modalQty += 1;
    dom.modalQtyValue.textContent = state.modalQty;
  });

  dom.modalAddToCartBtn.addEventListener("click", () => {
    if (!state.activeModalProduct) return;
    addToCart(state.activeModalProduct.id, state.modalQty);
    closeProductModal(true);
  });

  dom.modalSaveBtn.addEventListener("click", () => {
    if (!state.activeModalProduct) return;
    toggleSavedItem(state.activeModalProduct.id);
  });

  // Checkout Delivery Form Controls
  dom.closeCheckoutFormBtn.addEventListener("click", () => closeCheckoutFormModal(true));
  dom.checkoutFormModal.addEventListener("click", (e) => {
    if (e.target === dom.checkoutFormModal) closeCheckoutFormModal(true);
  });

  dom.backToBagBtn.addEventListener("click", () => {
    closeCheckoutFormModal(false);
    toggleCartDrawer(true, dom.openCartBtn, true);
  });

  dom.deliveryForm.addEventListener("submit", (e) => {
    e.preventDefault();

    const customerName = dom.customerName.value.trim();
    const customerPhone = dom.customerPhone.value.trim();
    const customerAddress = dom.customerAddress.value.trim();
    const paymentMethod = dom.paymentMethod.value;

    if (!customerName || !customerPhone || !customerAddress) {
      dom.formErrorMessage.textContent = "Please fill in your name, contact number, and delivery address.";
      return;
    }

    if (state.cart.length === 0) {
      dom.formErrorMessage.textContent = "Your bag is empty.";
      return;
    }

    const orderItems = state.cart
      .map((entry) => {
        const product = PRODUCTS.find((p) => p.id === entry.id);
        return product ? { id: product.id, name: product.name, qty: entry.qty, price: product.price } : null;
      })
      .filter(Boolean);

    const itemCount = orderItems.reduce((sum, item) => sum + item.qty, 0);
    const totalAmount = orderItems.reduce((sum, item) => sum + item.price * item.qty, 0);
    const randomCode = Math.floor(1000 + Math.random() * 9000);
    const now = new Date();

    const orderRecord = {
      ref: `#AURA-${randomCode}`,
      dateLabel: now.toLocaleDateString("en-PH", {
        month: "short",
        day: "numeric",
        year: "numeric"
      }),
      customerName,
      customerPhone,
      address: customerAddress,
      paymentMethod,
      itemCount,
      totalAmount,
      items: orderItems
    };

    state.orders.unshift(orderRecord);
    saveOrders();
    updateOrdersBadge();

    state.cart = [];
    saveCart();
    renderCart();
    dom.deliveryForm.reset();

    closeCheckoutFormModal(false);
    openCheckoutModal(orderRecord);
  });

  // Checkout Confirmation Modal Controls
  dom.closeCheckoutBtn.addEventListener("click", () => closeCheckoutModal(true));
  dom.continueShoppingBtn.addEventListener("click", () => closeCheckoutModal(true));
  dom.checkoutModal.addEventListener("click", (e) => {
    if (e.target === dom.checkoutModal) closeCheckoutModal(true);
  });

  // Recent Orders Modal Controls
  dom.closeOrdersBtn.addEventListener("click", () => closeOrdersModal(true));
  dom.ordersModal.addEventListener("click", (e) => {
    if (e.target === dom.ordersModal) closeOrdersModal(true);
  });

  // Cart Drawer Controls
  dom.openCartBtn.addEventListener("click", (e) => toggleCartDrawer(true, e.currentTarget, true));
  dom.closeCartBtn.addEventListener("click", () => toggleCartDrawer(false, null, true));
  dom.cartDrawerBackdrop.addEventListener("click", () => toggleCartDrawer(false, null, true));

  dom.cartItemsContainer.addEventListener("click", (e) => {
    const minusId = e.target.dataset.cartMinus;
    const plusId = e.target.dataset.cartPlus;
    const removeId = e.target.dataset.cartRemove;

    if (minusId) updateCartQty(minusId, -1);
    if (plusId) updateCartQty(plusId, 1);
    if (removeId) removeCartItem(removeId);
  });

  dom.checkoutBtn.addEventListener("click", (e) => {
    if (state.cart.length === 0) {
      showToast("Your bag is empty");
      return;
    }
    toggleCartDrawer(false, e.currentTarget, false);
    openCheckoutFormModal(e.currentTarget);
  });

  // Close open overlays with Escape
  document.addEventListener("keydown", (e) => {
    if (e.key !== "Escape") return;
    if (dom.checkoutModal.classList.contains("open")) {
      closeCheckoutModal(true);
    } else if (dom.checkoutFormModal.classList.contains("open")) {
      closeCheckoutFormModal(true);
    } else if (dom.profileModal.classList.contains("open")) {
      closeProfileModal(true);
    } else if (dom.authModal.classList.contains("open")) {
      closeAuthModal(true);
    } else if (dom.ordersModal.classList.contains("open")) {
      closeOrdersModal(true);
    } else if (dom.productModal.classList.contains("open")) {
      closeProductModal(true);
    } else if (dom.cartDrawer.classList.contains("open")) {
      toggleCartDrawer(false, null, true);
    }
  });
}

// Initialize storefront on load
renderProducts();
renderCart();
updateOrdersBadge();
updateAccountButton();
initEvents();
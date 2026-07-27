(() => {
  "use strict";

  // EDITABLE MENU SETTINGS AND DATA
  const MENU_SETTINGS = Object.freeze({
    itemsPerPage: 6,
    enquiryEmail: "ombajin.ella@gmail.com",
    mapQuery: "Sagbayan, Bohol, Philippines",
    fallbackImage: "images/logo.png"
  });

  const MENU_CATEGORIES = Object.freeze([
    { id: "all", label: "All items" },
    { id: "coffee", label: "Coffee" },
    { id: "non-coffee", label: "Non-coffee" },
    { id: "pastry", label: "Pastries" },
    { id: "food", label: "Light meals" }
  ]);

  const MENU_ITEMS = Object.freeze([
    {
      "id": "espresso",
      "name": "Espresso",
      "category": "coffee",
      "price": 85,
      "description": "A concentrated single shot with a rich crema.",
      "image": "../images/menu/Espresso-Coffee.png",
      "label": "Bold",
      "serving": "Single shot",
      "ingredients": "Fresh espresso",
      "allergens": "None",
      "bestFor": "A quick coffee boost",
      "availability": "Available hot"
    },
    {
      "id": "americano",
      "name": "Café Americano",
      "category": "coffee",
      "price": 105,
      "description": "Espresso lengthened with hot water for a smooth, clean finish.",
      "image": "../images/menu/Americano-Coffee.png",
      "label": "Classic",
      "serving": "12 oz",
      "ingredients": "Espresso, hot water",
      "allergens": "None",
      "bestFor": "Slow sipping",
      "availability": "Available hot or iced"
    },
    {
      "id": "cappuccino",
      "name": "Cappuccino",
      "category": "coffee",
      "price": 145,
      "description": "Balanced espresso, steamed milk, and a soft layer of foam.",
     "label" : "Frothy",
    "image": "../images/menu/Cappuccino-Coffee.png",
    "serving": "12 oz",
    "ingredients": "Espresso, milk",
    "allergens": "Contains dairy",
    "bestFor": "Morning coffee",
    "availability": "Available hot"
  },
{
  "id": "cafe-latte",
  "name": "Café Latte",
  "category": "coffee",
  "price": 155,
  "description": "Mellow espresso blended with silky steamed milk.",
  "image": "../images/menu/cafe-latte.png",
  "label": "Smooth",
  "serving": "16 oz",
  "ingredients": "Espresso, milk",
  "allergens": "Contains dairy",
  "bestFor": "Any time of day",
  "availability": "Available hot or iced"
},
{
  "id": "spanish-latte",
  "name": "Spanish Latte",
  "category": "coffee",
  "price": 175,
  "description": "A sweet and creamy espresso drink inspired by a café favourite.",
  "image": "../images/menu/spanish-latte.png",
  "label": "Favourite",
  "serving": "16 oz",
  "ingredients": "Espresso, milk, sweetened milk",
  "allergens": "Contains dairy",
  "bestFor": "A sweeter coffee break",
  "availability": "Available hot or iced"
},
{
  "id": "caramel-macchiato",
  "name": "Caramel Macchiato",
  "category": "coffee",
  "price": 185,
  "description": "Vanilla milk, espresso, foam, and caramel drizzle.",
  "image": "../images/menu/caramel-macchiato.png",
  "label": "Sweet",
  "serving": "16 oz",
  "ingredients": "Espresso, milk, vanilla, caramel",
  "allergens": "Contains dairy",
  "bestFor": "Dessert-like coffee",
  "availability": "Available hot or iced"
},
{
  "id": "cafe-mocha",
  "name": "Café Mocha",
  "category": "coffee",
  "price": 180,
  "description": "Espresso and chocolate finished with steamed milk.",
  "image": "../images/menu/cafe-mocha.png",
  "label": "Chocolate",
  "serving": "16 oz",
  "ingredients": "Espresso, milk, cocoa",
  "allergens": "Contains dairy",
  "bestFor": "Chocolate lovers",
  "availability": "Available hot or iced"
},
{
  "id": "flat-white",
  "name": "Flat White",
  "category": "coffee",
  "price": 165,
  "description": "Double espresso with velvety microfoam and a stronger coffee character.",
  "image": "../images/menu/Flat White.png",
  "label": "Rich",
  "serving": "12 oz",
  "ingredients": "Double espresso, milk",
  "allergens": "Contains dairy",
  "bestFor": "A fuller latte",
  "availability": "Available hot"
},
{
  "id": "cold-brew",
  "name": "Cold Brew",
  "category": "coffee",
  "price": 160,
  "description": "Slow-steeped coffee served chilled for a smooth and refreshing taste.",
  "image": "../images/menu/Cold Brew.png",
  "label": "Refreshing",
  "serving": "16 oz",
  "ingredients": "Cold-brewed coffee, ice",
  "allergens": "None",
  "bestFor": "Warm afternoons",
  "availability": "Available iced"
},
{
  "id": "iced-vanilla-latte",
  "name": "Iced Vanilla Latte",
  "category": "coffee",
  "price": 175,
  "description": "Espresso, cold milk, and vanilla over ice.",
  "image": "../images/menu/Iced Vanilla Latte.png",
  "label": "Chilled",
  "serving": "16 oz",
  "ingredients": "Espresso, milk, vanilla, ice",
  "allergens": "Contains dairy",
  "bestFor": "An easy iced favourite",
  "availability": "Available iced"
},
{
  "id": "matcha-latte",
  "name": "Matcha Latte",
  "category": "non-coffee",
  "price": 170,
  "description": "Earthy green tea whisked with creamy milk.",
  "image": "../images/menu/Matcha Latte.png",
  "label": "Calm",
  "serving": "16 oz",
  "ingredients": "Matcha, milk",
  "allergens": "Contains dairy",
  "bestFor": "A gentle pick-me-up",
  "availability": "Available hot or iced"
},
{
  "id": "classic-chocolate",
  "name": "Classic Chocolate",
  "category": "non-coffee",
  "price": 155,
  "description": "Comforting cocoa blended with warm or chilled milk.",
  "image": "../images/menu/Classic Chocolate.png",
  "label": "Comforting",
  "serving": "16 oz",
  "ingredients": "Cocoa, milk",
  "allergens": "Contains dairy",
  "bestFor": "Chocolate cravings",
  "availability": "Available hot or iced"
},
{
  "id": "strawberry-cream",
  "name": "Strawberry Cream",
  "category": "non-coffee",
  "price": 175,
  "description": "A creamy strawberry drink with a bright fruit finish.",
  "image": "../images/menu/Strawberry Cream.png",
  "label": "Fruity",
  "serving": "16 oz",
  "ingredients": "Strawberry, milk, cream",
  "allergens": "Contains dairy",
  "bestFor": "A playful refreshment",
  "availability": "Available iced"
},
{
  "id": "mango-yogurt",
  "name": "Mango Yogurt Cooler",
  "category": "non-coffee",
  "price": 185,
  "description": "Ripe mango blended with yoghurt for a smooth tropical drink.",
  "image": "../images/menu/Mango Yogurt Cooler.png",
  "label": "Tropical",
  "serving": "16 oz",
  "ingredients": "Mango, yoghurt, ice",
  "allergens": "Contains dairy",
  "bestFor": "Hot afternoons",
  "availability": "Available iced"
},
{
  "id": "chai-latte",
  "name": "Chai Latte",
  "category": "non-coffee",
  "price": 165,
  "description": "Warm spiced tea softened with steamed milk.",
  "image": "../images/menu/Chai Latte.png",
  "label": "Spiced",
  "serving": "16 oz",
  "ingredients": "Black tea, spices, milk",
  "allergens": "Contains dairy",
  "bestFor": "A cosy break",
  "availability": "Available hot or iced"
},
{
  "id": "lemon-iced-tea",
  "name": "Lemon Iced Tea",
  "category": "non-coffee",
  "price": 125,
  "description": "Fresh, lightly sweetened tea with a citrus finish.",
  "image": "../images/menu/Lemon Iced Tea.png",
  "label": "Bright",
  "serving": "16 oz",
  "ingredients": "Tea, lemon, sugar, ice",
  "allergens": "None",
  "bestFor": "A light refresher",
  "availability": "Available iced"
},
{
  "id": "peach-iced-tea",
  "name": "Peach Iced Tea",
  "category": "non-coffee",
  "price": 135,
  "description": "Chilled tea with a fragrant peach flavour.",
  "image": "../images/menu/Peach Iced Tea.png",
  "label": "Light",
  "serving": "16 oz",
  "ingredients": "Tea, peach, sugar, ice",
  "allergens": "None",
  "bestFor": "Lunch pairings",
  "availability": "Available iced"
},
{
  "id": "butter-croissant",
  "name": "Butter Croissant",
  "category": "pastry",
  "price": 95,
  "description": "Flaky, buttery layers baked until golden.",
  "image": "../images/menu/Butter Croissant.png",
  "label": "Baked fresh",
  "serving": "1 piece",
  "ingredients": "Flour, butter, milk, egg",
  "allergens": "Gluten, dairy, egg",
  "bestFor": "Coffee pairing",
  "availability": "Available daily"
},
{
  "id": "chocolate-croissant",
  "name": "Chocolate Croissant",
  "category": "pastry",
  "price": 115,
  "description": "A crisp croissant wrapped around a rich chocolate centre.",
  "image": "../images/menu/Chocolate Croissant.png",
  "label": "Indulgent",
  "serving": "1 piece",
  "ingredients": "Flour, butter, chocolate, egg",
  "allergens": "Gluten, dairy, egg",
  "bestFor": "A sweet morning",
  "availability": "Available daily"
},
{
  "id": "cinnamon-roll",
  "name": "Cinnamon Roll",
  "category": "pastry",
  "price": 125,
  "description": "Soft spiral bread filled with cinnamon sugar and glaze.",
  "image": "../images/menu/Cinnamon Roll.png",
  "label": "Soft",
  "serving": "1 piece",
  "ingredients": "Flour, cinnamon, butter, sugar",
  "allergens": "Gluten, dairy, egg",
  "bestFor": "Afternoon snack",
  "availability": "Available daily"
},
{
  "id": "blueberry-muffin",
  "name": "Blueberry Muffin",
  "category": "pastry",
  "price": 105,
  "description": "Tender muffin filled with blueberries and a lightly crisp top.",
  "image": "../images/menu/Blueberry Muffin.png",
  "label": "Fruity",
  "serving": "1 piece",
  "ingredients": "Flour, blueberry, milk, egg",
  "allergens": "Gluten, dairy, egg",
  "bestFor": "Tea or coffee",
  "availability": "Available daily"
},
{
  "id": "banana-bread",
  "name": "Banana Bread",
  "category": "pastry",
  "price": 95,
  "description": "Moist banana loaf with a gentle caramel sweetness.",
  "image": "../images/menu/Banana Bread.png",
  "label": "Homestyle",
  "serving": "1 slice",
  "ingredients": "Banana, flour, butter, egg",
  "allergens": "Gluten, dairy, egg",
  "bestFor": "A simple snack",
  "availability": "Available daily"
},
{
  "id": "new-york-cheesecake",
  "name": "New York Cheesecake",
  "category": "pastry",
  "price": 175,
  "description": "Creamy cheesecake over a crisp biscuit base.",
  "image": "../images/menu/New York Cheesecake.png",
  "label": "Creamy",
  "serving": "1 slice",
  "ingredients": "Cream cheese, biscuit, egg",
  "allergens": "Gluten, dairy, egg",
  "bestFor": "Dessert time",
  "availability": "Available while stocks last"
},
{
  "id": "chocolate-cake",
  "name": "Chocolate Cake",
  "category": "pastry",
  "price": 165,
  "description": "Moist chocolate cake finished with a smooth cocoa frosting.",
  "image": "../images/menu/Chocolate Cake.png",
  "label": "Decadent",
  "serving": "1 slice",
  "ingredients": "Cocoa, flour, butter, egg",
  "allergens": "Gluten, dairy, egg",
  "bestFor": "Celebrations and treats",
  "availability": "Available while stocks last"
},
{
  "id": "ham-cheese-sandwich",
  "name": "Ham and Cheese Sandwich",
  "category": "food",
  "price": 185,
  "description": "Toasted bread filled with savoury ham and melted cheese.",
  "image": "../images/menu/Ham and Cheese Sandwich.png",
  "label": "Savoury",
  "serving": "1 serving",
  "ingredients": "Bread, ham, cheese, dressing",
  "allergens": "Gluten, dairy",
  "bestFor": "A quick meal",
  "availability": "Available all day"
},
{
  "id": "chicken-pesto-sandwich",
  "name": "Chicken Pesto Sandwich",
  "category": "food",
  "price": 215,
  "description": "Tender chicken, pesto, greens, and cheese in toasted bread.",
  "image": "../images/menu/Chicken Pesto Sandwich.png",
  "label": "Filling",
  "serving": "1 serving",
  "ingredients": "Bread, chicken, pesto, greens, cheese",
  "allergens": "Gluten, dairy, nuts",
  "bestFor": "Lunch or dinner",
  "availability": "Available all day"
},
{
  "id": "tuna-melt",
  "name": "Tuna Melt",
  "category": "food",
  "price": 205,
  "description": "Creamy tuna filling and melted cheese on toasted bread.",
  "image": "../images/menu/Tuna Melt.png",
  "label": "Classic",
  "serving": "1 serving",
  "ingredients": "Bread, tuna, mayonnaise, cheese",
  "allergens": "Gluten, dairy, egg, fish",
  "bestFor": "A satisfying lunch",
  "availability": "Available all day"
},
{
  "id": "club-sandwich",
  "name": "MEO Club Sandwich",
  "category": "food",
  "price": 245,
  "description": "Layered chicken, ham, egg, vegetables, and dressing with crisp bread.",
  "image": "../images/menu/MEO Club Sandwich.png",
  "label": "Signature",
  "serving": "1 serving",
  "ingredients": "Bread, chicken, ham, egg, vegetables",
  "allergens": "Gluten, egg",
  "bestFor": "Sharing or a full meal",
  "availability": "Available all day"
},
{
  "id": "chicken-pasta",
  "name": "Creamy Chicken Pasta",
  "category": "food",
  "price": 255,
  "description": "Tender pasta and chicken in a smooth cream sauce.",
  "image": "../images/menu/Creamy Chicken Pasta.png",
  "label": "Comfort food",
  "serving": "1 bowl",
  "ingredients": "Pasta, chicken, cream, herbs",
  "allergens": "Gluten, dairy",
  "bestFor": "A hearty café meal",
  "availability": "Available from 10 AM"
},
{
  "id": "breakfast-plate",
  "name": "MEO Breakfast Plate",
  "category": "food",
  "price": 275,
  "description": "Egg, toast, sausage, and a fresh side for a complete start.",
  "image": "../images/menu/MEO Breakfast Plate.png",
  "label": "Complete",
  "serving": "1 plate",
  "ingredients": "Egg, bread, sausage, vegetables",
  "allergens": "Gluten, egg",
  "bestFor": "A filling morning",
  "availability": "Available until 11 AM"
}
]);

const state = { activeCategory: "all", query: "", currentPage: 1, hasRendered: false };

function meo() { return window.MEO ?? null; }
function escapeHtml(value) { return meo()?.escapeHtml?.(value) ?? String(value); }
function formatPrice(price) {
  return new Intl.NumberFormat("en-PH", {
    style: "currency", currency: "PHP", minimumFractionDigits: 0, maximumFractionDigits: 0
  }).format(price);
}
function getCategoryLabel(id) { return MENU_CATEGORIES.find((item) => item.id === id)?.label ?? "Menu item"; }

function getFilteredItems() {
  const query = state.query.trim().toLocaleLowerCase();
  return MENU_ITEMS.filter((item) => {
    const categoryMatch = state.activeCategory === "all" || item.category === state.activeCategory;
    const haystack = [item.name, item.description, item.label, item.ingredients, item.bestFor, item.availability, getCategoryLabel(item.category)]
      .join(" ").toLocaleLowerCase();
    return categoryMatch && (!query || haystack.includes(query));
  });
}

function getPageDetails(items) {
  const totalPages = Math.max(1, Math.ceil(items.length / MENU_SETTINGS.itemsPerPage));
  state.currentPage = Math.min(Math.max(1, state.currentPage), totalPages);
  const startIndex = (state.currentPage - 1) * MENU_SETTINGS.itemsPerPage;
  const endIndex = Math.min(startIndex + MENU_SETTINGS.itemsPerPage, items.length);
  return { totalPages, startIndex, endIndex, pageItems: items.slice(startIndex, endIndex) };
}

function renderCategoryButtons() {
  return MENU_CATEGORIES.map(({ id, label }) => {
    const active = id === state.activeCategory;
    return `<button class="btn ${active ? "btn-primary" : "btn-outline-secondary"} rounded-pill flex-shrink-0"
                      type="button" data-menu-category="${escapeHtml(id)}" aria-pressed="${active}">${escapeHtml(label)}</button>`;
  }).join("");
}

function renderProductCard(item) {
  return `
      <div class="col" data-menu-item="${escapeHtml(item.id)}">
        <article class="card h-100 border-0 shadow-sm menu-product-card overflow-hidden">
          <figure class="ratio ratio-4x3 bg-body-secondary position-relative meo-image-shell menu-product-media mb-0">
            <img
              src="${escapeHtml(item.image)}"
              data-fallback-src="${escapeHtml(MENU_SETTINGS.fallbackImage)}"
              class="menu-product-image d-block"
              alt="${escapeHtml(item.name)}"
              loading="lazy"
              decoding="async"
            >
            <span class="badge rounded-pill bg-body text-body border position-absolute top-0 start-0 m-3 menu-product-badge">${escapeHtml(item.label)}</span>
          </figure>
          <div class="card-body d-flex flex-column p-3 p-sm-4">
            <div class="d-flex align-items-start justify-content-between gap-3 mb-2">
              <div>
                <p class="small fw-semibold text-uppercase text-body-secondary mb-1 menu-category-label">${escapeHtml(getCategoryLabel(item.category))}</p>
                <h3 class="h5 mb-0">${escapeHtml(item.name)}</h3>
              </div>
              <span class="fw-bold text-nowrap menu-price">${escapeHtml(formatPrice(item.price))}</span>
            </div>
            <p class="text-body-secondary small mb-3">${escapeHtml(item.description)}</p>
            <p class="small mb-4"><span class="fw-semibold">${escapeHtml(item.availability)}</span></p>
            <button class="btn btn-outline-secondary mt-auto align-self-start" type="button" data-menu-details="${escapeHtml(item.id)}">View details</button>
          </div>
        </article>
      </div>`;
}

function renderPagination(totalPages) {
  const pagination = document.querySelector("[data-menu-pagination]");
  if (!pagination) return;
  if (totalPages <= 1) { pagination.innerHTML = ""; pagination.hidden = true; return; }
  pagination.hidden = false;

  const pages = Array.from({ length: totalPages }, (_, index) => {
    const page = index + 1;
    return `<li class="page-item${page === state.currentPage ? " active" : ""}">
        <button class="page-link" type="button" data-menu-page="${page}" ${page === state.currentPage ? 'aria-current="page"' : ""}>${page}</button>
      </li>`;
  }).join("");

  pagination.innerHTML = `
      <li class="page-item${state.currentPage === 1 ? " disabled" : ""}">
        <button class="page-link" type="button" data-menu-page="${state.currentPage - 1}" ${state.currentPage === 1 ? "disabled" : ""}>Previous</button>
      </li>
      ${pages}
      <li class="page-item${state.currentPage === totalPages ? " disabled" : ""}">
        <button class="page-link" type="button" data-menu-page="${state.currentPage + 1}" ${state.currentPage === totalPages ? "disabled" : ""}>Next</button>
      </li>`;
}

function renderResults({ scroll = false } = {}) {
  const grid = document.querySelector("[data-menu-grid]");
  const count = document.querySelector("[data-menu-count]");
  const empty = document.querySelector("[data-menu-empty]");
  if (!grid || !count || !empty) return;

  const items = getFilteredItems();
  const page = getPageDetails(items);
  grid.innerHTML = page.pageItems.map(renderProductCard).join("");
  empty.hidden = items.length !== 0;
  count.textContent = items.length === 0
    ? "No matching items"
    : `Showing ${page.startIndex + 1}–${page.endIndex} of ${items.length} menu items`;
  renderPagination(page.totalPages);
  meo()?.prepareImages?.(grid);

  if (scroll) {
    const toolbar = document.querySelector("[data-menu-toolbar]");
    if (toolbar) meo()?.scrollToElement?.(toolbar, { updateHash: false });
  }
}

function openDetails(itemId) {
  const item = MENU_ITEMS.find(({ id }) => id === itemId);
  const modalElement = document.getElementById("menu-details-modal");
  if (!item || !modalElement) return;

  modalElement.querySelector("[data-modal-title]").textContent = item.name;
  modalElement.querySelector("[data-modal-category]").textContent = getCategoryLabel(item.category);
  modalElement.querySelector("[data-modal-price]").textContent = formatPrice(item.price);
  modalElement.querySelector("[data-modal-description]").textContent = item.description;
  modalElement.querySelector("[data-modal-serving]").textContent = item.serving;
  modalElement.querySelector("[data-modal-ingredients]").textContent = item.ingredients;
  modalElement.querySelector("[data-modal-allergens]").textContent = item.allergens;
  modalElement.querySelector("[data-modal-best-for]").textContent = item.bestFor;
  modalElement.querySelector("[data-modal-availability]").textContent = item.availability;

  const image = modalElement.querySelector("[data-modal-image]");
  image.src = item.image;
  image.alt = item.name;
  image.dataset.fallbackSrc = MENU_SETTINGS.fallbackImage;
  image.dataset.meoImageReady = "false";
  delete image.dataset.meoFallbackTried;
  meo()?.prepareImages?.(modalElement);

  const email = modalElement.querySelector("[data-modal-enquire]");
  email.href = `mailto:${MENU_SETTINGS.enquiryEmail}?subject=${encodeURIComponent(`MEO menu enquiry: ${item.name}`)}`;

  if (window.bootstrap?.Modal) {
    window.bootstrap.Modal.getOrCreateInstance(modalElement).show();
  } else {
    modalElement.classList.add("show");
    modalElement.style.display = "block";
    modalElement.removeAttribute("aria-hidden");
  }
}

function initialiseEvents(root) {
  root.addEventListener("click", (event) => {
    const category = event.target.closest("[data-menu-category]");
    const page = event.target.closest("[data-menu-page]");
    const details = event.target.closest("[data-menu-details]");
    const directions = event.target.closest("[data-menu-directions]");

    if (category) {
      state.activeCategory = category.dataset.menuCategory;
      state.currentPage = 1;
      root.querySelector("[data-menu-categories]").innerHTML = renderCategoryButtons();
      renderResults();
    } else if (page && !page.disabled) {
      state.currentPage = Number(page.dataset.menuPage);
      renderResults({ scroll: true });
    } else if (details) {
      openDetails(details.dataset.menuDetails);
    } else if (directions) {
      window.bootstrap?.Modal?.getInstance(document.getElementById("menu-details-modal"))?.hide();
    }
  });

  root.querySelector("[data-menu-search]")?.addEventListener("input", (event) => {
    state.query = event.currentTarget.value;
    state.currentPage = 1;
    renderResults();
  });
}

function renderMenu() {
  if (state.hasRendered) return;
  const root = document.getElementById("menu-root");
  if (!root) return;

  const directionsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(MENU_SETTINGS.mapQuery)}`;
  root.innerHTML = `
      <div class="menu-component">
        <section class="row align-items-end g-3 mb-4 mb-lg-5" aria-labelledby="menu-title">
          <div class="col-12 col-lg-7 menu-intro">
            <p class="small fw-semibold text-uppercase text-body-secondary mb-2 menu-eyebrow">MEO favourites</p>
            <h2 id="menu-title" class="display-6 fw-bold mb-3">Find your next café favourite</h2>
            <p class="lead text-body-secondary mb-0">Choose from handcrafted coffee, refreshing drinks, fresh pastries, and satisfying light meals.</p>
          </div>
          <div class="col-12 col-lg-5 text-lg-end"><span class="badge rounded-pill border bg-body text-body px-3 py-2">Prices in Philippine Peso</span></div>
        </section>

        <section class="menu-toolbar rounded-4 border bg-body p-3 p-lg-4 mb-4" data-menu-toolbar aria-label="Menu controls">
          <div class="row g-3 align-items-center">
            <div class="col-12 col-lg-5">
              <div class="input-group">
                <span class="input-group-text" aria-hidden="true">⌕</span>
                <input class="form-control" type="search" placeholder="Search drinks or food" aria-label="Search menu" data-menu-search>
              </div>
            </div>
            <div class="col-12 col-lg-7">
              <div class="d-flex gap-2 overflow-x-auto pb-1 menu-category-scroll" data-menu-categories>${renderCategoryButtons()}</div>
            </div>
          </div>
        </section>

        <div class="d-flex flex-column flex-sm-row justify-content-between align-items-sm-center gap-2 mb-3">
          <p class="small text-body-secondary mb-0" data-menu-count></p>
          <p class="small text-body-secondary mb-0">Six items are shown on each page.</p>
        </div>

        <div class="row row-cols-1 row-cols-sm-2 row-cols-xl-3 g-3 g-lg-4" data-menu-grid></div>
        <div class="alert alert-light border text-center mt-4" data-menu-empty hidden>No menu items match your search.</div>

        <nav class="mt-4 mt-lg-5" aria-label="Menu pages">
          <ul class="pagination justify-content-center flex-wrap gap-1 mb-0" data-menu-pagination></ul>
        </nav>

        <div class="modal fade" id="menu-details-modal" tabindex="-1" aria-labelledby="menu-modal-title" aria-hidden="true">
          <div class="modal-dialog modal-dialog-centered modal-lg modal-dialog-scrollable">
            <div class="modal-content overflow-hidden">
              <div class="modal-header">
                <div>
                  <p class="small text-uppercase text-body-secondary fw-semibold mb-1 menu-category-label" data-modal-category></p>
                  <h2 class="modal-title h4 mb-0" id="menu-modal-title" data-modal-title></h2>
                </div>
                <button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
              </div>
              <div class="modal-body p-0">
                <div class="row g-0">
                  <div class="col-12 col-md-5">
                    <div class="ratio ratio-4x3 h-100 meo-image-shell bg-body-secondary menu-modal-media">
                      <img class="menu-modal-image" data-modal-image src="" alt="">
                    </div>
                  </div>
                  <div class="col-12 col-md-7">
                    <div class="p-4">
                      <p class="h4 menu-price mb-3" data-modal-price></p>
                      <p class="text-body-secondary" data-modal-description></p>
                      <dl class="small mb-0 menu-details-list">
                        <div class="menu-detail-row">
                          <dt>Serving</dt>
                          <dd data-modal-serving></dd>
                        </div>
                        <div class="menu-detail-row">
                          <dt>Ingredients</dt>
                          <dd data-modal-ingredients></dd>
                        </div>
                        <div class="menu-detail-row">
                          <dt>Allergens</dt>
                          <dd data-modal-allergens></dd>
                        </div>
                        <div class="menu-detail-row">
                          <dt>Best for</dt>
                          <dd data-modal-best-for></dd>
                        </div>
                        <div class="menu-detail-row">
                          <dt>Availability</dt>
                          <dd data-modal-availability></dd>
                        </div>
                      </dl>
                    </div>
                  </div>
                </div>
              </div>
              <div class="modal-footer justify-content-between">
                <a class="btn btn-link text-body-secondary px-0" href="${escapeHtml(directionsUrl)}" target="_blank" rel="noopener noreferrer">Open directions</a>
                <div class="d-flex gap-2">
                  <a class="btn btn-outline-secondary" href="#contact" data-menu-directions data-bs-dismiss="modal">Visit MEO</a>
                  <a class="btn btn-primary" href="#" data-modal-enquire>Ask about this item</a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>`;

  state.hasRendered = true;
  initialiseEvents(root);
  renderResults();
  document.dispatchEvent(new CustomEvent("meo:component-ready", { detail: { component: "menu" } }));
}

if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", renderMenu, { once: true });
else renderMenu();
document.addEventListener("meo:ready", renderMenu, { once: true });
}) ();

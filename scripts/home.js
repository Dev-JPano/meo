(() => {
  "use strict";

  // EDITABLE HOME CONTENT
  const HOME_CARDS = Object.freeze([
    {
      icon: "☕",
      value: "30+",
      eyebrow: "Coffee and drinks",
      title: "Handcrafted choices",
      description: "Espresso favourites, creamy lattes, refreshing iced drinks, and non-coffee choices made for every mood.",
      linkLabel: "Browse the menu",
      href: "#menu"
    },
    {
      icon: "🥐",
      value: "Daily",
      eyebrow: "Fresh every day",
      title: "Pastries and light bites",
      description: "Enjoy croissants, cakes, sandwiches, and other satisfying pairings prepared to complement your drink.",
      linkLabel: "See food choices",
      href: "#menu"
    },
    {
      icon: "⌂",
      value: "7 AM–9 PM",
      eyebrow: "A place to pause",
      title: "Comfortable café hours",
      description: "Visit MEO for a quiet morning, an afternoon catch-up, or a relaxed evening with friends and family.",
      linkLabel: "View our location",
      href: "#contact"
    }
  ]);

  const HOME_SLIDES = Object.freeze([
    {
      imageKey: "coffee",
      alt: "A cup of freshly prepared coffee on a café table",
      title: "Coffee made with care",
      description: "Classic favourites and MEO signature drinks for every kind of coffee break."
    },
    {
      imageKey: "pastry",
      alt: "Fresh pastries displayed for café customers",
      title: "A little something on the side",
      description: "Pair your drink with a fresh pastry, cake, or light bite."
    },
    {
      imageKey: "interior",
      alt: "Warm and comfortable café interior",
      title: "Stay for the atmosphere",
      description: "A welcoming space for conversations, quiet moments, and simple celebrations."
    }
  ]);

  const FALLBACK_IMAGES = Object.freeze({
    hero: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=1600&q=85",
    coffee: "https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=1600&q=85",
    pastry: "https://images.unsplash.com/photo-1555507036-ab1f4038808a?auto=format&fit=crop&w=1600&q=85",
    interior: "https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=1600&q=85"
  });

  let hasRendered = false;

  function meo() { return window.MEO ?? null; }
  function escapeHtml(value) { return meo()?.escapeHtml?.(value) ?? String(value); }
  function getGreeting() { return meo()?.getGreeting?.() ?? "Greetings"; }
  function getImages() { return { ...FALLBACK_IMAGES, ...(meo()?.config?.imageSources ?? {}) }; }
  function getFormattedDate(date = new Date()) {
    return new Intl.DateTimeFormat("en-PH", { weekday: "long", month: "long", day: "numeric" }).format(date);
  }

  function renderCards() {
    return HOME_CARDS.map(({ icon, value, eyebrow, title, description, linkLabel, href }) => `
      <div class="col">
        <article class="card h-100 border-0 shadow-sm home-info-card">
          <div class="card-body d-flex flex-column p-4">
            <div class="d-flex align-items-center justify-content-between gap-3 mb-4">
              <span class="home-card-icon" aria-hidden="true">${escapeHtml(icon)}</span>
              <span class="home-card-value rounded-pill border px-3 py-2 fw-bold text-nowrap">${escapeHtml(value)}</span>
            </div>
            <p class="small fw-semibold text-uppercase text-body-secondary mb-2 home-eyebrow">${escapeHtml(eyebrow)}</p>
            <h3 class="h4 mb-3">${escapeHtml(title)}</h3>
            <p class="text-body-secondary mb-4">${escapeHtml(description)}</p>
            <a class="link-body-emphasis fw-semibold text-decoration-none mt-auto stretched-link" href="${escapeHtml(href)}">
              ${escapeHtml(linkLabel)} <span aria-hidden="true">→</span>
            </a>
          </div>
        </article>
      </div>`).join("");
  }

  function renderSlides(images) {
    const indicators = HOME_SLIDES.map((_, index) => `
      <button type="button" data-bs-target="#meo-home-carousel" data-bs-slide-to="${index}"
              class="${index === 0 ? "active" : ""}" ${index === 0 ? 'aria-current="true"' : ""}
              aria-label="Show slide ${index + 1}"></button>`).join("");

    const items = HOME_SLIDES.map(({ imageKey, alt, title, description }, index) => `
      <div class="carousel-item meo-image-shell${index === 0 ? " active" : ""}">
        <img src="${escapeHtml(images[imageKey] ?? FALLBACK_IMAGES[imageKey])}"
             class="d-block w-100 home-carousel-image" alt="${escapeHtml(alt)}"
             ${index === 0 ? 'fetchpriority="high"' : 'loading="lazy"'}>
        <div class="carousel-caption text-start rounded-4 p-3 p-md-4">
          <h3 class="h5 mb-1">${escapeHtml(title)}</h3>
          <p class="small mb-0 d-none d-sm-block">${escapeHtml(description)}</p>
        </div>
      </div>`).join("");

    return `
      <div id="meo-home-carousel" class="carousel slide home-carousel shadow-sm"
           data-bs-ride="carousel" data-bs-interval="5500" data-bs-touch="true">
        <div class="carousel-indicators">${indicators}</div>
        <div class="carousel-inner rounded-4">${items}</div>
        <button class="carousel-control-prev" type="button" data-bs-target="#meo-home-carousel" data-bs-slide="prev">
          <span class="carousel-control-prev-icon" aria-hidden="true"></span><span class="visually-hidden">Previous slide</span>
        </button>
        <button class="carousel-control-next" type="button" data-bs-target="#meo-home-carousel" data-bs-slide="next">
          <span class="carousel-control-next-icon" aria-hidden="true"></span><span class="visually-hidden">Next slide</span>
        </button>
      </div>`;
  }

  function renderHome() {
    if (hasRendered) return;
    const root = document.getElementById("home-root");
    if (!root) return;
    const images = getImages();

    root.innerHTML = `
      <div class="home-component">
        <section class="row align-items-center g-4 g-lg-5 pb-5" aria-labelledby="home-title">
          <div class="col-12 col-lg-6 order-2 order-lg-1">
            <p class="d-inline-flex align-items-center gap-2 small fw-semibold text-body-secondary mb-3">
              <span class="home-status-dot" aria-hidden="true"></span><span>${escapeHtml(getFormattedDate())}</span>
            </p>
            <h1 id="home-title" class="display-4 fw-bold lh-sm mb-3">
              <span data-meo-greeting>${escapeHtml(getGreeting())}</span>,<br>welcome to <span class="home-accent-text">MEO</span>.
            </h1>
            <p class="lead text-body-secondary mb-4 home-intro">
              Discover handcrafted coffee, fresh pastries, and a comfortable place where every visit feels like a welcome pause from the rush.
            </p>
            <div class="d-grid d-sm-flex gap-2 gap-sm-3 mb-4">
              <a class="btn btn-primary btn-lg px-4" href="#menu">Explore our menu</a>
              <a class="btn btn-outline-secondary btn-lg px-4" href="#contact">Find MEO</a>
            </div>
            <div class="d-flex flex-wrap gap-2" aria-label="MEO highlights">
              <span class="badge rounded-pill border bg-body text-body-secondary px-3 py-2">Freshly prepared</span>
              <span class="badge rounded-pill border bg-body text-body-secondary px-3 py-2">Comfortable space</span>
              <span class="badge rounded-pill border bg-body text-body-secondary px-3 py-2">Made for everyone</span>
            </div>
          </div>

          <div class="col-12 col-lg-6 order-1 order-lg-2">
            <figure class="home-hero-media meo-image-shell rounded-4 overflow-hidden shadow-sm mb-0 position-relative">
              <img src="${escapeHtml(images.hero)}" class="w-100 h-100 home-hero-image"
                   alt="Fresh coffee being prepared at MEO Café" fetchpriority="high">
              <figcaption class="position-absolute bottom-0 start-0 end-0 p-3 p-md-4 home-image-caption">
                <span class="badge rounded-pill text-bg-light mb-2">MEO Café</span>
                <p class="text-white fw-semibold mb-0">Coffee, comfort, and community.</p>
              </figcaption>
            </figure>
          </div>
        </section>

        <section class="pb-5" aria-labelledby="home-highlights-title">
          <div class="row align-items-end g-3 mb-4">
            <div class="col-12 col-lg-7">
              <p class="small fw-semibold text-uppercase text-body-secondary mb-2 home-eyebrow">At a glance</p>
              <h2 id="home-highlights-title" class="h1 mb-0">Something for every visit</h2>
            </div>
            <div class="col-12 col-lg-5"><p class="text-body-secondary mb-0">Start the day with coffee, enjoy a fresh bite, or settle into a calm corner with people who matter.</p></div>
          </div>
          <div class="row row-cols-1 row-cols-md-3 g-3 g-lg-4">${renderCards()}</div>
        </section>

        <section aria-labelledby="home-gallery-title">
          <div class="row align-items-end g-3 mb-4">
            <div class="col-12 col-lg-7">
              <p class="small fw-semibold text-uppercase text-body-secondary mb-2 home-eyebrow">Inside MEO</p>
              <h2 id="home-gallery-title" class="h1 mb-0">A glimpse of what awaits</h2>
            </div>
            <div class="col-12 col-lg-5"><p class="text-body-secondary mb-0">From carefully prepared drinks to a warm café atmosphere, MEO is ready for your next visit.</p></div>
          </div>
          ${renderSlides(images)}
        </section>
      </div>`;

    hasRendered = true;
    meo()?.prepareImages?.(root);
    if (window.bootstrap?.Carousel) {
      window.bootstrap.Carousel.getOrCreateInstance(document.getElementById("meo-home-carousel"));
    }
    document.dispatchEvent(new CustomEvent("meo:component-ready", { detail: { component: "home" } }));
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", renderHome, { once: true });
  else renderHome();
  document.addEventListener("meo:ready", renderHome, { once: true });
})();

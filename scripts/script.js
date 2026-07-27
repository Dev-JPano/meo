(() => {
  "use strict";

  // EDITABLE MAIN WEBSITE SETTINGS
  const CONFIG = Object.freeze({
    brand: {
      name: "MEO",
      fullName: "MEO Café",
      tagline: "Coffee, comfort, and community",
      footerMessage: "Made for Every Occasion",
      logo: "images/logo.png",
      logoMark: "images/logo-mark.png"
    },
    navigation: [
      { label: "Home", href: "#home", section: "home" },
      { label: "Menu", href: "#menu", section: "menu" },
      { label: "About", href: "#about", section: "about" },
      { label: "Contact", href: "#contact", section: "contact" }
    ],
    imageSources: {
      hero: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=1600&q=85",
      coffee: "https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=1600&q=85",
      pastry: "https://images.unsplash.com/photo-1555507036-ab1f4038808a?auto=format&fit=crop&w=1600&q=85",
      interior: "https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=1600&q=85"
    }
  });

  const STORAGE_KEYS = Object.freeze({ theme: "meo-theme" });
  const VALID_THEMES = Object.freeze(["auto", "light", "dark"]);

  const state = {
    themePreference: "auto",
    activeSection: "home",
    greetingTimer: null,
    scrollFrame: null,
    manualSection: "",
    manualSectionTimer: null,
    imageObserver: null
  };

  function escapeHtml(value) {
    return String(value)
      .replaceAll("&", "&amp;")
      .replaceAll("<", "&lt;")
      .replaceAll(">", "&gt;")
      .replaceAll('"', "&quot;")
      .replaceAll("'", "&#039;");
  }

  function readStorage(key) {
    try {
      return window.localStorage.getItem(key);
    } catch {
      return null;
    }
  }

  function writeStorage(key, value) {
    try {
      window.localStorage.setItem(key, value);
    } catch {
      // The setting still applies during the current visit.
    }
  }

  function getStoredTheme() {
    const saved = readStorage(STORAGE_KEYS.theme);
    return VALID_THEMES.includes(saved) ? saved : "auto";
  }

  function resolveTheme(preference = state.themePreference) {
    if (preference === "auto") {
      return window.matchMedia("(prefers-color-scheme: dark)").matches
        ? "dark"
        : "light";
    }
    return preference;
  }

  function applyTheme(preference, { save = true } = {}) {
    const next = VALID_THEMES.includes(preference) ? preference : "auto";
    const resolved = resolveTheme(next);

    state.themePreference = next;
    document.documentElement.setAttribute("data-bs-theme", resolved);
    document.documentElement.dataset.themePreference = next;
    document
      .querySelector('meta[name="theme-color"]')
      ?.setAttribute("content", resolved === "dark" ? "#171412" : "#f8f9fa");

    if (save) writeStorage(STORAGE_KEYS.theme, next);

    const select = document.querySelector("[data-theme-select]");
    if (select) select.value = next;

    document.dispatchEvent(
      new CustomEvent("meo:themechange", {
        detail: { preference: next, resolvedTheme: resolved }
      })
    );
  }

  function getGreeting(date = new Date()) {
    const hour = date.getHours();
    if (hour >= 5 && hour < 12) return "Good morning";
    if (hour === 12) return "Good noon";
    if (hour >= 13 && hour < 18) return "Good afternoon";
    if (hour >= 18 && hour < 22) return "Good evening";
    return "Good night";
  }

  function updateGreetingElements(date = new Date()) {
    const greeting = getGreeting(date);
    document.querySelectorAll("[data-meo-greeting]").forEach((element) => {
      element.textContent = greeting;
    });
    return greeting;
  }

  function renderHeader() {
    const header = document.getElementById("site-header");
    if (!header) return;

    const links = CONFIG.navigation.map(({ label, href, section }, index) => `
      <li class="nav-item">
        <a class="nav-link${index === 0 ? " active" : ""}"
           href="${escapeHtml(href)}"
           data-nav-section="${escapeHtml(section)}"
           ${index === 0 ? 'aria-current="page"' : ""}>
          ${escapeHtml(label)}
        </a>
      </li>`).join("");

    header.innerHTML = `
      <nav class="navbar navbar-expand-lg sticky-top border-bottom bg-body navbar-shell" aria-label="Main navigation">
        <div class="container">
          <a class="navbar-brand d-flex align-items-center gap-2 fw-bold" href="#home" data-nav-section="home" aria-label="MEO home">
            <img class="brand-logo" src="${escapeHtml(CONFIG.brand.logoMark)}" alt="" width="44" height="44">
            <span>${escapeHtml(CONFIG.brand.name)}</span>
          </a>

          <div class="d-flex align-items-center gap-2 order-lg-3">
            <label class="visually-hidden" for="theme-select">Colour mode</label>
            <select class="form-select form-select-sm theme-select" id="theme-select" data-theme-select aria-label="Choose colour mode">
              <option value="auto">Auto</option>
              <option value="light">Light</option>
              <option value="dark">Dark</option>
            </select>

            <button class="navbar-toggler p-2" type="button"
                    data-bs-toggle="collapse" data-bs-target="#main-navigation"
                    aria-controls="main-navigation" aria-expanded="false"
                    aria-label="Toggle navigation" data-navigation-toggle>
              <span class="navbar-toggler-icon"></span>
            </button>
          </div>

          <div class="collapse navbar-collapse order-lg-2" id="main-navigation">
            <ul class="navbar-nav ms-auto me-lg-3 mb-2 mb-lg-0">${links}</ul>
          </div>
        </div>
      </nav>`;
  }

  function renderFooter() {
    const footer = document.getElementById("site-footer");
    if (!footer) return;

    footer.innerHTML = `
      <div class="border-top bg-body">
        <div class="container py-4">
          <div class="footer-grid align-items-center gap-3">
            <div class="text-center text-md-start">
              <a class="d-inline-flex align-items-center gap-2 text-decoration-none text-body fw-semibold" href="#home" data-nav-section="home">
                <img class="footer-logo" src="${escapeHtml(CONFIG.brand.logoMark)}" alt="" width="36" height="36">
                <span>${escapeHtml(CONFIG.brand.fullName)}</span>
              </a>
              <p class="small text-body-secondary mb-0 mt-1">${escapeHtml(CONFIG.brand.footerMessage)}</p>
            </div>

            <div class="network-status justify-self-center" role="status" aria-live="polite" data-network-status>
              <span class="network-dot" aria-hidden="true"></span>
              <span data-network-label>Checking connection…</span>
            </div>

            <p class="small text-body-secondary mb-0 text-center text-md-end">
              &copy; <span data-current-year></span> ${escapeHtml(CONFIG.brand.name)}. All rights reserved.
            </p>
          </div>
        </div>
      </div>`;

    footer.querySelector("[data-current-year]").textContent = new Date().getFullYear();
    prepareImages(footer);
    updateNetworkStatus();
  }

  function updateNetworkStatus() {
    const status = document.querySelector("[data-network-status]");
    const label = document.querySelector("[data-network-label]");
    if (!status || !label) return;

    const online = navigator.onLine;
    status.classList.toggle("is-online", online);
    status.classList.toggle("is-offline", !online);
    label.textContent = online ? "Online" : "Offline";
    status.title = online
      ? "Internet connection is available"
      : "Internet connection is unavailable";
  }

  function setActiveNavigation(sectionName) {
    if (!sectionName) return;
    state.activeSection = sectionName;

    document.querySelectorAll("[data-nav-section]").forEach((link) => {
      const isActive = link.dataset.navSection === sectionName;
      link.classList.toggle("active", isActive);
      if (isActive) link.setAttribute("aria-current", "page");
      else link.removeAttribute("aria-current");
    });
  }

  function getHeaderHeight() {
    return document.getElementById("site-header")?.offsetHeight ?? 0;
  }

  function scrollToElement(target, { updateHash = true, behavior = "smooth" } = {}) {
    const element = typeof target === "string" ? document.querySelector(target) : target;
    if (!element) return;

    const top = Math.max(0, element.getBoundingClientRect().top + window.scrollY - getHeaderHeight());
    window.scrollTo({ top, behavior });

    if (updateHash && element.id) {
      try {
        history.pushState(null, "", `#${element.id}`);
      } catch {
        window.location.hash = element.id;
      }
    }
  }

  function getSections() {
    return CONFIG.navigation.map(({ section }) => document.getElementById(section)).filter(Boolean);
  }

  function updateActiveSectionFromScroll() {
    state.scrollFrame = null;
    if (state.manualSection) {
      setActiveNavigation(state.manualSection);
      return;
    }

    const sections = getSections();
    if (!sections.length) return;

    const marker = window.scrollY + getHeaderHeight() + 32;
    const atBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4;
    let active = sections[0].id;

    if (atBottom) active = sections.at(-1).id;
    else {
      sections.forEach((section) => {
        if (section.offsetTop <= marker) active = section.id;
      });
    }
    setActiveNavigation(active);
  }

  function requestActiveSectionUpdate() {
    if (state.scrollFrame !== null) return;
    state.scrollFrame = requestAnimationFrame(updateActiveSectionFromScroll);
  }

  function closeMobileNavigation() {
    const navigation = document.getElementById("main-navigation");
    const toggler = document.querySelector("[data-navigation-toggle]");
    if (!navigation?.classList.contains("show")) return;

    if (window.bootstrap?.Collapse) {
      window.bootstrap.Collapse.getOrCreateInstance(navigation, { toggle: false }).hide();
    } else {
      navigation.classList.remove("show");
      toggler?.setAttribute("aria-expanded", "false");
    }
  }

  function initialiseNavigation() {
    const navigation = document.getElementById("main-navigation");
    const toggler = document.querySelector("[data-navigation-toggle]");

    if (navigation && window.bootstrap?.Collapse) {
      window.bootstrap.Collapse.getOrCreateInstance(navigation, { toggle: false });
    } else if (navigation && toggler) {
      toggler.addEventListener("click", () => {
        const expanded = navigation.classList.toggle("show");
        toggler.setAttribute("aria-expanded", String(expanded));
      });
    }

    document.addEventListener("click", (event) => {
      const link = event.target.closest('a[href^="#"]');
      if (!link) return;
      const selector = link.getAttribute("href");
      if (!selector || selector === "#") return;
      const target = document.querySelector(selector);
      if (!target) return;

      event.preventDefault();
      const sectionName = target.id;
      state.manualSection = sectionName;
      setActiveNavigation(sectionName);
      scrollToElement(target);
      closeMobileNavigation();

      clearTimeout(state.manualSectionTimer);
      state.manualSectionTimer = window.setTimeout(() => {
        state.manualSection = "";
        requestActiveSectionUpdate();
      }, 700);
    });

    window.addEventListener("scroll", requestActiveSectionUpdate, { passive: true });
    window.addEventListener("resize", requestActiveSectionUpdate);
  }

  function prepareSingleImage(image) {
    if (!(image instanceof HTMLImageElement) || image.dataset.meoImageReady === "true") return;
    image.dataset.meoImageReady = "true";

    const shell = image.closest(".meo-image-shell");
    if (!shell) return;

    let loader = shell.querySelector(":scope > .meo-image-loader");
    if (!loader) {
      loader = document.createElement("span");
      loader.className = "meo-image-loader";
      loader.setAttribute("aria-hidden", "true");
      loader.innerHTML = '<span class="spinner-border" role="presentation"></span>';
      shell.append(loader);
    }

    const markLoaded = () => {
      shell.classList.remove("is-loading", "is-error");
      shell.classList.add("is-loaded");
    };

    const markError = () => {
      const fallbackSource = image.dataset.fallbackSrc;
      if (fallbackSource && image.dataset.meoFallbackTried !== "true") {
        image.dataset.meoFallbackTried = "true";
        shell.classList.remove("is-loaded", "is-error");
        shell.classList.add("is-loading");
        image.addEventListener("load", markLoaded, { once: true });
        image.addEventListener("error", markError, { once: true });
        image.src = fallbackSource;
        return;
      }

      shell.classList.remove("is-loading", "is-loaded");
      shell.classList.add("is-error");
      loader.innerHTML = '<span class="small fw-semibold">Image unavailable</span>';
    };

    shell.classList.remove("is-loaded", "is-error");
    shell.classList.add("is-loading");
    if (image.complete) {
      if (image.naturalWidth > 0) markLoaded();
      else markError();
    } else {
      image.addEventListener("load", markLoaded, { once: true });
      image.addEventListener("error", markError, { once: true });
    }
  }

  function prepareImages(root = document) {
    root.querySelectorAll?.("img").forEach(prepareSingleImage);
  }

  function observeImages() {
    if (!("MutationObserver" in window)) return;
    state.imageObserver = new MutationObserver((records) => {
      records.forEach((record) => {
        record.addedNodes.forEach((node) => {
          if (!(node instanceof Element)) return;
          if (node.matches("img")) prepareSingleImage(node);
          prepareImages(node);
        });
      });
    });
    state.imageObserver.observe(document.body, { childList: true, subtree: true });
  }

  function initialiseTheme() {
    state.themePreference = getStoredTheme();
    applyTheme(state.themePreference, { save: false });

    document.querySelector("[data-theme-select]")?.addEventListener("change", (event) => {
      applyTheme(event.currentTarget.value);
    });

    window.matchMedia("(prefers-color-scheme: dark)").addEventListener?.("change", () => {
      if (state.themePreference === "auto") applyTheme("auto", { save: false });
    });
  }

  function initialise() {
    renderHeader();
    renderFooter();
    initialiseTheme();
    initialiseNavigation();
    observeImages();
    prepareImages(document);
    updateGreetingElements();
    state.greetingTimer = window.setInterval(updateGreetingElements, 60_000);

    window.addEventListener("online", updateNetworkStatus);
    window.addEventListener("offline", updateNetworkStatus);

    document.addEventListener("meo:component-ready", () => {
      prepareImages(document);
      requestActiveSectionUpdate();
    });

    window.MEO = Object.freeze({
      config: CONFIG,
      escapeHtml,
      getGreeting,
      updateGreetingElements,
      applyTheme,
      prepareImages,
      scrollToElement,
      setActiveNavigation
    });

    document.dispatchEvent(new CustomEvent("meo:ready"));
    requestActiveSectionUpdate();

    if (window.location.hash) {
      window.setTimeout(() => {
        const target = document.querySelector(window.location.hash);
        if (target) scrollToElement(target, { updateHash: false, behavior: "auto" });
      }, 80);
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initialise, { once: true });
  } else {
    initialise();
  }
})();

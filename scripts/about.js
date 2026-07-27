(() => {
  "use strict";

  // EDITABLE ABOUT CONTENT
  const ABOUT_VALUES = Object.freeze([
    { icon: "✦", title: "Made with care", description: "From every drink to every small detail in the space, MEO chooses quality, comfort, and thoughtful preparation." },
    { icon: "○", title: "Everyone is welcome", description: "MEO is designed to feel easy and familiar, whether you are meeting friends, working quietly, or simply taking a break." },
    { icon: "☕", title: "Ordinary moments matter", description: "We believe a good cup, a warm pastry, and a calm place can turn an ordinary part of the day into something memorable." }
  ]);

  const ABOUT_FACTS = Object.freeze([
    { value: "2026", label: "MEO began" },
    { value: "30+", label: "Menu favourites" },
    { value: "7 days", label: "Open each week" },
    { value: "1 goal", label: "Make every visit feel good" }
  ]);

  const ABOUT_MILESTONES = Object.freeze([
    { step: "01", title: "A simple idea", description: "Create a café where good coffee and a comfortable atmosphere belong together." },
    { step: "02", title: "A menu for every mood", description: "Build a balanced selection of coffee, non-coffee drinks, pastries, and light meals." },
    { step: "03", title: "A place to return to", description: "Grow MEO into a familiar neighbourhood space for conversations, study sessions, and quiet pauses." }
  ]);

  const ABOUT_IMAGES = Object.freeze({
    story: "https://images.unsplash.com/photo-1445116572660-236099ec97a0?auto=format&fit=crop&w=1400&q=85",
    detail: "https://images.unsplash.com/photo-1511081692775-05d0f180a065?auto=format&fit=crop&w=1200&q=85"
  });

  let hasRendered = false;
  function meo() { return window.MEO ?? null; }
  function escapeHtml(value) { return meo()?.escapeHtml?.(value) ?? String(value); }

  function renderFacts() {
    return ABOUT_FACTS.map(({ value, label }) => `<div class="col"><div class="h-100 rounded-4 border bg-body p-3 p-sm-4 text-center about-fact-card"><p class="h3 fw-bold mb-1 about-accent-text">${escapeHtml(value)}</p><p class="small text-body-secondary mb-0">${escapeHtml(label)}</p></div></div>`).join("");
  }
  function renderValues() {
    return ABOUT_VALUES.map(({ icon, title, description }) => `<div class="col"><article class="card h-100 border-0 shadow-sm about-value-card"><div class="card-body p-4"><span class="about-value-icon d-inline-flex align-items-center justify-content-center rounded-circle mb-4" aria-hidden="true">${escapeHtml(icon)}</span><h3 class="h4 mb-3">${escapeHtml(title)}</h3><p class="text-body-secondary mb-0">${escapeHtml(description)}</p></div></article></div>`).join("");
  }
  function renderMilestones() {
    return ABOUT_MILESTONES.map(({ step, title, description }) => `<div class="d-flex gap-3 gap-sm-4 position-relative about-milestone"><div class="flex-shrink-0"><span class="about-step-badge d-inline-flex align-items-center justify-content-center rounded-circle fw-bold">${escapeHtml(step)}</span></div><div class="pb-4"><h3 class="h5 mb-2">${escapeHtml(title)}</h3><p class="text-body-secondary mb-0">${escapeHtml(description)}</p></div></div>`).join("");
  }

  function renderAbout() {
    if (hasRendered) return;
    const root = document.getElementById("about-root");
    if (!root) return;

    root.innerHTML = `
      <div class="about-component">
        <section class="row align-items-center g-4 g-lg-5 pb-5" aria-labelledby="about-title">
          <div class="col-12 col-lg-6">
            <figure class="about-story-media meo-image-shell rounded-4 overflow-hidden shadow-sm mb-0 position-relative">
              <img src="${escapeHtml(ABOUT_IMAGES.story)}" class="about-story-image" alt="A warm café interior with tables and natural light" loading="lazy">
              <figcaption class="position-absolute bottom-0 start-0 m-3 m-sm-4"><span class="badge rounded-pill text-bg-light border px-3 py-2">Made for Every Occasion</span></figcaption>
            </figure>
          </div>
          <div class="col-12 col-lg-6">
            <p class="small fw-semibold text-uppercase text-body-secondary mb-2 about-eyebrow">Our story</p>
            <h2 id="about-title" class="display-6 fw-bold mb-3">More than a stop for coffee</h2>
            <p class="lead text-body-secondary mb-3">MEO stands for <strong class="text-body">Made for Every Occasion</strong>—a café for busy mornings, quiet afternoons, friendly conversations, and everything between.</p>
            <p class="text-body-secondary mb-4">We serve approachable food and drinks in a clean, comfortable space where guests can slow down, connect, and enjoy the moment.</p>
            <div class="d-grid d-sm-flex gap-2 gap-sm-3"><a class="btn btn-primary btn-lg px-4" href="#menu">Discover the menu</a><a class="btn btn-outline-secondary btn-lg px-4" href="#contact">Visit MEO</a></div>
          </div>
        </section>

        <section class="pb-5" aria-labelledby="about-facts-title">
          <h2 class="visually-hidden" id="about-facts-title">MEO facts</h2>
          <div class="row row-cols-2 row-cols-lg-4 g-3">${renderFacts()}</div>
        </section>

        <section class="pb-5" aria-labelledby="about-values-title">
          <div class="row align-items-end g-3 mb-4"><div class="col-12 col-lg-7"><p class="small fw-semibold text-uppercase text-body-secondary mb-2 about-eyebrow">What guides us</p><h2 id="about-values-title" class="h1 mb-0">Simple values, felt in every visit</h2></div><div class="col-12 col-lg-5"><p class="text-body-secondary mb-0">MEO brings together thoughtful service, welcoming spaces, and food and drinks prepared with care.</p></div></div>
          <div class="row row-cols-1 row-cols-md-3 g-3 g-lg-4">${renderValues()}</div>
        </section>

        <section class="row g-4 g-lg-5 align-items-stretch" aria-labelledby="about-journey-title">
          <div class="col-12 col-lg-6"><div class="h-100 rounded-4 border bg-body p-4 p-lg-5"><p class="small fw-semibold text-uppercase text-body-secondary mb-2 about-eyebrow">The MEO journey</p><h2 id="about-journey-title" class="h1 mb-4">Built one thoughtful step at a time</h2><div class="about-milestone-list">${renderMilestones()}</div></div></div>
          <div class="col-12 col-lg-6"><div class="card h-100 border-0 overflow-hidden shadow-sm about-promise-card"><div class="ratio ratio-16x9 bg-body-secondary meo-image-shell about-detail-media"><img src="${escapeHtml(ABOUT_IMAGES.detail)}" class="about-detail-image" alt="Coffee being carefully prepared by a barista" loading="lazy"></div><div class="card-body p-4 p-lg-5 d-flex flex-column"><p class="small fw-semibold text-uppercase text-body-secondary mb-2 about-eyebrow">Our promise</p><blockquote class="blockquote mb-4"><p class="h3 lh-base mb-0">“A warm welcome, a carefully prepared order, and a space worth staying in.”</p></blockquote><p class="text-body-secondary mb-4">Every visit should feel comfortable from the moment you arrive until the last sip, bite, or conversation.</p><a class="btn btn-outline-secondary align-self-start mt-auto" href="#contact">Get in touch</a></div></div></div>
        </section>
      </div>`;

    hasRendered = true;
    meo()?.prepareImages?.(root);
    document.dispatchEvent(new CustomEvent("meo:component-ready", { detail: { component: "about" } }));
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", renderAbout, { once: true });
  else renderAbout();
  document.addEventListener("meo:ready", renderAbout, { once: true });
})();

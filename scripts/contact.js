(() => {
  "use strict";

  // EDITABLE CONTACT DETAILS
  const CONTACT_DETAILS = Object.freeze({
    email: "ombajin.ella@gmail.com",
    phoneDisplay: "+63 917 123 4567",
    phoneLink: "+639171234567",
    address: "Sagbayan, Bohol, Philippines",
    mapQuery: "Sagbayan, Bohol, Philippines"
  });

  const OWNER_PROFILE = Object.freeze({
    name: "Ma. Ella Ombajin",
    role: "Owner, MEO Café",
    image: "images/profile.png",
    email: "ombajin.ella@gmail.com",
    phoneDisplay: "+63 912 209 9236",
    phoneLink: "+639122099236",
    facebookLabel: "Facebook profile",
    facebookUrl: "https://www.facebook.com/ella.bsit"
  });

  const CONTACT_CARDS = Object.freeze([
    { icon: "⌖", title: "Visit MEO", text: CONTACT_DETAILS.address, linkLabel: "Open directions", href: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(CONTACT_DETAILS.mapQuery)}`, external: true },
    { icon: "✉", title: "Email us", text: CONTACT_DETAILS.email, linkLabel: "Write an email", href: `mailto:${CONTACT_DETAILS.email}`, external: false },
    { icon: "☎", title: "Call us", text: CONTACT_DETAILS.phoneDisplay, linkLabel: "Call MEO", href: `tel:${CONTACT_DETAILS.phoneLink}`, external: false },
    { icon: "◷", title: "Daily hours", text: "Open every day for coffee, food, and quiet moments.", linkLabel: "See opening hours", href: "#meo-opening-hours", external: false }
  ]);

  const BUSINESS_HOURS = Object.freeze([
    { days: "Monday – Friday", hours: "7:00 AM – 9:00 PM" },
    { days: "Saturday", hours: "8:00 AM – 10:00 PM" },
    { days: "Sunday", hours: "8:00 AM – 8:00 PM" }
  ]);

  const SUBJECT_OPTIONS = Object.freeze(["General enquiry", "Menu and product question", "Reservation enquiry", "Feedback", "Partnership or event"]);
  const state = { hasRendered: false, preparedMessage: "" };

  function meo() { return window.MEO ?? null; }
  function escapeHtml(value) { return meo()?.escapeHtml?.(value) ?? String(value); }

  function renderContactCards() {
    return CONTACT_CARDS.map(({ icon, title, text, linkLabel, href, external }) => `<div class="col"><article class="h-100 rounded-4 border bg-body p-3 p-sm-4 contact-info-card"><span class="contact-info-icon d-inline-flex align-items-center justify-content-center rounded-circle mb-3" aria-hidden="true">${escapeHtml(icon)}</span><h3 class="h5 mb-2">${escapeHtml(title)}</h3><p class="small text-body-secondary mb-3">${escapeHtml(text)}</p><a class="small fw-semibold text-decoration-none stretched-link" href="${escapeHtml(href)}" ${external ? 'target="_blank" rel="noopener noreferrer"' : ""}>${escapeHtml(linkLabel)} <span aria-hidden="true">→</span></a></article></div>`).join("");
  }
  function renderBusinessHours() {
    return BUSINESS_HOURS.map(({ days, hours }) => `<li class="d-flex flex-column flex-sm-row justify-content-between gap-1 gap-sm-3 py-3 border-bottom contact-hours-item"><span class="fw-semibold">${escapeHtml(days)}</span><span class="text-body-secondary text-sm-end">${escapeHtml(hours)}</span></li>`).join("");
  }
  function renderSubjectOptions() { return SUBJECT_OPTIONS.map((subject) => `<option value="${escapeHtml(subject)}">${escapeHtml(subject)}</option>`).join(""); }

  function renderOwnerCard() {
    return `<section class="card border-0 shadow-sm overflow-hidden mb-4 mb-lg-5 contact-owner-card" aria-labelledby="owner-card-title"><div class="card-body p-4 p-lg-5"><div class="row align-items-center g-4"><div class="col-12 col-md-auto text-center"><div class="contact-owner-image-shell meo-image-shell rounded-circle mx-auto"><img class="contact-owner-image rounded-circle" src="${escapeHtml(OWNER_PROFILE.image)}" alt="Portrait of ${escapeHtml(OWNER_PROFILE.name)}, owner of MEO Café" loading="lazy"></div></div><div class="col-12 col-md text-center text-md-start"><p class="small fw-semibold text-uppercase text-body-secondary mb-2 contact-eyebrow">Meet the owner</p><h3 id="owner-card-title" class="h2 mb-1">${escapeHtml(OWNER_PROFILE.name)}</h3><p class="text-body-secondary mb-3">${escapeHtml(OWNER_PROFILE.role)}</p><div class="d-flex flex-column flex-sm-row flex-wrap justify-content-center justify-content-md-start gap-2 gap-sm-3 small"><a class="contact-owner-link" href="mailto:${escapeHtml(OWNER_PROFILE.email)}">✉ ${escapeHtml(OWNER_PROFILE.email)}</a><a class="contact-owner-link" href="tel:${escapeHtml(OWNER_PROFILE.phoneLink)}">☎ ${escapeHtml(OWNER_PROFILE.phoneDisplay)}</a><a class="contact-owner-link" href="${escapeHtml(OWNER_PROFILE.facebookUrl)}" target="_blank" rel="noopener noreferrer">f ${escapeHtml(OWNER_PROFILE.facebookLabel)}</a></div></div><div class="col-12 col-md-auto text-center"><a class="btn btn-primary" href="mailto:${escapeHtml(OWNER_PROFILE.email)}">Contact the owner</a></div></div></div></section>`;
  }

  function setFormStatus(message, type = "info") {
    const status = document.querySelector("[data-contact-status]"); if (!status) return;
    status.className = `alert alert-${type} mb-0`; status.textContent = message; status.hidden = false;
  }
  function clearFormStatus() { const status = document.querySelector("[data-contact-status]"); if (status) { status.hidden = true; status.textContent = ""; } }
  function collectFormData(form) { const data = new FormData(form); return { name: String(data.get("name") ?? "").trim(), email: String(data.get("email") ?? "").trim(), phone: String(data.get("phone") ?? "").trim(), subject: String(data.get("subject") ?? "").trim(), message: String(data.get("message") ?? "").trim() }; }
  function buildPlainMessage(data) { return ["Hello MEO,", "", data.message, "", "Contact details", `Name: ${data.name}`, `Email: ${data.email}`, data.phone ? `Phone: ${data.phone}` : ""].filter(Boolean).join("\n"); }
  function buildMailtoUrl(data) { return `mailto:${CONTACT_DETAILS.email}?subject=${encodeURIComponent(`MEO enquiry: ${data.subject}`)}&body=${encodeURIComponent(buildPlainMessage(data))}`; }
  function enableCopyButton(enabled) { const button = document.querySelector("[data-contact-copy]"); if (button) button.disabled = !enabled; }
  function prepareMessage(form) { form.classList.add("was-validated"); clearFormStatus(); if (!form.checkValidity()) { form.querySelector(":invalid")?.focus(); setFormStatus("Please complete the required fields before continuing.", "warning"); return null; } const data = collectFormData(form); state.preparedMessage = buildPlainMessage(data); enableCopyButton(true); return data; }
  function handleFormSubmit(event) { event.preventDefault(); const data = prepareMessage(event.currentTarget); if (!data) return; setFormStatus("Your email application will open with the message ready for you to review and send.", "success"); window.location.href = buildMailtoUrl(data); }
  async function copyPreparedMessage() { if (!state.preparedMessage) { setFormStatus("Complete the form and prepare the email before copying.", "warning"); return; } try { await navigator.clipboard.writeText(state.preparedMessage); setFormStatus("The message was copied to your clipboard.", "success"); } catch { setFormStatus("Copying was unavailable in this browser. You may copy the form details manually.", "warning"); } }
  function resetForm(form) { form.reset(); form.classList.remove("was-validated"); state.preparedMessage = ""; enableCopyButton(false); clearFormStatus(); }

  function initialiseContactEvents(root) {
    const form = root.querySelector("[data-contact-form]"); if (!form) return;
    form.addEventListener("submit", handleFormSubmit);
    root.addEventListener("click", (event) => { if (event.target.closest("[data-contact-copy]")) copyPreparedMessage(); else if (event.target.closest("[data-contact-reset]")) resetForm(form); });
    form.addEventListener("input", () => { state.preparedMessage = ""; enableCopyButton(false); clearFormStatus(); });
  }

  function renderContact() {
    if (state.hasRendered) return;
    const root = document.getElementById("contact-root"); if (!root) return;
    const mapEmbedUrl = `https://www.google.com/maps?q=${encodeURIComponent(CONTACT_DETAILS.mapQuery)}&output=embed`;
    const mapSearchUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(CONTACT_DETAILS.mapQuery)}`;

    root.innerHTML = `<div class="contact-component">
      <section class="row align-items-end g-3 mb-4 mb-lg-5" aria-labelledby="contact-title"><div class="col-12 col-lg-7"><p class="small fw-semibold text-uppercase text-body-secondary mb-2 contact-eyebrow">Contact and location</p><h2 id="contact-title" class="display-6 fw-bold mb-3">Let us make your next MEO visit a good one</h2><p class="lead text-body-secondary mb-0">Ask about the menu, share feedback, or check where to find us. We would be happy to hear from you.</p></div><div class="col-12 col-lg-5 text-lg-end"><a class="btn btn-outline-secondary" href="mailto:${escapeHtml(CONTACT_DETAILS.email)}">${escapeHtml(CONTACT_DETAILS.email)}</a></div></section>
      <section class="row row-cols-1 row-cols-sm-2 row-cols-xl-4 g-3 mb-4 mb-lg-5" aria-label="MEO contact information">${renderContactCards()}</section>
      ${renderOwnerCard()}
      <section class="row g-4 g-xl-5 align-items-stretch mb-4 mb-lg-5" aria-label="Enquiry form and opening hours">
        <div class="col-12 col-lg-7"><div class="card border-0 shadow-sm h-100 contact-form-card"><div class="card-body p-4 p-lg-5"><div class="mb-4"><p class="small fw-semibold text-uppercase text-body-secondary mb-2 contact-eyebrow">Send an enquiry</p><h3 class="h2 mb-2">Write to MEO</h3><p class="text-body-secondary mb-0">Complete the form and your email application will open with the message ready to send.</p></div>
          <form data-contact-form novalidate><div class="row g-3">
            <div class="col-12 col-md-6"><label class="form-label" for="contact-name">Full name</label><input class="form-control" id="contact-name" name="name" type="text" autocomplete="name" minlength="2" required><div class="invalid-feedback">Please enter your name.</div></div>
            <div class="col-12 col-md-6"><label class="form-label" for="contact-email">Email address</label><input class="form-control" id="contact-email" name="email" type="email" autocomplete="email" required><div class="invalid-feedback">Please enter a valid email address.</div></div>
            <div class="col-12 col-md-6"><label class="form-label" for="contact-phone">Phone number <span class="text-body-secondary">(optional)</span></label><input class="form-control" id="contact-phone" name="phone" type="tel" autocomplete="tel"></div>
            <div class="col-12 col-md-6"><label class="form-label" for="contact-subject">Subject</label><select class="form-select" id="contact-subject" name="subject" required><option value="" selected disabled>Choose a subject</option>${renderSubjectOptions()}</select><div class="invalid-feedback">Please choose a subject.</div></div>
            <div class="col-12"><label class="form-label" for="contact-message">Message</label><textarea class="form-control" id="contact-message" name="message" rows="6" minlength="10" maxlength="1200" placeholder="How can MEO help?" required></textarea><div class="form-text">Please enter at least 10 characters.</div><div class="invalid-feedback">Please enter a short message.</div></div>
            <div class="col-12"><div class="alert alert-info mb-0" role="status" aria-live="polite" data-contact-status hidden></div></div>
            <div class="col-12"><div class="d-grid d-sm-flex gap-2"><button class="btn btn-primary btn-lg" type="submit">Prepare email</button><button class="btn btn-outline-secondary btn-lg" type="button" data-contact-copy disabled>Copy message</button><button class="btn btn-link text-body-secondary ms-sm-auto" type="button" data-contact-reset>Clear form</button></div></div>
          </div></form></div></div></div>
        <div class="col-12 col-lg-5"><aside id="meo-opening-hours" class="rounded-4 border bg-body h-100 p-4 p-lg-5"><p class="small fw-semibold text-uppercase text-body-secondary mb-2 contact-eyebrow">Opening hours</p><h3 class="h2 mb-3">Come by when it suits you</h3><p class="text-body-secondary mb-3">Whether it is an early coffee, an afternoon catch-up, or a relaxed evening, MEO is ready to welcome you.</p><ul class="list-unstyled mb-4 contact-hours-list">${renderBusinessHours()}</ul><div class="rounded-4 bg-body-tertiary border p-3 p-sm-4"><p class="fw-semibold mb-1">Holiday hours</p><p class="small text-body-secondary mb-0">Opening times may change on public holidays. Please contact MEO before travelling on special dates.</p></div></aside></div>
      </section>
      <section class="card border-0 shadow-sm overflow-hidden" aria-labelledby="contact-map-title"><div class="row g-0"><div class="col-12 col-lg-4"><div class="card-body p-4 p-lg-5 h-100 d-flex flex-column justify-content-center"><p class="small fw-semibold text-uppercase text-body-secondary mb-2 contact-eyebrow">Find us</p><h3 id="contact-map-title" class="h2 mb-3">Your table is closer than you think</h3><p class="text-body-secondary mb-4">${escapeHtml(CONTACT_DETAILS.address)}</p><a class="btn btn-outline-secondary align-self-start" href="${escapeHtml(mapSearchUrl)}" target="_blank" rel="noopener noreferrer">Open in Google Maps</a></div></div><div class="col-12 col-lg-8"><div class="ratio contact-map-ratio bg-body-secondary"><iframe src="${escapeHtml(mapEmbedUrl)}" title="Map showing the MEO Café location" loading="lazy" referrerpolicy="no-referrer-when-downgrade" allowfullscreen></iframe></div></div></div></section>
    </div>`;

    state.hasRendered = true;
    initialiseContactEvents(root);
    meo()?.prepareImages?.(root);
    document.dispatchEvent(new CustomEvent("meo:component-ready", { detail: { component: "contact" } }));
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", renderContact, { once: true });
  else renderContact();
  document.addEventListener("meo:ready", renderContact, { once: true });
})();

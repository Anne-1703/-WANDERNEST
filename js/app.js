/* =====================================================================
   WANDERNEST – Discover More. Experience Everything.
   Shared UI Framework, Modals, Cards, Wishlist, Newsletter & Utilities
   ===================================================================== */

(function () {
  const WISHLIST_KEY = "wn_wishlist_v1";

  /* ---------- Wishlist Helpers ---------- */
  function getWishlist() {
    try {
      return JSON.parse(localStorage.getItem(WISHLIST_KEY) || "[]");
    } catch {
      return [];
    }
  }

  function saveWishlist(list) {
    try {
      localStorage.setItem(WISHLIST_KEY, JSON.stringify(list));
    } catch { /* ignore quota errors */ }
    updateWishlistBadge();
  }

  function toggleWishlist(pkgId, btn) {
    let list = getWishlist();
    const exists = list.includes(pkgId);
    if (exists) {
      list = list.filter((id) => id !== pkgId);
      if (btn) {
        btn.classList.remove("active");
        btn.innerHTML = '<i class="fa-regular fa-heart"></i>';
      }
      showToast("Removed from your saved trips.", "info");
    } else {
      list.push(pkgId);
      if (btn) {
        btn.classList.add("active");
        btn.innerHTML = '<i class="fa-solid fa-heart"></i>';
      }
      showToast("Saved to your wishlist! Ready whenever you are.", "success");
    }
    saveWishlist(list);
  }

  function updateWishlistBadge() {
    const count = getWishlist().length;
    document.querySelectorAll(".wn-wish-count").forEach((el) => {
      el.textContent = count;
      el.style.display = count > 0 ? "inline-flex" : "none";
    });
  }

  /* ---------- Toast Notification ---------- */
  function showToast(message, type = "success") {
    let container = document.querySelector(".wn-toast-container");
    if (!container) {
      container = document.createElement("div");
      container.className = "wn-toast-container";
      document.body.appendChild(container);
    }

    const icons = {
      success: "fa-circle-check text-success",
      info: "fa-circle-info text-info",
      warning: "fa-triangle-exclamation text-warning",
      error: "fa-circle-xmark text-danger",
    };

    const el = document.createElement("div");
    el.className = "toast show align-items-center bg-white border-0 shadow-lg mb-2";
    el.style.cssText = "border-radius:14px; min-width:290px; border-left:4px solid var(--turquoise)!important;";
    el.setAttribute("role", "alert");
    el.innerHTML = `
      <div class="d-flex align-items-center p-3 gap-2">
        <i class="fa-solid ${icons[type] || icons.success} fs-5"></i>
        <div class="small fw-semibold text-navy flex-grow-1">${message}</div>
        <button type="button" class="btn-close btn-close-sm ms-2" aria-label="Close"></button>
      </div>
    `;
    el.querySelector(".btn-close").addEventListener("click", () => el.remove());
    container.appendChild(el);
    setTimeout(() => {
      el.style.transition = "opacity 0.35s ease, transform 0.35s ease";
      el.style.opacity = "0";
      el.style.transform = "translateY(10px)";
      setTimeout(() => el.remove(), 360);
    }, 3800);
  }

  /* ---------- Currency Format ---------- */
  function fmtPrice(num) {
    return "$" + Number(num).toLocaleString("en-US");
  }

  /* ---------- Shared Navbar & Footer ---------- */
  function renderNavbar() {
    const holder = document.getElementById("wn-header");
    if (!holder) return;

    const currentPage = (location.pathname.split("/").pop() || "index.html").toLowerCase();
    const isSolid = holder.dataset.solid === "true";

    const links = [
      { href: "index.html", label: "Home" },
      { href: "destinations.html", label: "Destinations" },
      { href: "packages.html", label: "Tour Packages" },
      { href: "experiences.html", label: "Experiences" },
      { href: "about.html", label: "About Us" },
      { href: "blog.html", label: "Blog" },
      { href: "contact.html", label: "Contact" },
    ];

    const navItems = links
      .map((l) => {
        const active =
          currentPage === l.href ||
          (currentPage === "package-details.html" && l.href === "packages.html")
            ? "active"
            : "";
        return `<li class="nav-item"><a class="nav-link ${active}" href="${l.href}">${l.label}</a></li>`;
      })
      .join("");

    holder.innerHTML = `
      <nav class="navbar navbar-expand-lg wn-navbar ${isSolid ? "navbar-solid" : ""}" id="mainNavbar">
        <div class="container">
          <a class="wn-brand" href="index.html" aria-label="Wandernest Home">
            <div class="wn-brand-mark">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <circle cx="12" cy="12" r="9.5"></circle>
                <polygon points="15.8 8.2 13.8 13.8 8.2 15.8 10.2 10.2 15.8 8.2" fill="currentColor" stroke="none"></polygon>
              </svg>
            </div>
            <div class="wn-brand-text">
              <span class="wn-brand-name">WANDERNEST</span>
              <span class="wn-brand-tag">DISCOVER MORE. EXPERIENCE EVERYTHING.</span>
            </div>
          </a>

          <button class="wn-toggler d-lg-none" type="button" data-bs-toggle="collapse" data-bs-target="#wnNavCollapse" aria-controls="wnNavCollapse" aria-expanded="false" aria-label="Toggle navigation">
            <i class="fa-solid fa-bars fs-5"></i>
          </button>

          <div class="collapse navbar-collapse" id="wnNavCollapse">
            <ul class="navbar-nav mx-auto align-items-lg-center gap-lg-1">
              ${navItems}
            </ul>
            <div class="d-flex align-items-center gap-2 mt-3 mt-lg-0">
              <button type="button" class="btn-wn btn-wn-sunset btn-wn-sm" onclick="WN.openBookingModal('Custom Dream Trip', 0)">
                <i class="fa-regular fa-paper-plane"></i> Book Now
              </button>
            </div>
          </div>
        </div>
      </nav>
    `;

    const nav = document.getElementById("mainNavbar");
    if (!isSolid) {
      const onScroll = () => nav.classList.toggle("scrolled", window.scrollY > 55);
      onScroll();
      window.addEventListener("scroll", onScroll, { passive: true });
    }
  }

  function renderFooter() {
    const holder = document.getElementById("wn-footer");
    if (!holder) return;

    holder.innerHTML = `
      <footer class="wn-footer">
        <div class="container">
          <div class="row g-5">
            <div class="col-lg-4 col-md-6">
              <a class="wn-brand mb-3" href="index.html">
                <div class="wn-brand-mark">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round">
                    <circle cx="12" cy="12" r="9.5"></circle>
                    <polygon points="15.8 8.2 13.8 13.8 8.2 15.8 10.2 10.2 15.8 8.2" fill="currentColor" stroke="none"></polygon>
                  </svg>
                </div>
                <div class="wn-brand-text">
                  <span class="wn-brand-name text-white">WANDERNEST</span>
                  <span class="wn-brand-tag" style="color:rgba(255,255,255,0.72)">DISCOVER MORE. EXPERIENCE EVERYTHING.</span>
                </div>
              </a>
              <p class="small pe-lg-4 mt-3" style="color:rgba(255,255,255,0.72);">
                Crafting unforgettable domestic getaways and international adventures since 2016. Transparent pricing, local insiders, and 24/7 care from takeoff to return.
              </p>
              <div class="footer-social">
                <a href="https://instagram.com" target="_blank" rel="noopener" aria-label="Instagram"><i class="fa-brands fa-instagram"></i></a>
                <a href="https://facebook.com" target="_blank" rel="noopener" aria-label="Facebook"><i class="fa-brands fa-facebook-f"></i></a>
                <a href="https://youtube.com" target="_blank" rel="noopener" aria-label="YouTube"><i class="fa-brands fa-youtube"></i></a>
                <a href="https://x.com" target="_blank" rel="noopener" aria-label="X Twitter"><i class="fa-brands fa-x-twitter"></i></a>
                <a href="https://pinterest.com" target="_blank" rel="noopener" aria-label="Pinterest"><i class="fa-brands fa-pinterest-p"></i></a>
              </div>
            </div>

            <div class="col-lg-2 col-md-6 col-6">
              <h5>Explore</h5>
              <ul class="footer-links">
                <li><a href="index.html"><i class="fa-solid fa-angle-right text-sunset small"></i> Home</a></li>
                <li><a href="destinations.html"><i class="fa-solid fa-angle-right text-sunset small"></i> Destinations</a></li>
                <li><a href="packages.html"><i class="fa-solid fa-angle-right text-sunset small"></i> Tour Packages</a></li>
                <li><a href="experiences.html"><i class="fa-solid fa-angle-right text-sunset small"></i> Experiences</a></li>
                <li><a href="about.html"><i class="fa-solid fa-angle-right text-sunset small"></i> About Us</a></li>
                <li><a href="blog.html"><i class="fa-solid fa-angle-right text-sunset small"></i> Travel Blog</a></li>
                <li><a href="contact.html"><i class="fa-solid fa-angle-right text-sunset small"></i> Contact</a></li>
              </ul>
            </div>

            <div class="col-lg-3 col-md-6 col-6">
              <h5>Top Destinations</h5>
              <ul class="footer-links">
                <li><a href="package-details.html?id=santorini-sunset-escape"><i class="fa-solid fa-location-dot text-turquoise small"></i> Santorini, Greece</a></li>
                <li><a href="package-details.html?id=maldives-overwater-bliss"><i class="fa-solid fa-location-dot text-turquoise small"></i> Maldives Lagoons</a></li>
                <li><a href="package-details.html?id=bali-jungle-coast"><i class="fa-solid fa-location-dot text-turquoise small"></i> Bali, Indonesia</a></li>
                <li><a href="package-details.html?id=swiss-alps-grand-rail"><i class="fa-solid fa-location-dot text-turquoise small"></i> Swiss Alps Rail</a></li>
                <li><a href="package-details.html?id=kerala-gods-own-country"><i class="fa-solid fa-location-dot text-turquoise small"></i> Kerala Backwaters</a></li>
                <li><a href="package-details.html?id=ladakh-himalayan-odyssey"><i class="fa-solid fa-location-dot text-turquoise small"></i> Leh-Ladakh, India</a></li>
              </ul>
            </div>

            <div class="col-lg-3 col-md-6">
              <h5>Get In Touch</h5>
              <div class="footer-contact-item">
                <i class="fa-solid fa-location-dot"></i>
                <span>402 Oceanview Plaza, Marine Drive, Mumbai 400020 &amp; London EC2A</span>
              </div>
              <div class="footer-contact-item">
                <i class="fa-solid fa-phone"></i>
                <span><a href="tel:+919820045678">+91 98200 45678</a><br><small style="opacity:0.68">Mon–Sun, 8 AM – 10 PM</small></span>
              </div>
              <div class="footer-contact-item">
                <i class="fa-solid fa-envelope"></i>
                <span><a href="mailto:hello@wandernest.travel">hello@wandernest.travel</a></span>
              </div>
              <div class="d-flex align-items-center gap-2 mt-3 flex-wrap">
                <span class="badge rounded-pill px-3 py-2" style="background:rgba(255,255,255,0.08); border:1px solid rgba(255,255,255,0.16);"><i class="fa-brands fa-cc-visa me-1"></i> Visa</span>
                <span class="badge rounded-pill px-3 py-2" style="background:rgba(255,255,255,0.08); border:1px solid rgba(255,255,255,0.16);"><i class="fa-brands fa-cc-mastercard me-1"></i> Mastercard</span>
                <span class="badge rounded-pill px-3 py-2" style="background:rgba(255,255,255,0.08); border:1px solid rgba(255,255,255,0.16);"><i class="fa-solid fa-shield-halved me-1 text-turquoise"></i> Secure</span>
              </div>
            </div>
          </div>

          <div class="footer-bottom d-flex flex-column flex-md-row justify-content-between align-items-center gap-2">
            <div>&copy; ${new Date().getFullYear()} <strong>Wandernest Travel Co.</strong> All rights reserved.</div>
            <div class="d-flex gap-3">
              <a href="contact.html" class="text-white-50">Privacy Policy</a>
              <a href="contact.html" class="text-white-50">Terms of Booking</a>
              <a href="contact.html" class="text-white-50">Cancellation Policy</a>
            </div>
          </div>
        </div>
      </footer>
      <button type="button" class="back-to-top" id="wnBackToTop" aria-label="Back to top">
        <i class="fa-solid fa-arrow-up"></i>
      </button>
    `;

    const btn = document.getElementById("wnBackToTop");
    window.addEventListener(
      "scroll",
      () => btn.classList.toggle("show", window.scrollY > 420),
      { passive: true }
    );
    btn.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));
  }

  /* ---------- Global Modals Injection ---------- */
  function injectModals() {
    if (document.getElementById("wnPackageModal")) return;

    const wrap = document.createElement("div");
    wrap.innerHTML = `
      <!-- Package Quick-View Modal -->
      <div class="modal fade wn-modal" id="wnPackageModal" tabindex="-1" aria-hidden="true">
        <div class="modal-dialog modal-xl modal-dialog-centered modal-dialog-scrollable">
          <div class="modal-content">
            <div class="modal-header">
              <div>
                <span class="badge bg-warning text-dark rounded-pill mb-1" id="pmBadge">Package</span>
                <h4 class="modal-title text-white mb-0" id="pmTitle">Package Details</h4>
              </div>
              <button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
            </div>
            <div class="modal-body p-4" id="pmBody"></div>
          </div>
        </div>
      </div>

      <!-- Booking Enquiry Modal -->
      <div class="modal fade wn-modal" id="wnBookingModal" tabindex="-1" aria-hidden="true">
        <div class="modal-dialog modal-lg modal-dialog-centered">
          <div class="modal-content">
            <div class="modal-header">
              <div>
                <span class="small text-white-50 text-uppercase fw-semibold" style="letter-spacing:0.1em">Instant Travel Enquiry</span>
                <h4 class="modal-title text-white mb-0" id="bmHeading">Plan Your Journey</h4>
              </div>
              <button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
            </div>
            <div class="modal-body p-4">
              <form id="wnBookingForm" novalidate>
                <div class="row g-3">
                  <div class="col-md-12">
                    <label class="form-label fw-semibold small text-navy">Selected Package / Destination</label>
                    <input type="text" class="form-control wn-input" id="bmPackage" required>
                  </div>
                  <div class="col-md-6">
                    <label class="form-label fw-semibold small text-navy">Full Name *</label>
                    <input type="text" class="form-control wn-input" id="bmName" placeholder="e.g. Aarav Patel" required>
                  </div>
                  <div class="col-md-6">
                    <label class="form-label fw-semibold small text-navy">Email Address *</label>
                    <input type="email" class="form-control wn-input" id="bmEmail" placeholder="you@example.com" required>
                  </div>
                  <div class="col-md-6">
                    <label class="form-label fw-semibold small text-navy">Phone / WhatsApp *</label>
                    <input type="tel" class="form-control wn-input" id="bmPhone" placeholder="+1 555 019 2834" required>
                  </div>
                  <div class="col-md-3 col-6">
                    <label class="form-label fw-semibold small text-navy">Travel Date *</label>
                    <input type="date" class="form-control wn-input" id="bmDate" required>
                  </div>
                  <div class="col-md-3 col-6">
                    <label class="form-label fw-semibold small text-navy">Travelers</label>
                    <select class="form-select wn-select" id="bmTravelers">
                      <option value="1">1 Guest</option>
                      <option value="2" selected>2 Guests</option>
                      <option value="3">3 Guests</option>
                      <option value="4">4 Guests</option>
                      <option value="5">5+ Guests</option>
                    </select>
                  </div>
                  <div class="col-12" id="bmEstimateRow" style="display:none;">
                    <div class="price-summary-box d-flex justify-content-between align-items-center mb-0">
                      <span class="small fw-semibold text-ocean"><i class="fa-solid fa-calculator me-2"></i>Estimated Total (<span id="bmGuestCount">2</span> guests)</span>
                      <strong class="fs-4 text-navy font-display" id="bmTotalPrice">$0</strong>
                    </div>
                  </div>
                  <div class="col-12">
                    <label class="form-label fw-semibold small text-navy">Special Requests or Preferences</label>
                    <textarea class="form-control wn-textarea" id="bmNotes" rows="3" placeholder="Honeymoon setup, hotel preference, dietary notes, or custom cities..."></textarea>
                  </div>
                </div>
                <div class="d-flex flex-column flex-sm-row justify-content-between align-items-sm-center gap-3 mt-4">
                  <span class="small text-muted"><i class="fa-solid fa-shield-halved text-turquoise me-1"></i> No payment required today. Response in under 2 hours.</span>
                  <button type="submit" class="btn-wn btn-wn-sunset">
                    <i class="fa-regular fa-paper-plane"></i> Send Enquiry
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>

      <!-- Blog Reader Modal -->
      <div class="modal fade wn-modal" id="wnBlogModal" tabindex="-1" aria-hidden="true">
        <div class="modal-dialog modal-lg modal-dialog-centered modal-dialog-scrollable">
          <div class="modal-content">
            <div class="modal-header">
              <div>
                <span class="badge bg-info text-white rounded-pill mb-1" id="blCategory">Travel</span>
                <h5 class="modal-title text-white mb-0" id="blTitle">Article</h5>
              </div>
              <button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
            </div>
            <div class="modal-body p-4" id="blBody"></div>
          </div>
        </div>
      </div>
    `;
    document.body.appendChild(wrap);

    // Booking form logic
    const bmForm = document.getElementById("wnBookingForm");
    const bmTravelers = document.getElementById("bmTravelers");
    let currentUnitPrice = 0;

    function recalcModal() {
      const estRow = document.getElementById("bmEstimateRow");
      if (currentUnitPrice > 0) {
        const guests = parseInt(bmTravelers.value, 10) || 2;
        document.getElementById("bmGuestCount").textContent = guests;
        document.getElementById("bmTotalPrice").textContent = fmtPrice(guests * currentUnitPrice);
        estRow.style.display = "block";
      } else {
        estRow.style.display = "none";
      }
    }

    bmTravelers.addEventListener("change", recalcModal);
    window.__wnSetUnitPrice = (p) => {
      currentUnitPrice = Number(p) || 0;
      recalcModal();
    };

    // Set minimum date to tomorrow
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    document.getElementById("bmDate").min = tomorrow.toISOString().split("T")[0];

    bmForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const name = document.getElementById("bmName").value.trim();
      const email = document.getElementById("bmEmail").value.trim();
      const phone = document.getElementById("bmPhone").value.trim();
      const date = document.getElementById("bmDate").value;
      if (!name || !email.includes("@") || !phone || !date) {
        showToast("Please complete all required fields with a valid email.", "warning");
        return;
      }
      const pkgName = document.getElementById("bmPackage").value;
      bootstrap.Modal.getInstance(document.getElementById("wnBookingModal")).hide();
      bmForm.reset();
      showToast(`Thank you, ${name}! Your enquiry for "${pkgName}" is received. Our advisor will reach out within 2 hours.`, "success");
    });
  }

  /* ---------- Modal Openers ---------- */
  function openPackageModal(pkgId) {
    const pkg = WN_DATA.packages.find((p) => p.id === pkgId);
    if (!pkg) return;

    document.getElementById("pmBadge").textContent = `${pkg.type === "domestic" ? "Domestic" : "International"} · ${pkg.days}D / ${pkg.nights}N`;
    document.getElementById("pmTitle").textContent = pkg.title;

    const accItems = pkg.itinerary
      .map(
        (step, idx) => `
      <div class="accordion-item">
        <h2 class="accordion-header">
          <button class="accordion-button ${idx === 0 ? "" : "collapsed"}" type="button" data-bs-toggle="collapse" data-bs-target="#pmDay${step.day}">
            <span class="wn-day-badge">Day ${step.day}</span>
            <span>${step.title}</span>
          </button>
        </h2>
        <div id="pmDay${step.day}" class="accordion-collapse collapse ${idx === 0 ? "show" : ""}" data-bs-parent="#pmItineraryAcc">
          <div class="accordion-body">${step.desc}</div>
        </div>
      </div>`
      )
      .join("");

    const gallerySlides = pkg.gallery
      .map((img) => `<div class="swiper-slide"><img src="${img}" alt="${pkg.alt}" class="img-cover" style="height:290px;"></div>`)
      .join("");

    document.getElementById("pmBody").innerHTML = `
      <div class="row g-4">
        <div class="col-lg-6">
          <div class="swiper pm-swiper rounded-4 overflow-hidden shadow-sm mb-3">
            <div class="swiper-wrapper">${gallerySlides}</div>
            <div class="swiper-pagination"></div>
          </div>
          <div class="d-flex flex-wrap gap-2 mb-3">
            <span class="badge bg-light text-navy border px-3 py-2 rounded-pill"><i class="fa-solid fa-location-dot text-sunset me-1"></i> ${pkg.location}</span>
            <span class="badge bg-light text-navy border px-3 py-2 rounded-pill"><i class="fa-solid fa-users text-turquoise me-1"></i> ${pkg.groupSize}</span>
            <span class="badge bg-light text-navy border px-3 py-2 rounded-pill"><i class="fa-solid fa-star text-warning me-1"></i> ${pkg.rating} (${pkg.reviews} reviews)</span>
          </div>
          <p class="text-body mb-3">${pkg.summary}</p>
          <h6 class="fw-bold text-navy mb-2"><i class="fa-solid fa-sparkles text-sunset me-2"></i>Trip Highlights</h6>
          <ul class="list-unstyled small mb-3">
            ${pkg.highlights.map((h) => `<li class="mb-2 d-flex gap-2"><i class="fa-solid fa-circle-check text-turquoise mt-1"></i><span>${h}</span></li>`).join("")}
          </ul>
          <div class="price-summary-box d-flex flex-wrap justify-content-between align-items-center gap-3">
            <div>
              <span class="pkg-price-old">${fmtPrice(pkg.oldPrice)}</span>
              <div class="pkg-price">${fmtPrice(pkg.price)} <small>/ person</small></div>
            </div>
            <div class="d-flex gap-2">
              <a href="package-details.html?id=${pkg.id}" class="btn-wn btn-wn-outline btn-wn-sm">Full Page</a>
              <button type="button" class="btn-wn btn-wn-sunset btn-wn-sm" onclick="bootstrap.Modal.getInstance(document.getElementById('wnPackageModal')).hide(); WN.openBookingModal('${pkg.title.replace(/'/g, "\\'")}', ${pkg.price})">
                Book Now
              </button>
            </div>
          </div>
        </div>
        <div class="col-lg-6">
          <h6 class="fw-bold text-navy mb-3"><i class="fa-solid fa-route text-ocean me-2"></i>Day-by-Day Itinerary</h6>
          <div class="accordion wn-accordion" id="pmItineraryAcc">${accItems}</div>
          <div class="mt-3">
            <h6 class="fw-bold text-navy small text-uppercase mb-2">Included in Package</h6>
            <div class="d-flex flex-wrap gap-2">
              ${pkg.inclusions.map((i) => `<span class="badge rounded-pill px-3 py-2" style="background:var(--turquoise-soft);color:var(--ocean);"><i class="fa-solid fa-check me-1"></i>${i}</span>`).join("")}
            </div>
          </div>
        </div>
      </div>
    `;

    const modalEl = document.getElementById("wnPackageModal");
    const bsModal = bootstrap.Modal.getOrCreateInstance(modalEl);
    bsModal.show();

    modalEl.addEventListener(
      "shown.bs.modal",
      () => {
        if (window.Swiper) {
          new Swiper(".pm-swiper", {
            loop: true,
            pagination: { el: ".pm-swiper .swiper-pagination", clickable: true },
            autoplay: { delay: 3400, disableOnInteraction: false },
          });
        }
      },
      { once: true }
    );
  }

  function openBookingModal(title, unitPrice = 0, prefillDate = "") {
    const pkgInput = document.getElementById("bmPackage");
    const heading = document.getElementById("bmHeading");
    const dateInput = document.getElementById("bmDate");
    pkgInput.value = title || "Custom Dream Trip";
    heading.textContent = title ? `Enquire: ${title}` : "Plan Your Dream Journey";
    if (prefillDate) dateInput.value = prefillDate;
    window.__wnSetUnitPrice(unitPrice);
    bootstrap.Modal.getOrCreateInstance(document.getElementById("wnBookingModal")).show();
  }

  function openBlogModal(blogId) {
    const post = WN_DATA.blogs.find((b) => b.id === blogId);
    if (!post) return;
    document.getElementById("blCategory").textContent = post.category;
    document.getElementById("blTitle").textContent = post.title;
    document.getElementById("blBody").innerHTML = `
      <div class="rounded-4 overflow-hidden mb-3" style="height:310px;">
        <img src="${post.image}" alt="${post.alt}" class="img-cover">
      </div>
      <div class="d-flex flex-wrap gap-3 small text-muted mb-3">
        <span><i class="fa-regular fa-user text-turquoise me-1"></i> ${post.author}</span>
        <span><i class="fa-regular fa-calendar text-turquoise me-1"></i> ${post.date}</span>
        <span><i class="fa-regular fa-clock text-turquoise me-1"></i> ${post.readTime}</span>
      </div>
      <p class="lead text-navy fw-medium mb-3">${post.excerpt}</p>
      ${post.content.map((p) => `<p class="mb-3">${p}</p>`).join("")}
      <div class="p-3 rounded-4 mt-4 d-flex flex-wrap justify-content-between align-items-center gap-3" style="background:var(--surface);">
        <span class="small fw-semibold text-navy">Inspired to experience this for real?</span>
        <a href="packages.html" class="btn-wn btn-wn-sunset btn-wn-sm">Explore Matching Packages</a>
      </div>
    `;
    bootstrap.Modal.getOrCreateInstance(document.getElementById("wnBlogModal")).show();
  }

  /* ---------- Reusable Card Builders ---------- */
  function renderDestCard(d, extraClass = "") {
    return `
      <a href="packages.html?search=${encodeURIComponent(d.name)}" class="dest-card d-block ${extraClass}">
        <img src="${d.image}" alt="${d.alt}" loading="lazy">
        <div class="dest-card-scrim"></div>
        <div class="dest-card-top">
          <span class="dest-badge ${d.type}">${d.type}</span>
          <span class="dest-rating"><i class="fa-solid fa-star"></i> ${d.rating}</span>
        </div>
        <div class="dest-card-body">
          <h3>${d.name}</h3>
          <div class="dest-country"><i class="fa-solid fa-location-dot text-turquoise me-1"></i> ${d.country} &middot; ${d.packagesCount} Tours</div>
          <div class="dest-meta">
            <div class="dest-price">
              <small>Starting From</small>
              <strong>${fmtPrice(d.priceFrom)}</strong>
            </div>
            <span class="dest-arrow"><i class="fa-solid fa-arrow-right"></i></span>
          </div>
        </div>
      </a>
    `;
  }

  function renderPackageCard(p) {
    const wished = getWishlist().includes(p.id);
    const incChips = p.inclusions.slice(0, 3).map((inc) => `<span><i class="fa-solid fa-check text-turquoise"></i>${inc}</span>`).join("");
    return `
      <div class="pkg-card">
        <div class="pkg-media">
          <img src="${p.image}" alt="${p.alt}" loading="lazy">
          <div class="pkg-badges">
            <span class="pill-tag ${p.badgeStyle}">${p.badge}</span>
            <span class="pill-tag navy">${p.type === "domestic" ? "Domestic" : "Intl"}</span>
          </div>
          <button type="button" class="pkg-wish-btn ${wished ? "active" : ""}" aria-label="Save trip" onclick="WN.toggleWishlist('${p.id}', this)">
            <i class="${wished ? "fa-solid" : "fa-regular"} fa-heart"></i>
          </button>
          <span class="pkg-duration-strip"><i class="fa-regular fa-clock text-turquoise"></i> ${p.days} Days / ${p.nights} Nights</span>
        </div>
        <div class="pkg-body">
          <div class="pkg-loc-row">
            <span><i class="fa-solid fa-location-dot text-sunset me-1"></i>${p.location}</span>
            <span class="stars"><i class="fa-solid fa-star"></i>${p.rating} (${p.reviews})</span>
          </div>
          <h3 class="pkg-title"><a href="package-details.html?id=${p.id}">${p.title}</a></h3>
          <p class="pkg-desc">${p.summary}</p>
          <div class="pkg-inclusions">${incChips}</div>
          <div class="pkg-footer">
            <div>
              <span class="pkg-price-old">${fmtPrice(p.oldPrice)}</span>
              <div class="pkg-price">${fmtPrice(p.price)} <small>/ guest</small></div>
            </div>
            <div class="d-flex gap-2">
              <button type="button" class="btn-wn btn-wn-outline btn-wn-sm px-3" title="Quick Preview" onclick="WN.openPackageModal('${p.id}')">
                <i class="fa-regular fa-eye"></i>
              </button>
              <a href="package-details.html?id=${p.id}" class="btn-wn btn-wn-turquoise btn-wn-sm">Details</a>
            </div>
          </div>
        </div>
      </div>
    `;
  }

  function renderExpCard(exp) {
    return `
      <a href="experiences.html#${exp.id}" class="exp-card">
        <img src="${exp.image}" alt="${exp.alt}" loading="lazy">
        <div class="exp-card-scrim"></div>
        <div class="exp-icon-wrap"><i class="fa-solid ${exp.icon}"></i></div>
        <div class="exp-card-body">
          <span class="small text-uppercase fw-semibold" style="color:#7eeef2; letter-spacing:0.08em;">${exp.duration} &middot; From ${fmtPrice(exp.priceFrom)}</span>
          <h3 class="mt-1">${exp.title}</h3>
          <p>${exp.desc}</p>
          <span class="exp-link-cta">Explore Experience <i class="fa-solid fa-arrow-right"></i></span>
        </div>
      </a>
    `;
  }

  function renderBlogCard(post) {
    return `
      <article class="blog-card">
        <div class="blog-media">
          <img src="${post.image}" alt="${post.alt}" loading="lazy">
          <span class="blog-cat">${post.category}</span>
        </div>
        <div class="blog-body">
          <div class="blog-meta">
            <span><i class="fa-regular fa-calendar"></i>${post.date}</span>
            <span><i class="fa-regular fa-clock"></i>${post.readTime}</span>
          </div>
          <h3><a href="javascript:void(0)" onclick="WN.openBlogModal('${post.id}')">${post.title}</a></h3>
          <p class="blog-excerpt">${post.excerpt}</p>
          <button type="button" class="blog-read-more bg-transparent border-0 p-0" onclick="WN.openBlogModal('${post.id}')">
            Read Story <i class="fa-solid fa-arrow-right"></i>
          </button>
        </div>
      </article>
    `;
  }

  /* ---------- Newsletter Handler ---------- */
  function initNewsletters() {
    document.querySelectorAll(".wn-newsletter-form").forEach((form) => {
      form.addEventListener("submit", (e) => {
        e.preventDefault();
        const input = form.querySelector('input[type="email"]');
        const email = (input?.value || "").trim();
        if (!email || !email.includes("@")) {
          showToast("Please enter a valid email address to subscribe.", "warning");
          input?.focus();
          return;
        }
        input.value = "";
        showToast("Welcome aboard! Secret deals & travel guides are headed to your inbox.", "success");
      });
    });
  }

  /* ---------- Stat Counters ---------- */
  function initCounters() {
    const els = document.querySelectorAll("[data-count-to]");
    if (!els.length || !("IntersectionObserver" in window)) return;

    const io = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const el = entry.target;
          const target = parseFloat(el.dataset.countTo);
          const suffix = el.dataset.suffix || "";
          const decimals = el.dataset.decimals ? parseInt(el.dataset.decimals, 10) : 0;
          const dur = 1400;
          const start = performance.now();

          function tick(now) {
            const p = Math.min((now - start) / dur, 1);
            const eased = 1 - Math.pow(1 - p, 3);
            const val = target * eased;
            el.innerHTML = (decimals ? val.toFixed(decimals) : Math.floor(val).toLocaleString("en-US")) + `<span>${suffix}</span>`;
            if (p < 1) requestAnimationFrame(tick);
          }
          requestAnimationFrame(tick);
          obs.unobserve(el);
        });
      },
      { threshold: 0.35 }
    );
    els.forEach((el) => io.observe(el));
  }

  /* ---------- Init ---------- */
  document.addEventListener("DOMContentLoaded", () => {
    renderNavbar();
    renderFooter();
    injectModals();
    initNewsletters();
    initCounters();
    updateWishlistBadge();

    if (window.AOS) {
      AOS.init({
        once: true,
        duration: 720,
        offset: 55,
        easing: "ease-out-cubic",
      });
    }
  });

  window.WN = {
    fmtPrice,
    showToast,
    toggleWishlist,
    openPackageModal,
    openBookingModal,
    openBlogModal,
    renderDestCard,
    renderPackageCard,
    renderExpCard,
    renderBlogCard,
  };
})();

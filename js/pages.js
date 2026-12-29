/* =====================================================================
   WANDERNEST – Page-Specific Controllers
   (Home, Destinations, Packages, Package Details, Experiences, Blog, Contact)
   ===================================================================== */

const WN_PAGES = {
  /* ---------- HOMEPAGE ---------- */
  initHome() {
    // Popular destinations Swiper
    const destWrap = document.getElementById("homeDestWrapper");
    if (destWrap) {
      destWrap.innerHTML = WN_DATA.destinations
        .filter((d) => d.popular)
        .map((d) => `<div class="swiper-slide">${WN.renderDestCard(d)}</div>`)
        .join("");
      new Swiper("#homeDestSwiper", {
        slidesPerView: 1.12,
        spaceBetween: 20,
        loop: true,
        autoplay: { delay: 3800, disableOnInteraction: false },
        pagination: { el: "#destPagination", clickable: true },
        navigation: { prevEl: "#destPrev", nextEl: "#destNext" },
        breakpoints: {
          576: { slidesPerView: 2, spaceBetween: 20 },
          992: { slidesPerView: 3, spaceBetween: 24 },
          1200: { slidesPerView: 4, spaceBetween: 24 },
        },
      });
    }

    // Trending packages
    const pkgGrid = document.getElementById("homeTrendingGrid");
    if (pkgGrid) {
      pkgGrid.innerHTML = WN_DATA.packages
        .filter((p) => p.trending)
        .slice(0, 6)
        .map((p, i) => `<div class="col-lg-4 col-md-6" data-aos="fade-up" data-aos-delay="${(i % 3) * 80}">${WN.renderPackageCard(p)}</div>`)
        .join("");
    }

    // Adventure experiences (first 4 highlighted)
    const expGrid = document.getElementById("homeExpGrid");
    if (expGrid) {
      expGrid.innerHTML = WN_DATA.experiences
        .slice(0, 4)
        .map((e, i) => `<div class="col-lg-3 col-sm-6" data-aos="fade-up" data-aos-delay="${i * 80}">${WN.renderExpCard(e)}</div>`)
        .join("");
    }

    // Featured itineraries
    const itinGrid = document.getElementById("homeItineraryGrid");
    if (itinGrid) {
      const featured = WN_DATA.packages.filter((p) => p.featuredItinerary).slice(0, 4);
      itinGrid.innerHTML = featured
        .map((p, i) => {
          const steps = p.itinerary
            .slice(0, 3)
            .map(
              (s) => `
            <div class="itin-step">
              <span class="itin-day-pill">Day ${s.day}</span>
              <div><strong>${s.title}</strong><small>${s.desc.slice(0, 72)}...</small></div>
            </div>`
            )
            .join("");
          return `
            <div class="col-lg-6" data-aos="fade-up" data-aos-delay="${(i % 2) * 100}">
              <div class="itinerary-feature-card">
                <div class="row g-0 h-100">
                  <div class="col-sm-5">
                    <div class="itinerary-media">
                      <img src="${p.image}" alt="${p.alt}" class="img-cover" loading="lazy">
                      <span class="pkg-duration-strip"><i class="fa-regular fa-calendar text-sunset"></i> ${p.days}D / ${p.nights}N</span>
                    </div>
                  </div>
                  <div class="col-sm-7 p-4 d-flex flex-column">
                    <span class="small fw-bold text-uppercase text-turquoise mb-1">${p.location}</span>
                    <h4 class="h5 mb-2">${p.title}</h4>
                    <div class="itinerary-timeline">${steps}</div>
                    <div class="mt-auto d-flex justify-content-between align-items-center gap-2 pt-2 border-top">
                      <span class="font-display fw-bold text-ocean fs-5">${WN.fmtPrice(p.price)}</span>
                      <div class="d-flex gap-2">
                        <button class="btn-wn btn-wn-outline btn-wn-sm px-3" onclick="WN.openPackageModal('${p.id}')">Full Plan</button>
                        <a href="package-details.html?id=${p.id}" class="btn-wn btn-wn-sunset btn-wn-sm px-3">Book</a>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>`;
        })
        .join("");
    }

    // Testimonials Swiper
    const testWrap = document.getElementById("homeTestWrapper");
    if (testWrap) {
      testWrap.innerHTML = WN_DATA.testimonials
        .map(
          (t) => `
        <div class="swiper-slide h-auto">
          <div class="testimonial-card">
            <i class="fa-solid fa-quote-right testimonial-quote-icon"></i>
            <div class="testimonial-stars">${'<i class="fa-solid fa-star me-1"></i>'.repeat(t.rating)}</div>
            <p class="testimonial-text">"${t.text}"</p>
            <div class="testimonial-author">
              <div class="testimonial-avatar"><img src="${t.avatar}" alt="${t.name}" class="img-cover-top" loading="lazy"></div>
              <div>
                <h5>${t.name}</h5>
                <span>${t.location} &middot; <strong class="text-ocean">${t.trip.split(" ").slice(0, 2).join(" ")}</strong></span>
              </div>
            </div>
          </div>
        </div>`
        )
        .join("");
      new Swiper("#homeTestSwiper", {
        slidesPerView: 1,
        spaceBetween: 24,
        loop: true,
        autoplay: { delay: 4600, disableOnInteraction: false },
        pagination: { el: "#testPagination", clickable: true },
        breakpoints: {
          768: { slidesPerView: 2 },
          1200: { slidesPerView: 3 },
        },
      });
    }

    // Travel Inspiration Blog (3 cards)
    const blogGrid = document.getElementById("homeBlogGrid");
    if (blogGrid) {
      blogGrid.innerHTML = WN_DATA.blogs
        .slice(0, 3)
        .map((b, i) => `<div class="col-lg-4 col-md-6" data-aos="fade-up" data-aos-delay="${i * 90}">${WN.renderBlogCard(b)}</div>`)
        .join("");
    }

    // Floating Search Panel tabs & submit
    let searchType = "all";
    document.querySelectorAll(".search-tab-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        document.querySelectorAll(".search-tab-btn").forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        searchType = btn.dataset.type;
      });
    });

    const dateEl = document.getElementById("hsDate");
    if (dateEl) {
      const d = new Date();
      d.setDate(d.getDate() + 7);
      dateEl.min = new Date().toISOString().split("T")[0];
      dateEl.value = d.toISOString().split("T")[0];
    }

    const searchForm = document.getElementById("homeSearchForm");
    if (searchForm) {
      searchForm.addEventListener("submit", (e) => {
        e.preventDefault();
        const q = document.getElementById("hsQuery").value.trim();
        const dt = document.getElementById("hsDate").value;
        const budget = document.getElementById("hsBudget").value;
        const duration = document.getElementById("hsDuration").value;
        const params = new URLSearchParams();
        if (q) params.set("search", q);
        if (searchType && searchType !== "all") params.set("type", searchType);
        if (dt) params.set("date", dt);
        if (budget && budget !== "all") params.set("budget", budget);
        if (duration && duration !== "all") params.set("duration", duration);
        location.href = "packages.html" + (params.toString() ? "?" + params.toString() : "");
      });
    }
  },

  /* ---------- DESTINATIONS PAGE ---------- */
  initDestinations() {
    const grid = document.getElementById("destGrid");
    const countEl = document.getElementById("destCount");
    const searchEl = document.getElementById("destSearch");
    const regionEl = document.getElementById("destRegion");
    let typeFilter = new URLSearchParams(location.search).get("type") || "all";

    document.querySelectorAll("[data-dest-type]").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.destType === typeFilter);
      btn.addEventListener("click", () => {
        typeFilter = btn.dataset.destType;
        document.querySelectorAll("[data-dest-type]").forEach((b) => b.classList.toggle("active", b === btn));
        render();
      });
    });

    function render() {
      const q = (searchEl.value || "").trim().toLowerCase();
      const region = regionEl.value;
      const list = WN_DATA.destinations.filter((d) => {
        if (typeFilter !== "all" && d.type !== typeFilter) return false;
        if (region !== "all" && d.region !== region) return false;
        if (q && !`${d.name} ${d.country} ${d.category} ${d.tagline}`.toLowerCase().includes(q)) return false;
        return true;
      });
      countEl.textContent = `Showing ${list.length} destination${list.length === 1 ? "" : "s"}`;
      if (!list.length) {
        grid.innerHTML = `<div class="col-12 text-center py-5"><i class="fa-solid fa-compass fa-3x text-turquoise mb-3"></i><h4>No matching destinations found</h4><p class="text-muted">Try clearing your search or switching to All destinations.</p></div>`;
        return;
      }
      grid.innerHTML = list
        .map((d) => `<div class="col-lg-4 col-md-6">${WN.renderDestCard(d)}</div>`)
        .join("");
    }

    searchEl.addEventListener("input", render);
    regionEl.addEventListener("change", render);
    render();
  },

  /* ---------- TOUR PACKAGES PAGE ---------- */
  initPackages() {
    const params = new URLSearchParams(location.search);
    const searchEl = document.getElementById("pkgSearch");
    const budgetEl = document.getElementById("pkgBudget");
    const budgetValEl = document.getElementById("pkgBudgetVal");
    const durationEl = document.getElementById("pkgDuration");
    const dateEl = document.getElementById("pkgDate");
    const sortEl = document.getElementById("pkgSort");
    const catEl = document.getElementById("pkgCategory");
    const grid = document.getElementById("pkgGrid");
    const countEl = document.getElementById("pkgCount");

    let typeFilter = params.get("type") || "all";
    if (params.get("search")) searchEl.value = params.get("search");
    if (params.get("date")) dateEl.value = params.get("date");
    if (params.get("duration")) durationEl.value = params.get("duration");
    if (params.get("budget") && params.get("budget") !== "all") {
      budgetEl.value = params.get("budget");
    }

    function syncBudgetLabel() {
      budgetValEl.textContent = WN.fmtPrice(budgetEl.value);
    }
    syncBudgetLabel();

    document.querySelectorAll("[data-pkg-type]").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.pkgType === typeFilter);
      btn.addEventListener("click", () => {
        typeFilter = btn.dataset.pkgType;
        document.querySelectorAll("[data-pkg-type]").forEach((b) => b.classList.toggle("active", b === btn));
        render();
      });
    });

    function render() {
      const q = (searchEl.value || "").trim().toLowerCase();
      const maxBudget = Number(budgetEl.value);
      const dur = durationEl.value;
      const cat = catEl.value;
      const selDate = dateEl.value;
      const sort = sortEl.value;

      let list = WN_DATA.packages.filter((p) => {
        if (typeFilter !== "all" && p.type !== typeFilter) return false;
        if (p.price > maxBudget) return false;
        if (dur === "short" && p.days > 5) return false;
        if (dur === "medium" && (p.days < 6 || p.days > 7)) return false;
        if (dur === "long" && p.days < 8) return false;
        if (cat !== "all" && !p.category.toLowerCase().includes(cat.toLowerCase())) return false;
        if (q && !`${p.title} ${p.location} ${p.category} ${p.summary} ${p.type}`.toLowerCase().includes(q)) return false;
        return true;
      });

      if (sort === "price-asc") list.sort((a, b) => a.price - b.price);
      else if (sort === "price-desc") list.sort((a, b) => b.price - a.price);
      else if (sort === "rating") list.sort((a, b) => b.rating - a.rating);
      else if (sort === "duration") list.sort((a, b) => a.days - b.days);

      const dateNote = selDate ? ` &middot; Travel date: <strong>${selDate}</strong>` : "";
      countEl.innerHTML = `Showing <strong>${list.length}</strong> curated package${list.length === 1 ? "" : "s"}${dateNote}`;

      if (!list.length) {
        grid.innerHTML = `
          <div class="col-12 text-center py-5">
            <i class="fa-solid fa-suitcase-rolling fa-3x text-turquoise mb-3"></i>
            <h4>No packages match those filters</h4>
            <p class="text-muted">Try increasing your budget slider or resetting filters to explore all tours.</p>
            <button class="btn-wn btn-wn-sunset btn-wn-sm" onclick="document.getElementById('pkgResetBtn').click()">Reset All Filters</button>
          </div>`;
        return;
      }

      grid.innerHTML = list
        .map((p) => `<div class="col-xl-4 col-md-6">${WN.renderPackageCard(p)}</div>`)
        .join("");
    }

    searchEl.addEventListener("input", render);
    budgetEl.addEventListener("input", () => {
      syncBudgetLabel();
      render();
    });
    durationEl.addEventListener("change", render);
    dateEl.addEventListener("change", render);
    sortEl.addEventListener("change", render);
    catEl.addEventListener("change", render);

    document.getElementById("pkgResetBtn").addEventListener("click", () => {
      searchEl.value = "";
      budgetEl.value = 2500;
      durationEl.value = "all";
      catEl.value = "all";
      dateEl.value = "";
      sortEl.value = "featured";
      typeFilter = "all";
      document.querySelectorAll("[data-pkg-type]").forEach((b) => b.classList.toggle("active", b.dataset.pkgType === "all"));
      syncBudgetLabel();
      render();
    });

    render();
  },

  /* ---------- PACKAGE DETAILS PAGE ---------- */
  initPackageDetails() {
    const id = new URLSearchParams(location.search).get("id");
    const pkg = WN_DATA.packages.find((p) => p.id === id) || WN_DATA.packages[0];
    document.title = `${pkg.title} | WANDERNEST`;

    // Breadcrumb & hero
    document.getElementById("pdBreadcrumbName").textContent = pkg.title;
    document.getElementById("pdTitle").textContent = pkg.title;
    document.getElementById("pdLocation").textContent = pkg.location;
    document.getElementById("pdTypeBadge").textContent = pkg.type === "domestic" ? "Domestic Getaway" : "International Tour";
    document.getElementById("pdDuration").textContent = `${pkg.days} Days / ${pkg.nights} Nights`;
    document.getElementById("pdGroup").textContent = pkg.groupSize;
    document.getElementById("pdDifficulty").textContent = pkg.difficulty;
    document.getElementById("pdRating").textContent = `${pkg.rating} (${pkg.reviews} verified reviews)`;
    document.getElementById("pdSummary").textContent = pkg.summary;

    // Gallery Swiper
    const mainWrap = document.getElementById("pdMainGallery");
    const thumbWrap = document.getElementById("pdThumbGallery");
    mainWrap.innerHTML = pkg.gallery
      .map((img) => `<div class="swiper-slide"><img src="${img}" alt="${pkg.alt}" class="img-cover" style="height:440px;"></div>`)
      .join("");
    thumbWrap.innerHTML = pkg.gallery
      .map((img) => `<div class="swiper-slide"><img src="${img}" alt="${pkg.alt}" class="img-cover"></div>`)
      .join("");

    const thumbsSwiper = new Swiper("#pdThumbsSwiper", {
      spaceBetween: 12,
      slidesPerView: Math.min(pkg.gallery.length, 4),
      watchSlidesProgress: true,
    });
    new Swiper("#pdMainSwiper", {
      spaceBetween: 10,
      loop: true,
      navigation: { nextEl: ".pd-next", prevEl: ".pd-prev" },
      pagination: { el: ".pd-pag", clickable: true },
      thumbs: { swiper: thumbsSwiper },
    });

    // Highlights, Inclusions, Exclusions
    document.getElementById("pdHighlights").innerHTML = pkg.highlights
      .map((h) => `<li class="mb-2 d-flex gap-2"><i class="fa-solid fa-circle-check text-turquoise mt-1"></i><span>${h}</span></li>`)
      .join("");
    document.getElementById("pdInclusions").innerHTML = pkg.inclusions
      .map((i) => `<li class="mb-2"><i class="fa-solid fa-check text-success me-2"></i>${i}</li>`)
      .join("");
    document.getElementById("pdExclusions").innerHTML = pkg.exclusions
      .map((e) => `<li class="mb-2"><i class="fa-solid fa-xmark text-danger me-2"></i>${e}</li>`)
      .join("");

    // Itinerary Accordion
    document.getElementById("pdItinerary").innerHTML = pkg.itinerary
      .map(
        (step, idx) => `
      <div class="accordion-item">
        <h2 class="accordion-header">
          <button class="accordion-button ${idx === 0 ? "" : "collapsed"}" type="button" data-bs-toggle="collapse" data-bs-target="#pdDay${step.day}">
            <span class="wn-day-badge">Day ${step.day}</span>
            <span>${step.title}</span>
          </button>
        </h2>
        <div id="pdDay${step.day}" class="accordion-collapse collapse ${idx === 0 ? "show" : ""}" data-bs-parent="#pdItinerary">
          <div class="accordion-body">${step.desc}</div>
        </div>
      </div>`
      )
      .join("");

    // Available dates pills
    const dateSelect = document.getElementById("pdDate");
    dateSelect.value = pkg.availableDates[0] || "";
    dateSelect.min = new Date().toISOString().split("T")[0];
    document.getElementById("pdQuickDates").innerHTML = pkg.availableDates
      .map((dt) => `<button type="button" class="filter-pill py-1 px-2 small" onclick="document.getElementById('pdDate').value='${dt}'">${dt}</button>`)
      .join("");

    // Booking card pricing calculator
    document.getElementById("pdOldPrice").textContent = WN.fmtPrice(pkg.oldPrice);
    document.getElementById("pdUnitPrice").textContent = WN.fmtPrice(pkg.price);
    const guestsEl = document.getElementById("pdGuests");
    const totalEl = document.getElementById("pdTotalPrice");
    const updateTotal = () => {
      totalEl.textContent = WN.fmtPrice((parseInt(guestsEl.value, 10) || 1) * pkg.price);
    };
    guestsEl.addEventListener("change", updateTotal);
    updateTotal();

    document.getElementById("pdBookingForm").addEventListener("submit", (e) => {
      e.preventDefault();
      const name = document.getElementById("pdName").value.trim();
      const email = document.getElementById("pdEmail").value.trim();
      const phone = document.getElementById("pdPhone").value.trim();
      if (!name || !email.includes("@") || !phone || !dateSelect.value) {
        WN.showToast("Please fill in your name, email, phone, and preferred travel date.", "warning");
        return;
      }
      WN.showToast(`Booking enquiry sent for "${pkg.title}"! Our travel expert will contact ${name} shortly.`, "success");
      e.target.reset();
      dateSelect.value = pkg.availableDates[0] || "";
      updateTotal();
    });

    // Related packages
    const related = WN_DATA.packages.filter((p) => p.id !== pkg.id).slice(0, 3);
    document.getElementById("pdRelated").innerHTML = related
      .map((p) => `<div class="col-lg-4 col-md-6">${WN.renderPackageCard(p)}</div>`)
      .join("");
  },

  /* ---------- EXPERIENCES PAGE ---------- */
  initExperiences() {
    const grid = document.getElementById("expFullGrid");
    let catFilter = "all";

    document.querySelectorAll("[data-exp-cat]").forEach((btn) => {
      btn.addEventListener("click", () => {
        catFilter = btn.dataset.expCat;
        document.querySelectorAll("[data-exp-cat]").forEach((b) => b.classList.toggle("active", b === btn));
        render();
      });
    });

    function render() {
      const list = WN_DATA.experiences.filter((e) => catFilter === "all" || e.category.toLowerCase().includes(catFilter.toLowerCase()));
      grid.innerHTML = list
        .map(
          (e) => `
        <div class="col-lg-6" id="${e.id}">
          <div class="itinerary-feature-card">
            <div class="row g-0 h-100">
              <div class="col-sm-5">
                <div class="itinerary-media">
                  <img src="${e.image}" alt="${e.alt}" class="img-cover" loading="lazy">
                  <span class="pkg-duration-strip"><i class="fa-solid ${e.icon} text-sunset"></i> ${e.category}</span>
                </div>
              </div>
              <div class="col-sm-7 p-4 d-flex flex-column">
                <span class="small fw-bold text-uppercase text-turquoise mb-1">${e.location}</span>
                <h3 class="h4 mb-2">${e.title}</h3>
                <p class="small text-body mb-3">${e.desc}</p>
                <div class="d-flex flex-wrap gap-2 mb-3">
                  <span class="badge bg-light text-navy border rounded-pill px-3 py-2"><i class="fa-regular fa-clock text-ocean me-1"></i> ${e.duration}</span>
                  <span class="badge bg-light text-navy border rounded-pill px-3 py-2"><i class="fa-solid fa-signal text-sunset me-1"></i> ${e.difficulty}</span>
                </div>
                <div class="mt-auto d-flex justify-content-between align-items-center pt-3 border-top">
                  <div><small class="text-muted d-block">Starting from</small><strong class="fs-5 text-ocean font-display">${WN.fmtPrice(e.priceFrom)}</strong></div>
                  <button class="btn-wn btn-wn-sunset btn-wn-sm" onclick="WN.openBookingModal('${e.title} Experience', ${e.priceFrom})">Book Experience</button>
                </div>
              </div>
            </div>
          </div>
        </div>`
        )
        .join("");
    }
    render();
  },

  /* ---------- ABOUT PAGE ---------- */
  initAbout() {
    const teamGrid = document.getElementById("aboutTeamGrid");
    if (teamGrid) {
      teamGrid.innerHTML = WN_DATA.team
        .map(
          (m, i) => `
        <div class="col-lg-3 col-sm-6" data-aos="fade-up" data-aos-delay="${i * 90}">
          <div class="team-card h-100">
            <div class="team-media"><img src="${m.image}" alt="${m.alt}" class="img-cover-top" loading="lazy"></div>
            <div class="team-body">
              <h4 class="h5 mb-1">${m.name}</h4>
              <span class="small fw-semibold text-turquoise d-block mb-2">${m.role}</span>
              <p class="small text-muted mb-0">${m.bio}</p>
            </div>
          </div>
        </div>`
        )
        .join("");
    }
  },

  /* ---------- BLOG PAGE ---------- */
  initBlog() {
    const grid = document.getElementById("blogFullGrid");
    const searchEl = document.getElementById("blogSearch");
    let catFilter = "all";

    document.querySelectorAll("[data-blog-cat]").forEach((btn) => {
      btn.addEventListener("click", () => {
        catFilter = btn.dataset.blogCat;
        document.querySelectorAll("[data-blog-cat]").forEach((b) => b.classList.toggle("active", b === btn));
        render();
      });
    });

    function render() {
      const q = (searchEl.value || "").trim().toLowerCase();
      const list = WN_DATA.blogs.filter((b) => {
        if (catFilter !== "all" && b.category !== catFilter) return false;
        if (q && !`${b.title} ${b.excerpt} ${b.category} ${b.author}`.toLowerCase().includes(q)) return false;
        return true;
      });
      if (!list.length) {
        grid.innerHTML = `<div class="col-12 text-center py-5"><h4>No articles found</h4><p class="text-muted">Try a different keyword or select All categories.</p></div>`;
        return;
      }
      grid.innerHTML = list
        .map((b) => `<div class="col-lg-4 col-md-6">${WN.renderBlogCard(b)}</div>`)
        .join("");
    }

    searchEl.addEventListener("input", render);
    render();
  },

  /* ---------- CONTACT PAGE ---------- */
  initContact() {
    const form = document.getElementById("contactPageForm");
    if (!form) return;
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const name = document.getElementById("ctName").value.trim();
      const email = document.getElementById("ctEmail").value.trim();
      const message = document.getElementById("ctMessage").value.trim();
      if (!name || !email.includes("@") || !message) {
        WN.showToast("Please complete your name, valid email, and message.", "warning");
        return;
      }
      form.reset();
      WN.showToast(`Thank you, ${name}! Our travel specialists will reply within 2 business hours.`, "success");
    });
  },
};

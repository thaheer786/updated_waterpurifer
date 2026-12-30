// Section 1: Header Email / Inquiry Modal
const openEmailModalBtn = document.getElementById("openEmailModal");
const closeEmailModalBtn = document.getElementById("closeEmailModal");
const cancelEmailModalBtn = document.getElementById("cancelEmailModal");
const emailModal = document.getElementById("emailModal");
const inquiryForm = document.getElementById("inquiryForm");
const formFeedback = document.getElementById("formFeedback");

function openModal() {
  if (!emailModal) return;
  emailModal.hidden = false;
  emailModal.setAttribute("aria-hidden", "false");
  const firstInput = document.getElementById("senderName");
  if (firstInput) firstInput.focus();
}

function closeModal() {
  if (!emailModal) return;
  emailModal.hidden = true;
  emailModal.setAttribute("aria-hidden", "true");
  if (formFeedback) {
    formFeedback.textContent = "";
    formFeedback.className = "form-feedback";
  }
}

if (openEmailModalBtn) {
  openEmailModalBtn.addEventListener("click", openModal);
}

if (closeEmailModalBtn) {
  closeEmailModalBtn.addEventListener("click", closeModal);
}

if (cancelEmailModalBtn) {
  cancelEmailModalBtn.addEventListener("click", closeModal);
}

if (emailModal) {
  emailModal.addEventListener("click", (event) => {
    if (event.target === emailModal) {
      closeModal();
    }
  });
}

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && emailModal && !emailModal.hidden) {
    closeModal();
  }
});

if (inquiryForm) {
  inquiryForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const name = document.getElementById("senderName").value.trim();
    const email = document.getElementById("senderEmail").value.trim();
    const phone = document.getElementById("senderPhone").value.trim();
    const message = document.getElementById("inquiryMessage").value.trim();

    if (!name || !email || !phone || !message) {
      formFeedback.textContent = "Please fill in all fields before sending your inquiry.";
      formFeedback.className = "form-feedback is-error";
      return;
    }

    formFeedback.textContent =
      "Thank you! Your inquiry for Sunexa Filtration Private Limited has been recorded (preview mode).";
    formFeedback.className = "form-feedback is-success";
    inquiryForm.reset();
  });
}

// Section 2: Navigation Dropdowns & Search
const dropdownToggles = document.querySelectorAll(".nav-dropdown-toggle");

function closeAllDropdowns(exceptToggle = null) {
  dropdownToggles.forEach((toggle) => {
    if (toggle === exceptToggle) return;
    toggle.setAttribute("aria-expanded", "false");
    const menuId = toggle.getAttribute("aria-controls");
    const menu = menuId ? document.getElementById(menuId) : null;
    if (menu) menu.hidden = true;
  });
}

dropdownToggles.forEach((toggle) => {
  toggle.addEventListener("click", (event) => {
    event.stopPropagation();
    const isExpanded = toggle.getAttribute("aria-expanded") === "true";
    const menuId = toggle.getAttribute("aria-controls");
    const menu = menuId ? document.getElementById(menuId) : null;

    closeAllDropdowns(toggle);
    toggle.setAttribute("aria-expanded", String(!isExpanded));
    if (menu) menu.hidden = isExpanded;
  });
});

document.addEventListener("click", (event) => {
  if (!event.target.closest(".nav-dropdown")) {
    closeAllDropdowns();
  }
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    closeAllDropdowns();
  }
});

const navSearchForm = document.getElementById("navSearchForm");
const navSearchInput = document.getElementById("navSearchInput");

if (navSearchForm && navSearchInput) {
  navSearchForm.addEventListener("submit", (event) => {
    const query = navSearchInput.value.trim();
    if (!query) {
      event.preventDefault();
      navSearchInput.focus();
      return;
    }
    const productsSection = document.getElementById("products");
    if (!productsSection) {
      event.preventDefault();
      navSearchInput.setCustomValidity("");
      navSearchInput.placeholder = `No products yet for "${query}"`;
      navSearchInput.value = "";
      setTimeout(() => {
        navSearchInput.placeholder = "Search Products/Services";
      }, 2400);
    }
  });
}

// Section 3: Product Category Strip Active Selection
const categoryCards = document.querySelectorAll(".category-card");
const productCards = document.querySelectorAll(".product-card");
const productsTrack = document.getElementById("productsTrack");
const productsPrevBtn = document.getElementById("productsPrevBtn");
const productsNextBtn = document.getElementById("productsNextBtn");

categoryCards.forEach((card) => {
  card.addEventListener("click", () => {
    categoryCards.forEach((item) => {
      item.classList.remove("is-active");
      item.setAttribute("aria-selected", "false");
    });
    card.classList.add("is-active");
    card.setAttribute("aria-selected", "true");

    const selectedCategory = card.dataset.category;
    let firstMatch = null;
    productCards.forEach((prod) => {
      const matches = prod.dataset.category === selectedCategory;
      prod.classList.toggle("is-highlighted", matches);
      if (matches && !firstMatch) firstMatch = prod;
    });

    if (firstMatch && productsTrack) {
      pauseAutoScrollTemporarily();
      const targetLeft =
        firstMatch.offsetLeft - productsTrack.offsetLeft - 4;
      productsTrack.scrollTo({ left: Math.max(0, targetLeft), behavior: "smooth" });
    }
  });
});

// Section 4: Continuous Seamless Auto-Scroll Carousel (Arrows + Drag + Hover Pause)
let autoScrollRafId = null;
let lastFrameTime = null;
let autoScrollResumeTimer = null;
let isAutoScrollPaused = false;
let isUserHovering = false;
let isDragging = false;
let dragStartX = 0;
let dragStartScrollLeft = 0;
let dragMoved = false;
let loopWidth = 0;
let autoScrollPos = 0;

// Speed in pixels per second (smooth, readable continuous glide)
const AUTO_SCROLL_SPEED = 55;

function setupInfiniteTrack() {
  if (!productsTrack || productsTrack.dataset.cloned === "true") return;
  const originalCards = Array.from(productsTrack.querySelectorAll(".product-card"));
  originalCards.forEach((card) => {
    const clone = card.cloneNode(true);
    clone.setAttribute("aria-hidden", "true");
    clone.dataset.clone = "true";
    productsTrack.appendChild(clone);
  });
  productsTrack.dataset.cloned = "true";
  measureLoopWidth();
}

window.balajiRefreshCarousel = function () {
  if (!productsTrack) return;
  productsTrack.querySelectorAll('.product-card[data-clone="true"]').forEach((c) => c.remove());
  productsTrack.dataset.cloned = "false";
  autoScrollPos = 0;
  productsTrack.scrollLeft = 0;
  setupInfiniteTrack();
  measureLoopWidth();
  updateCarouselButtons();
};

function measureLoopWidth() {
  if (!productsTrack) return;
  const firstClone = productsTrack.querySelector('.product-card[data-clone="true"]');
  if (firstClone) {
    loopWidth = firstClone.offsetLeft - productsTrack.offsetLeft;
  } else {
    loopWidth = productsTrack.scrollWidth / 2;
  }
}

function wrapScrollPosition() {
  if (!productsTrack || loopWidth <= 0) return;
  if (autoScrollPos >= loopWidth) {
    autoScrollPos -= loopWidth;
  } else if (autoScrollPos < 0) {
    autoScrollPos += loopWidth;
  }
  productsTrack.scrollLeft = autoScrollPos;
}

function getScrollStep() {
  if (!productsTrack) return 260;
  const firstCard = productsTrack.querySelector(".product-card");
  if (!firstCard) return 260;
  const style = window.getComputedStyle(productsTrack);
  const gap = parseFloat(style.gap) || 16;
  return firstCard.getBoundingClientRect().width + gap;
}

function updateCarouselButtons() {
  if (!productsPrevBtn || !productsNextBtn) return;
  productsPrevBtn.disabled = false;
  productsNextBtn.disabled = false;
}

function scrollCarousel(direction) {
  if (!productsTrack) return;
  const step = getScrollStep();
  const target = productsTrack.scrollLeft + direction * step;
  productsTrack.scrollTo({ left: target, behavior: "smooth" });
  setTimeout(() => {
    autoScrollPos = productsTrack.scrollLeft;
    wrapScrollPosition();
  }, 450);
}

function autoScrollFrame(timestamp) {
  if (!productsTrack) return;
  if (lastFrameTime === null) {
    lastFrameTime = timestamp;
  }
  const deltaSec = Math.min((timestamp - lastFrameTime) / 1000, 0.05);
  lastFrameTime = timestamp;

  const modalOpen = emailModal && !emailModal.hidden;
  if (!isAutoScrollPaused && !isUserHovering && !isDragging && !document.hidden && !modalOpen) {
    if (loopWidth <= 0) measureLoopWidth();
    autoScrollPos += AUTO_SCROLL_SPEED * deltaSec;
    wrapScrollPosition();
  }

  autoScrollRafId = requestAnimationFrame(autoScrollFrame);
}

function startAutoScroll() {
  if (!productsTrack) return;
  if (autoScrollRafId !== null) return;
  autoScrollPos = productsTrack.scrollLeft;
  lastFrameTime = null;
  autoScrollRafId = requestAnimationFrame(autoScrollFrame);
}

function pauseAutoScrollTemporarily(ms = 3500) {
  isAutoScrollPaused = true;
  clearTimeout(autoScrollResumeTimer);
  autoScrollResumeTimer = setTimeout(() => {
    if (productsTrack) autoScrollPos = productsTrack.scrollLeft;
    isAutoScrollPaused = false;
    lastFrameTime = null;
  }, ms);
}

if (productsTrack) {
  setupInfiniteTrack();

  window.addEventListener("resize", () => {
    measureLoopWidth();
    updateCarouselButtons();
  });

  window.addEventListener("balaji:langchange", () => {
    setTimeout(() => {
      measureLoopWidth();
      wrapScrollPosition();
    }, 30);
  });

  // Pause gently on card hover, resume immediately when mouse leaves
  productsTrack.addEventListener("mouseenter", () => {
    isUserHovering = true;
  });
  productsTrack.addEventListener("mouseleave", () => {
    isUserHovering = false;
    isDragging = false;
    autoScrollPos = productsTrack.scrollLeft;
    lastFrameTime = null;
    productsTrack.classList.remove("is-dragging");
  });

  // Mouse click-and-drag scrolling
  productsTrack.addEventListener("mousedown", (event) => {
    if (event.target.closest("button")) return;
    isDragging = true;
    dragMoved = false;
    dragStartX = event.pageX - productsTrack.offsetLeft;
    dragStartScrollLeft = productsTrack.scrollLeft;
    productsTrack.classList.add("is-dragging");
    pauseAutoScrollTemporarily();
  });

  window.addEventListener("mousemove", (event) => {
    if (!isDragging) return;
    const x = event.pageX - productsTrack.offsetLeft;
    const walk = x - dragStartX;
    if (Math.abs(walk) > 4) dragMoved = true;
    autoScrollPos = dragStartScrollLeft - walk;
    wrapScrollPosition();
  });

  window.addEventListener("mouseup", () => {
    if (!isDragging) return;
    isDragging = false;
    productsTrack.classList.remove("is-dragging");
  });

  // Touch / trackpad interaction pauses auto-scroll briefly
  productsTrack.addEventListener("touchstart", () => pauseAutoScrollTemporarily(), { passive: true });
  productsTrack.addEventListener("wheel", () => pauseAutoScrollTemporarily(), { passive: true });

  // Event delegation so Get Quote works on both original and cloned cards
  const inquiryMessageInput = document.getElementById("inquiryMessage");
  productsTrack.addEventListener("click", (event) => {
    const btn = event.target.closest(".btn-quote");
    if (!btn) return;
    if (dragMoved) {
      dragMoved = false;
      return;
    }
    const card = btn.closest(".product-card");
    const productName = card ? card.dataset.product : "";
    const productPrice = card ? card.dataset.price : "";
    if (inquiryMessageInput && productName) {
      inquiryMessageInput.value = `Hello Sunexa Filtration, I would like a quote for: ${productName} (${productPrice}).`;
    }
    openModal();
  });

  updateCarouselButtons();
  startAutoScroll();
}

if (productsPrevBtn) {
  productsPrevBtn.addEventListener("click", () => {
    pauseAutoScrollTemporarily();
    scrollCarousel(-1);
  });
}

if (productsNextBtn) {
  productsNextBtn.addEventListener("click", () => {
    pauseAutoScrollTemporarily();
    scrollCarousel(1);
  });
}

// Wire nav search bar to scroll to and highlight matching product cards
if (navSearchForm && navSearchInput) {
  navSearchForm.addEventListener("submit", (event) => {
    const query = navSearchInput.value.trim().toLowerCase();
    if (!query || !productsTrack) return;
    event.preventDefault();
    const allCards = productsTrack.querySelectorAll('.product-card:not([data-clone="true"])');
    let firstMatch = null;
    allCards.forEach((card) => {
      const text = card.textContent.toLowerCase();
      const matched = text.includes(query);
      card.classList.toggle("is-highlighted", matched);
      if (matched && !firstMatch) firstMatch = card;
    });
    const section = document.getElementById("products");
    if (section) section.scrollIntoView({ behavior: "smooth", block: "nearest" });
    if (firstMatch) {
      pauseAutoScrollTemporarily(6000);
      const targetLeft = firstMatch.offsetLeft - productsTrack.offsetLeft - 4;
      productsTrack.scrollTo({ left: Math.max(0, targetLeft), behavior: "smooth" });
    }
  });
}

// Section 5: About Read More Toggle & Contact Us Button
const aboutReadMoreBtn = document.getElementById("aboutReadMoreBtn");
const aboutMoreText = document.getElementById("aboutMoreText");
const aboutContactBtn = document.getElementById("aboutContactBtn");

if (aboutReadMoreBtn && aboutMoreText) {
  aboutReadMoreBtn.addEventListener("click", () => {
    const isExpanded = aboutReadMoreBtn.getAttribute("aria-expanded") === "true";
    aboutMoreText.hidden = isExpanded;
    aboutReadMoreBtn.setAttribute("aria-expanded", String(!isExpanded));
    aboutReadMoreBtn.textContent = isExpanded ? "Read More..." : "Read Less";
  });
}

if (aboutContactBtn) {
  aboutContactBtn.addEventListener("click", () => {
    openModal();
  });
}

// Section 6: Product Range Quote Buttons & Floating Back-to-Top
const productRangeSection = document.getElementById("product-range");
if (productRangeSection) {
  const inquiryMessageInput = document.getElementById("inquiryMessage");
  productRangeSection.addEventListener("click", (event) => {
    const btn = event.target.closest(".btn-quote");
    if (!btn) return;
    const card = btn.closest(".product-card");
    const productName = card ? card.dataset.product : "";
    const productPrice = card ? card.dataset.price : "";
    if (inquiryMessageInput && productName) {
      inquiryMessageInput.value = `Hello Sunexa Filtration, I would like a quote for: ${productName} (${productPrice}).`;
    }
    openModal();
  });
}

const backToTopBtn = document.getElementById("backToTopBtn");
if (backToTopBtn) {
  function toggleBackToTop() {
    backToTopBtn.hidden = window.scrollY < 320;
  }
  window.addEventListener("scroll", toggleBackToTop, { passive: true });
  toggleBackToTop();

  backToTopBtn.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
}

// Section 8: Bajaj Finserv EMI Inquiry Button
const emiInquireBtn = document.getElementById("emiInquireBtn");
if (emiInquireBtn) {
  emiInquireBtn.addEventListener("click", () => {
    const inquiryMessageInput = document.getElementById("inquiryMessage");
    if (inquiryMessageInput) {
      inquiryMessageInput.value =
        "Hello Sunexa Filtration, I would like to inquire about Bajaj Finserv EMI Finance availability.";
    }
    openModal();
  });
}

// Header Admin Portal Modal
const openAdminModalBtn = document.getElementById("openAdminModal");
const closeAdminModalBtn = document.getElementById("closeAdminModal");
const cancelAdminModalBtn = document.getElementById("cancelAdminModal");
const adminModal = document.getElementById("adminModal");
const adminLoginForm = document.getElementById("adminLoginForm");
const adminFeedback = document.getElementById("adminFeedback");

function openAdminModal() {
  if (!adminModal) return;
  adminModal.hidden = false;
  adminModal.setAttribute("aria-hidden", "false");
  const usernameInput = document.getElementById("adminUsername");
  if (usernameInput) usernameInput.focus();
}

function closeAdminModal() {
  if (!adminModal) return;
  adminModal.hidden = true;
  adminModal.setAttribute("aria-hidden", "true");
  if (adminFeedback) {
    adminFeedback.textContent = "";
    adminFeedback.className = "form-feedback";
  }
}

if (openAdminModalBtn) {
  openAdminModalBtn.addEventListener("click", openAdminModal);
}
if (closeAdminModalBtn) {
  closeAdminModalBtn.addEventListener("click", closeAdminModal);
}
if (cancelAdminModalBtn) {
  cancelAdminModalBtn.addEventListener("click", closeAdminModal);
}
if (adminModal) {
  adminModal.addEventListener("click", (event) => {
    if (event.target === adminModal) closeAdminModal();
  });
}
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && adminModal && !adminModal.hidden) {
    closeAdminModal();
  }
});
if (adminLoginForm) {
  adminLoginForm.addEventListener("submit", async (event) => {
    event.preventDefault();
    const username = document.getElementById("adminUsername").value.trim();
    const password = document.getElementById("adminPassword").value;
    if (!username || !password) {
      adminFeedback.textContent = "Please enter both Admin Username and password.";
      adminFeedback.className = "form-feedback is-error";
      return;
    }

    const submitBtn = adminLoginForm.querySelector('button[type="submit"]');
    const originalText = submitBtn ? submitBtn.textContent : "";
    if (submitBtn) {
      submitBtn.disabled = true;
      submitBtn.textContent = "Signing in...";
    }
    adminFeedback.textContent = "Connecting to Admin Portal...";
    adminFeedback.className = "form-feedback";

    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, password }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || !data.token) {
        throw new Error(data.error || "Invalid username or password.");
      }
      try {
        localStorage.setItem("balaji_admin_token", data.token);
      } catch {
        // Ignore storage errors
      }
      adminFeedback.textContent = "Login successful! Redirecting to dashboard...";
      adminFeedback.className = "form-feedback is-success";
      window.location.href = "admin.html";
    } catch (err) {
      adminFeedback.textContent = err.message || "Unable to reach admin server.";
      adminFeedback.className = "form-feedback is-error";
      if (submitBtn) {
        submitBtn.disabled = false;
        submitBtn.textContent = originalText;
      }
    }
  });
}

// Water Purifiers Detail Page: Accordion, Thumbnails, Active Sidebar Highlight, Quotes & Search
const wpAccHeaders = document.querySelectorAll(".wp-acc-header");
wpAccHeaders.forEach((header) => {
  header.addEventListener("click", () => {
    const isExpanded = header.getAttribute("aria-expanded") === "true";
    const listId = header.getAttribute("aria-controls");
    const list = listId ? document.getElementById(listId) : null;
    header.setAttribute("aria-expanded", String(!isExpanded));
    header.classList.toggle("is-open", !isExpanded);
    if (list) list.hidden = isExpanded;
  });
});

const wpSidebarLinks = document.querySelectorAll('.wp-acc-list a[href^="#"]');
wpSidebarLinks.forEach((link) => {
  link.addEventListener("click", () => {
    wpSidebarLinks.forEach((item) => item.classList.remove("is-active"));
    link.classList.add("is-active");
  });
});

const wpProductList = document.getElementById("wpProductList");
if (wpProductList) {
  const inquiryMessageInput = document.getElementById("inquiryMessage");

  wpProductList.addEventListener("click", (event) => {
    // Thumbnail switcher
    const thumb = event.target.closest(".wp-thumb");
    if (thumb) {
      const card = thumb.closest(".wp-detail-card");
      const mainImg = card ? card.querySelector(".wp-main-img") : null;
      const newSrc = thumb.dataset.img;
      if (mainImg && newSrc) {
        mainImg.src = newSrc;
      }
      if (card) {
        card.querySelectorAll(".wp-thumb").forEach((t) => t.classList.remove("is-active"));
      }
      thumb.classList.add("is-active");
      return;
    }

    // Quote / Callback / Interested / Latest Price / Brochure buttons
    const cta = event.target.closest(
      ".wp-btn-callback, .wp-btn-best-quote, .wp-latest-price, .wp-brochure-btn, .wp-btn-interested"
    );
    if (!cta) return;
    const card = cta.closest(".wp-detail-card");
    const productName = card ? card.dataset.product : "Water Purifier";
    const productPrice = card ? card.dataset.price : "";
    if (inquiryMessageInput) {
      if (cta.classList.contains("wp-brochure-btn")) {
        inquiryMessageInput.value = `Hello Balaji Water Purifiers, please share the product brochure for: ${productName}.`;
      } else if (cta.classList.contains("wp-btn-callback")) {
        inquiryMessageInput.value = `Hello Balaji Water Purifiers, please request a callback regarding: ${productName} (${productPrice}).`;
      } else {
        inquiryMessageInput.value = `Hello Balaji Water Purifiers, I am interested in: ${productName} (${productPrice}). Please share the best quote.`;
      }
    }
    openModal();
  });
}

const detailSearchForm = document.getElementById("detailSearchForm");
const detailSearchInput = document.getElementById("detailSearchInput");
if (detailSearchForm && detailSearchInput && wpProductList) {
  detailSearchForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const query = detailSearchInput.value.trim().toLowerCase();
    const cards = wpProductList.querySelectorAll(".wp-detail-card");
    let firstMatch = null;
    cards.forEach((card) => {
      const matched = query ? card.textContent.toLowerCase().includes(query) : false;
      card.classList.toggle("is-highlighted", matched);
      if (matched && !firstMatch) firstMatch = card;
    });
    if (firstMatch) {
      firstMatch.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  });
}

// Services Page: Book Service buttons pre-fill the inquiry modal (delegated for live MongoDB cards)
document.addEventListener("click", (event) => {
  const btn = event.target.closest(".btn-book-service");
  if (!btn) return;
  const serviceName = btn.dataset.service || "RO Service";
  const inquiryMessageInput = document.getElementById("inquiryMessage");
  if (inquiryMessageInput) {
    inquiryMessageInput.value = `Hello Balaji Water Purifiers, I would like to book: ${serviceName}.`;
  }
  openModal();
});

// Services Page: View Details Modal
const serviceDetailsModal = document.getElementById("serviceDetailsModal");
const closeSvcDetailsModalBtn = document.getElementById("closeSvcDetailsModal");
const cancelSvcDetailsModalBtn = document.getElementById("cancelSvcDetailsModal");
const bookFromDetailsBtn = document.getElementById("bookFromDetailsBtn");
const svcDetailsTitle = document.getElementById("svcDetailsTitle");
const svcDetailsTag = document.getElementById("svcDetailsTag");
const svcDetailsPrice = document.getElementById("svcDetailsPrice");
const svcDetailsDesc = document.getElementById("svcDetailsDesc");
const svcDetailsList = document.getElementById("svcDetailsList");
let activeDetailServiceName = "";

function closeSvcDetailsModal() {
  if (!serviceDetailsModal) return;
  serviceDetailsModal.hidden = true;
  serviceDetailsModal.setAttribute("aria-hidden", "true");
}

document.querySelectorAll(".svc-btn-details").forEach((btn) => {
  btn.addEventListener("click", () => {
    // Handled by the global Quick-View popup card below so only one crisp modal opens
  });
});

// Services Page: Category filter tabs & search
const svcFilterBtns = document.querySelectorAll(".svc-filter-btn");
const svcCardsGrid = document.getElementById("svcCardsGrid");
const svcEmptyState = document.getElementById("svcEmptyState");
const serviceSearchForm = document.getElementById("serviceSearchForm");
const serviceSearchInput = document.getElementById("serviceSearchInput");
let currentSvcFilter = "all";

function applyServiceFilters() {
  if (!svcCardsGrid) return;
  const query = serviceSearchInput ? serviceSearchInput.value.trim().toLowerCase() : "";
  const cards = svcCardsGrid.querySelectorAll(".svc-photo-card");
  let visibleCount = 0;

  cards.forEach((card) => {
    const group = card.dataset.filterGroup || "";
    const matchesCategory = currentSvcFilter === "all" || group === currentSvcFilter;
    const matchesQuery = !query || card.textContent.toLowerCase().includes(query);
    const shouldShow = matchesCategory && matchesQuery;
    card.hidden = !shouldShow;
    if (shouldShow) visibleCount += 1;
  });

  if (svcEmptyState) {
    svcEmptyState.hidden = visibleCount > 0;
  }
}
window.balajiApplyServiceFilters = applyServiceFilters;

svcFilterBtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    currentSvcFilter = btn.dataset.filter || "all";
    svcFilterBtns.forEach((b) => {
      const active = b === btn;
      b.classList.toggle("is-active", active);
      b.setAttribute("aria-selected", String(active));
    });
    applyServiceFilters();
  });
});

if (serviceSearchForm && serviceSearchInput) {
  serviceSearchForm.addEventListener("submit", (event) => {
    event.preventDefault();
    applyServiceFilters();
  });
  serviceSearchInput.addEventListener("input", applyServiceFilters);
}

// Global Quick-View Popup Card (works across products, catalog items, detail cards & services)
(function initQuickViewPopup() {
  const PHONE_NUM = "918121267508";
  const PHONE_HREF = "tel:+918121267508";

  const overlay = document.createElement("div");
  overlay.className = "qv-overlay";
  overlay.id = "quickViewModal";
  overlay.hidden = true;
  overlay.setAttribute("aria-hidden", "true");
  overlay.innerHTML = `
    <div class="qv-card" role="dialog" aria-modal="true" aria-labelledby="qvTitle">
      <div class="qv-image-stage" id="qvImageStage">
        <span class="qv-category-pill" id="qvCategory">Water Purifier</span>
        <button type="button" class="qv-close-btn" id="qvCloseBtn" aria-label="Close">&times;</button>
        <img src="" alt="" class="qv-img" id="qvImg" />
      </div>
      <div class="qv-body">
        <div class="qv-meta-row">
          <span class="qv-brand" id="qvBrand">BALAJI WATER PURIFIERS</span>
          <span class="qv-status-pill" id="qvStatus">
            <span class="qv-status-dot" aria-hidden="true"></span>
            <span id="qvStatusText">In Stock</span>
          </span>
        </div>
        <h3 class="qv-title" id="qvTitle"></h3>
        <div class="qv-price-row">
          <span class="qv-price" id="qvPrice"></span>
          <span class="qv-sub-note" id="qvSubNote"></span>
        </div>
        <div class="qv-actions">
          <a
            href="https://wa.me/${PHONE_NUM}"
            target="_blank"
            rel="noopener noreferrer"
            class="qv-btn-best-price"
            id="qvBestPriceBtn"
          >
            <svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
            </svg>
            <span id="qvBestPriceLabel">Get Best Price</span>
          </a>
          <a href="${PHONE_HREF}" class="qv-btn-call" aria-label="Call +91 81212 67508">
            <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.12.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.58 2.81.7A2 2 0 0 1 22 16.92z" />
            </svg>
          </a>
        </div>
      </div>
    </div>
  `;
  document.body.appendChild(overlay);

  const qvImageStage = overlay.querySelector("#qvImageStage");
  const qvCategory = overlay.querySelector("#qvCategory");
  const qvCloseBtn = overlay.querySelector("#qvCloseBtn");
  const qvImg = overlay.querySelector("#qvImg");
  const qvBrand = overlay.querySelector("#qvBrand");
  const qvStatus = overlay.querySelector("#qvStatus");
  const qvStatusText = overlay.querySelector("#qvStatusText");
  const qvTitle = overlay.querySelector("#qvTitle");
  const qvPrice = overlay.querySelector("#qvPrice");
  const qvSubNote = overlay.querySelector("#qvSubNote");
  const qvBestPriceBtn = overlay.querySelector("#qvBestPriceBtn");
  const qvBestPriceLabel = overlay.querySelector("#qvBestPriceLabel");

  function t(str) {
    return window.balajiI18n ? window.balajiI18n.t(str) : str;
  }

  function openQuickView({ imgSrc, imgAlt, category, title, price, status, subNote, isContain }) {
    qvImg.src = imgSrc || "";
    qvImg.alt = imgAlt || title || "";
    qvImageStage.classList.toggle("is-contain", Boolean(isContain));
    qvCategory.textContent = t(category || "Water Purifiers");
    qvBrand.textContent = t("BALAJI WATER PURIFIERS");
    const resolvedStatus = status || "In Stock";
    qvStatusText.textContent = t(resolvedStatus);
    if (qvStatus) {
      qvStatus.classList.toggle("is-out", /out of stock/i.test(resolvedStatus));
    }
    qvTitle.textContent = t(title || "");
    qvPrice.textContent = t(price || "");
    qvSubNote.textContent = subNote ? t(subNote) : "";
    qvBestPriceLabel.textContent = t("Get Best Price");

    const waText = encodeURIComponent(
      `Hello Balaji Water Purifiers, I would like the best price for: ${title}${price ? " (" + price + ")" : ""}.`
    );
    qvBestPriceBtn.href = `https://wa.me/${PHONE_NUM}?text=${waText}`;

    overlay.hidden = false;
    overlay.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
    qvCloseBtn.focus();
  }

  function closeQuickView() {
    overlay.hidden = true;
    overlay.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  }

  qvCloseBtn.addEventListener("click", closeQuickView);
  overlay.addEventListener("click", (event) => {
    if (event.target === overlay) closeQuickView();
  });
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && !overlay.hidden) closeQuickView();
  });

  function getPageCategoryName() {
    const crumb = document.querySelector(".wp-breadcrumb-current");
    if (crumb && crumb.textContent.trim()) return crumb.textContent.trim();
    return "Water Purifiers";
  }

  document.addEventListener("click", (event) => {
    // Do not intercept direct button/link clicks inside cards (Get Quote, Book Now, Callback, Thumbnails, etc.)
    if (event.target.closest("a, input, textarea, select")) return;

    // 1. Service Photo Cards (clicking image, title, card body, or View Details opens Quick View)
    const svcCard = event.target.closest(".svc-photo-card");
    if (svcCard) {
      if (event.target.closest(".svc-book-pill-inline, .svc-btn-book-bottom")) return;
      const img = svcCard.querySelector(".svc-photo-wrap img");
      const isContain = svcCard.querySelector(".svc-photo-contain") !== null;
      openQuickView({
        imgSrc: img ? img.getAttribute("src") : "",
        imgAlt: img ? img.alt : "",
        category: svcCard.dataset.category || "Services",
        title: svcCard.dataset.service || "",
        price: svcCard.dataset.price || "Free Service",
        status: "Available",
        subNote: "",
        isContain,
      });
      return;
    }

    // Ignore clicks on other buttons inside product cards
    if (event.target.closest("button")) return;

    // 2. Home / Catalog Product Cards (.product-card)
    const prodCard = event.target.closest(".product-card");
    if (prodCard) {
      if (typeof dragMoved !== "undefined" && dragMoved) {
        dragMoved = false;
        return;
      }
      const img = prodCard.querySelector(".product-image-wrap img");
      const groupTitleEl = prodCard.closest(".catalog-group")?.querySelector(".catalog-group-title");
      const catLabel =
        (groupTitleEl && groupTitleEl.textContent.trim()) ||
        (prodCard.dataset.category === "filters"
          ? "Spare Parts"
          : prodCard.dataset.category === "domestic-ro-components"
          ? "Domestic"
          : prodCard.dataset.category === "commercial-ro"
          ? "Commercial"
          : "Water Purifiers");
      openQuickView({
        imgSrc: img ? img.getAttribute("src") : "",
        imgAlt: img ? img.alt : "",
        category: catLabel,
        title: prodCard.dataset.product || "",
        price: prodCard.dataset.price || "",
        status: prodCard.dataset.stock === "false" ? "Out of Stock" : "In Stock",
        subNote: prodCard.dataset.mrp || "",
        isContain: true,
      });
      return;
    }

    // 3. Detailed Category Page Cards (.wp-detail-card — clicking photo stage or title)
    const detailTrigger = event.target.closest(".wp-main-img-box, .wp-card-title");
    if (detailTrigger) {
      const detailCard = detailTrigger.closest(".wp-detail-card");
      if (!detailCard) return;
      const img = detailCard.querySelector(".wp-main-img");
      openQuickView({
        imgSrc: img ? img.getAttribute("src") : "",
        imgAlt: img ? img.alt : "",
        category: getPageCategoryName(),
        title: detailCard.dataset.product || "",
        price: detailCard.dataset.price || "",
        status: detailCard.dataset.stock === "false" ? "Out of Stock" : "In Stock",
        subNote: detailCard.dataset.mrp || "",
        isContain: true,
      });
    }
  });
})();

if (closeSvcDetailsModalBtn) {
  closeSvcDetailsModalBtn.addEventListener("click", closeSvcDetailsModal);
}
if (cancelSvcDetailsModalBtn) {
  cancelSvcDetailsModalBtn.addEventListener("click", closeSvcDetailsModal);
}
if (serviceDetailsModal) {
  serviceDetailsModal.addEventListener("click", (event) => {
    if (event.target === serviceDetailsModal) closeSvcDetailsModal();
  });
}
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && serviceDetailsModal && !serviceDetailsModal.hidden) {
    closeSvcDetailsModal();
  }
});
if (bookFromDetailsBtn) {
  bookFromDetailsBtn.addEventListener("click", () => {
    closeSvcDetailsModal();
    const inquiryMessageInput = document.getElementById("inquiryMessage");
    if (inquiryMessageInput) {
      inquiryMessageInput.value = `Hello Balaji Water Purifiers, I would like to book: ${activeDetailServiceName}.`;
    }
    openModal();
  });
}

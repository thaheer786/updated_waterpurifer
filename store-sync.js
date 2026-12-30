/* ========== Live Storefront Sync from MongoDB Atlas (/api/products & /api/services) ========== */
(function () {
  const PAGE_CATEGORY_MAP = {
    "water-purifiers.html": "Water Purifiers",
    "domestic.html": "Domestic",
    "ro-filtration-systems.html": "Commercial",
    "filters-and-spares.html": "Spare Parts",
    "softeners.html": "Softeners",
    "industrial-filtration-units.html": "Industrial",
  };

  const CATEGORY_PAGE_LINKS = {
    "Water Purifiers": { href: "water-purifiers.html", title: "Water Purifiers" },
    Domestic: { href: "domestic.html", title: "Domestic" },
    Commercial: { href: "ro-filtration-systems.html", title: "Commercial" },
    "Spare Parts": { href: "filters-and-spares.html", title: "Spare Parts" },
    Softeners: { href: "softeners.html", title: "Softeners" },
    Industrial: { href: "industrial-filtration-units.html", title: "Industrial Filtration Units" },
  };

  const CATEGORY_ORDER = [
    "Water Purifiers",
    "Domestic",
    "Commercial",
    "Spare Parts",
    "Softeners",
    "Industrial",
  ];

  function esc(str) {
    return String(str ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function formatNumber(val) {
    const n = Number(val);
    if (!Number.isFinite(n)) return String(val ?? "");
    return n.toLocaleString("en-IN");
  }

  function getPageFilename() {
    const raw = (window.location.pathname || "").split("/").pop() || "index.html";
    return raw.toLowerCase();
  }

  function mapProductCategorySlug(category) {
    const c = String(category || "").toLowerCase();
    if (c.includes("spare") || c.includes("filter")) return "filters";
    if (c.includes("domestic")) return "domestic-ro-components";
    if (c.includes("commercial")) return "commercial-ro";
    if (c.includes("industrial")) return "ro-plants";
    if (c.includes("softener")) return "water-purification-plant";
    return "ro-water-purifiers";
  }

  function inferServiceFilterGroup(svc) {
    if (svc.group) return String(svc.group).toLowerCase();
    const hay = `${svc.badge || ""} ${svc.title || ""} ${svc.description || ""}`.toLowerCase();
    if (/install/.test(hay)) return "installation";
    if (/amc|mainten/.test(hay)) return "amc";
    if (/spare|filter|spun|membrane/.test(hay)) return "spares";
    if (/commercial|plant|industrial/.test(hay)) return "commercial";
    return "repair";
  }

  function renderHomeProductCard(p, headingTag) {
    const priceNum = formatNumber(p.price);
    const unit = p.unit || "Piece";
    const priceLabel = `₹ ${priceNum}/${unit}`;
    const inStock = p.inStock !== false;
    const stockBadge = inStock
      ? `<span class="live-stock-badge">In Stock</span>`
      : `<span class="live-stock-badge is-out">Out of Stock</span>`;
    const tag = headingTag || "h4";
    const specLine = p.description
      ? p.description.length > 52
        ? p.description.slice(0, 49) + "..."
        : p.description
      : "Genuine Balaji quality & support";

    const mrpAttr = p.mrp && Number(p.mrp) > Number(p.price) ? ` data-mrp="₹ ${formatNumber(p.mrp)}"` : "";
    return `
      <article class="product-card"
        data-db-id="${esc(p._id || "")}"
        data-category="${esc(mapProductCategorySlug(p.category))}"
        data-product="${esc(p.name)}"
        data-price="${esc(priceLabel)}"${mrpAttr}
        data-stock="${inStock ? "true" : "false"}">
        <div class="product-image-wrap">
          ${stockBadge}
          <img src="${esc(p.image || "assets/cat-commercial-ro.jpg")}" alt="${esc(p.name)}" loading="lazy" />
        </div>
        <div class="product-body">
          <${tag} class="product-title" title="${esc(p.name)}">${esc(p.name)}</${tag}>
          <p class="product-price">
            <span class="price-currency">₹</span>
            <span class="price-value">${esc(priceNum)}</span><span class="price-unit">/${esc(unit)}</span>
          </p>
          <ul class="product-specs">
            <li>Category: ${esc(p.category)}</li>
            <li>Model: ${esc(p.model || "Balaji Series")}</li>
            <li>${esc(specLine)}</li>
          </ul>
          <button type="button" class="btn-quote">Get Quote</button>
        </div>
      </article>
    `;
  }

  function renderDetailCard(p) {
    const priceNum = formatNumber(p.price);
    const unit = p.unit || "Piece";
    const priceLabel = `₹ ${priceNum} / ${unit}`;
    const inStock = p.inStock !== false;
    const stockInline = inStock
      ? `<span class="wp-stock-inline">In Stock</span>`
      : `<span class="wp-stock-inline is-out">Out of Stock</span>`;
    const safeImg = esc(p.image || "assets/cat-commercial-ro.jpg");
    const safeId = esc((p.code || p._id || "item").toString().replace(/[^a-zA-Z0-9_-]/g, ""));

    const mrpAttr = p.mrp && Number(p.mrp) > Number(p.price) ? ` data-mrp="₹ ${formatNumber(p.mrp)}"` : "";
    return `
      <article
        class="wp-detail-card"
        id="${safeId}"
        data-db-id="${esc(p._id || "")}"
        data-product="${esc(p.name)}"
        data-price="${esc(priceLabel)}"${mrpAttr}
        data-stock="${inStock ? "true" : "false"}"
      >
        <div class="wp-card-header">
          <h3 class="wp-card-title">${esc(p.name)} ${stockInline}</h3>
          <button type="button" class="wp-btn-callback">
            <svg viewBox="0 0 24 24" width="14" height="14" fill="currentColor" aria-hidden="true">
              <path d="M6.62 10.79a15.05 15.05 0 0 0 6.59 6.59l2.2-2.2a1 1 0 0 1 1.01-.24c1.12.37 2.33.57 3.58.57a1 1 0 0 1 1 1V20a1 1 0 0 1-1 1C10.61 21 3 13.39 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.45.57 3.57a1 1 0 0 1-.25 1.02l-2.2 2.2z" />
            </svg>
            <span>Request Callback</span>
          </button>
        </div>

        <div class="wp-card-body">
          <div class="wp-gallery">
            <div class="wp-main-img-box">
              <img src="${safeImg}" alt="${esc(p.name)}" class="wp-main-img" />
              <button type="button" class="wp-btn-best-quote">Get Best Quote</button>
            </div>
          </div>

          <div class="wp-info">
            <div class="wp-price-row">
              <span class="wp-price">₹ ${esc(priceNum)}</span>
              <span class="wp-unit">/ ${esc(unit)}</span>
              <button type="button" class="wp-link-btn wp-latest-price">Get Latest Price</button>
            </div>

            <button type="button" class="wp-brochure-btn">
              <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                <polyline points="14 2 14 8 20 8" />
                <line x1="9" y1="15" x2="15" y2="15" />
              </svg>
              <span>Product Brochure</span>
            </button>

            <table class="wp-spec-table">
              <tbody>
                <tr><th>Category</th><td>${esc(p.category)}</td></tr>
                <tr><th>Model</th><td>${esc(p.model || "Balaji Series")}</td></tr>
                <tr><th>Availability</th><td>${inStock ? "In Stock" : "Out of Stock"}</td></tr>
                <tr><th>Brand</th><td>Balaji Water Purifiers</td></tr>
                <tr><th>Delivery</th><td>30 km Doorstep Delivery (Guntur)</td></tr>
              </tbody>
            </table>

            <p class="wp-moq"><strong>Minimum order quantity:</strong> 1 ${esc(unit)}</p>
            <p class="wp-summary">${esc(p.description || `${p.name} with genuine filters and prompt installation support in Guntur.`)}</p>

            <button type="button" class="wp-btn-interested">
              <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true">
                <path d="M20 4H4a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2zm0 4.2-8 5-8-5V6l8 5 8-5v2.2z" />
              </svg>
              <span>Yes! I am interested</span>
            </button>
          </div>
        </div>
      </article>
    `;
  }

  function renderServiceCard(s) {
    const priceText = s.price || "Free Service";
    const isFree = /free|custom/i.test(priceText);
    const priceLabel = isFree ? "ESTIMATED PRICE" : "STARTING AT";
    const group = inferServiceFilterGroup(s);

    return `
      <article
        class="svc-photo-card"
        data-db-id="${esc(s._id || "")}"
        data-filter-group="${esc(group)}"
        data-service="${esc(s.title)}"
        data-category="${esc(s.badge || "Service")}"
        data-price="${esc(priceText)}"
        data-details="${esc(s.description || "")}"
      >
        <div class="svc-card-top-bar">
          <span class="svc-photo-tag-inline">${esc(s.badge || "Service")}</span>
          <span class="svc-status-badge-top">
            <span class="svc-book-dot" aria-hidden="true"></span>
            <span>Available</span>
          </span>
        </div>
        <div class="svc-photo-wrap svc-photo-square">
          <img src="${esc(s.image || "assets/svc-ro-repair.jpg")}" alt="${esc(s.title)}" loading="lazy" />
        </div>
        <div class="svc-photo-body">
          <span class="svc-photo-brand">BALAJI WATER PURIFIERS</span>
          <h3 class="svc-photo-title">${esc(s.title)}</h3>
          <p class="svc-photo-desc">${esc(s.description || "")}</p>
          <div class="svc-photo-footer">
            <div class="svc-price-block">
              <span class="svc-price-label">${priceLabel}</span>
              <span class="svc-price-text">${esc(priceText)}</span>
            </div>
            <button type="button" class="svc-btn-book-bottom btn-book-service" data-service="${esc(s.title)}">
              <span class="svc-book-dot" aria-hidden="true"></span>
              <span>Book Now</span>
            </button>
          </div>
        </div>
      </article>
    `;
  }

  async function syncProducts() {
    const productsTrack = document.getElementById("productsTrack");
    const productRangeSection = document.getElementById("product-range");
    const wpProductList = document.getElementById("wpProductList");

    if (!productsTrack && !productRangeSection && !wpProductList) return;

    let products;
    try {
      const res = await fetch("/api/products", { cache: "no-store" });
      if (!res.ok) return;
      products = await res.json();
      if (!Array.isArray(products)) return;
    } catch {
      return; // Leave static fallback visible if API unreachable
    }

    // 1. Home page auto-scrolling carousel (#productsTrack)
    if (productsTrack && products.length > 0) {
      productsTrack.innerHTML = products.map((p) => renderHomeProductCard(p, "h3")).join("");
      if (typeof window.balajiRefreshCarousel === "function") {
        window.balajiRefreshCarousel();
      }
    }

    // 2. Home page "Our Product Range" grouped by live categories
    if (productRangeSection) {
      const container = productRangeSection.querySelector(".catalog-container");
      if (container) {
        const headerHtml = container.querySelector(".catalog-main-header")?.outerHTML || "";
        const grouped = new Map();
        products.forEach((p) => {
          const cat = p.category || "Water Purifiers";
          if (!grouped.has(cat)) grouped.set(cat, []);
          grouped.get(cat).push(p);
        });

        const orderedCats = [
          ...CATEGORY_ORDER.filter((c) => grouped.has(c)),
          ...Array.from(grouped.keys()).filter((c) => !CATEGORY_ORDER.includes(c)),
        ];

        if (orderedCats.length === 0) {
          container.innerHTML = `${headerHtml}<p class="live-empty-msg">No products listed right now. Add products from the Admin Portal.</p>`;
        } else {
          const groupsHtml = orderedCats
            .map((cat) => {
              const info = CATEGORY_PAGE_LINKS[cat] || {
                href: "water-purifiers.html",
                title: cat,
              };
              const cardsHtml = grouped
                .get(cat)
                .map((p) => renderHomeProductCard(p, "h4"))
                .join("");
              return `
                <div class="catalog-group">
                  <div class="catalog-group-header">
                    <h3 class="catalog-group-title">${esc(info.title)}</h3>
                    <a href="${esc(info.href)}" class="catalog-view-all">View All <span aria-hidden="true">&rsaquo;</span></a>
                  </div>
                  <div class="catalog-grid">${cardsHtml}</div>
                </div>
              `;
            })
            .join("");
          container.innerHTML = `${headerHtml}${groupsHtml}`;
        }
      }
    }

    // 3. Dedicated category pages (#wpProductList)
    if (wpProductList) {
      const pageFile = getPageFilename();
      const targetCategory = PAGE_CATEGORY_MAP[pageFile];
      if (targetCategory) {
        const filtered = products.filter(
          (p) => String(p.category || "").trim().toLowerCase() === targetCategory.toLowerCase()
        );
        if (filtered.length === 0) {
          wpProductList.innerHTML = `<div class="live-empty-msg">No products currently listed under <strong>${esc(targetCategory)}</strong>. Add one from the Admin Portal to display it here.</div>`;
        } else {
          wpProductList.innerHTML = filtered.map(renderDetailCard).join("");
        }
      }
    }
  }

  async function syncServices() {
    const svcCardsGrid = document.getElementById("svcCardsGrid");
    if (!svcCardsGrid) return;

    let services;
    try {
      const res = await fetch("/api/services", { cache: "no-store" });
      if (!res.ok) return;
      services = await res.json();
      if (!Array.isArray(services)) return;
    } catch {
      return; // Leave static fallback visible if API unreachable
    }

    const active = services.filter((s) => s.active !== false);
    if (active.length === 0) {
      svcCardsGrid.innerHTML = `<div class="live-empty-msg">No services currently listed. Add a service from the Admin Portal.</div>`;
    } else {
      svcCardsGrid.innerHTML = active.map(renderServiceCard).join("");
    }

    if (typeof window.balajiApplyServiceFilters === "function") {
      window.balajiApplyServiceFilters();
    }
  }

  // Run immediately once DOM is ready
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", () => {
      syncProducts();
      syncServices();
    });
  } else {
    syncProducts();
    syncServices();
  }
})();

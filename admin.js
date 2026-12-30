/* ========== Admin Dashboard Frontend (Connected to MongoDB Atlas via /api/*) ========== */
const TOKEN_KEY = "balaji_admin_token";

function getToken() {
  try {
    return localStorage.getItem(TOKEN_KEY) || "";
  } catch {
    return "";
  }
}

function setToken(token) {
  try {
    if (token) localStorage.setItem(TOKEN_KEY, token);
    else localStorage.removeItem(TOKEN_KEY);
  } catch {
    // Ignore storage issues
  }
}

async function api(url, options = {}) {
  const token = getToken();
  const headers = {
    "Content-Type": "application/json",
    ...(options.headers || {}),
  };
  if (token) headers.Authorization = `Bearer ${token}`;

  const res = await fetch(url, { ...options, headers });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    const err = new Error(data.error || `Request failed (${res.status})`);
    err.status = res.status;
    throw err;
  }
  return data;
}

function esc(str) {
  return String(str ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function formatTime(iso) {
  if (!iso) return "";
  const d = new Date(iso);
  return d.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
}

// DOM Refs
const loginScreen = document.getElementById("loginScreen");
const adminShell = document.getElementById("adminShell");
const pageLoginForm = document.getElementById("pageLoginForm");
const pageLoginMsg = document.getElementById("pageLoginMsg");
const logoutBtn = document.getElementById("logoutBtn");

const sidebarLinks = document.querySelectorAll(".sidebar-link[data-view]");
const views = document.querySelectorAll(".admin-view");

let cachedProducts = [];
let cachedServices = [];

function showLogin() {
  loginScreen.hidden = false;
  adminShell.hidden = true;
}

function showDashboard() {
  loginScreen.hidden = true;
  adminShell.hidden = false;
}

function switchView(viewName) {
  sidebarLinks.forEach((btn) => {
    btn.classList.toggle("is-active", btn.dataset.view === viewName);
  });
  views.forEach((sec) => {
    sec.hidden = sec.id !== `view-${viewName}`;
  });
  if (viewName === "dashboard") loadDashboard();
  if (viewName === "products") loadProducts();
  if (viewName === "services") loadServices();
}

sidebarLinks.forEach((btn) => {
  btn.addEventListener("click", () => switchView(btn.dataset.view));
});

// Login Form
if (pageLoginForm) {
  pageLoginForm.addEventListener("submit", async (e) => {
    e.preventDefault();
    pageLoginMsg.textContent = "";
    pageLoginMsg.className = "form-msg";
    const username = document.getElementById("pageLoginUser").value.trim();
    const password = document.getElementById("pageLoginPass").value;
    try {
      const data = await api("/api/auth/login", {
        method: "POST",
        body: JSON.stringify({ username, password }),
      });
      setToken(data.token);
      showDashboard();
      switchView("dashboard");
    } catch (err) {
      pageLoginMsg.textContent = err.message;
      pageLoginMsg.className = "form-msg is-error";
    }
  });
}

if (logoutBtn) {
  logoutBtn.addEventListener("click", () => {
    setToken("");
    showLogin();
  });
}

// ========== View 1: Dashboard Metrics ==========
async function loadDashboard() {
  try {
    const data = await api("/api/dashboard");
    document.getElementById("kpiTotalProducts").textContent = data.products.total;
    document.getElementById("kpiInStock").textContent = data.products.inStock;
    document.getElementById("kpiOutOfStock").textContent = data.products.outOfStock;
    document.getElementById("kpiCategories").textContent = data.products.categories;
    document.getElementById("badgeModelsListed").textContent = `${data.products.total} Models Listed`;

    document.getElementById("kpiTotalServices").textContent = data.services.total;
    document.getElementById("kpiAmcRepairs").textContent = data.services.amcRepairs;
    document.getElementById("kpiInstallations").textContent = data.services.installations;
    document.getElementById("kpiSparesTesting").textContent = data.services.sparesTesting;
    document.getElementById("badgeActiveServices").textContent = `${data.services.total} Active Services`;

    const list = document.getElementById("activityLogsList");
    if (!data.logs.length) {
      list.innerHTML = `<li class="activity-item"><span>No recent activity yet.</span></li>`;
    } else {
      list.innerHTML = data.logs
        .map(
          (log) => `
          <li class="activity-item">
            <div class="activity-left">
              <span class="activity-dot" aria-hidden="true"></span>
              <div>
                <strong>${esc(log.title)}</strong>
                <span>${esc(log.action)}</span>
              </div>
            </div>
            <span class="activity-time">${esc(formatTime(log.createdAt))}</span>
          </li>`
        )
        .join("");
    }
  } catch (err) {
    if (err.status === 401) showLogin();
  }
}

document.getElementById("refreshMetricsBtn").addEventListener("click", loadDashboard);

// ========== View 2: Purifier Inventory ==========
const productsTableBody = document.getElementById("productsTableBody");
const productSearchInput = document.getElementById("productSearchInput");
const stockFilterSelect = document.getElementById("stockFilterSelect");

async function loadProducts() {
  const search = productSearchInput.value.trim();
  const status = stockFilterSelect.value;
  try {
    const qs = new URLSearchParams({ search, status }).toString();
    cachedProducts = await api(`/api/products?${qs}`);
    renderProducts();
  } catch (err) {
    if (err.status === 401) showLogin();
  }
}

function renderProducts() {
  if (!cachedProducts.length) {
    productsTableBody.innerHTML = `<tr><td colspan="6" style="text-align:center;color:#64748b;padding:28px;">No products found.</td></tr>`;
    return;
  }
  productsTableBody.innerHTML = cachedProducts
    .map(
      (p) => `
      <tr data-id="${esc(p._id)}">
        <td>
          <div class="item-cell">
            <img class="item-thumb" src="${esc(p.image)}" alt="${esc(p.name)}" />
            <div>
              <strong>${esc(p.name)}</strong>
              <small>ID: #${esc(p.code)}</small>
            </div>
          </div>
        </td>
        <td><span class="cat-pill">${esc(p.category)}</span></td>
        <td>${esc(p.model)}</td>
        <td><strong>₹${Number(p.price).toLocaleString("en-IN")}</strong></td>
        <td>
          <button type="button" class="stock-toggle ${p.inStock ? "is-in" : "is-out"}" data-action="toggle-stock">
            <span class="knob"></span>
            <span>${p.inStock ? "In Stock" : "Out of Stock"}</span>
          </button>
        </td>
        <td class="td-actions">
          <button type="button" class="action-btn edit" data-action="edit-product" title="Edit">
            <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2">
              <path d="M12 20h9" />
              <path d="M16.5 3.5a2.121 2.121 0 1 1 3 3L7 19l-4 1 1-4Z" />
            </svg>
          </button>
          <button type="button" class="action-btn delete" data-action="delete-product" title="Delete">
            <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2">
              <polyline points="3 6 5 6 21 6" />
              <path d="M19 6l-1 14H6L5 6" />
              <path d="M10 11v6M14 11v6" />
            </svg>
          </button>
        </td>
      </tr>`
    )
    .join("");
}

productSearchInput.addEventListener("input", loadProducts);
stockFilterSelect.addEventListener("change", loadProducts);

productsTableBody.addEventListener("click", async (e) => {
  const row = e.target.closest("tr[data-id]");
  if (!row) return;
  const id = row.dataset.id;
  const item = cachedProducts.find((p) => p._id === id);
  if (!item) return;

  if (e.target.closest('[data-action="toggle-stock"]')) {
    await api(`/api/products/${id}`, {
      method: "PUT",
      body: JSON.stringify({ inStock: !item.inStock }),
    });
    loadProducts();
  } else if (e.target.closest('[data-action="edit-product"]')) {
    openProductModal(item);
  } else if (e.target.closest('[data-action="delete-product"]')) {
    if (!confirm(`Delete "${item.name}" from inventory?`)) return;
    await api(`/api/products/${id}`, { method: "DELETE" });
    loadProducts();
  }
});

// ========== Shared Image Upload & Preview Helper ==========
function bindImageUploader({ fileInputId, triggerId, labelId, urlInputId, previewId, msgEl }) {
  const fileInput = document.getElementById(fileInputId);
  const triggerBtn = document.getElementById(triggerId);
  const labelEl = document.getElementById(labelId);
  const urlInput = document.getElementById(urlInputId);
  const previewImg = document.getElementById(previewId);

  if (!fileInput || !triggerBtn || !urlInput || !previewImg) return;

  triggerBtn.addEventListener("click", () => fileInput.click());

  urlInput.addEventListener("input", () => {
    const val = urlInput.value.trim();
    if (val) previewImg.src = val;
  });

  fileInput.addEventListener("change", () => {
    const file = fileInput.files && fileInput.files[0];
    if (!file) return;
    if (file.size > 6 * 1024 * 1024) {
      msgEl.textContent = "Please choose an image smaller than 6 MB.";
      msgEl.className = "form-msg is-error";
      fileInput.value = "";
      return;
    }

    const reader = new FileReader();
    reader.onload = async () => {
      const dataUrl = reader.result;
      previewImg.src = dataUrl;
      triggerBtn.disabled = true;
      const prevText = labelEl.textContent;
      labelEl.textContent = "Uploading image...";
      msgEl.textContent = "";
      try {
        const res = await api("/api/upload", {
          method: "POST",
          body: JSON.stringify({ dataUrl }),
        });
        urlInput.value = res.url;
        previewImg.src = res.url;
        msgEl.textContent = "Image uploaded! Click Update to save.";
        msgEl.className = "form-msg is-success";
      } catch (err) {
        msgEl.textContent = err.message || "Image upload failed.";
        msgEl.className = "form-msg is-error";
      } finally {
        triggerBtn.disabled = false;
        labelEl.textContent = prevText;
        fileInput.value = "";
      }
    };
    reader.readAsDataURL(file);
  });
}

// Product Modal (Reference Image 2)
const productModal = document.getElementById("productModal");
const productForm = document.getElementById("productForm");
const prodFormMsg = document.getElementById("prodFormMsg");
const prodStockInput = document.getElementById("prodStock");
const prodStockToggle = document.getElementById("prodStockToggle");
const prodStockLabel = document.getElementById("prodStockLabel");
const prodImgPreview = document.getElementById("prodImgPreview");
const prodSubmitBtn = document.getElementById("prodSubmitBtn");

function setProductStockUI(inStock) {
  const isAvailable = inStock !== false;
  prodStockInput.value = isAvailable ? "true" : "false";
  prodStockToggle.classList.toggle("is-in", isAvailable);
  prodStockToggle.classList.toggle("is-out", !isAvailable);
  prodStockToggle.setAttribute("aria-pressed", String(isAvailable));
  prodStockLabel.textContent = isAvailable ? "✓ In Stock" : "Out of Stock";
}

if (prodStockToggle) {
  prodStockToggle.addEventListener("click", () => {
    setProductStockUI(prodStockInput.value !== "true");
  });
}

bindImageUploader({
  fileInputId: "prodImgFile",
  triggerId: "prodUploadTrigger",
  labelId: "prodUploadLabel",
  urlInputId: "prodImage",
  previewId: "prodImgPreview",
  msgEl: prodFormMsg,
});

function openProductModal(item = null) {
  prodFormMsg.textContent = "";
  prodFormMsg.className = "form-msg";
  document.getElementById("productModalTitle").textContent = item ? "Edit Purifier Model" : "Add Purifier Model";
  prodSubmitBtn.textContent = item ? "Update Purifier" : "Create Purifier";
  document.getElementById("prodId").value = item ? item._id : "";
  document.getElementById("prodName").value = item ? item.name : "";
  document.getElementById("prodModel").value = item ? item.model : "";

  const catSelect = document.getElementById("prodCategory");
  const targetCat = item ? item.category : "Water Purifiers";
  if (targetCat && !Array.from(catSelect.options).some((o) => o.value === targetCat)) {
    const opt = document.createElement("option");
    opt.value = targetCat;
    opt.textContent = targetCat;
    catSelect.appendChild(opt);
  }
  catSelect.value = targetCat;

  document.getElementById("prodPrice").value = item ? item.price : "";
  document.getElementById("prodMrp").value = item && item.mrp ? item.mrp : "";
  setProductStockUI(item ? item.inStock : true);
  const imgUrl = item && item.image ? item.image : "assets/cat-commercial-ro.jpg";
  document.getElementById("prodImage").value = imgUrl;
  prodImgPreview.src = imgUrl;
  document.getElementById("prodDesc").value = item ? item.description || "" : "";
  productModal.hidden = false;
}

document.getElementById("openAddProductTopBtn").addEventListener("click", () => openProductModal());
document.getElementById("openAddProductBtn").addEventListener("click", () => openProductModal());

productForm.addEventListener("submit", async (e) => {
  e.preventDefault();
  prodFormMsg.textContent = "";
  const id = document.getElementById("prodId").value;
  const mrpVal = document.getElementById("prodMrp").value.trim();
  const payload = {
    name: document.getElementById("prodName").value.trim(),
    category: document.getElementById("prodCategory").value,
    model: document.getElementById("prodModel").value.trim(),
    price: Number(document.getElementById("prodPrice").value),
    mrp: mrpVal ? Number(mrpVal) : 0,
    inStock: prodStockInput.value === "true",
    image: document.getElementById("prodImage").value.trim(),
    description: document.getElementById("prodDesc").value.trim(),
  };
  try {
    if (id) {
      await api(`/api/products/${id}`, { method: "PUT", body: JSON.stringify(payload) });
    } else {
      await api("/api/products", { method: "POST", body: JSON.stringify(payload) });
    }
    productModal.hidden = true;
    loadProducts();
  } catch (err) {
    prodFormMsg.textContent = err.message;
    prodFormMsg.className = "form-msg is-error";
  }
});

// ========== View 3: Services Inventory ==========
const servicesTableBody = document.getElementById("servicesTableBody");
const serviceSearchInput = document.getElementById("serviceSearchInput");
const servicesPanelHeading = document.getElementById("servicesPanelHeading");

async function loadServices() {
  const search = serviceSearchInput.value.trim();
  try {
    const qs = new URLSearchParams({ search }).toString();
    cachedServices = await api(`/api/services?${qs}`);
    servicesPanelHeading.textContent = `Services Inventory (${cachedServices.length})`;
    renderServices();
  } catch (err) {
    if (err.status === 401) showLogin();
  }
}

function renderServices() {
  if (!cachedServices.length) {
    servicesTableBody.innerHTML = `<tr><td colspan="4" style="text-align:center;color:#64748b;padding:28px;">No services found.</td></tr>`;
    return;
  }
  servicesTableBody.innerHTML = cachedServices
    .map(
      (s) => `
      <tr data-id="${esc(s._id)}">
        <td>
          <div class="item-cell">
            <img class="item-thumb" src="${esc(s.image)}" alt="${esc(s.title)}" />
            <div>
              <strong>${esc(s.title)}</strong>
              <small>${esc(s.price)}</small>
            </div>
          </div>
        </td>
        <td><span class="cat-pill">${esc(s.badge)}</span></td>
        <td class="desc-cell">${esc(s.description)}</td>
        <td class="td-actions">
          <button type="button" class="action-btn edit" data-action="edit-service" title="Edit">
            <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2">
              <path d="M12 20h9" />
              <path d="M16.5 3.5a2.121 2.121 0 1 1 3 3L7 19l-4 1 1-4Z" />
            </svg>
          </button>
          <button type="button" class="action-btn delete" data-action="delete-service" title="Delete">
            <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2">
              <polyline points="3 6 5 6 21 6" />
              <path d="M19 6l-1 14H6L5 6" />
              <path d="M10 11v6M14 11v6" />
            </svg>
          </button>
        </td>
      </tr>`
    )
    .join("");
}

serviceSearchInput.addEventListener("input", loadServices);
document.getElementById("refreshServicesBtn").addEventListener("click", loadServices);

servicesTableBody.addEventListener("click", async (e) => {
  const row = e.target.closest("tr[data-id]");
  if (!row) return;
  const id = row.dataset.id;
  const item = cachedServices.find((s) => s._id === id);
  if (!item) return;

  if (e.target.closest('[data-action="edit-service"]')) {
    openServiceModal(item);
  } else if (e.target.closest('[data-action="delete-service"]')) {
    if (!confirm(`Delete service "${item.title}"?`)) return;
    await api(`/api/services/${id}`, { method: "DELETE" });
    loadServices();
  }
});

// Service Modal (Reference Image 1)
const serviceModal = document.getElementById("serviceModal");
const serviceForm = document.getElementById("serviceForm");
const svcFormMsg = document.getElementById("svcFormMsg");
const svcImgPreview = document.getElementById("svcImgPreview");
const svcSubmitBtn = document.getElementById("svcSubmitBtn");

bindImageUploader({
  fileInputId: "svcImgFile",
  triggerId: "svcUploadTrigger",
  labelId: "svcUploadLabel",
  urlInputId: "svcImage",
  previewId: "svcImgPreview",
  msgEl: svcFormMsg,
});

function openServiceModal(item = null) {
  svcFormMsg.textContent = "";
  svcFormMsg.className = "form-msg";
  document.getElementById("serviceModalTitle").textContent = item ? "Edit Service Offering" : "Add Service Offering";
  svcSubmitBtn.textContent = item ? "Update Service" : "Create Service";
  document.getElementById("svcId").value = item ? item._id : "";
  document.getElementById("svcTitle").value = item ? item.title : "";
  document.getElementById("svcBadge").value = item ? item.badge : "";
  document.getElementById("svcPrice").value = item ? item.price || "" : "Free Service";
  const imgUrl = item && item.image ? item.image : "assets/svc-ro-repair.jpg";
  document.getElementById("svcImage").value = imgUrl;
  svcImgPreview.src = imgUrl;
  document.getElementById("svcDesc").value = item ? item.description || "" : "";
  serviceModal.hidden = false;
}

document.getElementById("openAddServiceBtn").addEventListener("click", () => openServiceModal());

serviceForm.addEventListener("submit", async (e) => {
  e.preventDefault();
  svcFormMsg.textContent = "";
  const id = document.getElementById("svcId").value;
  const payload = {
    title: document.getElementById("svcTitle").value.trim(),
    badge: document.getElementById("svcBadge").value.trim(),
    price: document.getElementById("svcPrice").value.trim() || "Free Service",
    image: document.getElementById("svcImage").value.trim(),
    description: document.getElementById("svcDesc").value.trim(),
  };
  try {
    if (id) {
      await api(`/api/services/${id}`, { method: "PUT", body: JSON.stringify(payload) });
    } else {
      await api("/api/services", { method: "POST", body: JSON.stringify(payload) });
    }
    serviceModal.hidden = true;
    loadServices();
  } catch (err) {
    svcFormMsg.textContent = err.message;
    svcFormMsg.className = "form-msg is-error";
  }
});

// Close Modals
document.querySelectorAll("[data-close]").forEach((btn) => {
  btn.addEventListener("click", () => {
    document.getElementById(btn.dataset.close).hidden = true;
  });
});

document.querySelectorAll(".modal-backdrop").forEach((bd) => {
  bd.addEventListener("click", (e) => {
    if (e.target === bd) bd.hidden = true;
  });
});

// Boot
async function boot() {
  if (!getToken()) {
    showLogin();
    return;
  }
  try {
    await api("/api/auth/me");
    showDashboard();
    switchView("dashboard");
  } catch {
    setToken("");
    showLogin();
  }
}

boot();

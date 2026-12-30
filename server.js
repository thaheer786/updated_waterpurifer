require("dotenv").config();
const path = require("path");
const fs = require("fs");
const crypto = require("crypto");
const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");

const app = express();
const PORT = process.env.PORT || 8000;
const MONGODB_URI = process.env.MONGODB_URI;
const ADMIN_USERNAME = process.env.ADMIN_USERNAME || "Balaji";
const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD || "Balaji123";
const SESSION_SECRET =
  process.env.SESSION_SECRET ||
  crypto.createHash("sha256").update(MONGODB_URI || "balaji-secret").digest("hex");

app.use(cors());
app.use(express.json({ limit: "10mb" }));

// Block sensitive server/config files from static exposure
app.use((req, res, next) => {
  const lower = req.path.toLowerCase();
  if (
    lower.startsWith("/.env") ||
    lower.startsWith("/.git") ||
    lower === "/server.js" ||
    lower === "/package.json" ||
    lower === "/package-lock.json"
  ) {
    return res.status(403).json({ error: "Forbidden" });
  }
  return next();
});

// ========== Password Hashing & Signed Token Helpers ==========
function hashPassword(password, salt = crypto.randomBytes(16).toString("hex")) {
  const hash = crypto.scryptSync(password, salt, 64).toString("hex");
  return { salt, hash };
}

function verifyPassword(password, salt, storedHash) {
  const candidate = crypto.scryptSync(password, salt, 64);
  const storedBuf = Buffer.from(storedHash, "hex");
  if (candidate.length !== storedBuf.length) return false;
  return crypto.timingSafeEqual(candidate, storedBuf);
}

function createToken(username) {
  const payload = Buffer.from(
    JSON.stringify({ u: username, exp: Date.now() + 24 * 60 * 60 * 1000 })
  ).toString("base64url");
  const sig = crypto
    .createHmac("sha256", SESSION_SECRET)
    .update(payload)
    .digest("base64url");
  return `${payload}.${sig}`;
}

function verifyToken(token) {
  if (!token || typeof token !== "string") return null;
  const parts = token.split(".");
  if (parts.length !== 2) return null;
  const [payload, sig] = parts;
  const expected = crypto
    .createHmac("sha256", SESSION_SECRET)
    .update(payload)
    .digest("base64url");
  try {
    if (
      sig.length !== expected.length ||
      !crypto.timingSafeEqual(Buffer.from(sig), Buffer.from(expected))
    ) {
      return null;
    }
    const data = JSON.parse(Buffer.from(payload, "base64url").toString("utf8"));
    if (!data.exp || data.exp < Date.now()) return null;
    return data;
  } catch {
    return null;
  }
}

function requireAuth(req, res, next) {
  const auth = req.headers.authorization || "";
  const token = auth.startsWith("Bearer ") ? auth.slice(7).trim() : "";
  const data = verifyToken(token);
  if (!data) {
    return res.status(401).json({ error: "Unauthorized. Please sign in." });
  }
  req.adminUser = data.u;
  return next();
}

// ========== Mongoose Models ==========
const adminSchema = new mongoose.Schema(
  {
    username: { type: String, required: true, unique: true, trim: true },
    salt: { type: String, required: true },
    passwordHash: { type: String, required: true },
  },
  { timestamps: true }
);

const productSchema = new mongoose.Schema(
  {
    code: { type: String, required: true, trim: true },
    name: { type: String, required: true, trim: true },
    category: { type: String, required: true, trim: true },
    model: { type: String, default: "Balaji Series", trim: true },
    price: { type: Number, required: true, min: 0 },
    mrp: { type: Number, default: 0, min: 0 },
    unit: { type: String, default: "Piece", trim: true },
    image: { type: String, default: "assets/cat-commercial-ro.jpg", trim: true },
    inStock: { type: Boolean, default: true },
    description: { type: String, default: "", trim: true },
  },
  { timestamps: true }
);

const serviceSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true },
    badge: { type: String, required: true, trim: true },
    price: { type: String, default: "Free Service", trim: true },
    description: { type: String, default: "", trim: true },
    image: { type: String, default: "assets/svc-ro-repair.jpg", trim: true },
    group: { type: String, default: "repair", trim: true },
    active: { type: Boolean, default: true },
  },
  { timestamps: true }
);

const activityLogSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true },
    action: { type: String, required: true, trim: true },
  },
  { timestamps: true }
);

const Admin = mongoose.model("Admin", adminSchema);
const Product = mongoose.model("Product", productSchema);
const Service = mongoose.model("Service", serviceSchema);
const ActivityLog = mongoose.model("ActivityLog", activityLogSchema);

async function logActivity(title, action) {
  await ActivityLog.create({ title, action });
}

// ========== Initial Seed Data ==========
async function seedDatabase() {
  // Seed Admin user (Balaji / Balaji123)
  const existingAdmin = await Admin.findOne({ username: ADMIN_USERNAME });
  if (!existingAdmin) {
    const { salt, hash } = hashPassword(ADMIN_PASSWORD);
    await Admin.create({
      username: ADMIN_USERNAME,
      salt,
      passwordHash: hash,
    });
    console.log(`Seeded admin user: ${ADMIN_USERNAME}`);
  }

  // Seed Products if empty
  const prodCount = await Product.countDocuments();
  if (prodCount === 0) {
    await Product.insertMany([
      {
        code: "prod-1",
        name: "100 Lph Commercial Ro Water Purifier",
        category: "Water Purifiers",
        model: "Commercial 100",
        price: 65000,
        unit: "Piece",
        image: "assets/cat-commercial-ro.jpg",
        inStock: true,
        description: "RO + UV + TDS Control commercial water purifier.",
      },
      {
        code: "prod-2",
        name: "50 Lph Ro Water Purifier",
        category: "Water Purifiers",
        model: "Commercial 50",
        price: 42500,
        unit: "Piece",
        image: "assets/cat-purification-plant.jpg",
        inStock: true,
        description: "Compact automatic purifier for schools and offices.",
      },
      {
        code: "prod-3",
        name: "75 LPH Stainless Steel Skid RO System",
        category: "Commercial",
        model: "SS-75 Skid",
        price: 48500,
        unit: "Piece",
        image: "assets/cat-ro-plant.jpg",
        inStock: true,
        description: "SS 304 skid-mounted commercial RO system.",
      },
      {
        code: "prod-4",
        name: "35 LPH Commercial RO Filtration Unit",
        category: "Commercial",
        model: "Black-35",
        price: 38500,
        unit: "Piece",
        image: "assets/prod-black-commercial-ro.jpg",
        inStock: false,
        description: "Matte black powder-coated cabinet commercial RO unit.",
      },
      {
        code: "prod-5",
        name: "80 GPD Domestic RO Water Purifier",
        category: "Domestic",
        model: "Home-80",
        price: 12500,
        unit: "Piece",
        image: "assets/cat-ro-purifier.jpg",
        inStock: true,
        description: "Everyday home RO + UV + TDS Control water purifier.",
      },
      {
        code: "prod-6",
        name: "110 GPD RO Membrane",
        category: "Spare Parts",
        model: "Gold-2012",
        price: 2950,
        unit: "Piece",
        image: "assets/prod-gold-membrane.jpg",
        inStock: true,
        description: "High-flow domestic RO membrane for hard borewell water.",
      },
      {
        code: "prod-7",
        name: "Inline Sediment Filter",
        category: "Spare Parts",
        model: "IS-5Micron",
        price: 699,
        unit: "Piece",
        image: "assets/prod-inline-sediment.jpg",
        inStock: true,
        description: "5 micron food-grade PP inline sediment cartridge.",
      },
      {
        code: "prod-8",
        name: "Domestic Whole-House Water Softener (25 L)",
        category: "Softeners",
        model: "WS-25L",
        price: 24500,
        unit: "Unit",
        image: "assets/cat-purification-plant.jpg",
        inStock: true,
        description: "Reduces hard water scale deposits across homes and villas.",
      },
      {
        code: "prod-9",
        name: "250 LPH Industrial Water Purification Plant",
        category: "Industrial",
        model: "IND-250",
        price: 125000,
        unit: "Unit",
        image: "assets/cat-ro-plant.jpg",
        inStock: true,
        description: "Heavy-duty industrial RO plant for factories and apartments.",
      },
    ]);
    console.log("Seeded 9 products.");
  }

  // Seed Services if empty
  const svcCount = await Service.countDocuments();
  if (svcCount === 0) {
    await Service.insertMany([
      {
        title: "RO Installation Service",
        badge: "Installation",
        price: "Free Service",
        description:
          "Professional installation, perfect water flow setup, leak-free connection, and clean & safe setup.",
        image: "assets/svc-ro-installation.jpg",
        group: "installation",
        active: true,
      },
      {
        title: "RO Repair & Services",
        badge: "Repair & Service",
        price: "From ₹ 350/visit",
        description:
          "RO service, fault repair, filter replacement, membrane change, and complete AMC by expert technicians.",
        image: "assets/svc-ro-repair.jpg",
        group: "repair",
        active: true,
      },
      {
        title: "RO Spun Filter Change Service",
        badge: "Genuine Spares",
        price: "From ₹ 450/part",
        description:
          "Outside spun filter change, pre-filter service, clean water flow, and RO performance maintenance.",
        image: "assets/svc-spun-filter.jpg",
        group: "spares",
        active: true,
      },
      {
        title: "Water TDS Testing",
        badge: "Water Checkup",
        price: "Free Checkup",
        description:
          "On-site borewell and tap water TDS check to match the right RO membrane and stages.",
        image: "assets/cat-ro-purifier.jpg",
        group: "installation",
        active: true,
      },
      {
        title: "Commercial Plant Servicing",
        badge: "Commercial",
        price: "Custom Quote",
        description:
          "Maintenance, media change, and pump service for 25–500 LPH commercial RO plants.",
        image: "assets/cat-ro-plant.jpg",
        group: "commercial",
        active: true,
      },
      {
        title: "RO Maintenance Service",
        badge: "AMC Plans",
        price: "From ₹ 1,999/yr",
        description:
          "Filter cleaning, RO membrane check, TDS check, leakage check, and full AMC card tracking.",
        image: "assets/svc-ro-maintenance.jpg",
        group: "amc",
        active: true,
      },
    ]);
    console.log("Seeded 6 services.");
  }

  // Seed initial activity logs if empty
  const logCount = await ActivityLog.countDocuments();
  if (logCount === 0) {
    await ActivityLog.insertMany([
      {
        title: "100 Lph Commercial Ro Water Purifier",
        action: "Marked as In Stock",
      },
      {
        title: "35 LPH Commercial RO Filtration Unit",
        action: "Marked as Out of Stock",
      },
      {
        title: "RO Maintenance Service",
        action: "Added to Services Inventory",
      },
    ]);
  }
}

// ========== Auth Routes ==========
app.post("/api/auth/login", async (req, res) => {
  try {
    const { username, password } = req.body || {};
    if (!username || !password) {
      return res.status(400).json({ error: "Username and password are required." });
    }
    const admin = await Admin.findOne({ username: username.trim() });
    if (!admin || !verifyPassword(password, admin.salt, admin.passwordHash)) {
      return res.status(401).json({ error: "Invalid username or password." });
    }
    const token = createToken(admin.username);
    return res.json({ token, username: admin.username });
  } catch (err) {
    console.error("Login error:", err);
    return res.status(500).json({ error: "Server error during login." });
  }
});

app.get("/api/auth/me", requireAuth, (req, res) => {
  res.json({ username: req.adminUser });
});

app.post("/api/auth/logout", (_req, res) => {
  res.json({ ok: true });
});

// ========== Dashboard Metrics Route ==========
app.get("/api/dashboard", requireAuth, async (_req, res) => {
  try {
    const [products, services, logs] = await Promise.all([
      Product.find().lean(),
      Service.find().lean(),
      ActivityLog.find().sort({ createdAt: -1 }).limit(12).lean(),
    ]);

    const totalProducts = products.length;
    const inStock = products.filter((p) => p.inStock).length;
    const outOfStock = totalProducts - inStock;
    const categories = new Set(products.map((p) => p.category)).size;

    const activeServices = services.filter((s) => s.active !== false);
    const amcRepairs = activeServices.filter((s) =>
      /amc|repair|maintenance/i.test(`${s.badge} ${s.title} ${s.group}`)
    ).length;
    const installations = activeServices.filter((s) =>
      /install/i.test(`${s.badge} ${s.title}`)
    ).length;
    const sparesTesting = activeServices.filter((s) =>
      /spare|filter|tds|checkup|test/i.test(`${s.badge} ${s.title} ${s.group}`)
    ).length;

    return res.json({
      products: {
        total: totalProducts,
        inStock,
        outOfStock,
        categories,
      },
      services: {
        total: activeServices.length,
        amcRepairs,
        installations,
        sparesTesting,
      },
      logs,
    });
  } catch (err) {
    console.error("Dashboard error:", err);
    return res.status(500).json({ error: "Failed to load dashboard metrics." });
  }
});

app.post("/api/upload", requireAuth, (req, res) => {
  try {
    const { dataUrl } = req.body || {};
    if (!dataUrl || typeof dataUrl !== "string") {
      return res.status(400).json({ error: "No image data provided." });
    }
    const match = dataUrl.match(/^data:image\/(png|jpeg|jpg|webp|gif);base64,(.+)$/i);
    if (!match) {
      return res.status(400).json({ error: "Only PNG, JPG, WEBP, or GIF images are allowed." });
    }
    const rawExt = match[1].toLowerCase();
    const ext = rawExt === "jpeg" ? "jpg" : rawExt;
    const buffer = Buffer.from(match[2], "base64");
    if (buffer.length > 6 * 1024 * 1024) {
      return res.status(400).json({ error: "Image must be 6 MB or smaller." });
    }
    const uploadsDir = path.join(__dirname, "assets", "uploads");
    fs.mkdirSync(uploadsDir, { recursive: true });
    const fileName = `img-${Date.now()}-${crypto.randomBytes(4).toString("hex")}.${ext}`;
    fs.writeFileSync(path.join(uploadsDir, fileName), buffer);
    return res.status(201).json({ url: `assets/uploads/${fileName}` });
  } catch (err) {
    console.error("Upload error:", err);
    return res.status(500).json({ error: "Failed to save uploaded image." });
  }
});

// ========== Product CRUD Routes ==========
app.get("/api/products", async (req, res) => {
  try {
    const { search = "", status = "all", category = "" } = req.query;
    const filter = {};
    if (status === "in-stock") filter.inStock = true;
    if (status === "out-of-stock") filter.inStock = false;
    if (category) filter.category = category;
    if (search.trim()) {
      const rx = new RegExp(search.trim().replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), "i");
      filter.$or = [{ name: rx }, { category: rx }, { model: rx }, { code: rx }];
    }
    const items = await Product.find(filter).sort({ createdAt: -1 }).lean();
    res.json(items);
  } catch (err) {
    console.error("Get products error:", err);
    res.status(500).json({ error: "Failed to fetch products." });
  }
});

app.post("/api/products", requireAuth, async (req, res) => {
  try {
    const { name, category, model, price, mrp, unit, image, inStock, description } = req.body || {};
    if (!name || !category || price === undefined || price === "") {
      return res.status(400).json({ error: "Name, category, and price are required." });
    }
    const count = await Product.countDocuments();
    const product = await Product.create({
      code: `prod-${count + 1}-${Date.now().toString().slice(-3)}`,
      name: name.trim(),
      category: category.trim(),
      model: (model || "Balaji Series").trim(),
      price: Number(price),
      mrp: mrp !== undefined && mrp !== "" ? Number(mrp) : 0,
      unit: (unit || "Piece").trim(),
      image: (image || "assets/cat-commercial-ro.jpg").trim(),
      inStock: inStock !== false,
      description: (description || "").trim(),
    });
    await logActivity(product.name, "Added to Purifier Inventory");
    res.status(201).json(product);
  } catch (err) {
    console.error("Create product error:", err);
    res.status(500).json({ error: "Failed to add product." });
  }
});

app.put("/api/products/:id", requireAuth, async (req, res) => {
  try {
    const existing = await Product.findById(req.params.id);
    if (!existing) return res.status(404).json({ error: "Product not found." });

    const prevStock = existing.inStock;
    const fields = ["name", "category", "model", "price", "mrp", "unit", "image", "inStock", "description"];
    fields.forEach((f) => {
      if (req.body[f] !== undefined) {
        existing[f] = f === "price" || f === "mrp" ? Number(req.body[f] || 0) : req.body[f];
      }
    });
    await existing.save();

    if (req.body.inStock !== undefined && req.body.inStock !== prevStock) {
      await logActivity(
        existing.name,
        existing.inStock ? "Marked as In Stock" : "Marked as Out of Stock"
      );
    } else {
      await logActivity(existing.name, "Updated product details");
    }

    res.json(existing);
  } catch (err) {
    console.error("Update product error:", err);
    res.status(500).json({ error: "Failed to update product." });
  }
});

app.delete("/api/products/:id", requireAuth, async (req, res) => {
  try {
    const deleted = await Product.findByIdAndDelete(req.params.id);
    if (!deleted) return res.status(404).json({ error: "Product not found." });
    await logActivity(deleted.name, "Removed from Purifier Inventory");
    res.json({ ok: true });
  } catch (err) {
    console.error("Delete product error:", err);
    res.status(500).json({ error: "Failed to delete product." });
  }
});

// ========== Service CRUD Routes ==========
app.get("/api/services", async (req, res) => {
  try {
    const { search = "" } = req.query;
    const filter = {};
    if (search.trim()) {
      const rx = new RegExp(search.trim().replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), "i");
      filter.$or = [{ title: rx }, { badge: rx }, { description: rx }];
    }
    const items = await Service.find(filter).sort({ createdAt: 1 }).lean();
    res.json(items);
  } catch (err) {
    console.error("Get services error:", err);
    res.status(500).json({ error: "Failed to fetch services." });
  }
});

app.post("/api/services", requireAuth, async (req, res) => {
  try {
    const { title, badge, price, description, image, group } = req.body || {};
    if (!title || !badge) {
      return res.status(400).json({ error: "Title and badge tag are required." });
    }
    const service = await Service.create({
      title: title.trim(),
      badge: badge.trim(),
      price: (price || "Free Service").trim(),
      description: (description || "").trim(),
      image: (image || "assets/svc-ro-repair.jpg").trim(),
      group: (group || "repair").trim(),
      active: true,
    });
    await logActivity(service.title, "Added to Services Inventory");
    res.status(201).json(service);
  } catch (err) {
    console.error("Create service error:", err);
    res.status(500).json({ error: "Failed to add service." });
  }
});

app.put("/api/services/:id", requireAuth, async (req, res) => {
  try {
    const existing = await Service.findById(req.params.id);
    if (!existing) return res.status(404).json({ error: "Service not found." });

    const fields = ["title", "badge", "price", "description", "image", "group", "active"];
    fields.forEach((f) => {
      if (req.body[f] !== undefined) existing[f] = req.body[f];
    });
    await existing.save();
    await logActivity(existing.title, "Updated service details");
    res.json(existing);
  } catch (err) {
    console.error("Update service error:", err);
    res.status(500).json({ error: "Failed to update service." });
  }
});

app.delete("/api/services/:id", requireAuth, async (req, res) => {
  try {
    const deleted = await Service.findByIdAndDelete(req.params.id);
    if (!deleted) return res.status(404).json({ error: "Service not found." });
    await logActivity(deleted.title, "Removed from Services Inventory");
    res.json({ ok: true });
  } catch (err) {
    console.error("Delete service error:", err);
    res.status(500).json({ error: "Failed to delete service." });
  }
});

// Static assets & storefront pages
app.use(express.static(path.join(__dirname)));

app.get("/admin", (_req, res) => {
  res.sendFile(path.join(__dirname, "admin.html"));
});

app.get("/api/health", (_req, res) => {
  res.json({
    ok: true,
    dbConnected: mongoose.connection.readyState === 1,
  });
});

// ========== Start Server ==========
async function start() {
  if (!MONGODB_URI) {
    console.error("Missing MONGODB_URI in .env");
    process.exit(1);
  }
  await mongoose.connect(MONGODB_URI);
  console.log("Connected to MongoDB Atlas (waterpurifier1)");
  await seedDatabase();
  app.listen(PORT, "127.0.0.1", () => {
    console.log(`Server running at http://127.0.0.1:${PORT}`);
  });
}

start().catch((err) => {
  console.error("Failed to start server:", err);
  process.exit(1);
});

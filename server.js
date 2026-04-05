// ══════════════════════════════════════════════════════
//  QuickKart Backend — Node.js + Express + MongoDB
//  Run: npm install && npm run dev
// ══════════════════════════════════════════════════════

const express = require("express");
const cors = require("cors");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const mongoose = require("mongoose");

const app = express();
const PORT = 5000;
const JWT_SECRET = "quickkart_secret_2024";
const MONGO_URI = "mongodb://localhost:27017/quickkart";

app.use(cors({ origin: "http://localhost:3000" }));
app.use(express.json());

mongoose.connect(MONGO_URI)
  .then(() => console.log("✅ MongoDB connected"))
  .catch(err => console.error("❌ MongoDB error:", err));

// ─── SCHEMAS ──────────────────────────────────────────
const UserSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, unique: true, sparse: true },
  phone: { type: String, unique: true, sparse: true },
  password: { type: String, required: true },
  role: { type: String, enum: ["customer","admin"], default: "customer" },
  address: { type: String, default: "" },
}, { timestamps: true });

const ProductSchema = new mongoose.Schema({
  name: { type: String, required: true },
  price: Number, originalPrice: Number, category: String,
  description: String, image: String, stock: { type: Number, default: 100 },
  badge: String, rating: { type: Number, default: 0 }, reviews: { type: Number, default: 0 },
}, { timestamps: true });

const OrderSchema = new mongoose.Schema({
  orderId: { type: String, unique: true },
  userId: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
  userName: String, items: Array, subtotal: Number, total: Number,
  discount: Number, address: String, payment: String, coupon: String,
  status: { type: String, enum: ["pending","shipped","outForDelivery","delivered","rejected"], default: "pending" },
}, { timestamps: true });

const ReviewSchema = new mongoose.Schema({
  productId: { type: mongoose.Schema.Types.ObjectId, ref: "Product" },
  userId: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
  userName: String, rating: { type: Number, min: 1, max: 5 }, comment: String,
}, { timestamps: true });

const ContactSchema = new mongoose.Schema({ name: String, email: String, message: String }, { timestamps: true });

const User = mongoose.model("User", UserSchema);
const Product = mongoose.model("Product", ProductSchema);
const Order = mongoose.model("Order", OrderSchema);
const Review = mongoose.model("Review", ReviewSchema);
const Contact = mongoose.model("Contact", ContactSchema);

// ─── MIDDLEWARE ───────────────────────────────────────
const auth = (req, res, next) => {
  const token = req.headers.authorization?.split(" ")[1];
  if (!token) return res.status(401).json({ error: "No token" });
  try { req.user = jwt.verify(token, JWT_SECRET); next(); }
  catch { res.status(401).json({ error: "Invalid token" }); }
};
const adminAuth = (req, res, next) => {
  auth(req, res, () => {
    if (req.user.role !== "admin") return res.status(403).json({ error: "Admin only" });
    next();
  });
};

// ─── AUTH ─────────────────────────────────────────────
app.post("/api/auth/register", async (req, res) => {
  try {
    const { name, email, phone, password } = req.body;
    if (!name || !password) return res.status(400).json({ error: "Required fields missing" });
    const existing = await User.findOne({ $or: [{ email }, { phone }] });
    if (existing) return res.status(409).json({ error: "Already registered" });
    const hashed = await bcrypt.hash(password, 12);
    const user = await User.create({ name, email, phone, password: hashed });
    const token = jwt.sign({ id: user._id, role: user.role }, JWT_SECRET, { expiresIn: "7d" });
    res.status(201).json({ token, user: { id: user._id, name, email, phone, role: user.role } });
  } catch (err) { res.status(500).json({ error: err.message }); }
});

app.post("/api/auth/login", async (req, res) => {
  try {
    const { emailOrPhone, password } = req.body;
    const user = await User.findOne({ $or: [{ email: emailOrPhone }, { phone: emailOrPhone }] });
    if (!user || !(await bcrypt.compare(password, user.password)))
      return res.status(401).json({ error: "Invalid credentials" });
    const token = jwt.sign({ id: user._id, role: user.role }, JWT_SECRET, { expiresIn: "7d" });
    res.json({ token, user: { id: user._id, name: user.name, email: user.email, phone: user.phone, role: user.role, address: user.address } });
  } catch (err) { res.status(500).json({ error: err.message }); }
});

app.get("/api/auth/me", auth, async (req, res) => {
  const user = await User.findById(req.user.id).select("-password");
  res.json({ user });
});

app.put("/api/auth/update", auth, async (req, res) => {
  const { name, phone, address } = req.body;
  const user = await User.findByIdAndUpdate(req.user.id, { name, phone, address }, { new: true }).select("-password");
  res.json({ user });
});

// ─── PRODUCTS ─────────────────────────────────────────
app.get("/api/products", async (req, res) => {
  const { category, search, sort } = req.query;
  let query = {};
  if (category && category !== "All") query.category = category;
  if (search) query.name = { $regex: search, $options: "i" };
  let sortObj = {};
  if (sort === "priceLow") sortObj.price = 1;
  else if (sort === "priceHigh") sortObj.price = -1;
  else if (sort === "rating") sortObj.rating = -1;
  const products = await Product.find(query).sort(sortObj);
  res.json({ products });
});

app.get("/api/products/:id", async (req, res) => {
  const product = await Product.findById(req.params.id);
  if (!product) return res.status(404).json({ error: "Not found" });
  res.json({ product });
});

app.post("/api/products", adminAuth, async (req, res) => {
  const product = await Product.create(req.body);
  res.status(201).json({ product });
});

app.put("/api/products/:id", adminAuth, async (req, res) => {
  const product = await Product.findByIdAndUpdate(req.params.id, req.body, { new: true });
  res.json({ product });
});

app.delete("/api/products/:id", adminAuth, async (req, res) => {
  await Product.findByIdAndDelete(req.params.id);
  res.json({ message: "Deleted" });
});

// ─── ORDERS ───────────────────────────────────────────
app.post("/api/orders", auth, async (req, res) => {
  const user = await User.findById(req.user.id);
  const order = await Order.create({ orderId: "QK" + Date.now(), userId: req.user.id, userName: user.name, ...req.body });
  res.status(201).json({ order });
});

app.get("/api/orders/my", auth, async (req, res) => {
  const orders = await Order.find({ userId: req.user.id }).sort({ createdAt: -1 });
  res.json({ orders });
});

app.get("/api/orders", adminAuth, async (req, res) => {
  const orders = await Order.find().sort({ createdAt: -1 });
  res.json({ orders });
});

app.put("/api/orders/:id/status", adminAuth, async (req, res) => {
  const order = await Order.findOneAndUpdate({ orderId: req.params.id }, { status: req.body.status }, { new: true });
  res.json({ order });
});

// ─── REVIEWS ──────────────────────────────────────────
app.get("/api/reviews/:productId", async (req, res) => {
  const reviews = await Review.find({ productId: req.params.productId }).sort({ createdAt: -1 });
  res.json({ reviews });
});

app.post("/api/reviews", auth, async (req, res) => {
  const { productId, rating, comment } = req.body;
  const user = await User.findById(req.user.id);
  const review = await Review.create({ productId, userId: req.user.id, userName: user.name, rating, comment });
  const allReviews = await Review.find({ productId });
  const avg = allReviews.reduce((s, r) => s + r.rating, 0) / allReviews.length;
  await Product.findByIdAndUpdate(productId, { rating: Math.round(avg * 10) / 10, reviews: allReviews.length });
  res.status(201).json({ review });
});

// ─── CONTACT ──────────────────────────────────────────
app.post("/api/contact", async (req, res) => {
  await Contact.create(req.body);
  res.json({ message: "Message received!" });
});

// ─── ADMIN STATS ──────────────────────────────────────
app.get("/api/admin/stats", adminAuth, async (req, res) => {
  const [totalUsers, totalProducts, totalOrders, revenue] = await Promise.all([
    User.countDocuments(), Product.countDocuments(), Order.countDocuments(),
    Order.aggregate([{ $group: { _id: null, total: { $sum: "$total" } } }]),
  ]);
  res.json({ totalUsers, totalProducts, totalOrders, revenue: revenue[0]?.total || 0 });
});

app.get("/api/admin/users", adminAuth, async (req, res) => {
  const users = await User.find().select("-password").sort({ createdAt: -1 });
  res.json({ users });
});

app.listen(PORT, () => console.log(`🚀 Server: http://localhost:${PORT}`));

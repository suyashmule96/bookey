// ══════════════════════════════════════════════════════
//  QuickKart — MongoDB Seed Data
//  Run: node database/seed.js
// ══════════════════════════════════════════════════════

const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");

mongoose.connect("mongodb://localhost:27017/quickkart")
  .then(() => console.log("✅ Connected"))
  .catch(err => { console.error(err); process.exit(1); });

const UserSchema = new mongoose.Schema({ name: String, email: String, phone: String, password: String, role: String, address: String }, { timestamps: true });
const ProductSchema = new mongoose.Schema({ name: String, price: Number, originalPrice: Number, category: String, description: String, image: String, stock: Number, badge: String, rating: Number, reviews: Number }, { timestamps: true });

const User = mongoose.model("User", UserSchema);
const Product = mongoose.model("Product", ProductSchema);

async function seed() {
  await User.deleteMany({});
  await Product.deleteMany({});

  // Users
  const adminPass = await bcrypt.hash("Admin@123", 12);
  const userPass = await bcrypt.hash("Demo@123", 12);

  await User.insertMany([
    { name: "Admin User", email: "admin@quickkart.com", phone: "8468846995", password: adminPass, role: "admin", address: "123 Admin Street, Mumbai, Maharashtra" },
    { name: "Demo Customer", email: "demo@quickkart.com", phone: "9876543210", password: userPass, role: "customer", address: "456 Customer Lane, Pune, Maharashtra" },
  ]);

  // Products
  await Product.insertMany([
    { name: "Wireless Earbuds Pro", price: 1299, originalPrice: 2499, category: "Electronics", description: "Premium sound quality with 30hr battery. Active noise cancellation.", image: "https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=300&h=300&fit=crop", stock: 50, badge: "Best Seller", rating: 4.5, reviews: 2341 },
    { name: "Smart Watch Series 5", price: 3499, originalPrice: 5999, category: "Electronics", description: "Health monitoring, GPS, 7-day battery life.", image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=300&h=300&fit=crop", stock: 30, badge: "New", rating: 4.3, reviews: 1892 },
    { name: "Running Shoes Ultra", price: 2199, originalPrice: 3499, category: "Footwear", description: "Lightweight with advanced cushioning for all-day comfort.", image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=300&h=300&fit=crop", stock: 100, badge: "Trending", rating: 4.6, reviews: 3201 },
    { name: "Cotton Kurta Set", price: 799, originalPrice: 1299, category: "Clothing", description: "Premium cotton, perfect for festivals and casual wear.", image: "https://images.unsplash.com/photo-1583391733956-6c78276477e2?w=300&h=300&fit=crop", stock: 200, badge: "", rating: 4.2, reviews: 876 },
    { name: "Stainless Steel Bottle", price: 549, originalPrice: 899, category: "Home", description: "Double-wall insulated. Keeps cold 24hr, hot 12hr.", image: "https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=300&h=300&fit=crop", stock: 500, badge: "Top Rated", rating: 4.7, reviews: 4521 },
    { name: "Backpack Explorer", price: 1599, originalPrice: 2799, category: "Bags", description: "15.6in laptop compatible, waterproof, anti-theft.", image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=300&h=300&fit=crop", stock: 80, badge: "", rating: 4.4, reviews: 1102 },
    { name: "Bluetooth Speaker Mini", price: 999, originalPrice: 1799, category: "Electronics", description: "360 surround sound, waterproof, 10hr playtime.", image: "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=300&h=300&fit=crop", stock: 60, badge: "Deal", rating: 4.1, reviews: 2109 },
    { name: "Organic Face Cream", price: 449, originalPrice: 699, category: "Beauty", description: "100% natural ingredients. Moisturizes and brightens skin.", image: "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?w=300&h=300&fit=crop", stock: 300, badge: "Top Rated", rating: 4.8, reviews: 5678 },
  ]);

  console.log("✅ Database seeded successfully!");
  console.log("   Admin: admin@quickkart.com / Admin@123");
  console.log("   User:  demo@quickkart.com  / Demo@123");
  mongoose.disconnect();
}

seed().catch(console.error);

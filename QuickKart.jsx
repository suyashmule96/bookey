import { useState, useEffect, createContext, useContext } from "react";

// ─── TRANSLATION DATA ────────────────────────────────────────────────────────
const translations = {
  en: {
    appName: "QuickKart",
    tagline: "Shop Smart. Shop Fast.",
    login: "Login", signup: "Sign Up", logout: "Logout",
    email: "Email / Phone", password: "Password", name: "Full Name",
    phone: "Phone Number", confirmPassword: "Confirm Password",
    loginBtn: "Login to Account", signupBtn: "Create Account",
    noAccount: "New to QuickKart?", hasAccount: "Already have an account?",
    home: "Home", cart: "Cart", orders: "My Orders", profile: "Profile",
    admin: "Admin", contact: "Contact",
    addToCart: "Add to Cart", buyNow: "Buy Now", wishlist: "Wishlist",
    search: "Search products...", allCategories: "All Categories",
    price: "Price", rating: "Rating", reviews: "Reviews",
    checkout: "Checkout", placeOrder: "Place Order",
    orderPlaced: "Order Placed Successfully!", trackOrder: "Track Order",
    pending: "Pending", shipped: "Shipped", outForDelivery: "Out for Delivery", delivered: "Delivered",
    editProfile: "Edit Profile", saveChanges: "Save Changes",
    writeReview: "Write a Review", submitReview: "Submit Review",
    contactUs: "Contact Us", sendMessage: "Send Message",
    adminPanel: "Admin Panel", addProduct: "Add Product", manageOrders: "Manage Orders",
    totalSales: "Total Sales", totalUsers: "Total Users", totalProducts: "Total Products",
    welcomeBack: "Welcome back", language: "Language",
    filterBy: "Filter", sortBy: "Sort By", noResults: "No products found",
    cartEmpty: "Your cart is empty", orderHistory: "Order History",
    couponCode: "Coupon Code", apply: "Apply",
    address: "Delivery Address", paymentMethod: "Payment Method",
    upi: "UPI", card: "Card", cod: "Cash on Delivery",
    message: "Message", yourName: "Your Name",
    stars: "Stars", verified: "Verified Purchase",
    removeFromCart: "Remove", qty: "Qty",
    total: "Total", subtotal: "Subtotal", delivery: "Delivery",
    free: "FREE", discount: "Discount",
    productName: "Product Name", description: "Description", category: "Category",
    stock: "Stock", confirmOrder: "Confirm Order", rejectOrder: "Reject Order",
    dashboard: "Dashboard", revenue: "Revenue",
    trending: "Trending Now", newArrivals: "New Arrivals", offers: "Special Offers",
    addAddress: "Add Address", savedAddress: "Saved Address",
    forgotPassword: "Forgot Password?", orLoginWith: "or continue with",
    uploadImage: "Upload Image", productImage: "Product Image URL",
  },
  hi: {
    appName: "QuickKart",
    tagline: "स्मार्ट खरीदारी करें।",
    login: "लॉगिन", signup: "साइन अप", logout: "लॉगआउट",
    email: "ईमेल / फोन", password: "पासवर्ड", name: "पूरा नाम",
    phone: "फोन नंबर", confirmPassword: "पासवर्ड की पुष्टि करें",
    loginBtn: "अकाउंट में लॉगिन", signupBtn: "अकाउंट बनाएं",
    noAccount: "QuickKart पर नए हैं?", hasAccount: "पहले से अकाउंट है?",
    home: "होम", cart: "कार्ट", orders: "मेरे ऑर्डर", profile: "प्रोफाइल",
    admin: "एडमिन", contact: "संपर्क",
    addToCart: "कार्ट में जोड़ें", buyNow: "अभी खरीदें", wishlist: "विशलिस्ट",
    search: "उत्पाद खोजें...", allCategories: "सभी श्रेणियां",
    price: "कीमत", rating: "रेटिंग", reviews: "समीक्षाएं",
    checkout: "चेकआउट", placeOrder: "ऑर्डर दें",
    orderPlaced: "ऑर्डर सफलतापूर्वक दिया गया!", trackOrder: "ऑर्डर ट्रैक करें",
    pending: "लंबित", shipped: "भेजा गया", outForDelivery: "डिलीवरी पर", delivered: "डिलीवर हुआ",
    editProfile: "प्रोफाइल संपादित करें", saveChanges: "बदलाव सहेजें",
    writeReview: "समीक्षा लिखें", submitReview: "समीक्षा सबमिट करें",
    contactUs: "संपर्क करें", sendMessage: "संदेश भेजें",
    adminPanel: "एडमिन पैनल", addProduct: "उत्पाद जोड़ें", manageOrders: "ऑर्डर प्रबंधित करें",
    totalSales: "कुल बिक्री", totalUsers: "कुल उपयोगकर्ता", totalProducts: "कुल उत्पाद",
    welcomeBack: "वापसी पर स्वागत", language: "भाषा",
    filterBy: "फ़िल्टर", sortBy: "क्रमबद्ध करें", noResults: "कोई उत्पाद नहीं मिला",
    cartEmpty: "आपका कार्ट खाली है", orderHistory: "ऑर्डर इतिहास",
    couponCode: "कूपन कोड", apply: "लागू करें",
    address: "डिलीवरी पता", paymentMethod: "भुगतान विधि",
    upi: "UPI", card: "कार्ड", cod: "कैश ऑन डिलीवरी",
    message: "संदेश", yourName: "आपका नाम",
    stars: "स्टार", verified: "सत्यापित खरीद",
    removeFromCart: "हटाएं", qty: "मात्रा",
    total: "कुल", subtotal: "उप-कुल", delivery: "डिलीवरी",
    free: "मुफ़्त", discount: "छूट",
    productName: "उत्पाद का नाम", description: "विवरण", category: "श्रेणी",
    stock: "स्टॉक", confirmOrder: "ऑर्डर स्वीकार करें", rejectOrder: "ऑर्डर अस्वीकार करें",
    dashboard: "डैशबोर्ड", revenue: "राजस्व",
    trending: "ट्रेंडिंग", newArrivals: "नए उत्पाद", offers: "विशेष ऑफर",
    addAddress: "पता जोड़ें", savedAddress: "सहेजा गया पता",
    forgotPassword: "पासवर्ड भूल गए?", orLoginWith: "या जारी रखें",
    uploadImage: "छवि अपलोड करें", productImage: "उत्पाद छवि URL",
  },
  mr: {
    appName: "QuickKart",
    tagline: "स्मार्ट खरेदी करा।",
    login: "लॉगिन", signup: "नोंदणी करा", logout: "लॉगआउट",
    email: "ईमेल / फोन", password: "पासवर्ड", name: "पूर्ण नाव",
    phone: "फोन नंबर", confirmPassword: "पासवर्ड पुष्टी करा",
    loginBtn: "खाते लॉगिन करा", signupBtn: "खाते तयार करा",
    noAccount: "QuickKart वर नवीन आहात?", hasAccount: "आधीच खाते आहे?",
    home: "मुखपृष्ठ", cart: "कार्ट", orders: "माझे ऑर्डर", profile: "प्रोफाइल",
    admin: "अॅडमिन", contact: "संपर्क",
    addToCart: "कार्टमध्ये टाका", buyNow: "आता खरेदी करा", wishlist: "इच्छासूची",
    search: "उत्पादन शोधा...", allCategories: "सर्व श्रेण्या",
    price: "किंमत", rating: "रेटिंग", reviews: "पुनरावलोकने",
    checkout: "चेकआउट", placeOrder: "ऑर्डर द्या",
    orderPlaced: "ऑर्डर यशस्वीरित्या दिला!", trackOrder: "ऑर्डर ट्रॅक करा",
    pending: "प्रलंबित", shipped: "पाठवले", outForDelivery: "डिलिव्हरीवर", delivered: "डिलिव्हर झाले",
    editProfile: "प्रोफाइल संपादित करा", saveChanges: "बदल जतन करा",
    writeReview: "पुनरावलोकन लिहा", submitReview: "पुनरावलोकन सादर करा",
    contactUs: "संपर्क करा", sendMessage: "संदेश पाठवा",
    adminPanel: "अॅडमिन पॅनेल", addProduct: "उत्पादन जोडा", manageOrders: "ऑर्डर व्यवस्थापित करा",
    totalSales: "एकूण विक्री", totalUsers: "एकूण वापरकर्ते", totalProducts: "एकूण उत्पादने",
    welcomeBack: "परत स्वागत", language: "भाषा",
    filterBy: "फिल्टर", sortBy: "क्रमवारी", noResults: "कोणतेही उत्पादन सापडले नाही",
    cartEmpty: "तुमची कार्ट रिकामी आहे", orderHistory: "ऑर्डर इतिहास",
    couponCode: "कूपन कोड", apply: "लागू करा",
    address: "डिलिव्हरी पत्ता", paymentMethod: "पेमेंट पद्धत",
    upi: "UPI", card: "कार्ड", cod: "कॅश ऑन डिलिव्हरी",
    message: "संदेश", yourName: "तुमचे नाव",
    stars: "तारे", verified: "सत्यापित खरेदी",
    removeFromCart: "काढा", qty: "प्रमाण",
    total: "एकूण", subtotal: "उप-एकूण", delivery: "डिलिव्हरी",
    free: "मोफत", discount: "सवलत",
    productName: "उत्पादनाचे नाव", description: "वर्णन", category: "श्रेणी",
    stock: "स्टॉक", confirmOrder: "ऑर्डर मंजूर करा", rejectOrder: "ऑर्डर नाकारा",
    dashboard: "डॅशबोर्ड", revenue: "महसूल",
    trending: "ट्रेंडिंग", newArrivals: "नवीन उत्पादने", offers: "विशेष ऑफर",
    addAddress: "पत्ता जोडा", savedAddress: "जतन केलेला पत्ता",
    forgotPassword: "पासवर्ड विसरलात?", orLoginWith: "किंवा सुरू ठेवा",
    uploadImage: "प्रतिमा अपलोड करा", productImage: "उत्पादन प्रतिमा URL",
  }
};

// ─── INITIAL DATA ─────────────────────────────────────────────────────────────
const INITIAL_PRODUCTS = [
  { id: 1, name: "Wireless Earbuds Pro", price: 1299, originalPrice: 2499, category: "Electronics", rating: 4.5, reviews: 2341, stock: 50, image: "https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=300&h=300&fit=crop", description: "Premium sound quality with 30hr battery. Active noise cancellation.", badge: "Best Seller" },
  { id: 2, name: "Smart Watch Series 5", price: 3499, originalPrice: 5999, category: "Electronics", rating: 4.3, reviews: 1892, stock: 30, image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=300&h=300&fit=crop", description: "Health monitoring, GPS, 7-day battery life.", badge: "New" },
  { id: 3, name: "Running Shoes Ultra", price: 2199, originalPrice: 3499, category: "Footwear", rating: 4.6, reviews: 3201, stock: 100, image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=300&h=300&fit=crop", description: "Lightweight with advanced cushioning for all-day comfort.", badge: "Trending" },
  { id: 4, name: "Cotton Kurta Set", price: 799, originalPrice: 1299, category: "Clothing", rating: 4.2, reviews: 876, stock: 200, image: "https://images.unsplash.com/photo-1583391733956-6c78276477e2?w=300&h=300&fit=crop", description: "Premium cotton, perfect for festivals and casual wear.", badge: "" },
  { id: 5, name: "Stainless Steel Bottle", price: 549, originalPrice: 899, category: "Home", rating: 4.7, reviews: 4521, stock: 500, image: "https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=300&h=300&fit=crop", description: "Double-wall insulated. Keeps cold 24hr, hot 12hr.", badge: "Top Rated" },
  { id: 6, name: "Backpack Explorer", price: 1599, originalPrice: 2799, category: "Bags", rating: 4.4, reviews: 1102, stock: 80, image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=300&h=300&fit=crop", description: "15.6\" laptop compatible, waterproof, anti-theft.", badge: "" },
  { id: 7, name: "Bluetooth Speaker Mini", price: 999, originalPrice: 1799, category: "Electronics", rating: 4.1, reviews: 2109, stock: 60, image: "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=300&h=300&fit=crop", description: "360° surround sound, waterproof, 10hr playtime.", badge: "Deal" },
  { id: 8, name: "Organic Face Cream", price: 449, originalPrice: 699, category: "Beauty", rating: 4.8, reviews: 5678, stock: 300, image: "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?w=300&h=300&fit=crop", description: "100% natural ingredients. Moisturizes and brightens skin.", badge: "Top Rated" },
];

const INITIAL_USERS = [
  { id: 1, name: "Admin User", email: "admin@quickkart.com", phone: "8468846995", password: "Admin@123", role: "admin", address: "123 Admin Street, Mumbai" },
  { id: 2, name: "Demo Customer", email: "demo@quickkart.com", phone: "9876543210", password: "Demo@123", role: "customer", address: "456 Customer Lane, Pune" },
];

// ─── APP CONTEXT ─────────────────────────────────────────────────────────────
const AppContext = createContext(null);
const useApp = () => useContext(AppContext);

// ─── HELPERS ─────────────────────────────────────────────────────────────────
const getLS = (k, d) => { try { const v = localStorage.getItem(k); return v ? JSON.parse(v) : d; } catch { return d; } };
const setLS = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch {} };

const starRating = (r) => {
  const full = Math.floor(r), half = r % 1 >= 0.5;
  return "★".repeat(full) + (half ? "½" : "") + "☆".repeat(5 - full - (half ? 1 : 0));
};

// ─── STAR COMPONENT ──────────────────────────────────────────────────────────
const Stars = ({ rating, size = 14 }) => (
  <span style={{ color: "#ff9f00", fontSize: size, letterSpacing: 1 }}>
    {[1,2,3,4,5].map(i => (
      <span key={i} style={{ opacity: i <= Math.round(rating) ? 1 : 0.3 }}>★</span>
    ))}
  </span>
);

// ─── TOAST ───────────────────────────────────────────────────────────────────
const Toast = ({ msg, type, onClose }) => {
  useEffect(() => { const t = setTimeout(onClose, 2800); return () => clearTimeout(t); }, []);
  const colors = { success: "#26a541", error: "#e53935", info: "#2874f0" };
  return (
    <div style={{
      position: "fixed", bottom: 24, left: "50%", transform: "translateX(-50%)",
      background: colors[type] || colors.info, color: "#fff",
      padding: "12px 28px", borderRadius: 8, fontWeight: 600,
      boxShadow: "0 6px 24px rgba(0,0,0,0.25)", zIndex: 9999,
      fontSize: 14, animation: "slideUp 0.3s ease",
    }}>{msg}</div>
  );
};

// ═══════════════════════════════════════════════════════════════════════════════
//  MAIN APP
// ═══════════════════════════════════════════════════════════════════════════════
export default function App() {
  const [lang, setLang] = useState(() => getLS("lang", "en"));
  const [page, setPage] = useState("home");
  const [user, setUser] = useState(() => getLS("currentUser", null));
  const [users, setUsers] = useState(() => getLS("users", INITIAL_USERS));
  const [products, setProducts] = useState(() => getLS("products", INITIAL_PRODUCTS));
  const [cart, setCart] = useState(() => getLS("cart", []));
  const [orders, setOrders] = useState(() => getLS("orders", []));
  const [wishlist, setWishlist] = useState(() => getLS("wishlist", []));
  const [reviews, setReviews] = useState(() => getLS("reviews", []));
  const [toast, setToast] = useState(null);
  const [selectedProduct, setSelectedProduct] = useState(null);

  const t = translations[lang];

  useEffect(() => { setLS("lang", lang); }, [lang]);
  useEffect(() => { setLS("users", users); }, [users]);
  useEffect(() => { setLS("products", products); }, [products]);
  useEffect(() => { setLS("cart", cart); }, [cart]);
  useEffect(() => { setLS("orders", orders); }, [orders]);
  useEffect(() => { setLS("wishlist", wishlist); }, [wishlist]);
  useEffect(() => { setLS("reviews", reviews); }, [reviews]);
  useEffect(() => { setLS("currentUser", user); }, [user]);

  const showToast = (msg, type = "success") => setToast({ msg, type });

  const login = (emailOrPhone, password) => {
    const found = users.find(u => (u.email === emailOrPhone || u.phone === emailOrPhone) && u.password === password);
    if (found) { setUser(found); setPage("home"); showToast(`${t.welcomeBack}, ${found.name}!`); return true; }
    showToast("Invalid credentials", "error"); return false;
  };

  const signup = (name, email, phone, password) => {
    if (users.find(u => u.email === email || u.phone === phone)) { showToast("Email/Phone already registered", "error"); return false; }
    const newUser = { id: Date.now(), name, email, phone, password, role: "customer", address: "" };
    setUsers(prev => [...prev, newUser]);
    setUser(newUser); setPage("home");
    showToast(`${t.welcomeBack}, ${name}! 🎉`); return true;
  };

  const logout = () => { setUser(null); setPage("home"); setCart([]); showToast(t.logout, "info"); };

  const addToCart = (product) => {
    setCart(prev => {
      const ex = prev.find(i => i.id === product.id);
      if (ex) return prev.map(i => i.id === product.id ? { ...i, qty: i.qty + 1 } : i);
      return [...prev, { ...product, qty: 1 }];
    });
    showToast(`${product.name} ${t.addToCart}! 🛒`);
  };

  const removeFromCart = (id) => setCart(prev => prev.filter(i => i.id !== id));
  const updateQty = (id, qty) => {
    if (qty < 1) { removeFromCart(id); return; }
    setCart(prev => prev.map(i => i.id === id ? { ...i, qty } : i));
  };

  const toggleWishlist = (product) => {
    const inWL = wishlist.find(i => i.id === product.id);
    if (inWL) { setWishlist(prev => prev.filter(i => i.id !== product.id)); showToast("Removed from wishlist", "info"); }
    else { setWishlist(prev => [...prev, product]); showToast("Added to wishlist ❤️"); }
  };

  const placeOrder = (address, payment, coupon) => {
    if (!user) { setPage("login"); return; }
    const discount = coupon === "SAVE10" ? 0.1 : 0;
    const subtotal = cart.reduce((s, i) => s + i.price * i.qty, 0);
    const total = Math.round(subtotal * (1 - discount));
    const newOrder = {
      id: "QK" + Date.now(),
      userId: user.id,
      userName: user.name,
      items: [...cart],
      subtotal, total, discount: Math.round(subtotal * discount),
      address, payment, coupon,
      status: "pending",
      date: new Date().toLocaleDateString("en-IN"),
      steps: ["pending", "shipped", "outForDelivery", "delivered"],
      currentStep: 0,
    };
    setOrders(prev => [newOrder, ...prev]);
    setCart([]);
    setPage("orders");
    showToast(t.orderPlaced + " 🎉");
  };

  const updateOrderStatus = (orderId, status) => {
    setOrders(prev => prev.map(o => {
      if (o.id !== orderId) return o;
      const stepMap = { pending: 0, shipped: 1, outForDelivery: 2, delivered: 3 };
      return { ...o, status, currentStep: stepMap[status] ?? o.currentStep };
    }));
    showToast("Order status updated");
  };

  const addProduct = (product) => {
    const newP = { ...product, id: Date.now(), rating: 0, reviews: 0 };
    setProducts(prev => [...prev, newP]);
    showToast("Product added successfully! ✅");
  };

  const deleteProduct = (id) => { setProducts(prev => prev.filter(p => p.id !== id)); showToast("Product deleted", "info"); };

  const addReview = (productId, rating, comment) => {
    const r = { id: Date.now(), productId, userId: user.id, userName: user.name, rating, comment, date: new Date().toLocaleDateString("en-IN") };
    setReviews(prev => [...prev, r]);
    setProducts(prev => prev.map(p => {
      if (p.id !== productId) return p;
      const pReviews = [...reviews.filter(rv => rv.productId === productId), r];
      const avg = pReviews.reduce((s, rv) => s + rv.rating, 0) / pReviews.length;
      return { ...p, rating: Math.round(avg * 10) / 10, reviews: pReviews.length };
    }));
    showToast("Review submitted! ⭐");
  };

  const updateProfile = (updates) => {
    const updated = { ...user, ...updates };
    setUser(updated);
    setUsers(prev => prev.map(u => u.id === user.id ? { ...u, ...updates } : u));
    showToast("Profile updated ✅");
  };

  const cartCount = cart.reduce((s, i) => s + i.qty, 0);
  const userOrders = orders.filter(o => o.userId === user?.id);
  const allOrders = orders;

  const ctx = {
    t, lang, setLang, page, setPage, user, users,
    products, cart, orders, wishlist, reviews,
    login, signup, logout,
    addToCart, removeFromCart, updateQty,
    toggleWishlist, placeOrder, updateOrderStatus,
    addProduct, deleteProduct, addReview, updateProfile,
    showToast, cartCount, userOrders, allOrders,
    selectedProduct, setSelectedProduct,
  };

  const renderPage = () => {
    if (!user && (page === "cart" || page === "orders" || page === "profile" || page === "admin")) return <AuthPage />;
    switch (page) {
      case "home": return <HomePage />;
      case "login": return <AuthPage />;
      case "cart": return <CartPage />;
      case "checkout": return <CheckoutPage />;
      case "orders": return <OrdersPage />;
      case "profile": return <ProfilePage />;
      case "admin": return user?.role === "admin" ? <AdminPage /> : <HomePage />;
      case "contact": return <ContactPage />;
      case "product": return <ProductDetailPage />;
      case "wishlist": return <WishlistPage />;
      default: return <HomePage />;
    }
  };

  return (
    <AppContext.Provider value={ctx}>
      <style>{CSS}</style>
      <div className="app">
        <Navbar />
        <main className="main-content">{renderPage()}</main>
        <Footer />
        {toast && <Toast msg={toast.msg} type={toast.type} onClose={() => setToast(null)} />}
      </div>
    </AppContext.Provider>
  );
}

// ─── NAVBAR ───────────────────────────────────────────────────────────────────
function Navbar() {
  const { t, lang, setLang, page, setPage, user, logout, cartCount } = useApp();
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchVal, setSearchVal] = useState("");

  const navItems = [
    { key: "home", label: t.home },
    { key: "wishlist", label: "❤️" },
    { key: "cart", label: `🛒 ${cartCount > 0 ? cartCount : ""}` },
    { key: "orders", label: t.orders },
    { key: "profile", label: t.profile },
    { key: "contact", label: t.contact },
  ];

  return (
    <nav className="navbar">
      <div className="nav-inner">
        <div className="nav-brand" onClick={() => setPage("home")}>
          <span className="brand-icon">⚡</span>
          <span className="brand-name">{t.appName}</span>
        </div>
        <div className="nav-search">
          <input className="search-input" placeholder={t.search} value={searchVal}
            onChange={e => setSearchVal(e.target.value)}
            onKeyDown={e => e.key === "Enter" && setPage("home")} />
          <span className="search-icon">🔍</span>
        </div>
        <div className="nav-links">
          {navItems.map(item => (
            <button key={item.key} className={`nav-link ${page === item.key ? "active" : ""}`}
              onClick={() => setPage(item.key)}>{item.label}</button>
          ))}
          {user?.role === "admin" && (
            <button className={`nav-link admin-btn ${page === "admin" ? "active" : ""}`}
              onClick={() => setPage("admin")}>⚙️ {t.admin}</button>
          )}
          {user ? (
            <button className="nav-link logout-btn" onClick={logout}>{t.logout}</button>
          ) : (
            <button className="nav-link login-btn" onClick={() => setPage("login")}>{t.login}</button>
          )}
          <select className="lang-select" value={lang} onChange={e => setLang(e.target.value)}>
            <option value="en">EN</option>
            <option value="hi">हि</option>
            <option value="mr">म</option>
          </select>
        </div>
        <button className="hamburger" onClick={() => setMenuOpen(!menuOpen)}>☰</button>
      </div>
      {menuOpen && (
        <div className="mobile-menu">
          {navItems.map(item => (
            <button key={item.key} className="mobile-nav-link" onClick={() => { setPage(item.key); setMenuOpen(false); }}>{item.label}</button>
          ))}
          {user ? <button className="mobile-nav-link" onClick={() => { logout(); setMenuOpen(false); }}>{t.logout}</button>
            : <button className="mobile-nav-link" onClick={() => { setPage("login"); setMenuOpen(false); }}>{t.login}</button>}
          <div style={{ padding: "8px 16px" }}>
            <select className="lang-select" value={lang} onChange={e => setLang(e.target.value)} style={{ width: "100%" }}>
              <option value="en">English</option>
              <option value="hi">हिंदी</option>
              <option value="mr">मराठी</option>
            </select>
          </div>
        </div>
      )}
    </nav>
  );
}

// ─── HOME PAGE ────────────────────────────────────────────────────────────────
function HomePage() {
  const { t, products, setPage, setSelectedProduct } = useApp();
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [sortBy, setSortBy] = useState("default");
  const [banner, setBanner] = useState(0);

  const banners = [
    { bg: "linear-gradient(135deg,#2874f0,#0d47a1)", text: "Big Sale! Up to 70% Off on Electronics", sub: "Limited time offer" },
    { bg: "linear-gradient(135deg,#ff6b35,#e53935)", text: "Fashion Week — New Arrivals Daily", sub: "Shop the latest trends" },
    { bg: "linear-gradient(135deg,#26a541,#1b5e20)", text: "Free Delivery on Orders ₹499+", sub: "Shop smart, save more" },
  ];

  useEffect(() => {
    const t = setInterval(() => setBanner(p => (p + 1) % banners.length), 3500);
    return () => clearInterval(t);
  }, []);

  const categories = ["All", ...new Set(products.map(p => p.category))];

  let filtered = products.filter(p =>
    p.name.toLowerCase().includes(search.toLowerCase()) &&
    (category === "All" || p.category === category)
  );
  if (sortBy === "priceLow") filtered = [...filtered].sort((a, b) => a.price - b.price);
  if (sortBy === "priceHigh") filtered = [...filtered].sort((a, b) => b.price - a.price);
  if (sortBy === "rating") filtered = [...filtered].sort((a, b) => b.rating - a.rating);

  return (
    <div className="home-page">
      {/* Banner */}
      <div className="banner" style={{ background: banners[banner].bg }}>
        <div className="banner-content">
          <h1 className="banner-title">{banners[banner].text}</h1>
          <p className="banner-sub">{banners[banner].sub}</p>
          <button className="banner-btn" onClick={() => setPage("home")}>Shop Now →</button>
        </div>
        <div className="banner-dots">
          {banners.map((_, i) => <span key={i} className={`dot ${i === banner ? "active" : ""}`} onClick={() => setBanner(i)} />)}
        </div>
      </div>

      {/* Category Pills */}
      <div className="section">
        <div className="category-pills">
          {categories.map(c => (
            <button key={c} className={`pill ${category === c ? "active" : ""}`} onClick={() => setCategory(c)}>{c}</button>
          ))}
        </div>

        {/* Search & Sort */}
        <div className="filter-bar">
          <div className="search-wrap">
            <span>🔍</span>
            <input className="filter-search" placeholder={t.search} value={search} onChange={e => setSearch(e.target.value)} />
          </div>
          <select className="sort-select" value={sortBy} onChange={e => setSortBy(e.target.value)}>
            <option value="default">{t.sortBy}</option>
            <option value="priceLow">Price: Low → High</option>
            <option value="priceHigh">Price: High → Low</option>
            <option value="rating">{t.rating}</option>
          </select>
        </div>

        {/* Products Grid */}
        {filtered.length === 0 ? (
          <div className="empty-state"><span>😔</span><p>{t.noResults}</p></div>
        ) : (
          <div className="products-grid">
            {filtered.map(p => <ProductCard key={p.id} product={p} />)}
          </div>
        )}
      </div>
    </div>
  );
}

// ─── PRODUCT CARD ─────────────────────────────────────────────────────────────
function ProductCard({ product }) {
  const { t, addToCart, toggleWishlist, wishlist, setPage, setSelectedProduct } = useApp();
  const inWL = wishlist.find(i => i.id === product.id);
  const disc = Math.round((1 - product.price / product.originalPrice) * 100);

  return (
    <div className="product-card">
      {product.badge && <span className="badge">{product.badge}</span>}
      <button className="wl-btn" onClick={() => toggleWishlist(product)}
        style={{ color: inWL ? "#e53935" : "#ccc" }}>♥</button>
      <div className="product-img-wrap" onClick={() => { setSelectedProduct(product); setPage("product"); }}>
        <img src={product.image} alt={product.name} className="product-img" />
      </div>
      <div className="product-info">
        <p className="product-category">{product.category}</p>
        <h3 className="product-name" onClick={() => { setSelectedProduct(product); setPage("product"); }}>{product.name}</h3>
        <div className="product-rating">
          <Stars rating={product.rating} />
          <span className="review-count">({product.reviews.toLocaleString()})</span>
        </div>
        <div className="product-pricing">
          <span className="price">₹{product.price.toLocaleString()}</span>
          <span className="original-price">₹{product.originalPrice.toLocaleString()}</span>
          <span className="discount">{disc}% off</span>
        </div>
        <button className="add-cart-btn" onClick={() => addToCart(product)}>{t.addToCart}</button>
      </div>
    </div>
  );
}

// ─── PRODUCT DETAIL PAGE ──────────────────────────────────────────────────────
function ProductDetailPage() {
  const { t, selectedProduct: p, addToCart, toggleWishlist, wishlist, reviews, addReview, user } = useApp();
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState("");
  if (!p) return null;
  const inWL = wishlist.find(i => i.id === p.id);
  const pReviews = reviews.filter(r => r.productId === p.id);
  const disc = Math.round((1 - p.price / p.originalPrice) * 100);

  const handleReview = () => {
    if (!comment.trim()) return;
    addReview(p.id, rating, comment);
    setComment("");
  };

  return (
    <div className="section product-detail">
      <div className="pd-grid">
        <div className="pd-left">
          <img src={p.image} alt={p.name} className="pd-img" />
          <div className="pd-actions">
            <button className="add-cart-btn big" onClick={() => addToCart(p)}>🛒 {t.addToCart}</button>
            <button className={`wl-big-btn ${inWL ? "active" : ""}`} onClick={() => toggleWishlist(p)}>♥ {t.wishlist}</button>
          </div>
        </div>
        <div className="pd-right">
          {p.badge && <span className="badge">{p.badge}</span>}
          <h1 className="pd-title">{p.name}</h1>
          <p className="product-category">{p.category}</p>
          <div style={{ display: "flex", alignItems: "center", gap: 10, margin: "8px 0" }}>
            <Stars rating={p.rating} size={18} />
            <span style={{ color: "#878787" }}>({p.reviews.toLocaleString()} {t.reviews})</span>
          </div>
          <div className="product-pricing" style={{ margin: "12px 0" }}>
            <span className="price" style={{ fontSize: 28 }}>₹{p.price.toLocaleString()}</span>
            <span className="original-price">₹{p.originalPrice.toLocaleString()}</span>
            <span className="discount">{disc}% off</span>
          </div>
          <p style={{ color: "#444", lineHeight: 1.6, marginBottom: 16 }}>{p.description}</p>
          <p style={{ color: p.stock > 10 ? "#26a541" : "#e53935", fontWeight: 600 }}>
            {p.stock > 0 ? `✓ In Stock (${p.stock} left)` : "✗ Out of Stock"}
          </p>
        </div>
      </div>

      {/* Reviews Section */}
      <div className="reviews-section">
        <h2 style={{ marginBottom: 16, color: "#212121" }}>⭐ {t.reviews}</h2>
        {pReviews.length === 0 ? <p style={{ color: "#878787" }}>No reviews yet. Be the first!</p> : (
          pReviews.map(r => (
            <div key={r.id} className="review-card">
              <div style={{ display: "flex", justifyContent: "space-between" }}>
                <strong>{r.userName}</strong>
                <span style={{ color: "#878787", fontSize: 12 }}>{r.date}</span>
              </div>
              <Stars rating={r.rating} />
              <p style={{ marginTop: 4, color: "#444" }}>{r.comment}</p>
              <span style={{ fontSize: 11, color: "#26a541" }}>✓ {t.verified}</span>
            </div>
          ))
        )}
        {user && (
          <div className="review-form">
            <h3>{t.writeReview}</h3>
            <div style={{ display: "flex", gap: 8, margin: "10px 0" }}>
              {[1,2,3,4,5].map(s => (
                <button key={s} onClick={() => setRating(s)}
                  style={{ fontSize: 24, background: "none", border: "none", cursor: "pointer",
                    color: s <= rating ? "#ff9f00" : "#ddd" }}>★</button>
              ))}
            </div>
            <textarea className="review-textarea" placeholder="Share your experience..."
              value={comment} onChange={e => setComment(e.target.value)} />
            <button className="add-cart-btn" onClick={handleReview}>{t.submitReview}</button>
          </div>
        )}
      </div>
    </div>
  );
}

// ─── AUTH PAGE ────────────────────────────────────────────────────────────────
function AuthPage() {
  const { t, login, signup, setPage } = useApp();
  const [mode, setMode] = useState("login");
  const [form, setForm] = useState({ name: "", email: "", phone: "", password: "", confirm: "" });
  const [err, setErr] = useState("");

  const set = (k, v) => { setForm(p => ({ ...p, [k]: v })); setErr(""); };

  const handleLogin = () => {
    if (!form.email || !form.password) { setErr("Please fill all fields"); return; }
    login(form.email, form.password);
  };

  const handleSignup = () => {
    if (!form.name || !form.email || !form.phone || !form.password) { setErr("Please fill all fields"); return; }
    if (form.password !== form.confirm) { setErr("Passwords don't match"); return; }
    if (form.password.length < 6) { setErr("Password must be at least 6 characters"); return; }
    signup(form.name, form.email, form.phone, form.password);
  };

  return (
    <div className="auth-wrap">
      <div className="auth-panel">
        <div className="auth-left">
          <div className="auth-left-content">
            <h1>⚡ QuickKart</h1>
            <p>{t.tagline}</p>
            <ul className="auth-features">
              <li>✓ 50M+ happy customers</li>
              <li>✓ Free delivery available</li>
              <li>✓ Easy returns & refunds</li>
              <li>✓ Secure payments</li>
            </ul>
          </div>
        </div>
        <div className="auth-right">
          <div className="auth-form">
            <div className="auth-tabs">
              <button className={`auth-tab ${mode === "login" ? "active" : ""}`} onClick={() => setMode("login")}>{t.login}</button>
              <button className={`auth-tab ${mode === "signup" ? "active" : ""}`} onClick={() => setMode("signup")}>{t.signup}</button>
            </div>

            {mode === "signup" && (
              <input className="auth-input" placeholder={t.name} value={form.name} onChange={e => set("name", e.target.value)} />
            )}
            <input className="auth-input" placeholder={t.email} value={form.email} onChange={e => set("email", e.target.value)} />
            {mode === "signup" && (
              <input className="auth-input" placeholder={t.phone} value={form.phone} onChange={e => set("phone", e.target.value)} />
            )}
            <input className="auth-input" type="password" placeholder={t.password} value={form.password} onChange={e => set("password", e.target.value)} />
            {mode === "signup" && (
              <input className="auth-input" type="password" placeholder={t.confirmPassword} value={form.confirm} onChange={e => set("confirm", e.target.value)} />
            )}

            {err && <p className="auth-error">{err}</p>}

            <button className="auth-btn" onClick={mode === "login" ? handleLogin : handleSignup}>
              {mode === "login" ? t.loginBtn : t.signupBtn}
            </button>

            {mode === "login" && (
              <div className="demo-creds">
                <p>Demo Admin: <code>admin@quickkart.com / Admin@123</code></p>
                <p>Demo User: <code>demo@quickkart.com / Demo@123</code></p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── CART PAGE ────────────────────────────────────────────────────────────────
function CartPage() {
  const { t, cart, removeFromCart, updateQty, setPage } = useApp();
  const subtotal = cart.reduce((s, i) => s + i.price * i.qty, 0);

  if (cart.length === 0) return (
    <div className="section empty-state">
      <span style={{ fontSize: 64 }}>🛒</span>
      <h2>{t.cartEmpty}</h2>
      <button className="add-cart-btn" onClick={() => setPage("home")}>Continue Shopping</button>
    </div>
  );

  return (
    <div className="section cart-page">
      <h1 className="page-title">🛒 {t.cart} ({cart.length} items)</h1>
      <div className="cart-grid">
        <div className="cart-items">
          {cart.map(item => {
            const disc = Math.round((1 - item.price / item.originalPrice) * 100);
            return (
              <div key={item.id} className="cart-item">
                <img src={item.image} alt={item.name} className="cart-img" />
                <div className="cart-item-info">
                  <h3>{item.name}</h3>
                  <p style={{ color: "#878787", fontSize: 13 }}>{item.category}</p>
                  <Stars rating={item.rating} />
                  <div className="cart-item-price">
                    <span className="price">₹{item.price.toLocaleString()}</span>
                    <span className="original-price">₹{item.originalPrice.toLocaleString()}</span>
                    <span className="discount">{disc}% off</span>
                  </div>
                  <div className="qty-control">
                    <button onClick={() => updateQty(item.id, item.qty - 1)}>−</button>
                    <span>{item.qty}</span>
                    <button onClick={() => updateQty(item.id, item.qty + 1)}>+</button>
                    <button className="remove-btn" onClick={() => removeFromCart(item.id)}>🗑 {t.removeFromCart}</button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
        <div className="cart-summary">
          <h2>{t.subtotal}</h2>
          <div className="summary-row"><span>Items</span><span>₹{subtotal.toLocaleString()}</span></div>
          <div className="summary-row"><span>{t.delivery}</span><span style={{ color: "#26a541" }}>{t.free}</span></div>
          <div className="summary-divider" />
          <div className="summary-row total"><span>{t.total}</span><span>₹{subtotal.toLocaleString()}</span></div>
          <button className="checkout-btn" onClick={() => setPage("checkout")}>{t.checkout} →</button>
        </div>
      </div>
    </div>
  );
}

// ─── CHECKOUT PAGE ────────────────────────────────────────────────────────────
function CheckoutPage() {
  const { t, cart, placeOrder, user } = useApp();
  const [address, setAddress] = useState(user?.address || "");
  const [payment, setPayment] = useState("upi");
  const [coupon, setCoupon] = useState("");
  const [appliedCoupon, setAppliedCoupon] = useState("");
  const subtotal = cart.reduce((s, i) => s + i.price * i.qty, 0);
  const discount = appliedCoupon === "SAVE10" ? Math.round(subtotal * 0.1) : 0;
  const total = subtotal - discount;

  const applyCoupon = () => {
    if (coupon === "SAVE10") { setAppliedCoupon("SAVE10"); }
    else alert("Invalid coupon");
  };

  return (
    <div className="section checkout-page">
      <h1 className="page-title">📦 {t.checkout}</h1>
      <div className="checkout-grid">
        <div className="checkout-left">
          <div className="checkout-card">
            <h3>📍 {t.address}</h3>
            <textarea className="addr-input" placeholder="Enter full delivery address..."
              value={address} onChange={e => setAddress(e.target.value)} rows={3} />
          </div>
          <div className="checkout-card">
            <h3>💳 {t.paymentMethod}</h3>
            <div className="payment-options">
              {["upi", "card", "cod"].map(m => (
                <label key={m} className={`payment-option ${payment === m ? "active" : ""}`}>
                  <input type="radio" name="payment" value={m} checked={payment === m} onChange={() => setPayment(m)} />
                  <span>{m === "upi" ? "📱 " + t.upi : m === "card" ? "💳 " + t.card : "💵 " + t.cod}</span>
                </label>
              ))}
            </div>
          </div>
          <div className="checkout-card">
            <h3>🎁 {t.couponCode}</h3>
            <div style={{ display: "flex", gap: 8 }}>
              <input className="coupon-input" placeholder="Try SAVE10" value={coupon} onChange={e => setCoupon(e.target.value)} />
              <button className="apply-btn" onClick={applyCoupon}>{t.apply}</button>
            </div>
            {appliedCoupon && <p style={{ color: "#26a541", marginTop: 6 }}>✓ Coupon applied! Saving ₹{discount}</p>}
          </div>
        </div>
        <div className="cart-summary">
          <h2>Order Summary</h2>
          {cart.map(i => (
            <div key={i.id} className="summary-row" style={{ fontSize: 13 }}>
              <span>{i.name} × {i.qty}</span>
              <span>₹{(i.price * i.qty).toLocaleString()}</span>
            </div>
          ))}
          <div className="summary-divider" />
          <div className="summary-row"><span>{t.subtotal}</span><span>₹{subtotal.toLocaleString()}</span></div>
          {discount > 0 && <div className="summary-row" style={{ color: "#26a541" }}><span>Coupon</span><span>−₹{discount}</span></div>}
          <div className="summary-row"><span>{t.delivery}</span><span style={{ color: "#26a541" }}>{t.free}</span></div>
          <div className="summary-divider" />
          <div className="summary-row total"><span>{t.total}</span><span>₹{total.toLocaleString()}</span></div>
          <button className="checkout-btn" onClick={() => placeOrder(address, payment, appliedCoupon)}>{t.placeOrder} 🎉</button>
        </div>
      </div>
    </div>
  );
}

// ─── ORDERS PAGE ──────────────────────────────────────────────────────────────
function OrdersPage() {
  const { t, userOrders } = useApp();
  const steps = ["pending", "shipped", "outForDelivery", "delivered"];
  const stepLabels = { pending: t.pending, shipped: t.shipped, outForDelivery: t.outForDelivery, delivered: t.delivered };
  const stepIcons = { pending: "📋", shipped: "📦", outForDelivery: "🚚", delivered: "✅" };

  if (userOrders.length === 0) return (
    <div className="section empty-state">
      <span style={{ fontSize: 64 }}>📦</span>
      <h2>No orders yet</h2>
    </div>
  );

  return (
    <div className="section">
      <h1 className="page-title">📦 {t.orders}</h1>
      {userOrders.map(order => (
        <div key={order.id} className="order-card">
          <div className="order-header">
            <div>
              <strong>Order #{order.id}</strong>
              <span style={{ color: "#878787", marginLeft: 12, fontSize: 13 }}>{order.date}</span>
            </div>
            <span className={`order-status ${order.status}`}>{stepLabels[order.status] || order.status}</span>
          </div>
          <div className="order-items">
            {order.items.map(item => (
              <div key={item.id} style={{ display: "flex", gap: 10, alignItems: "center" }}>
                <img src={item.image} alt={item.name} style={{ width: 48, height: 48, objectFit: "cover", borderRadius: 6 }} />
                <div>
                  <p style={{ fontWeight: 600 }}>{item.name}</p>
                  <p style={{ color: "#878787", fontSize: 13 }}>Qty: {item.qty} · ₹{item.price.toLocaleString()}</p>
                </div>
              </div>
            ))}
          </div>
          <div className="order-tracker">
            {steps.map((step, i) => (
              <div key={step} className="tracker-step">
                <div className={`tracker-dot ${i <= order.currentStep ? "done" : ""}`}>{stepIcons[step]}</div>
                <p className={`tracker-label ${i <= order.currentStep ? "done" : ""}`}>{stepLabels[step]}</p>
                {i < steps.length - 1 && <div className={`tracker-line ${i < order.currentStep ? "done" : ""}`} />}
              </div>
            ))}
          </div>
          <div style={{ display: "flex", justifyContent: "space-between", marginTop: 12 }}>
            <span style={{ fontWeight: 700 }}>{t.total}: ₹{order.total.toLocaleString()}</span>
            <span style={{ color: "#878787", fontSize: 13 }}>📍 {order.address}</span>
          </div>
        </div>
      ))}
    </div>
  );
}

// ─── PROFILE PAGE ─────────────────────────────────────────────────────────────
function ProfilePage() {
  const { t, user, updateProfile, userOrders } = useApp();
  const [editing, setEditing] = useState(false);
  const [form, setForm] = useState({ name: user?.name || "", email: user?.email || "", phone: user?.phone || "", address: user?.address || "" });

  const save = () => { updateProfile(form); setEditing(false); };

  return (
    <div className="section profile-page">
      <div className="profile-header">
        <div className="avatar">{user?.name?.[0]?.toUpperCase()}</div>
        <div>
          <h1>{user?.name}</h1>
          <p style={{ color: "#878787" }}>{user?.email}</p>
          {user?.role === "admin" && <span className="admin-badge">⚙️ Admin</span>}
        </div>
      </div>
      <div className="profile-stats">
        <div className="stat-box"><span>{userOrders.length}</span><p>Orders</p></div>
        <div className="stat-box"><span>{userOrders.filter(o => o.status === "delivered").length}</span><p>Delivered</p></div>
        <div className="stat-box"><span>₹{userOrders.reduce((s, o) => s + o.total, 0).toLocaleString()}</span><p>Spent</p></div>
      </div>

      <div className="profile-form-card">
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 16 }}>
          <h2>{t.profile}</h2>
          {!editing ? (
            <button className="edit-btn" onClick={() => setEditing(true)}>✏️ {t.editProfile}</button>
          ) : (
            <div style={{ display: "flex", gap: 8 }}>
              <button className="save-btn" onClick={save}>💾 {t.saveChanges}</button>
              <button className="cancel-btn" onClick={() => setEditing(false)}>✕</button>
            </div>
          )}
        </div>
        {["name", "email", "phone", "address"].map(field => (
          <div key={field} className="form-row">
            <label style={{ textTransform: "capitalize", color: "#878787", fontSize: 13 }}>{field}</label>
            {editing ? (
              <input className="profile-input" value={form[field]} onChange={e => setForm(p => ({ ...p, [field]: e.target.value }))} />
            ) : (
              <p style={{ fontWeight: 500 }}>{user?.[field] || "—"}</p>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

// ─── ADMIN PAGE ───────────────────────────────────────────────────────────────
function AdminPage() {
  const { t, products, allOrders, users, addProduct, deleteProduct, updateOrderStatus } = useApp();
  const [tab, setTab] = useState("dashboard");
  const [form, setForm] = useState({ name: "", price: "", originalPrice: "", category: "", description: "", image: "", stock: "", badge: "" });

  const totalRevenue = allOrders.reduce((s, o) => s + o.total, 0);

  const handleAddProduct = () => {
    if (!form.name || !form.price) return;
    addProduct({ ...form, price: +form.price, originalPrice: +form.originalPrice || +form.price, stock: +form.stock || 100 });
    setForm({ name: "", price: "", originalPrice: "", category: "", description: "", image: "", stock: "", badge: "" });
    setTab("products");
  };

  return (
    <div className="section admin-page">
      <h1 className="page-title">⚙️ {t.adminPanel}</h1>
      <div className="admin-tabs">
        {["dashboard", "products", "orders", "addProduct"].map(tb => (
          <button key={tb} className={`admin-tab ${tab === tb ? "active" : ""}`} onClick={() => setTab(tb)}>
            {tb === "dashboard" ? "📊 " + t.dashboard : tb === "products" ? "📦 Products" : tb === "orders" ? "🛒 " + t.manageOrders : "➕ " + t.addProduct}
          </button>
        ))}
      </div>

      {tab === "dashboard" && (
        <div className="dashboard-grid">
          <div className="dash-card blue"><span className="dash-num">₹{totalRevenue.toLocaleString()}</span><p>{t.revenue}</p></div>
          <div className="dash-card green"><span className="dash-num">{allOrders.length}</span><p>{t.totalSales}</p></div>
          <div className="dash-card orange"><span className="dash-num">{users.length}</span><p>{t.totalUsers}</p></div>
          <div className="dash-card purple"><span className="dash-num">{products.length}</span><p>{t.totalProducts}</p></div>
          <div className="dash-recent">
            <h3>Recent Orders</h3>
            {allOrders.slice(0, 5).map(o => (
              <div key={o.id} className="recent-order-row">
                <span>#{o.id.slice(-6)}</span>
                <span>{o.userName}</span>
                <span>₹{o.total.toLocaleString()}</span>
                <span className={`order-status ${o.status}`}>{o.status}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {tab === "products" && (
        <div className="admin-products">
          {products.map(p => (
            <div key={p.id} className="admin-product-row">
              <img src={p.image} alt={p.name} style={{ width: 48, height: 48, objectFit: "cover", borderRadius: 6 }} />
              <div style={{ flex: 1 }}>
                <p style={{ fontWeight: 600 }}>{p.name}</p>
                <p style={{ color: "#878787", fontSize: 13 }}>₹{p.price} · {p.category} · Stock: {p.stock}</p>
              </div>
              <Stars rating={p.rating} />
              <button className="del-btn" onClick={() => deleteProduct(p.id)}>🗑️</button>
            </div>
          ))}
        </div>
      )}

      {tab === "orders" && (
        <div className="admin-orders">
          {allOrders.length === 0 ? <p style={{ color: "#878787" }}>No orders yet</p> : allOrders.map(o => (
            <div key={o.id} className="order-card">
              <div className="order-header">
                <div><strong>#{o.id}</strong> — {o.userName}<span style={{ marginLeft: 8, color: "#878787", fontSize: 12 }}>{o.date}</span></div>
                <span className={`order-status ${o.status}`}>{o.status}</span>
              </div>
              <p style={{ color: "#444", marginBottom: 10 }}>📍 {o.address} · 💳 {o.payment} · ₹{o.total.toLocaleString()}</p>
              <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
                {["pending", "shipped", "outForDelivery", "delivered"].map(s => (
                  <button key={s} className={`status-btn ${o.status === s ? "active" : ""}`}
                    onClick={() => updateOrderStatus(o.id, s)}>{s}</button>
                ))}
                <button className="reject-btn" onClick={() => updateOrderStatus(o.id, "rejected")}>{t.rejectOrder}</button>
              </div>
            </div>
          ))}
        </div>
      )}

      {tab === "addProduct" && (
        <div className="add-product-form">
          <h2>{t.addProduct}</h2>
          {[["name", t.productName], ["price", t.price], ["originalPrice", "Original Price"], ["category", t.category], ["stock", t.stock], ["image", t.productImage], ["badge", "Badge (optional)"]].map(([k, label]) => (
            <div key={k} className="form-row">
              <label>{label}</label>
              <input className="profile-input" placeholder={label} value={form[k]} onChange={e => setForm(p => ({ ...p, [k]: e.target.value }))} />
            </div>
          ))}
          <div className="form-row">
            <label>{t.description}</label>
            <textarea className="review-textarea" placeholder={t.description} value={form.description}
              onChange={e => setForm(p => ({ ...p, description: e.target.value }))} />
          </div>
          <button className="add-cart-btn" style={{ marginTop: 12 }} onClick={handleAddProduct}>➕ {t.addProduct}</button>
        </div>
      )}
    </div>
  );
}

// ─── WISHLIST PAGE ────────────────────────────────────────────────────────────
function WishlistPage() {
  const { t, wishlist, addToCart, toggleWishlist, setPage, setSelectedProduct } = useApp();
  if (wishlist.length === 0) return (
    <div className="section empty-state">
      <span style={{ fontSize: 64 }}>❤️</span>
      <h2>Your wishlist is empty</h2>
      <button className="add-cart-btn" onClick={() => setPage("home")}>Browse Products</button>
    </div>
  );
  return (
    <div className="section">
      <h1 className="page-title">❤️ {t.wishlist}</h1>
      <div className="products-grid">
        {wishlist.map(p => <ProductCard key={p.id} product={p} />)}
      </div>
    </div>
  );
}

// ─── CONTACT PAGE ─────────────────────────────────────────────────────────────
function ContactPage() {
  const { t, showToast } = useApp();
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const send = () => { if (!form.name || !form.message) return; showToast("Message sent! We'll reply soon 📧"); setForm({ name: "", email: "", message: "" }); };

  return (
    <div className="section contact-page">
      <h1 className="page-title">📞 {t.contactUs}</h1>
      <div className="contact-grid">
        <div className="contact-info">
          <h2>Get in Touch</h2>
          <div className="contact-item"><span>📧</span><div><p>Email</p><a href="mailto:suyashmule17@gmail.com">suyashmule17@gmail.com</a></div></div>
          <div className="contact-item"><span>📞</span><div><p>Phone</p><a href="tel:8468846995">8468846995</a></div></div>
          <div className="contact-item"><span>📍</span><div><p>Location</p><p>Maharashtra, India</p></div></div>
          <div className="contact-item"><span>🕐</span><div><p>Hours</p><p>Mon–Sat, 9AM–6PM</p></div></div>
        </div>
        <div className="contact-form-card">
          <input className="auth-input" placeholder={t.yourName} value={form.name} onChange={e => setForm(p => ({ ...p, name: e.target.value }))} />
          <input className="auth-input" placeholder={t.email} value={form.email} onChange={e => setForm(p => ({ ...p, email: e.target.value }))} />
          <textarea className="review-textarea" style={{ minHeight: 120 }} placeholder={t.message} value={form.message} onChange={e => setForm(p => ({ ...p, message: e.target.value }))} />
          <button className="auth-btn" onClick={send}>{t.sendMessage} 📨</button>
        </div>
      </div>
    </div>
  );
}

// ─── FOOTER ───────────────────────────────────────────────────────────────────
function Footer() {
  const { t, setPage } = useApp();
  return (
    <footer className="footer">
      <div className="footer-inner">
        <div className="footer-brand">
          <span style={{ fontSize: 20 }}>⚡</span>
          <strong style={{ fontSize: 18 }}> QuickKart</strong>
          <p style={{ color: "#aaa", fontSize: 13, marginTop: 4 }}>{t.tagline}</p>
        </div>
        <div className="footer-links">
          <h4>Shop</h4>
          {["home", "cart", "orders", "wishlist"].map(p => (
            <button key={p} className="footer-link" onClick={() => setPage(p)}>{t[p] || p}</button>
          ))}
        </div>
        <div className="footer-links">
          <h4>Support</h4>
          <button className="footer-link" onClick={() => setPage("contact")}>Contact Us</button>
          <a className="footer-link" href="mailto:suyashmule17@gmail.com">suyashmule17@gmail.com</a>
          <a className="footer-link" href="tel:8468846995">8468846995</a>
        </div>
        <div className="footer-links">
          <h4>Language</h4>
          <p style={{ color: "#aaa", fontSize: 13 }}>English · हिंदी · मराठी</p>
        </div>
      </div>
      <div className="footer-bottom">© 2024 QuickKart · Made with ❤️ in India</div>
    </footer>
  );
}

// ═══════════════════════════════════════════════════════════════════════════════
//  CSS
// ═══════════════════════════════════════════════════════════════════════════════
const CSS = `
@import url('https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;500;600;700&display=swap');
*,*::before,*::after{box-sizing:border-box;margin:0;padding:0;}
body{font-family:'Outfit',sans-serif;background:#f1f3f6;color:#212121;}
button{cursor:pointer;font-family:'Outfit',sans-serif;}
input,textarea,select{font-family:'Outfit',sans-serif;}
a{text-decoration:none;color:inherit;}

@keyframes slideUp{from{opacity:0;transform:translateX(-50%) translateY(20px);}to{opacity:1;transform:translateX(-50%) translateY(0);}}
@keyframes fadeIn{from{opacity:0;transform:translateY(16px);}to{opacity:1;transform:translateY(0);}}

.app{min-height:100vh;display:flex;flex-direction:column;}
.main-content{flex:1;padding-top:56px;}

/* NAVBAR */
.navbar{position:fixed;top:0;left:0;right:0;background:#2874f0;height:56px;z-index:1000;box-shadow:0 2px 8px rgba(0,0,0,0.2);}
.nav-inner{max-width:1280px;margin:0 auto;padding:0 20px;height:100%;display:flex;align-items:center;gap:16px;}
.nav-brand{display:flex;align-items:center;gap:6px;cursor:pointer;flex-shrink:0;}
.brand-icon{font-size:20px;}
.brand-name{color:#fff;font-size:20px;font-weight:700;letter-spacing:-0.5px;}
.nav-search{flex:1;max-width:480px;position:relative;}
.search-input{width:100%;padding:8px 36px 8px 14px;border:none;border-radius:4px;font-size:14px;outline:none;}
.search-icon{position:absolute;right:10px;top:50%;transform:translateY(-50%);pointer-events:none;}
.nav-links{display:flex;align-items:center;gap:4px;margin-left:auto;}
.nav-link{background:none;border:none;color:#fff;padding:6px 10px;border-radius:4px;font-size:13px;font-weight:500;white-space:nowrap;transition:background 0.2s;}
.nav-link:hover,.nav-link.active{background:rgba(255,255,255,0.18);}
.admin-btn{background:rgba(255,255,255,0.15);}
.login-btn{background:#fff;color:#2874f0;font-weight:700;padding:6px 14px;}
.logout-btn{border:1px solid rgba(255,255,255,0.5);}
.lang-select{background:rgba(255,255,255,0.15);color:#fff;border:1px solid rgba(255,255,255,0.3);border-radius:4px;padding:5px 8px;font-size:13px;cursor:pointer;outline:none;}
.lang-select option{background:#2874f0;color:#fff;}
.hamburger{display:none;background:none;border:none;color:#fff;font-size:22px;margin-left:8px;}
.mobile-menu{display:none;background:#1a5dc8;padding:8px 0;flex-direction:column;}
.mobile-nav-link{background:none;border:none;color:#fff;padding:12px 20px;font-size:15px;text-align:left;border-bottom:1px solid rgba(255,255,255,0.1);}

/* SECTION */
.section{max-width:1280px;margin:0 auto;padding:24px 20px;animation:fadeIn 0.3s ease;}
.page-title{font-size:24px;font-weight:700;margin-bottom:20px;color:#212121;}

/* BANNER */
.banner{position:relative;padding:48px 24px;text-align:center;overflow:hidden;transition:background 0.8s ease;}
.banner-content{max-width:600px;margin:0 auto;}
.banner-title{color:#fff;font-size:clamp(22px,4vw,38px);font-weight:700;line-height:1.3;margin-bottom:8px;}
.banner-sub{color:rgba(255,255,255,0.8);font-size:16px;margin-bottom:20px;}
.banner-btn{background:#fff;color:#2874f0;border:none;padding:12px 28px;border-radius:4px;font-size:15px;font-weight:700;transition:transform 0.2s;}
.banner-btn:hover{transform:scale(1.05);}
.banner-dots{position:absolute;bottom:12px;left:50%;transform:translateX(-50%);display:flex;gap:8px;}
.dot{width:8px;height:8px;border-radius:50%;background:rgba(255,255,255,0.4);cursor:pointer;transition:background 0.3s;}
.dot.active{background:#fff;}

/* CATEGORY PILLS */
.category-pills{display:flex;gap:8px;overflow-x:auto;padding-bottom:8px;margin-bottom:16px;}
.category-pills::-webkit-scrollbar{height:4px;}
.category-pills::-webkit-scrollbar-thumb{background:#ccc;border-radius:2px;}
.pill{background:#fff;border:1.5px solid #e0e0e0;border-radius:20px;padding:6px 16px;font-size:13px;font-weight:500;white-space:nowrap;transition:all 0.2s;}
.pill:hover{border-color:#2874f0;color:#2874f0;}
.pill.active{background:#2874f0;color:#fff;border-color:#2874f0;}

/* FILTER BAR */
.filter-bar{display:flex;gap:12px;margin-bottom:20px;flex-wrap:wrap;}
.search-wrap{flex:1;min-width:200px;display:flex;align-items:center;gap:8px;background:#fff;border:1.5px solid #e0e0e0;border-radius:6px;padding:8px 14px;}
.filter-search{border:none;outline:none;flex:1;font-size:14px;}
.sort-select{background:#fff;border:1.5px solid #e0e0e0;border-radius:6px;padding:9px 14px;font-size:14px;cursor:pointer;outline:none;}

/* PRODUCT GRID */
.products-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(220px,1fr));gap:16px;}
.product-card{background:#fff;border-radius:8px;overflow:hidden;box-shadow:0 1px 4px rgba(0,0,0,0.08);position:relative;transition:box-shadow 0.2s,transform 0.2s;}
.product-card:hover{box-shadow:0 4px 16px rgba(0,0,0,0.14);transform:translateY(-2px);}
.badge{position:absolute;top:10px;left:10px;background:#e53935;color:#fff;font-size:11px;font-weight:700;padding:3px 8px;border-radius:3px;z-index:2;}
.wl-btn{position:absolute;top:8px;right:8px;background:#fff;border:none;font-size:20px;width:32px;height:32px;border-radius:50%;box-shadow:0 1px 4px rgba(0,0,0,0.15);display:flex;align-items:center;justify-content:center;z-index:2;transition:transform 0.2s;}
.wl-btn:hover{transform:scale(1.2);}
.product-img-wrap{aspect-ratio:1;overflow:hidden;cursor:pointer;}
.product-img{width:100%;height:100%;object-fit:cover;transition:transform 0.3s;}
.product-card:hover .product-img{transform:scale(1.05);}
.product-info{padding:12px;}
.product-category{font-size:11px;color:#878787;text-transform:uppercase;letter-spacing:0.5px;margin-bottom:4px;}
.product-name{font-size:14px;font-weight:600;margin-bottom:6px;cursor:pointer;line-height:1.4;}
.product-name:hover{color:#2874f0;}
.product-rating{display:flex;align-items:center;gap:6px;margin-bottom:8px;}
.review-count{font-size:12px;color:#878787;}
.product-pricing{display:flex;align-items:baseline;gap:8px;flex-wrap:wrap;margin-bottom:10px;}
.price{font-size:16px;font-weight:700;color:#212121;}
.original-price{font-size:13px;color:#878787;text-decoration:line-through;}
.discount{font-size:13px;color:#26a541;font-weight:600;}
.add-cart-btn{width:100%;background:#ff9f00;border:none;color:#fff;padding:9px;border-radius:4px;font-size:14px;font-weight:600;transition:background 0.2s;}
.add-cart-btn:hover{background:#e68900;}
.add-cart-btn.big{padding:12px;}

/* PRODUCT DETAIL */
.product-detail{padding-top:32px;}
.pd-grid{display:grid;grid-template-columns:1fr 1.2fr;gap:32px;margin-bottom:32px;}
.pd-left{display:flex;flex-direction:column;gap:16px;}
.pd-img{width:100%;border-radius:10px;object-fit:cover;aspect-ratio:1;box-shadow:0 2px 12px rgba(0,0,0,0.1);}
.pd-actions{display:flex;gap:12px;}
.wl-big-btn{flex:1;background:#fff;border:1.5px solid #e0e0e0;color:#878787;padding:10px;border-radius:4px;font-size:14px;font-weight:600;transition:all 0.2s;}
.wl-big-btn.active{border-color:#e53935;color:#e53935;background:#fff5f5;}
.pd-title{font-size:22px;font-weight:700;line-height:1.3;margin-bottom:4px;}
.reviews-section{background:#fff;border-radius:10px;padding:24px;box-shadow:0 1px 4px rgba(0,0,0,0.08);}
.review-card{padding:14px 0;border-bottom:1px solid #f0f0f0;}
.review-form{background:#f8f9fa;border-radius:8px;padding:16px;margin-top:20px;}
.review-form h3{margin-bottom:10px;}
.review-textarea{width:100%;padding:10px 14px;border:1.5px solid #e0e0e0;border-radius:6px;font-size:14px;resize:vertical;outline:none;min-height:80px;}
.review-textarea:focus{border-color:#2874f0;}

/* AUTH */
.auth-wrap{min-height:calc(100vh - 56px);display:flex;align-items:center;justify-content:center;padding:24px;background:#f1f3f6;}
.auth-panel{display:flex;background:#fff;border-radius:12px;overflow:hidden;box-shadow:0 8px 32px rgba(0,0,0,0.12);max-width:800px;width:100%;}
.auth-left{background:linear-gradient(145deg,#2874f0,#0d47a1);padding:40px;flex:0.9;display:flex;align-items:center;}
.auth-left-content{color:#fff;}
.auth-left-content h1{font-size:28px;font-weight:800;margin-bottom:8px;}
.auth-left-content p{opacity:0.8;margin-bottom:20px;}
.auth-features{list-style:none;display:flex;flex-direction:column;gap:10px;}
.auth-features li{font-size:15px;opacity:0.9;}
.auth-right{flex:1;padding:36px;}
.auth-tabs{display:flex;gap:0;margin-bottom:24px;border-bottom:2px solid #f0f0f0;}
.auth-tab{flex:1;background:none;border:none;padding:12px;font-size:15px;font-weight:600;color:#878787;transition:color 0.2s;}
.auth-tab.active{color:#2874f0;border-bottom:2px solid #2874f0;margin-bottom:-2px;}
.auth-input{width:100%;padding:11px 14px;border:1.5px solid #e0e0e0;border-radius:6px;font-size:14px;outline:none;margin-bottom:12px;transition:border 0.2s;}
.auth-input:focus{border-color:#2874f0;}
.auth-error{color:#e53935;font-size:13px;margin-bottom:10px;}
.auth-btn{width:100%;background:#2874f0;border:none;color:#fff;padding:12px;border-radius:6px;font-size:15px;font-weight:700;transition:background 0.2s;margin-top:4px;}
.auth-btn:hover{background:#1a5dc8;}
.demo-creds{margin-top:16px;background:#f8f9fa;border-radius:6px;padding:12px;font-size:12px;color:#878787;line-height:1.8;}
.demo-creds code{color:#2874f0;background:#e8f0fe;padding:1px 5px;border-radius:3px;}

/* CART */
.cart-page{animation:fadeIn 0.3s ease;}
.cart-grid{display:grid;grid-template-columns:1fr 320px;gap:20px;align-items:start;}
.cart-items{display:flex;flex-direction:column;gap:12px;}
.cart-item{background:#fff;border-radius:8px;padding:16px;display:flex;gap:16px;box-shadow:0 1px 4px rgba(0,0,0,0.07);}
.cart-img{width:96px;height:96px;object-fit:cover;border-radius:6px;flex-shrink:0;}
.cart-item-info{flex:1;}
.cart-item-info h3{font-size:15px;font-weight:600;margin-bottom:4px;}
.cart-item-price{display:flex;align-items:baseline;gap:8px;margin:8px 0;}
.qty-control{display:flex;align-items:center;gap:10px;flex-wrap:wrap;}
.qty-control button{background:#f0f0f0;border:none;width:28px;height:28px;border-radius:4px;font-size:16px;font-weight:700;}
.qty-control span{font-weight:600;min-width:24px;text-align:center;}
.remove-btn{background:none;border:none;color:#e53935;font-size:13px;margin-left:8px;}
.cart-summary{background:#fff;border-radius:8px;padding:20px;box-shadow:0 1px 4px rgba(0,0,0,0.07);position:sticky;top:72px;}
.cart-summary h2{font-size:16px;font-weight:600;margin-bottom:16px;text-transform:uppercase;color:#878787;letter-spacing:1px;}
.summary-row{display:flex;justify-content:space-between;margin-bottom:10px;font-size:14px;}
.summary-row.total{font-size:17px;font-weight:700;}
.summary-divider{height:1px;background:#f0f0f0;margin:12px 0;}
.checkout-btn{width:100%;background:#fb641b;border:none;color:#fff;padding:13px;border-radius:4px;font-size:15px;font-weight:700;margin-top:12px;transition:background 0.2s;}
.checkout-btn:hover{background:#e8580e;}

/* CHECKOUT */
.checkout-grid{display:grid;grid-template-columns:1fr 320px;gap:20px;align-items:start;}
.checkout-left{display:flex;flex-direction:column;gap:16px;}
.checkout-card{background:#fff;border-radius:8px;padding:20px;box-shadow:0 1px 4px rgba(0,0,0,0.07);}
.checkout-card h3{font-size:15px;font-weight:700;margin-bottom:12px;color:#212121;}
.addr-input{width:100%;padding:10px 14px;border:1.5px solid #e0e0e0;border-radius:6px;font-size:14px;outline:none;resize:none;}
.addr-input:focus{border-color:#2874f0;}
.payment-options{display:flex;flex-direction:column;gap:10px;}
.payment-option{display:flex;align-items:center;gap:10px;padding:10px 14px;border:1.5px solid #e0e0e0;border-radius:6px;cursor:pointer;font-size:14px;}
.payment-option.active{border-color:#2874f0;background:#e8f0fe;}
.payment-option input{accent-color:#2874f0;}
.coupon-input{flex:1;padding:9px 14px;border:1.5px solid #e0e0e0;border-radius:6px;font-size:14px;outline:none;}
.apply-btn{background:#2874f0;border:none;color:#fff;padding:9px 18px;border-radius:6px;font-weight:600;font-size:14px;}

/* ORDERS */
.order-card{background:#fff;border-radius:8px;padding:20px;margin-bottom:16px;box-shadow:0 1px 4px rgba(0,0,0,0.07);}
.order-header{display:flex;justify-content:space-between;align-items:center;margin-bottom:12px;}
.order-items{display:flex;flex-direction:column;gap:10px;margin-bottom:16px;}
.order-status{font-size:12px;font-weight:700;padding:4px 10px;border-radius:20px;}
.order-status.pending{background:#fff3e0;color:#e65100;}
.order-status.shipped{background:#e3f2fd;color:#1565c0;}
.order-status.outForDelivery{background:#f3e5f5;color:#6a1b9a;}
.order-status.delivered{background:#e8f5e9;color:#1b5e20;}
.order-status.rejected{background:#ffebee;color:#b71c1c;}
.order-tracker{display:flex;align-items:flex-start;justify-content:space-between;margin:12px 0;position:relative;}
.tracker-step{display:flex;flex-direction:column;align-items:center;position:relative;flex:1;}
.tracker-dot{width:36px;height:36px;border-radius:50%;background:#e0e0e0;display:flex;align-items:center;justify-content:center;font-size:16px;transition:background 0.3s;}
.tracker-dot.done{background:#2874f0;}
.tracker-label{font-size:11px;text-align:center;margin-top:4px;color:#878787;}
.tracker-label.done{color:#2874f0;font-weight:600;}
.tracker-line{position:absolute;top:18px;left:50%;width:100%;height:3px;background:#e0e0e0;z-index:0;}
.tracker-line.done{background:#2874f0;}

/* STATUS BTNS */
.status-btn{background:#f0f0f0;border:none;padding:6px 12px;border-radius:4px;font-size:12px;font-weight:500;}
.status-btn.active{background:#2874f0;color:#fff;}
.reject-btn{background:#ffebee;border:none;color:#e53935;padding:6px 12px;border-radius:4px;font-size:12px;font-weight:600;}

/* PROFILE */
.profile-page{max-width:700px;margin:0 auto;padding:24px 20px;}
.profile-header{display:flex;align-items:center;gap:20px;background:#fff;padding:24px;border-radius:10px;box-shadow:0 1px 4px rgba(0,0,0,0.07);margin-bottom:16px;}
.avatar{width:72px;height:72px;border-radius:50%;background:linear-gradient(135deg,#2874f0,#0d47a1);color:#fff;font-size:28px;font-weight:700;display:flex;align-items:center;justify-content:center;flex-shrink:0;}
.admin-badge{background:#fff3e0;color:#e65100;font-size:12px;font-weight:700;padding:4px 10px;border-radius:20px;display:inline-block;margin-top:4px;}
.profile-stats{display:grid;grid-template-columns:repeat(3,1fr);gap:12px;margin-bottom:16px;}
.stat-box{background:#fff;border-radius:8px;padding:16px;text-align:center;box-shadow:0 1px 4px rgba(0,0,0,0.07);}
.stat-box span{font-size:22px;font-weight:700;color:#2874f0;display:block;}
.stat-box p{font-size:12px;color:#878787;margin-top:2px;}
.profile-form-card{background:#fff;border-radius:10px;padding:24px;box-shadow:0 1px 4px rgba(0,0,0,0.07);}
.form-row{margin-bottom:16px;}
.form-row label{display:block;font-size:12px;font-weight:600;text-transform:uppercase;color:#878787;letter-spacing:0.5px;margin-bottom:4px;}
.profile-input{width:100%;padding:10px 14px;border:1.5px solid #e0e0e0;border-radius:6px;font-size:14px;outline:none;}
.profile-input:focus{border-color:#2874f0;}
.edit-btn{background:none;border:1.5px solid #2874f0;color:#2874f0;padding:7px 16px;border-radius:6px;font-size:14px;font-weight:600;}
.save-btn{background:#26a541;border:none;color:#fff;padding:7px 16px;border-radius:6px;font-size:14px;font-weight:600;}
.cancel-btn{background:none;border:1.5px solid #e0e0e0;padding:7px 12px;border-radius:6px;font-size:14px;}

/* ADMIN */
.admin-page{}
.admin-tabs{display:flex;gap:0;border-bottom:2px solid #e0e0e0;margin-bottom:24px;overflow-x:auto;}
.admin-tab{background:none;border:none;padding:12px 20px;font-size:14px;font-weight:600;color:#878787;white-space:nowrap;transition:color 0.2s;}
.admin-tab.active{color:#2874f0;border-bottom:2px solid #2874f0;margin-bottom:-2px;}
.dashboard-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(160px,1fr));gap:16px;}
.dash-card{border-radius:10px;padding:20px;text-align:center;color:#fff;}
.dash-card.blue{background:linear-gradient(135deg,#2874f0,#0d47a1);}
.dash-card.green{background:linear-gradient(135deg,#26a541,#1b5e20);}
.dash-card.orange{background:linear-gradient(135deg,#fb641b,#c94900);}
.dash-card.purple{background:linear-gradient(135deg,#7b1fa2,#4a148c);}
.dash-num{font-size:26px;font-weight:700;display:block;margin-bottom:4px;}
.dash-card p{font-size:13px;opacity:0.85;}
.dash-recent{grid-column:1/-1;background:#fff;border-radius:10px;padding:20px;box-shadow:0 1px 4px rgba(0,0,0,0.07);}
.dash-recent h3{margin-bottom:12px;}
.recent-order-row{display:flex;justify-content:space-between;padding:8px 0;border-bottom:1px solid #f0f0f0;font-size:14px;}
.admin-product-row{display:flex;align-items:center;gap:12px;background:#fff;padding:14px;border-radius:8px;margin-bottom:8px;box-shadow:0 1px 3px rgba(0,0,0,0.06);}
.del-btn{background:#ffebee;border:none;color:#e53935;padding:7px 12px;border-radius:6px;font-weight:600;}
.admin-orders .order-card{border-left:3px solid #2874f0;}
.add-product-form{background:#fff;border-radius:10px;padding:24px;box-shadow:0 1px 4px rgba(0,0,0,0.07);max-width:600px;}
.add-product-form h2{margin-bottom:16px;}

/* CONTACT */
.contact-page{}
.contact-grid{display:grid;grid-template-columns:1fr 1.2fr;gap:24px;}
.contact-info{background:#fff;border-radius:10px;padding:28px;box-shadow:0 1px 4px rgba(0,0,0,0.07);}
.contact-info h2{margin-bottom:20px;font-size:20px;}
.contact-item{display:flex;align-items:flex-start;gap:14px;margin-bottom:18px;}
.contact-item span{font-size:24px;}
.contact-item p:first-child{font-size:12px;font-weight:700;text-transform:uppercase;color:#878787;margin-bottom:2px;}
.contact-item a{color:#2874f0;font-weight:500;}
.contact-form-card{background:#fff;border-radius:10px;padding:28px;box-shadow:0 1px 4px rgba(0,0,0,0.07);display:flex;flex-direction:column;gap:12px;}

/* FOOTER */
.footer{background:#172337;color:#e0e0e0;padding:40px 20px 0;}
.footer-inner{max-width:1280px;margin:0 auto;display:grid;grid-template-columns:repeat(auto-fill,minmax(180px,1fr));gap:32px;padding-bottom:32px;}
.footer-links h4{color:#fff;margin-bottom:12px;font-size:14px;}
.footer-link{display:block;background:none;border:none;color:#aaa;font-size:13px;text-align:left;padding:3px 0;cursor:pointer;transition:color 0.2s;}
.footer-link:hover{color:#2874f0;}
.footer-bottom{border-top:1px solid #2a3a52;padding:16px;text-align:center;font-size:13px;color:#878787;}

/* EMPTY STATE */
.empty-state{display:flex;flex-direction:column;align-items:center;gap:12px;padding:60px 20px;text-align:center;}
.empty-state h2{font-size:20px;color:#878787;}

/* RESPONSIVE */
@media(max-width:900px){
  .pd-grid{grid-template-columns:1fr;}
  .cart-grid,.checkout-grid{grid-template-columns:1fr;}
  .cart-summary{position:static;}
  .contact-grid{grid-template-columns:1fr;}
  .auth-left{display:none;}
  .auth-panel{max-width:420px;}
}
@media(max-width:640px){
  .nav-links{display:none;}
  .hamburger{display:block;}
  .mobile-menu{display:flex;}
  .nav-search{max-width:160px;}
  .products-grid{grid-template-columns:repeat(2,1fr);}
  .dashboard-grid{grid-template-columns:1fr 1fr;}
  .profile-stats{grid-template-columns:repeat(3,1fr);}
}
`;

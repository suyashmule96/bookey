# ⚡ QuickKart — Full Stack E-Commerce App

A complete e-commerce platform like Flipkart/Amazon.
Supports English, हिंदी, and मराठी.

---

## 🗂️ Project Structure

```
QuickKart/
├── frontend/
│   └── QuickKart.jsx        ← React frontend (all screens)
├── backend/
│   ├── server.js            ← Node.js + Express API
│   ├── package.json
│   └── database/
│       └── seed.js          ← MongoDB seed data
└── README.md
```

---

## 🚀 How to Run

### 1. Backend Setup

```bash
cd backend
npm install
npm run seed       # Load demo data into MongoDB
npm run dev        # Start server on http://localhost:5000
```

> **Requires:** Node.js, MongoDB running locally

### 2. Frontend Setup

```bash
npx create-react-app quickkart-frontend
cd quickkart-frontend
cp ../QuickKart.jsx src/App.jsx
npm start          # Runs on http://localhost:3000
```

---

## 🔐 Demo Credentials

| Role     | Email                    | Password   |
|----------|--------------------------|------------|
| Admin    | admin@quickkart.com      | Admin@123  |
| Customer | demo@quickkart.com       | Demo@123   |

---

## ✅ Features

### 👤 Customer
- Signup / Login / Edit Profile
- Browse & Search Products
- Filter by Category & Sort
- Add to Cart / Wishlist
- Checkout with Address + Payment
- Coupon Code (try **SAVE10**)
- Order Tracking (4-step tracker)
- Product Reviews & Ratings
- Contact Support

### ⚙️ Admin
- Dashboard (Revenue, Users, Orders, Products)
- Add / Delete Products
- Manage & Update Order Status
- View All Orders & Users

### 🌐 Languages
- English | हिंदी | मराठी

---

## 💳 Payment Methods
- UPI, Card, Cash on Delivery
- *(Integrate Razorpay for live payments)*

---

## 🔧 API Endpoints

| Method | Endpoint                   | Access  |
|--------|----------------------------|---------|
| POST   | /api/auth/register         | Public  |
| POST   | /api/auth/login            | Public  |
| GET    | /api/auth/me               | User    |
| PUT    | /api/auth/update           | User    |
| GET    | /api/products              | Public  |
| POST   | /api/products              | Admin   |
| DELETE | /api/products/:id          | Admin   |
| POST   | /api/orders                | User    |
| GET    | /api/orders/my             | User    |
| GET    | /api/orders                | Admin   |
| PUT    | /api/orders/:id/status     | Admin   |
| POST   | /api/reviews               | User    |
| GET    | /api/reviews/:productId    | Public  |
| POST   | /api/contact               | Public  |
| GET    | /api/admin/stats           | Admin   |

---

## 📞 Contact
- Email: suyashmule17@gmail.com
- Phone: 8468846995

---

*Built with ❤️ in Maharashtra, India*

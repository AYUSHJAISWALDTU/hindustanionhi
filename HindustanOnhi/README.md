# 🪷 HindustanOnhi — Premium Indian Ethnic Fashion E-Commerce

A full-stack e-commerce platform for Indian ethnic fashion — sarees, kurtis, lehengas, dupattas, and festive wear. Includes a customer storefront and a separate admin panel, each with its own frontend and backend.

---

## 🛠 Tech Stack

| Layer        | Technology                      |
|--------------|----------------------------------|
| Frontend     | React.js (Vite)                 |
| Backend      | Node.js + Express.js            |
| Database     | MongoDB (Mongoose ODM)          |
| Auth         | JWT (JSON Web Tokens)           |
| Image Uploads| Cloudinary                      |
| Payments     | Razorpay                        |
| Chatbot      | AI-powered (OpenAI / Rule-based)|

---

## 📁 Project Structure

```
HindustanOnhi/
├── backend/              # Customer-facing API — port 5050
│   ├── config/           # DB, env config
│   ├── controllers/      # Route handlers
│   ├── middleware/       # Auth, error handling
│   ├── models/           # Mongoose schemas
│   ├── routes/           # API routes
│   ├── utils/            # Helpers, chatbot logic, email, invoices
│   ├── seed/             # Sample data seeder
│   ├── server.js         # Entry point
│   └── .env.example
├── frontend/              # Customer storefront — port 5173
│   ├── src/
│   │   ├── components/   # Reusable UI components
│   │   ├── pages/        # Page components
│   │   ├── context/      # React Context (Auth, Cart)
│   │   ├── utils/        # API client, helpers, analytics
│   │   ├── App.jsx
│   │   └── main.jsx
│   └── index.html
├── admin/
│   ├── backend/           # Admin API — port 5002
│   │   ├── config/        # DB, Cloudinary config
│   │   ├── controllers/   # Admin route handlers
│   │   ├── middleware/    # Admin auth, uploads, audit log
│   │   ├── models/        # Mongoose schemas (mirrors backend/models)
│   │   ├── routes/
│   │   └── server.js
│   └── frontend/          # Admin panel — port 5174
│       └── src/
│           ├── components/
│           ├── pages/
│           └── context/
└── README.md
```

The customer backend and admin backend connect to the **same MongoDB database** — the admin API manages products, orders, users, and categories that the customer site reads and writes.

---

## 🚀 Getting Started

### Prerequisites
- Node.js 18+
- MongoDB (local or Atlas)
- Cloudinary account (for admin product image uploads)
- Razorpay account (for payments)
- OpenAI API key (optional, for AI chatbot — falls back to a rule-based bot if omitted)

### 1. Install dependencies

```bash
cd backend && npm install
cd ../frontend && npm install
cd ../admin/backend && npm install
cd ../admin/frontend && npm install
```

### 2. Environment Variables

Copy each `.env.example` to `.env` and fill in your values:

```bash
cp backend/.env.example backend/.env
cp admin/backend/.env.example admin/backend/.env
```

The two backends should point at the **same** `MONGO_URI` and the **same** `JWT_SECRET` (a token issued by one is validated against the shared `User` collection by both).

### 3. Seed Sample Data

```bash
cd backend
npm run seed
```

This creates an admin account, a sample customer account, categories, and products — shared by both the customer site and the admin panel.

### 4. Run Development Servers

Each app runs independently — start all four in separate terminals:

```bash
# Terminal 1 — Customer API (port 5050)
cd backend && npm run dev

# Terminal 2 — Customer storefront (port 5173)
cd frontend && npm run dev

# Terminal 3 — Admin API (port 5002)
cd admin/backend && npm run dev

# Terminal 4 — Admin panel (port 5174)
cd admin/frontend && npm run dev
```

### 5. Open in Browser

- Storefront: `http://localhost:5173`
- Admin panel: `http://localhost:5174`

---

## 🔑 Demo Credentials

| Role   | App          | Email                     | Password   |
|--------|--------------|----------------------------|------------|
| Admin  | Admin panel  | admin@hindustanonhi.com    | admin123   |
| User   | Storefront   | priya@example.com          | user123    |

---

## 💳 Razorpay Test Cards

Use Razorpay test mode credentials. Test card: `4111 1111 1111 1111`

---

## 📦 Deployment

- **Frontend / Admin frontend** → Vercel (`npm run build` then deploy `dist/`)
- **Backend / Admin backend** → Vercel serverless (`api/index.js`) or any Node host (Render, Railway, etc.) — set env vars, start command: `npm start`

---

## ✨ Features

**Storefront**
- 🏠 Home page with hero, collections, categories
- 🛍 Product listing with filters & sorting
- 📸 Product detail with image gallery, size chart & size selector
- 🛒 Cart & Checkout with Razorpay payments or Cash on Delivery
- 👤 User dashboard (orders, profile, addresses, cancellations, returns)
- ❤️ Wishlist
- 🤖 AI Chatbot (product help, size guide, delivery info)
- 🔐 JWT Authentication (email/password + Google Sign-In)
- 📱 Mobile-first responsive design
- 🎨 Elegant ethnic Indian theme
- 🔎 SEO (sitemap, structured data, meta tags)

**Admin Panel**
- 📊 Dashboard with revenue, order & category analytics
- 🛍 Product management (Cloudinary image uploads, sizes, colors, size chart)
- 📦 Order management (status updates, Blue Dart shipping/tracking, refunds, returns)
- 👥 User management (block/unblock)
- 🛒 Cart monitoring (active/abandoned)
- 📁 Category management
- 📜 Audit log of admin actions

---

Built with 🪷 for HindustanOnhi

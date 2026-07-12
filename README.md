# 🍹 Quirky Fruity — React + Node/Express + MongoDB E-Commerce App

A full-stack single-page e-commerce application built with React (Vite) on the frontend and a Node.js/Express + MongoDB REST API on the backend. Users can browse products, view product details, add items to a cart, and complete checkout — with cart and order data persisted in MongoDB.

**Student:** Sumit Jesrani · **Student ID:** 2380133 · **Course:** Web Development — React Full Stack Project

---

## ✨ Features

- 🛍️ Product listing and detail pages, loaded live from a MongoDB-backed API
- 🛒 Persistent shopping cart (add, update quantity, remove, clear)
- 💳 Checkout flow that creates an order and clears the cart
- 🔔 Snackbar notifications on "Add to Cart"
- 📱 Responsive UI built with Material UI (MUI)
- 🌐 Client-side routing via React Router

## 🧱 Tech Stack

| Layer | Technology |
|---|---|
| Frontend | React 19, Vite 7, React Router 7, MUI 7 |
| Backend | Node.js, Express 5 |
| Database | MongoDB (via Mongoose 9) |
| Tooling | ESLint |

## 📂 Project Structure
my-spa-project/
├── backend/              # Express + MongoDB API
│   ├── server.js         # API routes: products, cart, checkout
│   ├── seedProducts.js   # Seeds the database with sample products
│   ├── loadEnv.js        # Loads MONGO_URI / PORT from .env
│   └── .env.example      # Template for your local .env
├── src/
│   ├── components/       # Navbar, ProductCard
│   ├── pages/             # Home, About, ProductDetail, Cart, Checkout
│   ├── context/           # CartContext (global cart state)
│   ├── data/               # Legacy static product data (unused — API is now the source of truth)
│   └── App.jsx            # Routes + layout
├── docs/                  # Reference guides for the MERN setup
└── package.json

## 🚀 Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) (v18+ recommended)
- [MongoDB](https://www.mongodb.com/try/download/community) running locally on port `27017`

### 1. Clone and install dependencies

```bash
git clone <your-repo-url>
cd my-spa-project
npm install
```

### 2. Configure environment variables

```bash
cp backend/.env.example backend/.env
```

Edit `backend/.env` if needed:
MONGO_URI=mongodb://127.0.0.1:27017/SZABIST
PORT=5000

### 3. Start MongoDB

Make sure your local MongoDB service is running (e.g. via the Services app on Windows, or MongoDB Compass).

### 4. Seed the database

```bash
npm run seed
```

### 5. Run the API server

```bash
npm run server
```

Verify it's working at [http://localhost:5000/api/products](http://localhost:5000/api/products).

### 6. Run the React app (in a second terminal)

```bash
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

## 📜 Available Scripts

| Command | Description |
|---|---|
| `npm run dev` | Start the Vite dev server |
| `npm run build` | Build the production bundle |
| `npm run preview` | Preview the production build |
| `npm run lint` | Run ESLint |
| `npm run server` | Start the Express API server |
| `npm run seed` | Seed MongoDB with sample products |

## 🔌 API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/products` | Get all products |
| GET | `/api/products/:id` | Get a single product |
| GET | `/api/cart` | Get all cart items |
| POST | `/api/cart` | Add an item to the cart |
| PUT | `/api/cart/:id` | Update item quantity |
| DELETE | `/api/cart/:id` | Remove one item from the cart |
| DELETE | `/api/cart` | Clear the entire cart |
| POST | `/api/checkout` | Place an order and clear the cart |

## 📝 Notes

- If `npm run seed` fails with `ECONNREFUSED 127.0.0.1:27017`, MongoDB isn't running — start it first.
- If seeding via script fails, you can manually import `backend/products.manual-insert.json` into a `products` collection in the `SZABIST` database using MongoDB Compass.
- See `docs/STUDENT_MERN_QUICK_REFERENCE.txt` for a more detailed walkthrough of the MERN setup.

## 📄 License

This project was built for educational purposes as part of a Web Development course assignment.

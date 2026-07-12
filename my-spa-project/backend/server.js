/**
 * BACKEND SERVER (Node.js + Express + MongoDB)
 * -------------------------------------------
 * This file is the "kitchen" of our app. The React site (port 5173) asks this server
 * (port 5000) for product data. The server talks to MongoDB where rows are stored.
 */

// dotenv reads a hidden file named ".env" and puts each line into process.env
// Example line in .env:  MONGO_URI=mongodb://127.0.0.1:27017/SZABIST
// That way passwords and URLs are NOT hard-coded in source code you share on GitHub.
import express from 'express';
import mongoose from 'mongoose';
import cors from 'cors';
import { MONGO_URI, PORT } from './loadEnv.js';

// Create the Express application object — think of it as our web server program.
const app = express();

// ---------------------------------------------------------------------------
// CORS — why we need it
// ---------------------------------------------------------------------------
// Your React app runs at http://localhost:5173 and the API runs at :5000.
// Browsers treat those as two different "origins" and block fetch() by default.
// cors() tells the browser: "It is OK for the React app to read responses from this server."
app.use(cors());

// express.json() lets the server understand JSON data if we POST later (good habit).
app.use(express.json());

// ---------------------------------------------------------------------------
// MONGOOSE SCHEMA + MODEL
// ---------------------------------------------------------------------------
// A Schema is a blueprint: it lists which fields each product document must have
// and what type each field is (Number, String, Array of Strings, etc.).
// MongoDB itself is flexible; the Schema helps our Node code stay consistent.
const productSchema = new mongoose.Schema({
  id: { type: Number, required: true, unique: true },
  name: { type: String, required: true },
  price: { type: String, required: true },
  description: { type: String, required: true },
  ingredients: { type: [String], required: true },
  img: { type: String, required: true },
});

// The Model is the tool we use to run queries (find, save, delete) on the "products" collection.
// Mongoose will store documents in a collection named "products" (lowercase plural of Product).
const Product = mongoose.model('Product', productSchema);

// ---------------------------------------------------------------------------
// CONNECT TO MONGODB
// ---------------------------------------------------------------------------
async function startServer() {
  try {
    // mongoose.connect opens a live pipe to the database named in the URI (SZABIST).
    await mongoose.connect(MONGO_URI);
    console.log('Connected to MongoDB database:', mongoose.connection.name);

    // Only start listening AFTER the database connection succeeds.
    app.listen(PORT, () => {
      console.log(`API server running at http://localhost:${PORT}`);
      console.log('Try products list: http://localhost:5000/api/products');
    });
  } catch (error) {
    console.error('Could not connect to MongoDB:', error.message);
    process.exit(1);
  }
}

// ---------------------------------------------------------------------------
// ROUTE: GET /api/products  — send every product to the React app
// ---------------------------------------------------------------------------
app.get('/api/products', async (req, res) => {
  try {
    // Product.find({}) means "get all documents in the products collection".
    // The empty object {} means we are not filtering — we want the full list.
    const productsFromDb = await Product.find({}).sort({ id: 1 });

    if (productsFromDb.length === 0) {
      console.warn(
        'WARNING: products collection is empty. Run: npm run seed (from project root) or npm run seed in backend folder.',
      );
    }

    // res.json() converts JavaScript objects into JSON text and sends them over HTTP.
    // JSON is what browsers and fetch() understand (like a universal language for data).
    res.json(productsFromDb);
  } catch (error) {
    console.error('Error reading products:', error);
    res.status(500).json({ message: 'Could not load products from database.' });
  }
});

// ---------------------------------------------------------------------------
// ROUTE: GET /api/products/:id  — one product for the detail page
// ---------------------------------------------------------------------------
app.get('/api/products/:id', async (req, res) => {
  try {
    const numericId = parseInt(req.params.id, 10);
    const product = await Product.findOne({ id: numericId });

    if (!product) {
      return res.status(404).json({ message: 'Product not found' });
    }

    res.json(product);
  } catch (error) {
    console.error('Error reading one product:', error);
    res.status(500).json({ message: 'Could not load product.' });
  }
});

// ---------------------------------------------------------------------------
// CART SCHEMA + MODEL
// ---------------------------------------------------------------------------
const cartItemSchema = new mongoose.Schema({
  productId: { type: Number, required: true },
  name: { type: String, required: true },
  price: { type: String, required: true },
  quantity: { type: Number, required: true, min: 1 },
  img: { type: String, default: '' },
});

const CartItem = mongoose.model('CartItem', cartItemSchema);

// ---------------------------------------------------------------------------
// ORDER SCHEMA + MODEL
// ---------------------------------------------------------------------------
const orderSchema = new mongoose.Schema(
  {
    items: [
      {
        productId: Number,
        name: String,
        price: String,
        quantity: Number,
      },
    ],
    total: { type: String, required: true },
    customerName: { type: String, required: true },
    customerEmail: { type: String, required: true },
    customerAddress: { type: String, required: true },
    createdAt: { type: Date, default: Date.now },
  },
);

const Order = mongoose.model('Order', orderSchema);

// ---------------------------------------------------------------------------
// CART ROUTES
// ---------------------------------------------------------------------------

// GET /api/cart — get all cart items
app.get('/api/cart', async (req, res) => {
  try {
    const items = await CartItem.find({}).sort({ productId: 1 });
    res.json(items);
  } catch (error) {
    console.error('Error reading cart:', error);
    res.status(500).json({ message: 'Could not load cart.' });
  }
});

// POST /api/cart — add item to cart (or increment quantity if exists)
app.post('/api/cart', async (req, res) => {
  try {
    const { productId, name, price, quantity, img } = req.body;
    const qty = Math.max(1, Math.floor(Number(quantity) || 1));

    const existing = await CartItem.findOne({ productId });
    if (existing) {
      existing.quantity += qty;
      await existing.save();
      return res.json(existing);
    }

    const newItem = new CartItem({ productId, name, price, quantity: qty, img });
    await newItem.save();
    res.status(201).json(newItem);
  } catch (error) {
    console.error('Error adding to cart:', error);
    res.status(500).json({ message: 'Could not add to cart.' });
  }
});

// PUT /api/cart/:id — update quantity
app.put('/api/cart/:id', async (req, res) => {
  try {
    const { quantity } = req.body;
    const qty = Math.max(1, Math.floor(Number(quantity) || 1));
    const item = await CartItem.findOne({ productId: parseInt(req.params.id, 10) });
    if (!item) {
      return res.status(404).json({ message: 'Item not found in cart.' });
    }
    item.quantity = qty;
    await item.save();
    res.json(item);
  } catch (error) {
    console.error('Error updating cart:', error);
    res.status(500).json({ message: 'Could not update cart item.' });
  }
});

// DELETE /api/cart/:id — remove single item
app.delete('/api/cart/:id', async (req, res) => {
  try {
    await CartItem.findOneAndDelete({ productId: parseInt(req.params.id, 10) });
    res.json({ message: 'Item removed from cart.' });
  } catch (error) {
    console.error('Error removing from cart:', error);
    res.status(500).json({ message: 'Could not remove item.' });
  }
});

// DELETE /api/cart — clear entire cart
app.delete('/api/cart', async (req, res) => {
  try {
    await CartItem.deleteMany({});
    res.json({ message: 'Cart cleared.' });
  } catch (error) {
    console.error('Error clearing cart:', error);
    res.status(500).json({ message: 'Could not clear cart.' });
  }
});

// ---------------------------------------------------------------------------
// CHECKOUT ROUTE
// ---------------------------------------------------------------------------
app.post('/api/checkout', async (req, res) => {
  try {
    const { customerName, customerEmail, customerAddress } = req.body;

    const cartItems = await CartItem.find({});
    if (cartItems.length === 0) {
      return res.status(400).json({ message: 'Cart is empty.' });
    }

    const totalCents = cartItems.reduce((sum, item) => {
      const priceNum = parseFloat(item.price.replace(/[^0-9.]/g, ''));
      return sum + priceNum * item.quantity;
    }, 0);

    const total = `$${totalCents.toFixed(2)}`;

    const order = new Order({
      items: cartItems.map((item) => ({
        productId: item.productId,
        name: item.name,
        price: item.price,
        quantity: item.quantity,
      })),
      total,
      customerName,
      customerEmail,
      customerAddress,
    });

    await order.save();

    // Clear cart after successful order
    await CartItem.deleteMany({});

    res.status(201).json({ message: 'Order placed successfully!', order });
  } catch (error) {
    console.error('Error during checkout:', error);
    res.status(500).json({ message: 'Checkout failed. Please try again.' });
  }
});

startServer();

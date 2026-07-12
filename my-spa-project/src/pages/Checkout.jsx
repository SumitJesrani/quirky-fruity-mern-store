import { useState } from 'react';
import { Link } from 'react-router-dom';
import { TextField, Snackbar, Alert, CircularProgress } from '@mui/material';
import ShoppingCartIcon from '@mui/icons-material/ShoppingCart';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import { useCart } from '../context/CartContext';
import CharacterOne from '../assets/img/9.png';
import CharacterTwo from '../assets/img/13.png';
import CharacterThree from '../assets/img/22.png';
import './Checkout.css';

const API_CHECKOUT_URL = '/api/checkout';

const MASCOT_BY_ID = {
  1: CharacterOne,
  2: CharacterTwo,
  3: CharacterThree,
};

function parsePrice(priceStr) {
  return parseFloat(priceStr.replace(/[^0-9.]/g, '')) || 0;
}

function getCartImage(item) {
  if (item.img && (item.img.startsWith('http') || item.img.startsWith('/'))) {
    return item.img;
  }
  return MASCOT_BY_ID[item.productId] || CharacterOne;
}

const Checkout = () => {
  const { cartItems, clearCart } = useCart();

  const [form, setForm] = useState({ name: '', email: '', address: '' });
  const [submitting, setSubmitting] = useState(false);
  const [orderPlaced, setOrderPlaced] = useState(false);
  const [lastOrderTotal, setLastOrderTotal] = useState(0);
  const [snackbar, setSnackbar] = useState({ open: false, message: '', severity: 'success' });

  const subtotal = cartItems.reduce((sum, item) => {
    return sum + parsePrice(item.price) * item.quantity;
  }, 0);

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.address) {
      setSnackbar({ open: true, message: 'Please fill in all fields.', severity: 'error' });
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch(API_CHECKOUT_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          customerName: form.name,
          customerEmail: form.email,
          customerAddress: form.address,
        }),
      });

      if (!res.ok) {
        throw new Error('Checkout failed');
      }

      setLastOrderTotal(subtotal);
      await clearCart();
      setOrderPlaced(true);
    } catch {
      setSnackbar({ open: true, message: 'Checkout failed. Please try again.', severity: 'error' });
    } finally {
      setSubmitting(false);
    }
  };

  const handleClose = () => setSnackbar((prev) => ({ ...prev, open: false }));

  if (orderPlaced) {
    return (
      <div className="checkout-page">
        <div className="checkout-success">
          <div className="checkout-success-icon-wrap">
            <CheckCircleIcon className="checkout-success-icon" />
          </div>
          <h2 className="checkout-success-title">Order Placed!</h2>
          <p className="checkout-success-text">
            Thank you, <strong>{form.name}</strong>! Your order has been placed successfully.
          </p>
          <div className="checkout-success-details">
            <div className="checkout-success-detail">
              <span className="checkout-success-label">Email</span>
              <span>{form.email}</span>
            </div>
            <div className="checkout-success-detail">
              <span className="checkout-success-label">Address</span>
              <span>{form.address}</span>
            </div>
            <div className="checkout-success-detail">
              <span className="checkout-success-label">Total</span>
              <strong>${lastOrderTotal.toFixed(2)}</strong>
            </div>
          </div>
          <Link to="/" className="pill-btn">
            Back to Shop
          </Link>
        </div>
      </div>
    );
  }

  if (cartItems.length === 0) {
    return (
      <div className="checkout-page">
        <div className="checkout-empty">
          <div className="checkout-empty-icon">
            <ShoppingCartIcon sx={{ fontSize: 80 }} />
          </div>
          <h2>Your cart is empty</h2>
          <p>Add some items before checking out.</p>
          <Link to="/" className="pill-btn">Browse Drinks</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="checkout-page">
      <div className="checkout-container">
        <div className="checkout-top">
          <Link to="/cart" className="checkout-back-link">
            <ArrowBackIcon />
          </Link>
          <h1 className="checkout-title">Checkout</h1>
        </div>

        <div className="checkout-layout">
          <form className="checkout-form" onSubmit={handleSubmit}>
            <div className="checkout-form-section">
              <h2 className="checkout-form-title">Shipping Details</h2>
              <TextField
                label="Full Name"
                name="name"
                value={form.name}
                onChange={handleChange}
                fullWidth
                required
                className="checkout-field"
              />
              <TextField
                label="Email"
                name="email"
                type="email"
                value={form.email}
                onChange={handleChange}
                fullWidth
                required
                className="checkout-field"
              />
              <TextField
                label="Address"
                name="address"
                value={form.address}
                onChange={handleChange}
                fullWidth
                required
                multiline
                rows={3}
                className="checkout-field"
              />
            </div>

            <button
              type="submit"
              className="pill-btn checkout-submit-btn"
              disabled={submitting}
            >
              {submitting ? (
                <CircularProgress size={22} sx={{ color: '#fff' }} />
              ) : (
                'Place Order'
              )}
            </button>
          </form>

          <div className="checkout-summary">
            <h3>Order Summary</h3>
            <div className="checkout-summary-items">
              {cartItems.map((item) => (
                <div className="checkout-summary-item" key={item.productId}>
                  <div className="checkout-summary-item-left">
                    <div className="checkout-summary-img-wrap">
                      <img
                        src={getCartImage(item)}
                        alt={item.name}
                        className="checkout-summary-img"
                      />
                    </div>
                    <div className="checkout-summary-item-info">
                      <span className="checkout-summary-item-name">{item.name}</span>
                      <span className="checkout-summary-item-qty">Qty: {item.quantity}</span>
                    </div>
                  </div>
                  <span className="checkout-summary-item-price">
                    ${(parsePrice(item.price) * item.quantity).toFixed(2)}
                  </span>
                </div>
              ))}
            </div>
            <div className="checkout-summary-total">
              <span>Total</span>
              <strong>${subtotal.toFixed(2)}</strong>
            </div>
          </div>
        </div>
      </div>

      <Snackbar
        open={snackbar.open}
        autoHideDuration={3000}
        onClose={handleClose}
        anchorOrigin={{ vertical: 'top', horizontal: 'center' }}
      >
        <Alert onClose={handleClose} severity={snackbar.severity} variant="filled">
          {snackbar.message}
        </Alert>
      </Snackbar>
    </div>
  );
};

export default Checkout;

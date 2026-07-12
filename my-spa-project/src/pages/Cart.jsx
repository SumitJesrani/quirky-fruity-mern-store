import { Link } from 'react-router-dom';
import { Button } from '@mui/material';
import AddIcon from '@mui/icons-material/Add';
import RemoveIcon from '@mui/icons-material/Remove';
import DeleteIcon from '@mui/icons-material/Delete';
import ShoppingCartIcon from '@mui/icons-material/ShoppingCart';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import { useCart } from '../context/CartContext';
import CharacterOne from '../assets/img/9.png';
import CharacterTwo from '../assets/img/13.png';
import CharacterThree from '../assets/img/22.png';
import './Cart.css';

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

const Cart = () => {
  const { cartItems, loading, updateQuantity, removeFromCart, clearCart } = useCart();

  const subtotal = cartItems.reduce((sum, item) => {
    return sum + parsePrice(item.price) * item.quantity;
  }, 0);

  const itemCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  if (loading) {
    return (
      <div className="cart-page">
        <div className="cart-status">
          <div className="cart-spinner" />
          <p>Loading your cart…</p>
        </div>
      </div>
    );
  }

  if (cartItems.length === 0) {
    return (
      <div className="cart-page">
        <div className="cart-status">
          <div className="cart-status-icon">
            <ShoppingCartIcon />
          </div>
          <h2>Your cart is empty</h2>
          <p>Looks like you haven&apos;t added anything yet.</p>
          <Link to="/" className="pill-btn">Browse Drinks</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="cart-page">
      <div className="cart-inner">
        <div className="cart-top">
          <Link to="/" className="cart-back" aria-label="Back to shop">
            <ArrowBackIcon />
            <span>Continue Shopping</span>
          </Link>
          <span className="cart-count-badge">{itemCount} {itemCount === 1 ? 'item' : 'items'}</span>
        </div>

        <h1 className="cart-heading">Your <span>Cart</span></h1>

        <div className="cart-big-card">
          <div className="cart-big-header">
            <span className="cart-big-hdr-product">Product</span>
            <span className="cart-big-hdr-qty">Quantity</span>
            <span className="cart-big-hdr-total">Total</span>
            <span className="cart-big-hdr-action" />
          </div>

          {cartItems.map((item, index) => (
            <div className="cart-big-row" key={item.productId} style={{ animationDelay: `${index * 0.06}s` }}>
              <div className="cart-big-product">
                <div className="cart-big-img-box">
                  <img src={getCartImage(item)} alt={item.name} className="cart-big-img" />
                </div>
                <div className="cart-big-info">
                  <h3 className="cart-big-name">{item.name}</h3>
                  <span className="cart-big-price">{item.price}</span>
                </div>
              </div>

              <div className="cart-big-qty">
                <button
                  className="cart-big-qty-btn"
                  onClick={() => updateQuantity(item.productId, item.quantity - 1)}
                  disabled={item.quantity <= 1}
                >
                  <RemoveIcon fontSize="small" />
                </button>
                <span className="cart-big-qty-value">{item.quantity}</span>
                <button
                  className="cart-big-qty-btn"
                  onClick={() => updateQuantity(item.productId, item.quantity + 1)}
                >
                  <AddIcon fontSize="small" />
                </button>
              </div>

              <div className="cart-big-line-total">
                ${(parsePrice(item.price) * item.quantity).toFixed(2)}
              </div>

              <button
                className="cart-big-remove"
                onClick={() => removeFromCart(item.productId)}
                aria-label={`Remove ${item.name}`}
              >
                <DeleteIcon fontSize="small" />
              </button>
            </div>
          ))}

          <div className="cart-big-footer">
            <Button variant="outlined" onClick={clearCart} className="cart-clear-all">
              Clear Cart
            </Button>
            <div className="cart-big-subtotal">
              <span className="cart-big-subtotal-label">Subtotal</span>
              <strong className="cart-big-subtotal-value">${subtotal.toFixed(2)}</strong>
            </div>
          </div>

          <Link to="/checkout" className="pill-btn cart-big-checkout">
            Proceed to Checkout
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Cart;

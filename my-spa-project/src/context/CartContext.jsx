/* eslint react-refresh/only-export-components: 0 */
import { createContext, useContext, useState, useEffect, useCallback } from 'react';

const CartContext = createContext();

const API_CART_URL = '/api/cart';
const FRUITY_CART_KEY = 'fruityCart';

export function CartProvider({ children }) {
  const [cartItems, setCartItems] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchCart = useCallback(async () => {
    try {
      const res = await fetch(API_CART_URL);
      if (res.ok) {
        const data = await res.json();
        setCartItems(data);
      }
    } catch (err) {
      console.error('fetchCart error:', err);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchCart();
  }, [fetchCart]);

  const cartCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  useEffect(() => {
    if (cartCount === 0) {
      localStorage.removeItem(FRUITY_CART_KEY);
    } else {
      localStorage.setItem(FRUITY_CART_KEY, String(cartCount));
    }
  }, [cartCount]);

  const addToCart = async (product, quantity = 1) => {
    const qty = Math.max(1, Math.floor(Number(quantity) || 1));
    try {
      const res = await fetch(API_CART_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          productId: product.id,
          name: product.name,
          price: product.price,
          quantity: qty,
          img: product.img || '',
        }),
      });
      if (res.ok) {
        await fetchCart();
      } else {
        console.error('addToCart response not ok:', res.status, await res.text());
      }
    } catch (err) {
      console.error('addToCart error:', err);
    }
  };

  const updateQuantity = async (productId, quantity) => {
    const qty = Math.max(1, Math.floor(Number(quantity) || 1));
    try {
      const res = await fetch(`${API_CART_URL}/${productId}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ quantity: qty }),
      });
      if (res.ok) {
        await fetchCart();
      }
    } catch {
      // fallback
    }
  };

  const removeFromCart = async (productId) => {
    try {
      const res = await fetch(`${API_CART_URL}/${productId}`, {
        method: 'DELETE',
      });
      if (res.ok) {
        await fetchCart();
      }
    } catch {
      // fallback
    }
  };

  const clearCart = async () => {
    try {
      const res = await fetch(API_CART_URL, { method: 'DELETE' });
      if (res.ok) {
        setCartItems([]);
      }
    } catch {
      // fallback
    }
  };

  return (
    <CartContext.Provider
      value={{
        cartItems,
        cartCount,
        loading,
        addToCart,
        updateQuantity,
        removeFromCart,
        clearCart,
        fetchCart,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error('useCart must be used within CartProvider');
  return ctx;
}

/*
Student Name: Sumit jesrani
Student ID: 2380133
Project: React Full Stack Project
Course: Web Development
*/


import { useState } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import About from './pages/About';
import ProductDetail from './pages/ProductDetail';
import Cart from './pages/Cart';
import Checkout from './pages/Checkout';
import { Snackbar, Alert } from '@mui/material';
import Sumit from './pages/sumit';
import { CartProvider } from './context/CartContext';

function App() {
  const [open, setOpen] = useState(false);
  const [snackbarMessage, setSnackbarMessage] = useState('');

  const addToCart = () => {
    setSnackbarMessage('Item added to cart successfully!');
    setOpen(true);
  };

  const handleClose = () => setOpen(false);

  return (
    <CartProvider>
      <BrowserRouter>
        <Navbar />
        <Snackbar
          open={open}
          autoHideDuration={2000}
          onClose={handleClose}
          anchorOrigin={{ vertical: 'top', horizontal: 'center' }}
        >
          <Alert onClose={handleClose} severity="success" variant="filled">
            {snackbarMessage}
          </Alert>
        </Snackbar>
        <Routes>
          <Route path="/" element={<Home onAdd={addToCart} />} />
          <Route path="/about" element={<About />} />
          <Route path="/sumit" element={<Sumit />} />
          <Route path="/product/:id" element={<ProductDetail onAdd={addToCart} />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/checkout" element={<Checkout />} />
        </Routes>
      </BrowserRouter>
    </CartProvider>
  );
}

export default App;

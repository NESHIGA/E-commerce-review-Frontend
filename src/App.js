import React, { useState, useEffect } from 'react';
import Header from './Header.js';
import { Routes, Route, useLocation, Navigate } from 'react-router-dom';
import Home from './Pages/Home';
import Shop from './Pages/Shop';
import Category from './Pages/Category';
import AddProduct from './Pages/AddProduct';
import Cart from './Pages/Cart';
import Wishlist from './Pages/Wishlist';
import Profile from './Pages/Profile';
import Footer from './Pages/Footer.js';
import OrderTracking from './OrderTrack.js';
import Admin from './Pages/Admin';

const App = () => {
  const location = useLocation();
  const isAdminLoggedIn = sessionStorage.getItem('sz_admin_auth') === 'true';
  const isAdminRoute = ['/admin', '/addproduct'].includes(location.pathname.toLowerCase());

  const [user, setUser] = useState(() => {
    const savedUser = localStorage.getItem('sz_user');
    return savedUser ? JSON.parse(savedUser) : null;
  });

  const [cart, setCart] = useState(() => {
    const saved = localStorage.getItem('sz_cart');
    return saved ? JSON.parse(saved) : [];
  });

  const [wishlist, setWishlist] = useState(() => {
    const saved = localStorage.getItem('sz_wishlist');
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem('sz_cart', JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    localStorage.setItem('sz_wishlist', JSON.stringify(wishlist));
  }, [wishlist]);

  const addToCart = (product) => {
    setCart((prev) => {
      const exists = prev.find((item) => item._id === product._id);
      if (exists) {
        return prev.map((item) =>
          item._id === product._id ? { ...item, qty: (item.qty || 1) + 1 } : item
        );
      }
      return [...prev, { ...product, qty: 1 }];
    });
    alert(`"${product.name || 'Product'}" added to cart!`);
  };

  const toggleWishlist = (product) => {
    setWishlist((prev) => {
      const exists = prev.some((item) => item._id === product._id);
      if (exists) {
        return prev.filter((item) => item._id !== product._id);
      }
      return [...prev, product];
    });
  };

  // Admin routes (/admin, /addproduct) -> Admin login aagirundha mattum open aagum
  if (isAdminRoute) {
    if (!isAdminLoggedIn) {
      return <Profile setUser={setUser} />;
    }
    return (
      <Routes>
        <Route path="/admin" element={<Admin />} />
        <Route path="/addproduct" element={<AddProduct />} />
      </Routes>
    );
  }

  // User login aagalana first-a Combined Login Page varum
  if (!user) {
    return <Profile setUser={setUser} />;
  }

  // User Store Pages
  return (
    <div style={{ width: '100%', overflowX: 'hidden', minHeight: '100vh' }}>
      <Header
        cartCount={cart.reduce((sum, i) => sum + (i.qty || 1), 0)}
        wishlistCount={wishlist.length}
      />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route
          path="/shop"
          element={
            <Shop
              addToCart={addToCart}
              wishlist={wishlist}
              toggleWishlist={toggleWishlist}
            />
          }
        />
        <Route
          path="/category"
          element={<Category addToCart={addToCart} />}
        />
        <Route
          path="/cart"
          element={<Cart cart={cart} setCart={setCart} />}
        />
        <Route
          path="/wishlist"
          element={
            <Wishlist
              wishlist={wishlist}
              toggleWishlist={toggleWishlist}
              addToCart={addToCart}
            />
          }
        />
        <Route path="/profile" element={<Profile user={user} setUser={setUser} />} />
        <Route path="/track" element={<OrderTracking />} />
        <Route path="*" element={<Navigate to="/" />} />
      </Routes>

      <Footer />
    </div>
  );
};

export default App;
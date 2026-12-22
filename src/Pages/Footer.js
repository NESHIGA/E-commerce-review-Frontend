import React from 'react';
import { Link } from 'react-router-dom';
import './Footer.css';
const Footer = () => {
  return (
    <footer className="sz-footer">
      <div className="sz-footer-container">
        <div className="sz-footer-col">
          <img
            height="65px"
            src="https://cdn.cartpe.in/images/store_logo_sm/69906fd20664a.jpeg"
            alt="ShoppingZone"
            style={{ marginBottom: '12px' }}
          />
          <p className="sz-footer-about">
            Feel at home in your Zone. Your one-stop destination for premium footwear, watches, sunglasses, and trendy apparel.
          </p>
        </div>
        <div className="sz-footer-col">
          <h4>Quick Links</h4>
          <ul>
            <li><Link to="/">Home</Link></li>
            <li><Link to="/shop">Shop All</Link></li>
            <li><Link to="/category">Categories</Link></li>
            <li><Link to="/cart">My Cart</Link></li>
            <li><Link to="/wishlist">Wishlist</Link></li>
          </ul>
        </div>
        <div className="sz-footer-col">
          <h4>Top Categories</h4>
          <ul>
            <li><Link to="/category">Men’s & Women’s Shoes</Link></li>
            <li><Link to="/category">Wallets & Sunglasses</Link></li>
            <li><Link to="/category">Hoodies & Sweatshirts</Link></li>
            <li><Link to="/category">Track Pants & Trousers</Link></li>
          </ul>
        </div>
        <div className="sz-footer-col">
          <h4>Customer Care</h4>
          <p>🚚 Free Shipping Across India</p>
          <p>🔄 Easy 7-Day Exchange Available</p>
          <p>💳 ₹200 Advance Required For COD Confirmation</p>
          <p>📧 support@shoppingzone.in</p>
        </div>
      </div>

      <div className="sz-footer-bottom">
        <p>© {new Date().getFullYear()} ShoppingZone. All Rights Reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;

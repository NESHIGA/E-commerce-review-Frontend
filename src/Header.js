import React, { useState } from 'react';
import './Header.css';
import { FiSearch, FiShoppingBag, FiHeart, FiUser, FiX } from 'react-icons/fi';
import { Link, useNavigate } from 'react-router-dom';
const Header = ({ cartCount = 0, wishlistCount = 0 }) => {
  const navigate = useNavigate();
  const [showSearch, setShowSearch] = useState(false);
  const [searchText, setSearchText] = useState('');
  const handleSearchSubmit = (e) => {
    e.preventDefault();
    navigate(`/shop?search=${encodeURIComponent(searchText)}`);
    setShowSearch(false);
  };
  return (
    <>
      <div className="scroll-container">
        <marquee>
          Free shipping. Easy Exchange Available.  200/- Advance Required For Confirmation
        </marquee>
      </div>
      <div className="header-container">
        <div onClick={() => navigate('/')} style={{ cursor: 'pointer' }}>
          <img
            height="80px"
            src="https://cdn.cartpe.in/images/store_logo_sm/69906fd20664a.jpeg"
            alt="ShoppingZone Logo"
          />
        </div>
        {showSearch ? (
          <form
            onSubmit={handleSearchSubmit}
            style={{display: 'flex',alignItems: 'center',background: '#fff',
              borderRadius: '6px',
              padding: '5px 12px',
              width: '320px'
            }}
          >
            <input
              type="text"
              placeholder="Search products..."
              value={searchText}
              onChange={(e) => setSearchText(e.target.value)}
              autoFocus
              style={{
                border: 'none',
                outline: 'none',
                width: '100%',
                padding: '5px',
                fontSize: '14px'
              }}
            />
            <button
              type="submit"
              style={{
                background: 'none',
                border: 'none',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center'
              }}
            >

              <FiSearch size={23} color="#000" />
            </button>
            <FiX
              size={18}
              onClick={() => setShowSearch(false)}
              style={{ cursor: 'pointer', color: '#333', marginLeft: '8px' }}
            />
          </form>
        ) : (
          <div className="menus">
            <Link to="/" style={{ color: '#ffffff', textDecoration: 'none' }}>HOME</Link>
            <Link to="/shop" style={{ color: '#ffffff', textDecoration: 'none' }}>SHOP</Link>
            <Link to="/category" style={{ color: '#ffffff', textDecoration: 'none' }}>CATEGORY</Link>
          </div>
        )}

        <div className="icons">
          <FiSearch
            size={23}
            onClick={() => setShowSearch(!showSearch)}
            style={{ cursor: 'pointer' }}
            title="Search"
          />
        <span 
  onClick={() => navigate('/track')} 
  style={{ cursor: 'pointer', color: '#fff', fontWeight: 'bold' }}
>
  Track Order
</span>
          <FiUser
            size={23}
            onClick={() => navigate('/profile')}
            style={{ cursor: 'pointer' }}
            title="Profile"
          />

          <div
            onClick={() => navigate('/wishlist')}
            style={{
              position: 'relative',
              display: 'inline-flex',
              alignItems: 'center',
              cursor: 'pointer'
            }}
            title="Wishlist"
          >
            <FiHeart size={23} />
            {wishlistCount > 0 && (
              <span className="cart-badge">{wishlistCount}</span>
            )}
          </div>

          <div
            onClick={() => navigate('/cart')}
            style={{
              position: 'relative',
              display: 'inline-flex',
              alignItems: 'center',
              cursor: 'pointer'
            }}
            title="View Cart"
          >
            <FiShoppingBag size={23} />
            <span className="cart-badge">{cartCount}</span>
          </div>

         
        </div>
      </div>
    </>
  );
};

export default Header;

import React from 'react';
import { useNavigate } from 'react-router-dom';
import './Shop.css';

const Wishlist = ({ wishlist, toggleWishlist, addToCart }) => {
  const navigate = useNavigate();

  return (
    <div className="sz-shop-wrapper">
      <div style={{ maxWidth: '1250px', margin: '0 auto' }}>
        <h2 style={{ fontSize: '26px', marginBottom: '25px' }}>
          My Wishlist ({wishlist.length})
        </h2>

        {wishlist.length === 0 ? (
          <div style={{ background: '#fff', padding: '50px', borderRadius: '12px', textAlign: 'center' }}>
            <p style={{ color: '#666', marginBottom: '15px' }}>Your wishlist is empty.</p>
            <button
              onClick={() => navigate('/shop')}
              style={{ background: '#000', color: '#fff', border: 'none', padding: '10px 24px', borderRadius: '6px', cursor: 'pointer' }}
            >
              Explore Products
            </button>
          </div>
        ) : (
          <div className="sz-products-grid">
            {wishlist.map((item) => (
              <div key={item._id} className="sz-product-card">
                <div className="sz-img-container">
                  <img src={item.image} alt={item.name} />
                  <button
                    className="sz-wishlist-btn liked"
                    onClick={() => toggleWishlist(item)}
                    title="Remove from Wishlist"
                  >
                    ♥
                  </button>
                </div>

                <div className="sz-card-body">
                  <h3 className="sz-prod-title">{item.name}</h3>
                  <div className="sz-price-line">
                    <span className="sz-curr-price">₹{item.discountedPrice || item.price}</span>
                    {item.discountedPrice && <span className="sz-old-price">₹{item.price}</span>}
                  </div>
                  <button className="sz-buy-btn" onClick={() => addToCart(item)}>
                    🛒 Move to Cart
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Wishlist;

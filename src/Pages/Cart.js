import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import './Cart.css';

const Cart = ({ cart, setCart }) => {
  const navigate = useNavigate();
  const [address, setAddress] = useState('');

  const updateQty = (id, delta) => {
    setCart((prev) =>
      prev.map((item) =>
        item._id === id
          ? { ...item, qty: Math.max(1, (item.qty || 1) + delta) }
          : item
      )
    );
  };

  const removeItem = (id) => {
    setCart((prev) => prev.filter((item) => item._id !== id));
  };

  // Total Amount Calculation
  const totalAmount = cart.reduce((acc, item) => {
    const price = Number(item.discountedPrice || item.price || 0);
    return acc + price * (item.qty || 1);
  }, 0);

  const handleCheckout = () => {
    if (!address.trim()) {
      alert('Please enter your delivery address before checkout!');
      return;
    }

    // Cart-la irukura ella product names-ayum combine panrom (e.g., "Oversized Hoodie (x1)")
    const combinedProducts = cart
      .map((item) => `${item.name} (x${item.qty || 1})`)
      .join(', ');

    const orderData = {
      productName: combinedProducts,
      price: `₹${totalAmount}`,
      address: address,
      estimatedDelivery: 'Within 3-5 Business Days'
    };

    // Backend-la order-a save panrom
    axios.post('http://https://ecommercereviewbackend.vercel.app//addOrders', orderData)
      .then((res) => {
        if (res.data.success) {
          const generatedId = res.data.order.orderId;
          // Last order ID-a browser-la save panrom (Track page-la auto-fill aaga)
          localStorage.setItem('last_order_id', generatedId);
          alert(`Order Placed Successfully! Your Order ID is: ${generatedId}`);
          setCart([]);
          navigate('/track'); // Direct-a Track Order page-ku pogum
        } else {
          alert('Failed to place order. Try again.');
        }
      })
      .catch((err) => {
        console.log(err);
        alert('Server error. Make sure backend is running.');
      });
  };

  return (
    <div className="sz-cart-wrapper">
      <div className="sz-cart-container">
        <h2 className="sz-cart-title">Your Shopping Cart ({cart.length})</h2>

        {cart.length === 0 ? (
          <div className="sz-empty-cart">
            <p>Your cart is currently empty.</p>
            <button onClick={() => navigate('/shop')} className="sz-continue-btn">
              Continue Shopping
            </button>
          </div>
        ) : (
          <div className="sz-cart-layout">
            {/* Cart Items List */}
            <div className="sz-cart-items">
              {cart.map((item) => {
                const itemPrice = Number(item.discountedPrice || item.price || 0);
                return (
                  <div key={item._id} className="sz-cart-item">
                    <img src={item.image} alt={item.name} className="sz-cart-img" />

                    <div className="sz-cart-info">
                      <h4>{item.name}</h4>
                      <p className="sz-cart-cat">{item.category}</p>
                      <p className="sz-cart-price">₹{itemPrice}</p>
                    </div>

                    <div className="sz-qty-controls">
                      <button onClick={() => updateQty(item._id, -1)}>−</button>
                      <span>{item.qty || 1}</span>
                      <button onClick={() => updateQty(item._id, 1)}>+</button>
                    </div>

                    <div className="sz-item-subtotal">
                      ₹{itemPrice * (item.qty || 1)}
                    </div>

                    <button
                      className="sz-remove-btn"
                      onClick={() => removeItem(item._id)}
                      title="Remove"
                    >
                      ✕
                    </button>
                  </div>
                );
              })}
            </div>

            {/* Order Summary & Address */}
            <div className="sz-cart-summary">
              <h3>Order Summary</h3>
              <div className="sz-summary-row">
                <span>Subtotal</span>
                <span>₹{totalAmount}</span>
              </div>
              <div className="sz-summary-row">
                <span>Shipping</span>
                <span style={{ color: 'green' }}>FREE</span>
              </div>
              <hr />
              <div className="sz-summary-row total">
                <span>Total</span>
                <span>₹{totalAmount}</span>
              </div>

              {/* Delivery Address Input */}
              <div style={{ margin: '15px 0' }}>
                <label style={{ display: 'block', fontSize: '14px', fontWeight: 'bold', marginBottom: '6px' }}>
                  Delivery Address:
                </label>
                <textarea
                  rows="3"
                  placeholder="Enter full street address, city & pincode..."
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  style={{
                    width: '100%',
                    padding: '10px',
                    borderRadius: '6px',
                    border: '1px solid #ccc',
                    fontSize: '14px',
                    boxSizing: 'border-box',
                    resize: 'none'
                  }}
                />
              </div>

              <p className="sz-advance-note">
                * 200/- Advance Required For Order Confirmation
              </p>
              <button className="sz-checkout-btn" onClick={handleCheckout}>
                Place Order
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Cart;

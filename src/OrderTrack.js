import React, { useState, useEffect } from 'react';
import axios from 'axios';

const OrderTracking = () => {
  const [orderId, setOrderId] = useState(() => localStorage.getItem('last_order_id') || '');
  const [orderData, setOrderData] = useState(null);
  const [error, setError] = useState('');

  const steps = ['Ordered', 'Packed', 'Shipped', 'Out for Delivery', 'Delivered'];

  const fetchOrder = (idToTrack) => {
    if (!idToTrack.trim()) {
      setError('Please enter your Order ID');
      return;
    }

    setError('');
    setOrderData(null);

    axios.get(`http://https://ecommercereviewbackend.vercel.app//orders/${idToTrack.trim().toUpperCase()}`)
      .then((res) => {
        if (res.data.success) {
          setOrderData(res.data.order);
        } else {
          setError(res.data.message);
        }
      })
      .catch((err) => {
        console.log(err);
        setError('Server error. Make sure backend is running.');
      });
  };

  useEffect(() => {
    if (orderId) {
      fetchOrder(orderId);
    }
  }, []);

  const handleTrackOrder = (e) => {
    e.preventDefault();
    fetchOrder(orderId);
  };

  const currentStepIndex = orderData ? steps.indexOf(orderData.status) : -1;

  return (
    <div style={{ maxWidth: '750px', margin: '40px auto', padding: '20px', fontFamily: 'Arial, sans-serif' }}>
      <h2 style={{ textAlign: 'center', color: '#0f172a', marginBottom: '6px' }}>📦 Track Your Order</h2>
      <p style={{ textAlign: 'center', color: '#64748b', fontSize: '14px', marginBottom: '25px' }}>
        Enter your Order ID to check live delivery updates
      </p>

      {/* Search Form */}
      <form onSubmit={handleTrackOrder} style={{ display: 'flex', gap: '10px', marginBottom: '25px' }}>
        <input
          type="text"
          placeholder="Enter Order ID (e.g., ORD452)"
          value={orderId}
          onChange={(e) => setOrderId(e.target.value)}
          style={{
            flex: 1,
            padding: '12px 15px',
            fontSize: '15px',
            borderRadius: '8px',
            border: '1px solid #cbd5e1',
            outline: 'none'
          }}
        />
        <button
          type="submit"
          style={{
            padding: '12px 26px',
            backgroundColor: '#000000',
            color: '#38bdf8',
            border: 'none',
            borderRadius: '8px',
            cursor: 'pointer',
            fontWeight: 'bold',
            fontSize: '15px'
          }}
        >
          Track
        </button>
      </form>

      {/* Error Box */}
      {error && (
        <p style={{
          color: '#dc2626',
          backgroundColor: '#fee2e2',
          padding: '12px',
          borderRadius: '8px',
          textAlign: 'center',
          fontSize: '14px'
        }}>
          {error}
        </p>
      )}

      {/* Order Details Card */}
      {orderData && (
        <div style={{
          border: '1px solid #e2e8f0',
          borderRadius: '14px',
          padding: '25px',
          backgroundColor: '#ffffff',
          boxShadow: '0 4px 15px rgba(0, 0, 0, 0.05)'
        }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '10px' }}>
            <div>
              <span style={{
                backgroundColor: '#000000',
                color: '#38bdf8',
                padding: '4px 10px',
                borderRadius: '6px',
                fontSize: '12px',
                fontWeight: 'bold'
              }}>
                #{orderData.orderId}
              </span>
              <h3 style={{ margin: '10px 0 4px', color: '#0f172a', fontSize: '19px' }}>
                {orderData.productName}
              </h3>
              <p style={{ margin: 0, color: '#64748b', fontSize: '13px' }}>
                Ordered on: {new Date(orderData.createdAt).toLocaleDateString()}
              </p>
            </div>
            <div style={{
              backgroundColor: '#f0f9ff',
              color: '#0284c7',
              padding: '8px 14px',
              borderRadius: '8px',
              fontWeight: 'bold',
              fontSize: '18px'
            }}>
              {orderData.price}
            </div>
          </div>

          <hr style={{ margin: '22px 0', border: 'none', borderTop: '1px solid #f1f5f9' }} />

          {/* Progress Steps */}
          <div style={{ display: 'flex', justifyContent: 'space-between', margin: '25px 0' }}>
            {steps.map((step, index) => {
              const isCompleted = index <= currentStepIndex;
              return (
                <div key={step} style={{ textAlign: 'center', flex: 1 }}>
                  <div style={{
                    width: '34px',
                    height: '34px',
                    borderRadius: '50%',
                    margin: '0 auto 8px',
                    backgroundColor: isCompleted ? '#000000' : '#e2e8f0',
                    color: isCompleted ? '#38bdf8' : '#64748b',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontWeight: 'bold',
                    fontSize: '14px',
                    border: isCompleted ? '2px solid #38bdf8' : 'none'
                  }}>
                    {isCompleted ? '✓' : index + 1}
                  </div>
                  <span style={{
                    fontSize: '12px',
                    fontWeight: isCompleted ? 'bold' : 'normal',
                    color: isCompleted ? '#0f172a' : '#64748b'
                  }}>
                    {step}
                  </span>
                </div>
              );
            })}
          </div>

          <hr style={{ margin: '22px 0', border: 'none', borderTop: '1px solid #f1f5f9' }} />

          <div style={{ fontSize: '14px', color: '#334155', lineHeight: '1.7' }}>
            <p style={{ margin: '0 0 6px' }}>
              <b>Expected Delivery:</b> {orderData.estimatedDelivery || 'Within 3-5 Business Days'}
            </p>
            <p style={{ margin: 0 }}>
              <b>Shipping Address:</b> {orderData.address}
            </p>
          </div>
        </div>
      )}
    </div>
  );
};

export default OrderTracking;

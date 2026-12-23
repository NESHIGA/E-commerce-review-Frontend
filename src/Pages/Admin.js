import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

const Admin = () => {
  const [isAuthenticated, setIsAuthenticated] = useState(() => sessionStorage.getItem('sz_admin_auth') === 'true');
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [loginError, setLoginError] = useState('');
  const [orders, setOrders] = useState([]);
  const [products, setProducts] = useState([]);
  const [activeTab, setActiveTab] = useState('orders');
  const navigate = useNavigate();

  const LOGO_URL = 'https://cdn.cartpe.in/images/store_logo_sm/69906fd20664a.jpeg';
  const statuses = ['Ordered', 'Packed', 'Shipped', 'Out for Delivery', 'Delivered'];

  useEffect(() => {
    if (isAuthenticated) {
      fetchOrders();
      fetchProducts();
    }
  }, [isAuthenticated]);

    const handleAdminLogin = (e) => {
    e.preventDefault();
    axios.post('https://ecommerce-review-backend.onrender.com/admin/login', {
      username: username.trim(),
      password: password.trim()
    })
      .then((res) => {
        if (res.data.success) {
          sessionStorage.setItem('sz_admin_auth', 'true');
          setIsAuthenticated(true);
          setLoginError('');
        } else {
          setLoginError(res.data.message);
        }
      })
.catch((err) => {
  console.error("Login Error Details:", err);
  setLoginError(err.response?.data?.message || err.message || 'Server error');
});
  };


  const handleLogout = () => {
    sessionStorage.removeItem('sz_admin_auth');
    setIsAuthenticated(false);
  };

  const fetchOrders = () => {
    axios.get('https://ecommerce-review-backend.onrender.com/orders')
      .then((res) => { if (res.data.success) setOrders(res.data.orders); })
      .catch((err) => console.log(err));
  };

  const fetchProducts = () => {
    axios.get('https://ecommerce-review-backend.onrender.com/products')
      .then((res) => setProducts(res.data))
      .catch((err) => console.log(err));
  };

  const handleStatusChange = (orderId, newStatus) => {
    axios.put(`https://ecommerce-review-backend.onrender.com/orders/${orderId}`, { status: newStatus })
      .then((res) => {
        if (res.data.success) {
          alert(`Order ${orderId} updated to "${newStatus}"`);
          fetchOrders();
        }
      })
      .catch((err) => console.log(err));
  };

  const handleDeleteProduct = (id) => {
    if (window.confirm('Delete this product?')) {
      axios.delete(`https://ecommerce-review-backend.onrender.com/products/${id}`)
        .then((res) => {
          if (res.data.success) {
            alert(res.data.message);
            fetchProducts();
          }
        })
        .catch((err) => console.log(err));
    }
  };

  if (!isAuthenticated) {
    return (
      <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '100vh', backgroundColor: '#0a0a0a', fontFamily: 'Arial' }}>
        <div style={{ width: '380px', padding: '35px', backgroundColor: '#141414', borderRadius: '16px', border: '1px solid #262626', color: '#fff', textAlign: 'center' }}>
          <img src={LOGO_URL} alt="Logo" style={{ height: '70px', borderRadius: '8px', marginBottom: '12px' }} />
          <h2 style={{ margin: '0 0 20px', fontSize: '20px', color: '#38bdf8' }}>ADMIN PANEL LOGIN</h2>
          <form onSubmit={handleAdminLogin} style={{ textAlign: 'left' }}>
            <input type="text" placeholder="Admin Username" value={username} onChange={(e) => setUsername(e.target.value)} style={inputBox} />
            <input type="password" placeholder="Password" value={password} onChange={(e) => setPassword(e.target.value)} style={inputBox} />
            {loginError && <p style={{ color: '#f87171', fontSize: '13px', textAlign: 'center' }}>{loginError}</p>}
            <button type="submit" style={loginBtn}>Sign In</button>
          </form>
          <p onClick={() => navigate('/')} style={{ color: '#a3a3a3', cursor: 'pointer', fontSize: '13px', marginTop: '18px' }}>← Back to Store</p>
        </div>
      </div>
    );
  }

  return (
    <div style={{ minHeight: '100vh', backgroundColor: '#f8fafc', fontFamily: 'Arial' }}>
      <div style={{ backgroundColor: '#000', padding: '12px 30px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
          <img src={LOGO_URL} alt="Logo" onClick={() => navigate('/')} style={{ height: '60px', cursor: 'pointer', borderRadius: '6px' }} />
          <span style={{ backgroundColor: '#1e293b', color: '#38bdf8', padding: '5px 12px', borderRadius: '20px', fontSize: '12px', fontWeight: 'bold' }}>ADMIN STUDIO</span>
        </div>
        <div style={{ display: 'flex', gap: '10px' }}>
          <button onClick={() => navigate('/addproduct')} style={{ padding: '10px 18px', backgroundColor: '#38bdf8', color: '#000', border: 'none', borderRadius: '8px', fontWeight: 'bold', cursor: 'pointer' }}>+ Add Product</button>
          <button onClick={handleLogout} style={{ padding: '10px 18px', backgroundColor: 'transparent', color: '#f87171', border: '1px solid #f87171', borderRadius: '8px', fontWeight: 'bold', cursor: 'pointer' }}>Logout</button>
        </div>
      </div>

      <div style={{ maxWidth: '1100px', margin: '30px auto', padding: '0 20px' }}>
        <div style={{ display: 'flex', gap: '12px', marginBottom: '25px' }}>
          <button onClick={() => setActiveTab('orders')} style={tabBtn(activeTab === 'orders')}>Customer Orders ({orders.length})</button>
          <button onClick={() => setActiveTab('products')} style={tabBtn(activeTab === 'products')}>Store Products ({products.length})</button>
        </div>

        {activeTab === 'orders' && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '18px' }}>
            {orders.length === 0 ? (
              <div style={{ textAlign: 'center', padding: '40px', backgroundColor: '#fff', borderRadius: '12px', color: '#64748b' }}>No orders placed yet.</div>
            ) : (
              orders.map((order) => (
                <div key={order._id} style={{ backgroundColor: '#fff', borderRadius: '14px', padding: '22px', border: '1px solid #e2e8f0' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: '10px' }}>
                    <div>
                      <span style={{ backgroundColor: '#000', color: '#38bdf8', padding: '4px 10px', borderRadius: '6px', fontSize: '12px', fontWeight: 'bold', marginRight: '10px' }}>#{order.orderId}</span>
                      <span style={{ fontSize: '13px', color: '#64748b' }}>{new Date(order.createdAt).toLocaleDateString()}</span>
                      <h3 style={{ margin: '8px 0 4px', fontSize: '18px' }}>{order.productName}</h3>
                      <p style={{ margin: 0, fontSize: '14px', color: '#475569' }}><b>Address:</b> {order.address}</p>
                    </div>
                    <div style={{ textAlign: 'right' }}>
                      <div style={{ fontSize: '20px', fontWeight: 'bold' }}>{order.price}</div>
                      <span style={{ fontSize: '12px', fontWeight: 'bold', color: order.status === 'Delivered' ? '#16a34a' : '#0284c7' }}>● {order.status}</span>
                    </div>
                  </div>
                  <div style={{ marginTop: '16px', paddingTop: '14px', borderTop: '1px solid #f1f5f9', display: 'flex', alignItems: 'center', flexWrap: 'wrap', gap: '8px' }}>
                    <span style={{ fontSize: '12px', fontWeight: 'bold', color: '#64748b' }}>STAGE:</span>
                    {statuses.map((st) => (
                      <button
                        key={st}
                        onClick={() => order.status !== st && handleStatusChange(order.orderId, st)}
                        style={{
                          padding: '6px 14px', borderRadius: '20px', fontSize: '12px', fontWeight: 'bold', cursor: 'pointer',
                          border: order.status === st ? 'none' : '1px solid #cbd5e1',
                          backgroundColor: order.status === st ? '#38bdf8' : '#f8fafc',
                          color: order.status === st ? '#000' : '#475569'
                        }}
                      >
                        {order.status === st ? `✓ ${st}` : st}
                      </button>
                    ))}
                  </div>
                </div>
              ))
            )}
          </div>
        )}

        {activeTab === 'products' && (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(230px, 1fr))', gap: '20px' }}>
            {products.map((prod) => (
              <div key={prod._id} style={{ backgroundColor: '#fff', borderRadius: '14px', overflow: 'hidden', border: '1px solid #e2e8f0', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
                <div>
                  <img src={prod.image} alt={prod.name} style={{ width: '100%', height: '200px', objectFit: 'cover' }} />
                  <div style={{ padding: '15px' }}>
                    <span style={{ fontSize: '11px', textTransform: 'uppercase', color: '#0284c7', fontWeight: 'bold' }}>{prod.category}</span>
                    <h4 style={{ margin: '6px 0', fontSize: '16px' }}>{prod.name}</h4>
                    <div style={{ fontSize: '16px', fontWeight: 'bold' }}>₹{prod.discountedPrice || prod.price}</div>
                  </div>
                </div>
                <div style={{ padding: '0 15px 15px' }}>
                  <button onClick={() => handleDeleteProduct(prod._id)} style={{ width: '100%', padding: '9px', backgroundColor: '#fee2e2', color: '#dc2626', border: 'none', borderRadius: '8px', fontWeight: 'bold', cursor: 'pointer' }}>
                    Remove Product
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

const inputBox = { width: '100%', padding: '12px', marginBottom: '15px', borderRadius: '8px', border: '1px solid #333', backgroundColor: '#1f1f1f', color: '#fff', boxSizing: 'border-box' };
const loginBtn = { width: '100%', padding: '12px', backgroundColor: '#38bdf8', color: '#000', border: 'none', borderRadius: '8px', fontSize: '15px', fontWeight: 'bold', cursor: 'pointer' };
const tabBtn = (active) => ({ padding: '12px 24px', backgroundColor: active ? '#000' : '#fff', color: active ? '#38bdf8' : '#334155', border: '1px solid #cbd5e1', borderRadius: '30px', cursor: 'pointer', fontWeight: 'bold' });
export default Admin;
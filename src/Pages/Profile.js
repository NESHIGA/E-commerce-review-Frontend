import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

const Profile = ({ user, setUser }) => {
  const [loginRole, setLoginRole] = useState('user'); // 'user' or 'admin'
  const [isRegister, setIsRegister] = useState(false);

  // User States
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  // Admin States
  const [adminUser, setAdminUser] = useState('');
  const [adminPass, setAdminPass] = useState('');

  const [error, setError] = useState('');
  const [successMsg, setSuccessMsg] = useState('');
  const navigate = useNavigate();

  const LOGO_URL = 'https://cdn.cartpe.in/images/store_logo_sm/69906fd20664a.jpeg';

  const handleUserSubmit = (e) => {
    e.preventDefault();
    setError('');
    setSuccessMsg('');

    if (!email.trim() || !password.trim() || (isRegister && !name.trim())) {
      setError('Please fill in all required fields.');
      return;
    }

    if (isRegister) {
      axios.post('http://https://ecommercereviewbackend.vercel.app//register', {
        name: name.trim(),
        email: email.trim(),
        password: password.trim()
      })
        .then((res) => {
          if (res.data.success) {
            setIsRegister(false);
            setPassword('');
            setSuccessMsg(res.data.message);
          } else {
            setError(res.data.message);
          }
        })
        .catch(() => setError('Server error. Make sure backend is running.'));
    } else {
      axios.post('http://https://ecommercereviewbackend.vercel.app//login', {
        email: email.trim(),
        password: password.trim()
      })
        .then((res) => {
          if (res.data.success) {
            localStorage.setItem('sz_user', JSON.stringify(res.data.user));
            if (setUser) setUser(res.data.user);
            navigate('/');
          } else {
            setError(res.data.message);
          }
        })
        .catch(() => setError('Server error. Make sure backend is running.'));
    }
  };

  const handleAdminSubmit = (e) => {
    e.preventDefault();
    setError('');
    setSuccessMsg('');

    if (!adminUser.trim() || !adminPass.trim()) {
      setError('Please enter Admin Username and Password.');
      return;
    }

    axios.post('http://https://ecommercereviewbackend.vercel.app//admin/login', {
      username: adminUser.trim(),
      password: adminPass.trim()
    })
      .then((res) => {
        if (res.data.success) {
          sessionStorage.setItem('sz_admin_auth', 'true');
          navigate('/admin'); // Direct-a Admin Dashboard-ku pogum
        } else {
          setError(res.data.message);
        }
      })
      .catch(() => setError('Server error. Make sure backend is running.'));
  };

  const handleLogout = () => {
    localStorage.removeItem('sz_user');
    if (setUser) setUser(null);
    navigate('/');
  };

  // ==================== LOGGED-IN USER PROFILE CARD ====================
  if (user) {
    const initial = user.name ? user.name.charAt(0).toUpperCase() : 'U';
    return (
      <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '75vh', backgroundColor: '#f8fafc', fontFamily: 'Arial', padding: '20px' }}>
        <div style={{ width: '100%', maxWidth: '400px', backgroundColor: '#fff', borderRadius: '16px', padding: '40px 30px', boxShadow: '0 8px 25px rgba(0, 0, 0, 0.08)', textAlign: 'center' }}>
          <div style={{ width: '70px', height: '70px', borderRadius: '50%', backgroundColor: '#000', color: '#fff', fontSize: '28px', fontWeight: 'bold', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 16px' }}>
            {initial}
          </div>
          <h2 style={{ margin: '0 0 6px', fontSize: '22px', color: '#111827', textTransform: 'capitalize' }}>{user.name}</h2>
          <p style={{ margin: '0 0 28px', fontSize: '14px', color: '#6b7280' }}>{user.email}</p>
          <button onClick={handleLogout} style={{ width: '100%', padding: '12px', backgroundColor: '#000', color: '#fff', border: 'none', borderRadius: '8px', fontSize: '15px', fontWeight: 'bold', cursor: 'pointer' }}>
            Logout
          </button>
        </div>
      </div>
    );
  }

  // ==================== COMBINED USER & ADMIN LOGIN PAGE ====================
  return (
    <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '100vh', backgroundColor: '#0a0a0a', fontFamily: 'Arial', padding: '20px' }}>
      <div style={{ width: '100%', maxWidth: '420px', backgroundColor: '#141414', borderRadius: '16px', padding: '35px', border: '1px solid #262626', color: '#fff' }}>
        <div style={{ textAlign: 'center', marginBottom: '20px' }}>
          <img src={LOGO_URL} alt="Logo" style={{ height: '70px', borderRadius: '8px', marginBottom: '12px' }} />
        </div>

        <div style={{ display: 'flex', backgroundColor: '#1f1f1f', borderRadius: '10px', padding: '4px', marginBottom: '22px' }}>
          <button
            type="button"
            onClick={() => { setLoginRole('user'); setError(''); setSuccessMsg(''); }}
            style={{
              flex: 1, padding: '10px', borderRadius: '8px', border: 'none', fontWeight: 'bold', cursor: 'pointer',
              backgroundColor: loginRole === 'user' ? '#38bdf8' : 'transparent',
              color: loginRole === 'user' ? '#000' : '#a3a3a3'
            }}
          >
            👤 User Login
          </button>
          <button
            type="button"
            onClick={() => { setLoginRole('admin'); setError(''); setSuccessMsg(''); }}
            style={{
              flex: 1, padding: '10px', borderRadius: '8px', border: 'none', fontWeight: 'bold', cursor: 'pointer',
              backgroundColor: loginRole === 'admin' ? '#38bdf8' : 'transparent',
              color: loginRole === 'admin' ? '#000' : '#a3a3a3'
            }}
          >
            🔒 Admin Login
          </button>
        </div>

        {loginRole === 'user' && (
          <>
            <h2 style={{ textAlign: 'center', margin: '0 0 6px', fontSize: '20px', color: '#fff' }}>
              {isRegister ? 'Create Customer Account' : 'Customer Login'}
            </h2>
            <p style={{ textAlign: 'center', margin: '0 0 20px', fontSize: '13px', color: '#a3a3a3' }}>
              {isRegister ? 'Register first to access ShoppingZone' : 'Login with your registered account'}
            </p>

            <form onSubmit={handleUserSubmit}>
              {isRegister && (
                <div style={{ marginBottom: '14px' }}>
                  <label style={labelStyle}>Full Name</label>
                  <input type="text" placeholder="Enter your name" value={name} onChange={(e) => setName(e.target.value)} style={inputStyle} />
                </div>
              )}

              <div style={{ marginBottom: '14px' }}>
                <label style={labelStyle}>Email Address</label>
                <input type="email" placeholder="Enter your email" value={email} onChange={(e) => setEmail(e.target.value)} style={inputStyle} />
              </div>

              <div style={{ marginBottom: '20px' }}>
                <label style={labelStyle}>Password</label>
                <input type="password" placeholder="Enter your password" value={password} onChange={(e) => setPassword(e.target.value)} style={inputStyle} />
              </div>

              {error && <p style={errorBox}>{error}</p>}
              {successMsg && <p style={successBox}>{successMsg}</p>}

              <button type="submit" style={submitBtn}>
                {isRegister ? 'Register Now' : 'Login to Store'}
              </button>
            </form>

            <p style={{ textAlign: 'center', marginTop: '18px', fontSize: '13px', color: '#a3a3a3' }}>
              {isRegister ? 'Already have an account?' : "Don't have an account?"}{' '}
              <span
                onClick={() => { setIsRegister(!isRegister); setError(''); setSuccessMsg(''); }}
                style={{ color: '#38bdf8', fontWeight: 'bold', cursor: 'pointer', textDecoration: 'underline' }}
              >
                {isRegister ? 'Login' : 'Register / Sign Up'}
              </span>
            </p>
          </>
        )}

        {loginRole === 'admin' && (
          <>
            <h2 style={{ textAlign: 'center', margin: '0 0 6px', fontSize: '20px', color: '#38bdf8' }}>
              Admin Portal Access
            </h2>
            <p style={{ textAlign: 'center', margin: '0 0 20px', fontSize: '13px', color: '#a3a3a3' }}>
              Only authorized administrators can enter
            </p>

            <form onSubmit={handleAdminSubmit}>
              <div style={{ marginBottom: '14px' }}>
                <label style={labelStyle}>Admin Username</label>
                <input type="text" placeholder="Enter admin username" value={adminUser} onChange={(e) => setAdminUser(e.target.value)} style={inputStyle} />
              </div>

              <div style={{ marginBottom: '20px' }}>
                <label style={labelStyle}>Admin Password</label>
                <input type="password" placeholder="Enter admin password" value={adminPass} onChange={(e) => setAdminPass(e.target.value)} style={inputStyle} />
              </div>

              {error && <p style={errorBox}>{error}</p>}

              <button type="submit" style={submitBtn}>
                Login as Admin
              </button>
            </form>
          </>
        )}
      </div>
    </div>
  );
};

const labelStyle = { display: 'block', marginBottom: '6px', fontSize: '13px', color: '#a3a3a3' };
const inputStyle = { width: '100%', padding: '12px', borderRadius: '8px', border: '1px solid #333', backgroundColor: '#1f1f1f', color: '#fff', fontSize: '14px', outline: 'none', boxSizing: 'border-box' };
const submitBtn = { width: '100%', padding: '12px', backgroundColor: '#38bdf8', color: '#000', border: 'none', borderRadius: '8px', fontSize: '15px', fontWeight: 'bold', cursor: 'pointer' };
const errorBox = { color: '#f87171', backgroundColor: 'rgba(220, 38, 38, 0.15)', padding: '10px', borderRadius: '6px', fontSize: '13px', textAlign: 'center', marginBottom: '15px' };
const successBox = { color: '#4ade80', backgroundColor: 'rgba(22, 163, 74, 0.15)', padding: '10px', borderRadius: '6px', fontSize: '13px', textAlign: 'center', marginBottom: '15px' };
export default Profile;
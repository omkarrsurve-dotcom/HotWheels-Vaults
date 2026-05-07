import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import toast from 'react-hot-toast';

const Login = () => {
  const [form, setForm] = useState({ email: '', password: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      await login(form.email, form.password);
      toast.success('Welcome back, racer! 🏎');
      navigate('/dashboard');
    } catch (err) {
      setError(err.response?.data?.message || 'Login failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-bg-pattern"></div>

      {/* Decorative side element */}
      <div style={{
        position: 'absolute', left: 0, top: 0, bottom: 0, width: '6px',
        background: 'repeating-linear-gradient(180deg, #E8001D 0px, #E8001D 60px, #FFD700 60px, #FFD700 72px, #111 72px, #111 120px)'
      }}></div>

      <div className="auth-card">
        <div style={{ marginBottom: '32px' }}>
          <div style={{ fontFamily: 'Bebas Neue', fontSize: '1rem', color: '#E8001D', letterSpacing: '3px', marginBottom: '8px' }}>
            🏎 HOT WHEELS VAULT
          </div>
          <h1 className="auth-title">WELCOME<br /><span>BACK</span></h1>
          <p className="auth-subtitle">Sign in to access your collection</p>
        </div>

        {error && <div className="error-msg">⚠ {error}</div>}

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Email Address</label>
            <input
              type="email"
              name="email"
              value={form.email}
              onChange={handleChange}
              placeholder="your@email.com"
              required
              autoComplete="email"
            />
          </div>

          <div className="form-group">
            <label>Password</label>
            <input
              type="password"
              name="password"
              value={form.password}
              onChange={handleChange}
              placeholder="••••••••"
              required
              autoComplete="current-password"
            />
          </div>

          <button type="submit" className="btn-primary" disabled={loading} style={{ width: '100%', padding: '14px', fontSize: '1rem', marginTop: '8px' }}>
            {loading ? 'Starting Engine...' : '🏁 Start Engine'}
          </button>
        </form>

        <div className="auth-switch">
          New collector? <Link to="/register">Create account →</Link>
        </div>

        <div style={{ marginTop: '32px', padding: '16px', background: '#1a1a1a', border: '1px solid #2A2A2A', borderRadius: '2px' }}>
          <div style={{ fontFamily: 'Barlow Condensed', fontSize: '0.75rem', letterSpacing: '1px', textTransform: 'uppercase', color: '#666', marginBottom: '8px' }}>
            Demo Credentials
          </div>
          <div style={{ fontSize: '0.85rem', color: '#888' }}>
            Register a new account to start your collection!
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;

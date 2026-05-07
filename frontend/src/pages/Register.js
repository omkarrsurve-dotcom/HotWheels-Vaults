import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import toast from 'react-hot-toast';

const Register = () => {
  const [form, setForm] = useState({ username: '', email: '', password: '', confirmPassword: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { register } = useAuth();
  const navigate = useNavigate();

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    if (form.password !== form.confirmPassword) {
      return setError('Passwords do not match!');
    }
    if (form.password.length < 6) {
      return setError('Password must be at least 6 characters.');
    }
    setLoading(true);
    try {
      await register(form.username, form.email, form.password);
      toast.success('Collection started! Welcome to the garage 🚗');
      navigate('/dashboard');
    } catch (err) {
      setError(err.response?.data?.message || 'Registration failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-bg-pattern"></div>

      <div style={{
        position: 'absolute', right: 0, top: 0, bottom: 0, width: '6px',
        background: 'repeating-linear-gradient(180deg, #FFD700 0px, #FFD700 60px, #E8001D 60px, #E8001D 72px, #111 72px, #111 120px)'
      }}></div>

      <div className="auth-card">
        <div style={{ marginBottom: '32px' }}>
          <div style={{ fontFamily: 'Bebas Neue', fontSize: '1rem', color: '#FFD700', letterSpacing: '3px', marginBottom: '8px' }}>
            🏎 HOT WHEELS VAULT
          </div>
          <h1 className="auth-title">JOIN THE<br /><span>GARAGE</span></h1>
          <p className="auth-subtitle">Start your Hot Wheels collection today</p>
        </div>

        {error && <div className="error-msg">⚠ {error}</div>}

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Username</label>
            <input
              type="text"
              name="username"
              value={form.username}
              onChange={handleChange}
              placeholder="RacerXX99"
              required
              autoComplete="username"
            />
          </div>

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
              placeholder="Min. 6 characters"
              required
              autoComplete="new-password"
            />
          </div>

          <div className="form-group">
            <label>Confirm Password</label>
            <input
              type="password"
              name="confirmPassword"
              value={form.confirmPassword}
              onChange={handleChange}
              placeholder="Repeat password"
              required
              autoComplete="new-password"
            />
          </div>

          <button type="submit" className="btn-primary" disabled={loading} style={{ width: '100%', padding: '14px', fontSize: '1rem', marginTop: '8px' }}>
            {loading ? 'Building Garage...' : '🔑 Create My Garage'}
          </button>
        </form>

        <div className="auth-switch">
          Already a collector? <Link to="/login">Sign in →</Link>
        </div>
      </div>
    </div>
  );
};

export default Register;

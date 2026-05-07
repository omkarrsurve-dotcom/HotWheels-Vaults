import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import toast from 'react-hot-toast';

const Navbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    toast.success('See you later, racer!');
    navigate('/login');
  };

  return (
    <nav className="navbar">
      <Link to="/dashboard" className="navbar-brand">
        <div className="navbar-logo">🏎 HOT<span>WHEELS</span> VAULT</div>
      </Link>
      <ul className="navbar-nav">
        <li><Link to="/dashboard">Collection</Link></li>
        {user && (
          <li style={{ color: '#888', fontFamily: 'Barlow Condensed', fontSize: '0.9rem', letterSpacing: '1px', textTransform: 'uppercase' }}>
            👤 {user.username}
          </li>
        )}
        <li>
          <button onClick={handleLogout} className="btn-primary" style={{ padding: '8px 20px', fontSize: '0.85rem' }}>
            Logout
          </button>
        </li>
      </ul>
    </nav>
  );
};

export default Navbar;

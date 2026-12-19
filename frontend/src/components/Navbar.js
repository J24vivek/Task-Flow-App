import React from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <nav className="navbar">
      <Link to="/" className="brand" aria-label="Daymark home">
        <span className="brand-mark" aria-hidden="true">
          <svg viewBox="0 0 24 24" width="21" height="21" fill="none">
            <path d="m6 12.5 4 4L18.5 8" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </span>
        <span className="brand-name">Daymark<small>PERSONAL PLANNER</small></span>
      </Link>
      {user ? (
        <div className="nav-links">
          <NavLink to="/" end>My tasks</NavLink>
          <NavLink to="/profile">Settings</NavLink>
          <span className="nav-user">
            <span className="nav-avatar" aria-hidden="true">
              {user.name?.charAt(0).toUpperCase() || 'U'}
            </span>
            <span>{user.name}</span>
          </span>
          <button className="nav-logout" onClick={handleLogout}>Log out</button>
        </div>
      ) : (
        <div className="nav-links">
          <NavLink to="/login">Log in</NavLink>
          <NavLink to="/register" className="nav-cta">Get started</NavLink>
        </div>
      )}
    </nav>
  );
}

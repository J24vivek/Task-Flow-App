import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Register() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const { register } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    try {
      await register(name, email, password);
      navigate('/');
    } catch (err) {
      setError(
        err.response?.data?.message ||
          (err.request
            ? 'Cannot reach the API. Make sure the backend is running and connected to MongoDB.'
            : err.message || 'Registration failed')
      );
    }
  };

  return (
    <div className="auth-page">
      <section className="auth-story">
        <span className="story-symbol" aria-hidden="true">
          <svg viewBox="0 0 24 24" width="23" height="23" fill="none">
            <path d="m6 12.5 4 4L18.5 8" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </span>
        <p className="eyebrow">A FRESH START</p>
        <h1>Your day, with <em>more intention.</em></h1>
        <p className="auth-story-copy">
          Create a space for your priorities, make small wins visible, and feel good about what comes next.
        </p>
        <div className="story-note"><span aria-hidden="true">✓</span> Simple planning, progress you can see</div>
      </section>

      <section className="auth-panel">
        <form className="auth-form" onSubmit={handleSubmit}>
          <div>
            <p className="eyebrow">GET STARTED</p>
            <h2>Create your account</h2>
          </div>
          <p className="auth-intro">A more focused day starts with a plan that works for you.</p>
          {error && <p className="error" role="alert">{error}</p>}
          <label className="form-field">
            <span>Full name</span>
            <input
              type="text"
              autoComplete="name"
              placeholder="Your name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />
          </label>
          <label className="form-field">
            <span>Email address</span>
            <input
              type="email"
              autoComplete="email"
              placeholder="you@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </label>
          <label className="form-field">
            <span>Password</span>
            <input
              type="password"
              autoComplete="new-password"
              placeholder="Create a password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </label>
          <button className="primary-button" type="submit">Create account <span aria-hidden="true">→</span></button>
          <p className="auth-switch">Already have an account? <Link to="/login">Log in</Link></p>
        </form>
      </section>
    </div>
  );
}

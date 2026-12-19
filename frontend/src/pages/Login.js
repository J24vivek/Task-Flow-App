import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    try {
      await login(email, password);
      navigate('/');
    } catch (err) {
      setError(
        err.response?.data?.message ||
          (err.request
            ? 'Cannot reach the API. Make sure the backend is running and connected to MongoDB.'
            : err.message || 'Login failed')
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
        <p className="eyebrow">FOCUS, MADE SIMPLE</p>
        <h1>Make time for <em>what matters.</em></h1>
        <p className="auth-story-copy">
          Bring your plans together, make progress at your own pace, and give your day a little more direction.
        </p>
        <div className="story-note"><span aria-hidden="true">✓</span> A calmer way to keep on top of things</div>
      </section>

      <section className="auth-panel">
        <form className="auth-form" onSubmit={handleSubmit}>
          <div>
            <p className="eyebrow">WELCOME BACK</p>
            <h2>Log in to Daymark</h2>
          </div>
          <p className="auth-intro">Pick up where you left off. Your tasks are waiting.</p>
          {error && <p className="error" role="alert">{error}</p>}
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
              autoComplete="current-password"
              placeholder="Enter your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </label>
          <button className="primary-button" type="submit">Log in <span aria-hidden="true">→</span></button>
          <p className="auth-switch">New to Daymark? <Link to="/register">Create an account</Link></p>
        </form>
      </section>
    </div>
  );
}

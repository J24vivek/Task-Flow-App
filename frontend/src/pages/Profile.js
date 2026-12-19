import React, { useState, useEffect } from 'react';
import api from '../api/axios';
import { useAuth } from '../context/AuthContext';

export default function Profile() {
  const { user, updateUser } = useAuth();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    if (user) {
      setName(user.name);
      setEmail(user.email);
    }
  }, [user]);

  const handleProfileUpdate = async (e) => {
    e.preventDefault();
    setError('');
    setMessage('');
    try {
      const res = await api.put('/users/me', { name, email });
      updateUser(res.data);
      setMessage('Profile updated');
    } catch (err) {
      setError(err.response?.data?.message || 'Update failed');
    }
  };

  const handlePasswordChange = async (e) => {
    e.preventDefault();
    setError('');
    setMessage('');
    try {
      await api.put('/users/me/password', { currentPassword, newPassword });
      setCurrentPassword('');
      setNewPassword('');
      setMessage('Password changed');
    } catch (err) {
      setError(err.response?.data?.message || 'Password change failed');
    }
  };

  return (
    <div className="profile-page">
      <header className="profile-header">
        <p className="eyebrow">YOUR ACCOUNT</p>
        <h1>Settings</h1>
        <p>Keep your account details up to date and secure.</p>
      </header>
      {message && <p className="success" role="status">{message}</p>}
      {error && <p className="error" role="alert">{error}</p>}

      <div className="profile-grid">
        <section className="profile-card">
          <header>
            <p className="eyebrow">PERSONAL DETAILS</p>
            <h2>Profile information</h2>
            <p>Update the name and email associated with your account.</p>
          </header>
          <form onSubmit={handleProfileUpdate} className="profile-form">
            <label className="form-field">
              <span>Name</span>
              <input autoComplete="name" value={name} onChange={(e) => setName(e.target.value)} required />
            </label>
            <label className="form-field">
              <span>Email address</span>
              <input type="email" autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)} required />
            </label>
            <button className="primary-button" type="submit">Save changes</button>
          </form>
        </section>

        <section className="profile-card">
          <header>
            <p className="eyebrow">ACCOUNT SECURITY</p>
            <h2>Change password</h2>
            <p>Choose a password you haven't used elsewhere.</p>
          </header>
          <form onSubmit={handlePasswordChange} className="profile-form">
            <label className="form-field">
              <span>Current password</span>
              <input
                type="password"
                autoComplete="current-password"
                value={currentPassword}
                onChange={(e) => setCurrentPassword(e.target.value)}
                required
              />
            </label>
            <label className="form-field">
              <span>New password</span>
              <input
                type="password"
                autoComplete="new-password"
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
                required
              />
            </label>
            <button className="primary-button" type="submit">Update password</button>
          </form>
        </section>
      </div>
    </div>
  );
}

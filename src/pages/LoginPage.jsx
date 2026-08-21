import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { FiShield, FiLock, FiUser, FiArrowRight, FiCheckCircle } from 'react-icons/fi';
import '../styles/login.css';

const LoginPage = () => {
  const navigate = useNavigate();
  const { loginDemoUser } = useApp();

  const [officerId, setOfficerId] = useState('NGP-TP-042');
  const [password, setPassword] = useState('••••••••••••');

  const handleStandardLogin = (e) => {
    e.preventDefault();
    loginDemoUser();
    navigate('/dashboard');
  };

  const handleDemoLogin = () => {
    loginDemoUser();
    navigate('/dashboard');
  };

  return (
    <div className="login-page-container">
      <div className="login-card">
        <div className="login-brand-header">
          <div className="login-logo-circle">
            <FiShield />
          </div>
          <h1 className="login-title">NAGPUR SENTINEL</h1>
          <p className="login-subtitle">
            AI Traffic Risk Heatmap & Police Deployment Command Center
          </p>
          <div className="demo-badge" style={{ marginTop: '4px' }}>
            <div className="demo-dot"></div> Official Police Decision Support Prototype
          </div>
        </div>

        <form onSubmit={handleStandardLogin} className="login-form">
          <div className="form-group">
            <label>Officer ID / Registered Email</label>
            <div className="input-with-icon">
              <FiUser className="input-icon" />
              <input
                type="text"
                required
                value={officerId}
                onChange={(e) => setOfficerId(e.target.value)}
                placeholder="e.g. NGP-TP-042 or officer@nagpurpolice.gov.in"
              />
            </div>
          </div>

          <div className="form-group">
            <label>Security Clearance Password</label>
            <div className="input-with-icon">
              <FiLock className="input-icon" />
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter password"
              />
            </div>
          </div>

          <div className="login-btn-group">
            <button type="submit" className="btn-primary" style={{ padding: '12px', fontSize: '14px', justifyContent: 'center' }}>
              Sign In to Command Center <FiArrowRight style={{ marginLeft: '6px' }} />
            </button>

            <button
              type="button"
              className="btn-demo-login"
              onClick={handleDemoLogin}
            >
              <FiCheckCircle /> One-Click Jury Demo Login
            </button>
          </div>
        </form>

        <div style={{ textAlign: 'center', fontSize: '11px', color: 'var(--text-muted)', borderTop: '1px solid var(--border-subtle)', paddingTop: '16px' }}>
          Restricted System • Nagpur Traffic Police Headquarters • Government of Maharashtra
        </div>
      </div>
    </div>
  );
};

export default LoginPage;

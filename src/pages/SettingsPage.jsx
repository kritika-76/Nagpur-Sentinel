import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { FiSettings, FiSliders, FiServer, FiShield, FiSave, FiRefreshCw } from 'react-icons/fi';
import { API_BASE_URL } from '../services/api';

const SettingsPage = () => {
  const { user, showToast } = useApp();

  const [apiUrl, setApiUrl] = useState(API_BASE_URL);
  const [riskSensitivity, setRiskSensitivity] = useState(75);
  const [autoAlerts, setAutoAlerts] = useState(true);
  const [mapRefreshSeconds, setMapRefreshSeconds] = useState(15);

  const handleSaveSettings = (e) => {
    e.preventDefault();
    showToast('Command Center preferences saved successfully.', 'success');
  };

  return (
    <div className="dashboard-page" style={{ maxWidth: '800px' }}>
      <div className="dashboard-header">
        <div className="dashboard-title-group">
          <h1>
            <FiSettings style={{ color: 'var(--primary-cyan)' }} />
            Command Center System Configuration
          </h1>
          <p className="dashboard-subtitle">
            Configure AI risk engine parameters, system alerts, and future REST API endpoint connections
          </p>
        </div>
      </div>

      <form onSubmit={handleSaveSettings} style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
        {/* User Profile Info Card */}
        <div className="quick-card">
          <h3 style={{ fontSize: '15px', fontWeight: '700', color: 'var(--text-primary)', display: 'flex', alignItems: 'center', gap: '8px' }}>
            <FiShield style={{ color: 'var(--primary-blue)' }} /> Authenticated Officer Profile
          </h3>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '14px', background: 'var(--bg-dark)', padding: '14px', borderRadius: 'var(--radius-md)' }}>
            <div>
              <span style={{ fontSize: '11px', color: 'var(--text-muted)' }}>Officer Name:</span>
              <div style={{ fontWeight: '700', color: '#fff' }}>{user.name}</div>
            </div>
            <div>
              <span style={{ fontSize: '11px', color: 'var(--text-muted)' }}>Designation & Role:</span>
              <div style={{ fontWeight: '700', color: 'var(--primary-cyan)' }}>{user.title} ({user.role})</div>
            </div>
            <div>
              <span style={{ fontSize: '11px', color: 'var(--text-muted)' }}>Badge Number:</span>
              <div style={{ fontFamily: 'var(--font-mono)', color: '#fff' }}>{user.badgeNumber}</div>
            </div>
            <div>
              <span style={{ fontSize: '11px', color: 'var(--text-muted)' }}>Command Station:</span>
              <div style={{ color: '#fff' }}>{user.station}</div>
            </div>
          </div>
        </div>

        {/* AI Risk Threshold Configuration */}
        <div className="quick-card">
          <h3 style={{ fontSize: '15px', fontWeight: '700', color: 'var(--text-primary)', display: 'flex', alignItems: 'center', gap: '8px' }}>
            <FiSliders style={{ color: 'var(--risk-high)' }} /> AI Risk Threshold Sensitivity
          </h3>

          <div className="form-group">
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '13px' }}>
              <label>Critical Risk Alert Threshold: {riskSensitivity} / 100</label>
              <span style={{ color: 'var(--risk-high)', fontWeight: '700' }}>{riskSensitivity >= 80 ? 'Strict' : 'Standard'}</span>
            </div>
            <input
              type="range"
              min="50"
              max="90"
              value={riskSensitivity}
              onChange={(e) => setRiskSensitivity(e.target.value)}
              style={{ width: '100%', accentColor: 'var(--primary-blue)' }}
            />
            <span style={{ fontSize: '11px', color: 'var(--text-muted)' }}>
              Locations scoring above {riskSensitivity} automatically generate a high-priority deployment recommendation.
            </span>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', borderTop: '1px solid var(--border-subtle)', paddingTop: '12px' }}>
            <div>
              <span style={{ fontSize: '13px', fontWeight: '600', color: '#fff' }}>Automated Critical Alerts</span>
              <div style={{ fontSize: '11px', color: 'var(--text-muted)' }}>Broadcast instant alerts to mobile interceptor units</div>
            </div>
            <input
              type="checkbox"
              checked={autoAlerts}
              onChange={(e) => setAutoAlerts(e.target.checked)}
              style={{ width: '18px', height: '18px', accentColor: 'var(--primary-blue)' }}
            />
          </div>
        </div>

        {/* API Backend Integration Settings */}
        <div className="quick-card">
          <h3 style={{ fontSize: '15px', fontWeight: '700', color: 'var(--text-primary)', display: 'flex', alignItems: 'center', gap: '8px' }}>
            <FiServer style={{ color: 'var(--primary-cyan)' }} /> REST API Backend Integration Endpoint
          </h3>

          <div className="form-group">
            <label>Backend API Base URL (Node.js / Python AI Engine)</label>
            <input
              type="text"
              value={apiUrl}
              onChange={(e) => setApiUrl(e.target.value)}
              placeholder="http://localhost:5000/api"
              style={{
                width: '100%',
                padding: '10px',
                background: 'var(--bg-input)',
                border: '1px solid var(--border-color)',
                borderRadius: 'var(--radius-md)',
                color: '#fff',
                fontFamily: 'var(--font-mono)',
                fontSize: '13px'
              }}
            />
            <span style={{ fontSize: '11px', color: 'var(--text-muted)' }}>
              Prepared for Prompt 2 backend integration. Currently utilizing local mock fallback data.
            </span>
          </div>
        </div>

        <button type="submit" className="btn-primary" style={{ padding: '12px', fontSize: '14px', alignSelf: 'flex-start' }}>
          <FiSave style={{ marginRight: '6px' }} /> Save Command Center Settings
        </button>
      </form>
    </div>
  );
};

export default SettingsPage;

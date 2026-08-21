import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import AlertCard from '../components/Alerts/AlertCard';
import { FiBell, FiFilter, FiCheckCircle } from 'react-icons/fi';
import '../styles/alerts.css';

const AlertsPage = () => {
  const { alerts, activeAlertsCount } = useApp();
  const [statusFilter, setStatusFilter] = useState('ACTIVE');
  const [levelFilter, setLevelFilter] = useState('ALL');

  const filteredAlerts = alerts.filter((alert) => {
    const matchesStatus = statusFilter === 'ALL' || alert.status === statusFilter;
    const matchesLevel = levelFilter === 'ALL' || alert.riskLevel === levelFilter;
    return matchesStatus && matchesLevel;
  });

  return (
    <div className="alerts-page">
      <div className="dashboard-header">
        <div className="dashboard-title-group">
          <h1>
            <FiBell style={{ color: 'var(--primary-cyan)' }} />
            Nagpur Sentinel Real-time Alerts Hub
          </h1>
          <p className="dashboard-subtitle">
            Automated AI alerts for accident risk spikes, traffic violation surges, and bottleneck congestion events
          </p>
        </div>
      </div>

      {/* Filter Bar */}
      <div className="alerts-filter-bar">
        <div className="filter-pills-group">
          <span style={{ fontSize: '12px', fontWeight: '700', color: 'var(--text-muted)', marginRight: '4px' }}>Status:</span>
          <button
            className={`filter-pill ${statusFilter === 'ACTIVE' ? 'active' : ''}`}
            onClick={() => setStatusFilter('ACTIVE')}
          >
            Active ({activeAlertsCount})
          </button>
          <button
            className={`filter-pill ${statusFilter === 'RESOLVED' ? 'active' : ''}`}
            onClick={() => setStatusFilter('RESOLVED')}
          >
            Resolved Alerts
          </button>
          <button
            className={`filter-pill ${statusFilter === 'ALL' ? 'active' : ''}`}
            onClick={() => setStatusFilter('ALL')}
          >
            All Logs ({alerts.length})
          </button>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <FiFilter style={{ color: 'var(--text-muted)' }} />
          <span style={{ fontSize: '12px', color: 'var(--text-muted)' }}>Severity:</span>
          {['ALL', 'CRITICAL', 'HIGH', 'MEDIUM'].map((lvl) => (
            <button
              key={lvl}
              className={`filter-pill ${levelFilter === lvl ? 'active' : ''}`}
              onClick={() => setLevelFilter(lvl)}
              style={{ padding: '4px 10px', fontSize: '11px' }}
            >
              {lvl}
            </button>
          ))}
        </div>
      </div>

      {/* Alerts Feed List */}
      <div className="alerts-list">
        {filteredAlerts.map((alert) => (
          <AlertCard key={alert.id} alert={alert} />
        ))}
        {filteredAlerts.length === 0 && (
          <div style={{ background: 'var(--bg-card)', padding: '36px', borderRadius: 'var(--radius-lg)', textAlign: 'center', color: 'var(--text-muted)' }}>
            <FiCheckCircle style={{ fontSize: '32px', color: 'var(--risk-low)', marginBottom: '8px' }} />
            <p>No alerts matching your current filter criteria.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default AlertsPage;

import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../../context/AppContext';
import RiskBadge from '../Common/RiskBadge';
import { FiAlertOctagon, FiShield, FiExternalLink, FiCheckCircle } from 'react-icons/fi';

const MapInfoPanel = ({ location }) => {
  const navigate = useNavigate();
  const { handleSelectLocation } = useApp();

  if (!location) {
    return (
      <div className="map-info-panel" style={{ justifyContent: 'center', alignItems: 'center', textAlign: 'center', minHeight: '300px' }}>
        <FiAlertOctagon style={{ fontSize: '32px', color: 'var(--text-muted)' }} />
        <p style={{ color: 'var(--text-secondary)', fontSize: '13px', marginTop: '8px' }}>
          Select a marker on the Nagpur Heatmap to view real-time risk breakdown.
        </p>
      </div>
    );
  }

  const {
    id,
    name,
    area,
    riskScore,
    riskLevel,
    congestionRisk,
    accidentRisk,
    violationRisk,
    estimatedDensity,
    primaryRiskFactors,
    recommendedUnits
  } = location;

  return (
    <div className="map-info-panel">
      <div className="info-panel-header">
        <div>
          <div className="info-panel-location">{name}</div>
          <div className="info-panel-area">{area || 'Nagpur Corridor'}</div>
        </div>
        <RiskBadge level={riskLevel} />
      </div>

      {/* Score Summary Row */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', background: 'var(--bg-dark)', padding: '12px', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-subtle)' }}>
        <div>
          <span style={{ fontSize: '10px', color: 'var(--text-muted)', textTransform: uppercase, fontWeight: '700' }}>Overall Risk Score</span>
          <div style={{ fontSize: '24px', fontWeight: '800', fontFamily: 'var(--font-mono)', color: riskLevel === 'CRITICAL' ? 'var(--risk-critical)' : 'var(--risk-high)' }}>
            {riskScore} <span style={{ fontSize: '12px', color: 'var(--text-muted)' }}>/ 100</span>
          </div>
        </div>
        <div style={{ textAlign: 'right' }}>
          <span style={{ fontSize: '10px', color: 'var(--text-muted)', textTransform: uppercase, fontWeight: '700' }}>Traffic Density</span>
          <div style={{ fontSize: '13px', fontWeight: '700', color: 'var(--primary-cyan)' }}>
            {estimatedDensity || 'HIGH'}
          </div>
        </div>
      </div>

      {/* Breakdown Progress Bars */}
      <div className="breakdown-bars">
        <div className="bar-item">
          <div className="bar-label-group">
            <span>Traffic Congestion</span>
            <span style={{ fontWeight: '700', color: 'var(--text-primary)' }}>{congestionRisk}%</span>
          </div>
          <div className="bar-track">
            <div className="bar-fill" style={{ width: `${congestionRisk}%`, background: 'var(--risk-high)' }}></div>
          </div>
        </div>

        <div className="bar-item">
          <div className="bar-label-group">
            <span>Accident Risk</span>
            <span style={{ fontWeight: '700', color: 'var(--text-primary)' }}>{accidentRisk}%</span>
          </div>
          <div className="bar-track">
            <div className="bar-fill" style={{ width: `${accidentRisk}%`, background: 'var(--risk-critical)' }}></div>
          </div>
        </div>

        <div className="bar-item">
          <div className="bar-label-group">
            <span>Violation Risk</span>
            <span style={{ fontWeight: '700', color: 'var(--text-primary)' }}>{violationRisk}%</span>
          </div>
          <div className="bar-track">
            <div className="bar-fill" style={{ width: `${violationRisk}%`, background: 'var(--risk-medium)' }}></div>
          </div>
        </div>
      </div>

      {/* Primary Risk Factors */}
      <div>
        <span style={{ fontSize: '11px', fontWeight: '700', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.5px' }}>
          Primary Risk Factors
        </span>
        <ul style={{ paddingLeft: '16px', marginTop: '6px', fontSize: '12px', color: 'var(--text-secondary)', display: 'flex', flexDirection: 'column', gap: '4px' }}>
          {primaryRiskFactors?.map((factor, idx) => (
            <li key={idx}>{factor}</li>
          )) || <li>Heavy traffic congestion & signal violations</li>}
        </ul>
      </div>

      {/* AI Recommendation Box */}
      <div className="ai-recommendation-box">
        <div className="ai-rec-title">
          <FiShield /> AI Recommendation
        </div>
        <div className="ai-rec-text">
          Deploy {recommendedUnits || 2} police units immediately
        </div>
      </div>

      {/* Action Buttons */}
      <div className="panel-actions">
        <button className="btn-outline" onClick={() => navigate(`/risk-locations/${id}`)}>
          <FiExternalLink style={{ marginRight: '4px' }} /> View Details
        </button>
        <button className="btn-primary" onClick={() => navigate('/deployments')}>
          <FiShield style={{ marginRight: '4px' }} /> Deploy Police
        </button>
      </div>
    </div>
  );
};

// Helper for inline css fix
const uppercase = 'uppercase';

export default MapInfoPanel;

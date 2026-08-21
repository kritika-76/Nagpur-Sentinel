import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import RiskBadge from '../components/Common/RiskBadge';
import RiskFactorCard from '../components/Risk/RiskFactorCard';
import AcceptDeploymentModal from '../components/Deployment/AcceptDeploymentModal';
import DeclineDeploymentModal from '../components/Deployment/DeclineDeploymentModal';

import { 
  FiMapPin, 
  FiCpu, 
  FiAlertTriangle, 
  FiShield, 
  FiArrowLeft,
  FiCheckCircle,
  FiX
} from 'react-icons/fi';

import '../styles/risk.css';

const RiskDetailsPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { locations, deployments } = useApp();

  const [showAcceptModal, setShowAcceptModal] = useState(false);
  const [showDeclineModal, setShowDeclineModal] = useState(false);

  // Find location by id or fallback to first
  const location = locations.find((loc) => loc.id === id) || locations[0];

  const matchedDeployment = deployments.find(
    (d) => d.locationId === location.id || d.locationName === location.name
  );

  const {
    name,
    area,
    riskScore,
    riskLevel,
    congestionRisk,
    accidentRisk,
    violationRisk,
    estimatedDensity,
    primaryRiskFactors,
    aiExplanation,
    factorBreakdown,
    environmentalFactors,
    historicalAccidents24h,
    hourlyViolationsAvg
  } = location;

  return (
    <div className="risk-details-page">
      {/* Back button header */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <button className="btn-outline" onClick={() => navigate('/risk-locations')}>
          <FiArrowLeft style={{ marginRight: '6px' }} /> Back to Risk Locations Registry
        </button>
        <div style={{ fontSize: '12px', color: 'var(--text-muted)' }}>
          Nagpur Sentinel AI Diagnostic Report • ID: {location.id}
        </div>
      </div>

      {/* Hero Banner with Score */}
      <div className="details-hero-card">
        <div className="hero-main-info">
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <h1 className="hero-title">{name}</h1>
            <RiskBadge level={riskLevel} />
          </div>
          <p className="hero-sub">
            <FiMapPin style={{ marginRight: '4px' }} /> {area} Corridor • Nagpur Metropolitan Traffic Jurisdiction
          </p>
        </div>

        <div className="hero-score-ring">
          <div className="score-display-box" style={{ borderColor: riskScore >= 80 ? 'var(--risk-critical)' : 'var(--risk-high)' }}>
            <span className="big-score-num">{riskScore}</span>
            <span className="big-score-level" style={{ color: riskScore >= 80 ? 'var(--risk-critical)' : 'var(--risk-high)' }}>
              {riskLevel}
            </span>
          </div>

          <div className="sub-indicators-grid">
            <div className="indicator-card">
              <span className="indicator-title">Congestion Risk</span>
              <span className="indicator-val" style={{ color: 'var(--risk-high)' }}>{congestionRisk}%</span>
            </div>

            <div className="indicator-card">
              <span className="indicator-title">Accident Risk</span>
              <span className="indicator-val" style={{ color: 'var(--risk-critical)' }}>{accidentRisk}%</span>
            </div>

            <div className="indicator-card">
              <span className="indicator-title">Violation Risk</span>
              <span className="indicator-val" style={{ color: 'var(--risk-medium)' }}>{violationRisk}%</span>
            </div>
          </div>
        </div>
      </div>

      {/* AI Risk Explanation Section */}
      <div className="ai-explanation-card">
        <div className="ai-exp-header">
          <FiCpu style={{ fontSize: '22px', color: 'var(--primary-cyan)' }} />
          <span>AI Risk Explanation & Diagnostics</span>
        </div>

        <div>
          <span style={{ fontSize: '12px', fontWeight: '700', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.5px' }}>
            Why is this location high-risk?
          </span>
          <div className="ai-narrative-box" style={{ marginTop: '6px' }}>
            “{aiExplanation || 'The location is classified as critical because of high traffic density, repeated traffic violations, congestion during peak hours, and elevated accident risk.'}”
          </div>
        </div>

        {/* Top Contributing Factors Progress Bars */}
        <div className="factors-breakdown-container">
          <span className="factors-title">Top Contributing Factors</span>
          {(factorBreakdown || [
            { name: 'Traffic Congestion', percentage: 35 },
            { name: 'Traffic Violations', percentage: 30 },
            { name: 'Accident History', percentage: 20 },
            { name: 'Traffic Density', percentage: 15 },
          ]).map((item, idx) => (
            <div className="factor-progress-row" key={idx}>
              <span className="factor-name">{item.name}</span>
              <div className="factor-bar-wrapper">
                <div className="factor-bar-fill" style={{ width: `${item.percentage}%` }}></div>
              </div>
              <span className="factor-percentage">{item.percentage}%</span>
            </div>
          ))}
        </div>
      </div>

      {/* 8 Risk Factor Cards */}
      <div>
        <h3 style={{ fontSize: '16px', fontWeight: '700', marginBottom: '14px', color: 'var(--text-primary)' }}>
          Risk Assessment Environmental Factors
        </h3>

        <div className="risk-factors-grid">
          <RiskFactorCard
            label="Traffic Density"
            value={estimatedDensity || 'HIGH'}
            type="trafficDensity"
          />

          <RiskFactorCard
            label="Peak Congestion Rate"
            value={`${congestionRisk}% Congested`}
            type="roadCondition"
          />

          <RiskFactorCard
            label="Accident History (24h)"
            value={`${historicalAccidents24h || 2} Reported Collisions`}
            type="accidentHistory"
          />

          <RiskFactorCard
            label="Traffic Violations Avg"
            value={`${hourlyViolationsAvg || 42} / hour`}
            type="trafficViolations"
          />

          <RiskFactorCard
            label="Time of Day Sensitivity"
            value={environmentalFactors?.timeOfDay || 'Evening Peak (17:30 - 20:30)'}
            type="timeOfDay"
          />

          <RiskFactorCard
            label="Weather Condition"
            value={environmentalFactors?.weatherCondition || 'Clear / Dry Road'}
            type="weatherCondition"
          />

          <RiskFactorCard
            label="Road Infrastructure"
            value={environmentalFactors?.roadCondition || 'Under Construction Choke'}
            type="roadCondition"
          />

          <RiskFactorCard
            label="Special Events & Footfall"
            value={environmentalFactors?.specialEvents || 'Commercial Market Footfall'}
            type="specialEvents"
          />
        </div>
      </div>

      {/* Immediate Police Deployment Action Support Box */}
      <div className="quick-card" style={{ border: '1px solid var(--primary-blue)', background: 'radial-gradient(circle at 0% 0%, rgba(59, 130, 246, 0.15), var(--bg-card))' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <div>
            <h4 style={{ fontSize: '16px', fontWeight: '800', color: '#ffffff' }}>
              Police Deployment Decision Support
            </h4>
            <p style={{ fontSize: '13px', color: 'var(--text-secondary)', marginTop: '2px' }}>
              AI Engine recommends dispatching {location.recommendedUnits || 2} police patrol units to {name}.
            </p>
          </div>

          <div style={{ display: 'flex', gap: '12px' }}>
            <button
              className="btn-primary"
              style={{ background: 'linear-gradient(135deg, var(--risk-low), #059669)', padding: '10px 18px', fontWeight: '700' }}
              onClick={() => setShowAcceptModal(true)}
            >
              <FiShield style={{ marginRight: '6px' }} /> Accept Deployment
            </button>
            <button
              className="btn-outline"
              onClick={() => setShowDeclineModal(true)}
            >
              <FiX style={{ marginRight: '6px' }} /> Decline
            </button>
          </div>
        </div>
      </div>

      {showAcceptModal && (
        <AcceptDeploymentModal
          deployment={matchedDeployment || { id: `dep-${location.id}`, locationName: name, recommendedUnits: location.recommendedUnits || 2, priority: location.riskLevel === 'CRITICAL' ? 'Critical' : 'High' }}
          onClose={() => setShowAcceptModal(false)}
        />
      )}

      {showDeclineModal && (
        <DeclineDeploymentModal
          deployment={matchedDeployment || { id: `dep-${location.id}`, locationName: name }}
          onClose={() => setShowDeclineModal(false)}
        />
      )}
    </div>
  );
};

export default RiskDetailsPage;

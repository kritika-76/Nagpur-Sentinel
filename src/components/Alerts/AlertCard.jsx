import React from 'react';
import { useApp } from '../../context/AppContext';
import { useNavigate } from 'react-router-dom';
import RiskBadge from '../Common/RiskBadge';
import { FiAlertTriangle, FiCheckCircle, FiEye, FiClock, FiMapPin } from 'react-icons/fi';

const AlertCard = ({ alert }) => {
  const { handleResolveAlert, handleSelectLocation } = useApp();
  const navigate = useNavigate();

  const {
    id,
    locationId,
    locationName,
    type,
    riskLevel,
    title,
    description,
    timestamp,
    status,
    metricDelta
  } = alert;

  const isResolved = status === 'RESOLVED';

  const onInspect = () => {
    handleSelectLocation(locationId);
    navigate(`/risk-locations/${locationId}`);
  };

  return (
    <div className={`alert-card ${riskLevel} ${status}`}>
      <div className="alert-main-content">
        <div className={`alert-icon-wrapper ${riskLevel}`}>
          <FiAlertTriangle />
        </div>

        <div className="alert-text-group">
          <div className="alert-title-row">
            <span className="alert-title">{title}</span>
            <RiskBadge level={riskLevel} />
            {metricDelta && (
              <span style={{ fontSize: '11px', color: 'var(--primary-cyan)', background: 'rgba(6, 182, 212, 0.12)', padding: '2px 8px', borderRadius: '4px', fontWeight: '600' }}>
                {metricDelta}
              </span>
            )}
          </div>

          <div className="alert-description">{description}</div>

          <div className="alert-meta-tags">
            <span><FiMapPin style={{ marginRight: '3px' }} /> {locationName}</span>
            <span><FiClock style={{ marginRight: '3px' }} /> {timestamp}</span>
            <span>Category: {type}</span>
          </div>
        </div>
      </div>

      <div className="alert-actions">
        <button className="btn-outline" onClick={onInspect} title="Inspect location details">
          <FiEye style={{ marginRight: '4px' }} /> View
        </button>

        {!isResolved ? (
          <button 
            className="btn-primary" 
            onClick={() => handleResolveAlert(id)}
            style={{ background: 'linear-gradient(135deg, var(--risk-low), #059669)', fontSize: '12px' }}
          >
            <FiCheckCircle style={{ marginRight: '4px' }} /> Resolve
          </button>
        ) : (
          <span style={{ fontSize: '12px', color: 'var(--risk-low)', fontWeight: '600', padding: '4px 10px', background: 'rgba(16, 185, 129, 0.1)', borderRadius: '4px' }}>
            Resolved
          </span>
        )}
      </div>
    </div>
  );
};

export default AlertCard;

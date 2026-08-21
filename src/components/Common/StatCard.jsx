import React from 'react';

const StatCard = ({ label, value, subStatus, icon: Icon, cardClass }) => {
  return (
    <div className={`stat-card ${cardClass || ''}`}>
      <div className="stat-info">
        <span className="stat-label">{label}</span>
        <div className="stat-value-group">
          <span className="stat-value">{value}</span>
          {subStatus && (
            <span className={`stat-status-pill badge-${subStatus.toLowerCase()}`}>
              {subStatus}
            </span>
          )}
        </div>
      </div>

      {Icon && (
        <div className="stat-icon-wrapper">
          <Icon />
        </div>
      )}
    </div>
  );
};

export default StatCard;

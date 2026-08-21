import React from 'react';

const RiskBadge = ({ level }) => {
  const normalized = (level || 'LOW').toUpperCase();
  let badgeClass = 'badge-low';

  if (normalized === 'CRITICAL') badgeClass = 'badge-critical';
  else if (normalized === 'HIGH') badgeClass = 'badge-high';
  else if (normalized === 'MEDIUM') badgeClass = 'badge-medium';

  return (
    <span className={`stat-status-pill ${badgeClass}`}>
      {normalized}
    </span>
  );
};

export default RiskBadge;

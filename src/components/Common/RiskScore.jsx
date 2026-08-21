import React from 'react';

const RiskScore = ({ score, max = 100, level = 'CRITICAL', showLabel = true }) => {
  const normalized = (level || 'LOW').toUpperCase();
  let scoreColor = 'var(--risk-low)';
  if (normalized === 'CRITICAL') scoreColor = 'var(--risk-critical)';
  else if (normalized === 'HIGH') scoreColor = 'var(--risk-high)';
  else if (normalized === 'MEDIUM') scoreColor = 'var(--risk-medium)';

  return (
    <div className="score-badge-large" style={{ border: `1px solid ${scoreColor}`, background: 'var(--bg-dark)' }}>
      <div style={{ display: 'flex', alignItems: 'baseline', gap: '2px' }}>
        <span className="score-num" style={{ color: scoreColor }}>{score}</span>
        <span className="score-denom" style={{ color: 'var(--text-muted)' }}>/{max}</span>
      </div>
      {showLabel && (
        <span style={{ fontSize: '10px', color: scoreColor, fontWeight: '800', marginTop: '2px' }}>
          {normalized}
        </span>
      )}
    </div>
  );
};

export default RiskScore;

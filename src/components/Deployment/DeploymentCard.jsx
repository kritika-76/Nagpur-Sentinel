import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import RiskBadge from '../Common/RiskBadge';
import AcceptDeploymentModal from './AcceptDeploymentModal';
import DeclineDeploymentModal from './DeclineDeploymentModal';
import RedeployPersonnelModal from './RedeployPersonnelModal';
import UndeployPersonnelModal from './UndeployPersonnelModal';
import { FiShield, FiX, FiCheckCircle, FiClock, FiArrowRightCircle, FiXCircle } from 'react-icons/fi';

const DeploymentCard = ({ deployment }) => {
  const { policeUnits } = useApp();
  const [showAcceptModal, setShowAcceptModal] = useState(false);
  const [showDeclineModal, setShowDeclineModal] = useState(false);
  const [redeployUnit, setRedeployUnit] = useState(null);
  const [undeployUnit, setUndeployUnit] = useState(null);

  const {
    id,
    locationName,
    riskScore,
    riskLevel,
    recommendedUnits,
    priority,
    reason,
    status,
    declineReason,
    timestamp,
    assignedUnits
  } = deployment;

  const isDeployed = status === 'DEPLOYED';
  const isDeclined = status === 'DECLINED';

  return (
    <>
      <div className={`deployment-card status-${status.toLowerCase()}`}>
        <div className="dep-card-header">
          <div>
            <span className={`dep-card-priority badge-${priority.toLowerCase()}`}>
              {priority} Priority
            </span>
            <div className="dep-card-location">{locationName}</div>
          </div>
          <RiskBadge level={riskLevel} />
        </div>

        <div className="dep-card-metrics">
          <div className="metric-item">
            <span className="metric-label">Risk Score</span>
            <span className="metric-val" style={{ color: riskScore >= 80 ? 'var(--risk-critical)' : 'var(--risk-high)' }}>
              {riskScore} <span style={{ fontSize: '11px', color: 'var(--text-muted)' }}>/100</span>
            </span>
          </div>
          <div className="metric-item">
            <span className="metric-label">Units Needed</span>
            <span className="metric-val" style={{ color: 'var(--primary-cyan)' }}>
              {recommendedUnits} Units
            </span>
          </div>
        </div>

        <div className="dep-card-reason">
          <strong style={{ color: 'var(--text-primary)' }}>AI Reason: </strong>
          {reason}
        </div>

        {isDeployed && (
          <div style={{ background: 'rgba(16, 185, 129, 0.12)', border: '1px solid rgba(16, 185, 129, 0.3)', padding: '10px', borderRadius: 'var(--radius-md)', display: 'flex', alignItems: 'center', gap: '8px', color: '#34d399', fontSize: '12px', fontWeight: '600', marginBottom: '12px' }}>
            <FiCheckCircle style={{ fontSize: '16px' }} />
            <span>DEPLOYED — Units Assigned ({assignedUnits ? assignedUnits.join(', ') : 'P-101, P-115'})</span>
          </div>
        )}

        {isDeployed && (
          <div className="dep-card-actions" style={{ gap: '8px' }}>
            <button 
              className="btn-action secondary" 
              onClick={() => {
                const assignedUnit = policeUnits.find(u => u.assignedLocation === locationName && u.status === 'Active');
                if (assignedUnit) setRedeployUnit(assignedUnit);
              }}
              title="Reassign unit to different location"
            >
              <FiArrowRightCircle /> Redeploy
            </button>
            <button 
              className="btn-action secondary danger" 
              onClick={() => {
                const assignedUnit = policeUnits.find(u => u.assignedLocation === locationName && u.status === 'Active');
                if (assignedUnit) setUndeployUnit(assignedUnit);
              }}
              title="Remove unit from deployment"
            >
              <FiXCircle /> Undeploy
            </button>
          </div>
        )}

        {isDeclined && (
          <div style={{ background: 'rgba(107, 114, 128, 0.15)', border: '1px solid rgba(107, 114, 128, 0.3)', padding: '10px', borderRadius: 'var(--radius-md)', color: 'var(--text-muted)', fontSize: '12px' }}>
            <strong>DECLINED:</strong> {declineReason || 'Officers unavailable'}
          </div>
        )}

        {!isDeployed && !isDeclined && (
          <div className="dep-card-actions">
            <button className="btn-accept-dep" onClick={() => setShowAcceptModal(true)}>
              <FiShield /> Accept Deployment
            </button>
            <button className="btn-decline-dep" onClick={() => setShowDeclineModal(true)}>
              <FiX /> Decline
            </button>
          </div>
        )}
      </div>

      {showAcceptModal && (
        <AcceptDeploymentModal
          deployment={deployment}
          onClose={() => setShowAcceptModal(false)}
        />
      )}

      {showDeclineModal && (
        <DeclineDeploymentModal
          deployment={deployment}
          onClose={() => setShowDeclineModal(false)}
        />
      )}

      {redeployUnit && (
        <RedeployPersonnelModal
          unit={redeployUnit}
          onClose={() => setRedeployUnit(null)}
        />
      )}

      {undeployUnit && (
        <UndeployPersonnelModal
          unit={undeployUnit}
          onClose={() => setUndeployUnit(null)}
        />
      )}
    </>
  );
};

export default DeploymentCard;

import React from 'react';
import { useApp } from '../../context/AppContext';
import { FiX, FiClock, FiMapPin, FiEdit2, FiUsers } from 'react-icons/fi';
import '../../styles/scheduled-deployments.css';

const ScheduledDeploymentCard = ({ deployment, onEdit, onDelete }) => {
  const { policeUnits } = useApp();
  
  // Get full unit details
  const units = deployment.unitDetails && deployment.unitDetails.length > 0 
    ? deployment.unitDetails
    : (deployment.unitIds ? policeUnits.filter(u => deployment.unitIds.includes(u.id)) : []);

  const getDayAbbreviations = () => {
    if (deployment.deploymentType === 'TEMPORARY') {
      return 'Today';
    }
    const abbrev = (deployment.days || []).map(d => d.slice(0, 3)).join(', ');
    return abbrev || 'No days';
  };

  return (
    <div className="scheduled-deployment-card">
      <div className="card-header">
        <div className="card-title">
          <h4>{deployment.locationName}</h4>
          <span className="deployment-type">
            {deployment.deploymentType === 'RECURRING' ? 'Recurring' : 'Temporary'}
          </span>
        </div>
        <div className="card-actions">
          <button className="card-action-btn" onClick={onEdit} title="Edit">
            <FiEdit2 />
          </button>
          <button className="card-action-btn delete" onClick={onDelete} title="Delete">
            <FiX />
          </button>
        </div>
      </div>

      <div className="card-content">
        <div className="content-row">
          <div className="content-item">
            <span className="label">Units Assigned</span>
            <span className="value">{units.length} units</span>
          </div>
          <div className="content-item">
            <span className="label">Personnel</span>
            <span className="value">
              {units.reduce((sum, u) => sum + (u.personnelCount || 0), 0)} officers
            </span>
          </div>
        </div>

        {/* Units List */}
        {units.length > 0 && (
          <div className="units-list">
            <span className="units-label">Assigned Units:</span>
            {units.map((unit) => (
              <div key={unit.id} className="unit-item">
                <span className="unit-code">{unit.code}</span>
                <span className="unit-officer">
                  {unit.officerInCharge}
                  {deployment.selectedOfficers && deployment.selectedOfficers[unit.id] && (
                    <span className="selected-badge">Selected</span>
                  )}
                </span>
              </div>
            ))}
          </div>
        )}

        <div className="content-row">
          <div className="content-item">
            <FiClock className="item-icon" />
            <div>
              <span className="label">Shift Time</span>
              <span className="value">{deployment.startTime} - {deployment.endTime}</span>
            </div>
          </div>
          <div className="content-item">
            <span className="label">Days</span>
            <span className="value">{getDayAbbreviations()}</span>
          </div>
        </div>

        {deployment.reason && (
          <div className="reason-section">
            <span className="reason-label">Reason:</span>
            <span className="reason-text">{deployment.reason}</span>
          </div>
        )}
      </div>

      <div className="card-footer">
        <span className="status-badge active">Active</span>
        <span className="created-date">{deployment.createdDate || 'Today'}</span>
      </div>
    </div>
  );
};

export default ScheduledDeploymentCard;

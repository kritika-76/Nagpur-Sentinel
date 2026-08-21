import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { FiX, FiAlertTriangle } from 'react-icons/fi';
import '../../styles/modals.css';

const UndeployPersonnelModal = ({ unit, onClose }) => {
  const { handleUndeployPersonnel } = useApp();
  const [reason, setReason] = useState('');

  const reasons = [
    'Duty completed',
    'Emergency recall',
    'Scheduled break',
    'Equipment issue',
    'Traffic situation resolved',
    'Officer decision',
    'Other',
  ];

  const handleConfirm = () => {
    const finalReason = reason || 'Officer decision';
    handleUndeployPersonnel(unit.id, finalReason);
    onClose();
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content undeploy-modal" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header warning">
          <div>
            <h2>Undeploy Personnel</h2>
            <p className="modal-subtitle">Remove {unit.code} from current deployment</p>
          </div>
          <button className="modal-close-btn" onClick={onClose}>
            <FiX />
          </button>
        </div>

        <div className="modal-body">
          <div className="warning-box">
            <FiAlertTriangle className="warning-icon" />
            <div>
              <strong>Warning:</strong> This will remove {unit.code} from {unit.assignedLocation} and make it available for other deployments.
            </div>
          </div>

          <div className="unit-info-card">
            <div className="info-row">
              <span>Unit Code:</span>
              <strong>{unit.code}</strong>
            </div>
            <div className="info-row">
              <span>Officer in Charge:</span>
              <strong>{unit.officerInCharge}</strong>
            </div>
            <div className="info-row">
              <span>Current Location:</span>
              <strong>{unit.assignedLocation}</strong>
            </div>
            <div className="info-row">
              <span>Deployed Since:</span>
              <strong>{unit.deployedSince}</strong>
            </div>
          </div>

          <div className="form-group">
            <label>Reason for Undeployment</label>
            <select
              value={reason}
              onChange={(e) => setReason(e.target.value)}
              className="reason-select"
            >
              <option value="">-- Select a reason --</option>
              {reasons.map((r) => (
                <option key={r} value={r}>
                  {r}
                </option>
              ))}
            </select>
          </div>

          {reason === 'Other' && (
            <div className="form-group">
              <label>Please specify:</label>
              <textarea
                placeholder="Enter additional details..."
                className="detail-textarea"
                onChange={(e) => setReason(e.target.value)}
              />
            </div>
          )}
        </div>

        <div className="modal-footer">
          <button className="btn-cancel" onClick={onClose}>
            Cancel
          </button>
          <button
            className="btn-confirm danger"
            onClick={handleConfirm}
          >
            Confirm Undeployment
          </button>
        </div>
      </div>
    </div>
  );
};

export default UndeployPersonnelModal;

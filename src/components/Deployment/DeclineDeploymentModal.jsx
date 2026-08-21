import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { FiXCircle, FiX, FiAlertTriangle } from 'react-icons/fi';

const DeclineDeploymentModal = ({ deployment, onClose }) => {
  const { handleDeclineDeployment } = useApp();
  const [selectedReason, setSelectedReason] = useState('Officers unavailable');
  const [customNotes, setCustomNotes] = useState('');

  if (!deployment) return null;

  const { id, locationName } = deployment;

  const reasonsList = [
    'Officers unavailable',
    'Already deployed nearby',
    'Situation under control',
    'Other'
  ];

  const onConfirm = () => {
    const finalReason = selectedReason === 'Other' && customNotes ? customNotes : selectedReason;
    handleDeclineDeployment(id, finalReason);
    onClose();
  };

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', borderBottom: '1px solid var(--border-color)', paddingBottom: '12px', marginBottom: '16px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '18px', fontWeight: '800', color: '#ffffff' }}>
            <FiXCircle style={{ color: 'var(--risk-critical)' }} />
            <span>Decline Deployment</span>
          </div>
          <button className="icon-btn" onClick={onClose} style={{ width: '30px', height: '30px' }}>
            <FiX />
          </button>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
          <p style={{ fontSize: '13px', color: 'var(--text-secondary)' }}>
            Location: <strong style={{ color: 'var(--text-primary)' }}>{locationName}</strong>
          </p>

          <div className="form-group">
            <label style={{ fontSize: '12px', fontWeight: '600', color: 'var(--text-muted)' }}>Select Reason for Declining:</label>
            <select
              value={selectedReason}
              onChange={(e) => setSelectedReason(e.target.value)}
              style={{
                width: '100%',
                padding: '10px',
                background: 'var(--bg-input)',
                border: '1px solid var(--border-color)',
                borderRadius: 'var(--radius-md)',
                color: 'var(--text-primary)',
                fontSize: '13px',
                marginTop: '4px'
              }}
            >
              {reasonsList.map((reason, idx) => (
                <option key={idx} value={reason}>
                  • {reason}
                </option>
              ))}
            </select>
          </div>

          {selectedReason === 'Other' && (
            <div className="form-group">
              <label style={{ fontSize: '12px', color: 'var(--text-muted)' }}>Specify Additional Details:</label>
              <input
                type="text"
                placeholder="Enter specific operational reason..."
                value={customNotes}
                onChange={(e) => setCustomNotes(e.target.value)}
                style={{
                  padding: '10px',
                  background: 'var(--bg-input)',
                  border: '1px solid var(--border-color)',
                  borderRadius: 'var(--radius-md)',
                  color: '#fff',
                  fontSize: '13px'
                }}
              />
            </div>
          )}

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px', marginTop: '12px' }}>
            <button className="btn-danger" onClick={onConfirm}>
              Confirm Decline
            </button>
            <button className="btn-outline" onClick={onClose}>
              Cancel
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DeclineDeploymentModal;

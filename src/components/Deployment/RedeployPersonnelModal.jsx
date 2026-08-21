import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { FiX, FiMapPin, FiAlertCircle } from 'react-icons/fi';
import '../../styles/modals.css';

const RedeployPersonnelModal = ({ unit, onClose }) => {
  const { locations, handleRedeployPersonnel } = useApp();
  const [selectedLocation, setSelectedLocation] = useState('');

  const availableLocations = locations.filter(
    (loc) => loc.name !== unit.assignedLocation
  );

  const handleConfirm = () => {
    if (!selectedLocation) {
      alert('Please select a location');
      return;
    }
    handleRedeployPersonnel(unit.id, selectedLocation);
    onClose();
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <div>
            <h2>Redeploy Personnel</h2>
            <p className="modal-subtitle">Reassign {unit.code} to a new location</p>
          </div>
          <button className="modal-close-btn" onClick={onClose}>
            <FiX />
          </button>
        </div>

        <div className="modal-body">
          <div className="info-box">
            <FiAlertCircle className="info-icon" />
            <div>
              <strong>Current Assignment:</strong> {unit.assignedLocation}
            </div>
          </div>

          <div className="form-group">
            <label>Select New Location</label>
            <div className="location-select-wrapper">
              <FiMapPin className="select-icon" />
              <select
                value={selectedLocation}
                onChange={(e) => setSelectedLocation(e.target.value)}
                className="location-select"
              >
                <option value="">-- Choose a location --</option>
                {availableLocations.map((loc) => (
                  <option key={loc.id} value={loc.name}>
                    {loc.name} (Risk: {loc.riskScore}/100)
                  </option>
                ))}
              </select>
            </div>
          </div>

          {selectedLocation && (
            <div className="selected-location-info">
              {availableLocations
                .filter((loc) => loc.name === selectedLocation)
                .map((loc) => (
                  <div key={loc.id} className="location-detail">
                    <div className="detail-row">
                      <span>Risk Level:</span>
                      <span className="risk-badge">{loc.riskLevel}</span>
                    </div>
                    <div className="detail-row">
                      <span>Police Assigned:</span>
                      <span>{loc.policeAssigned || 0} units</span>
                    </div>
                    <div className="detail-row">
                      <span>Priority:</span>
                      <span>{loc.priority || 'Medium'}</span>
                    </div>
                  </div>
                ))}
            </div>
          )}
        </div>

        <div className="modal-footer">
          <button className="btn-cancel" onClick={onClose}>
            Cancel
          </button>
          <button
            className="btn-confirm primary"
            onClick={handleConfirm}
            disabled={!selectedLocation}
          >
            Confirm Redeployment
          </button>
        </div>
      </div>
    </div>
  );
};

export default RedeployPersonnelModal;

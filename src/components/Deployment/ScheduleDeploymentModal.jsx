import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { FiX, FiClock, FiMapPin, FiUsers, FiChevronDown } from 'react-icons/fi';
import '../../styles/modals.css';

const ScheduleDeploymentModal = ({ onClose }) => {
  const { locations, policeUnits, handleScheduleDeployment } = useApp();
  const [selectedUnits, setSelectedUnits] = useState([]);
  const [selectedOfficers, setSelectedOfficers] = useState({});
  const [selectedLocation, setSelectedLocation] = useState('');
  const [startTime, setStartTime] = useState('09:00');
  const [endTime, setEndTime] = useState('17:00');
  const [days, setDays] = useState(['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday']);
  const [deploymentType, setDeploymentType] = useState('TEMPORARY'); // TEMPORARY or RECURRING
  const [reason, setReason] = useState('');
  const [expandedUnit, setExpandedUnit] = useState(null);

  const daysOfWeek = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];
  const availableUnits = policeUnits.filter(u => u.status === 'Available' || u.status === 'Active');

  const toggleDay = (day) => {
    if (days.includes(day)) {
      setDays(days.filter(d => d !== day));
    } else {
      setDays([...days, day]);
    }
  };

  const toggleUnitSelection = (unitId) => {
    setSelectedUnits(prev => 
      prev.includes(unitId) 
        ? prev.filter(id => id !== unitId)
        : [...prev, unitId]
    );
  };

  const toggleOfficerSelection = (unitId) => {
    setSelectedOfficers(prev => ({
      ...prev,
      [unitId]: !prev[unitId]
    }));
  };

  const handleConfirm = () => {
    if (selectedUnits.length === 0 || !selectedLocation || !startTime || !endTime) {
      alert('Please select units, location, and time');
      return;
    }

    if (startTime >= endTime) {
      alert('End time must be after start time');
      return;
    }

    const selectedUnitDetails = availableUnits.filter(u => selectedUnits.includes(u.id));

    handleScheduleDeployment({
      unitIds: selectedUnits,
      unitDetails: selectedUnitDetails,
      locationName: selectedLocation,
      startTime,
      endTime,
      days: deploymentType === 'RECURRING' ? days : [],
      deploymentType,
      reason: reason || 'Scheduled traffic control deployment',
      selectedOfficers,
    });

    onClose();
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content schedule-modal" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <div>
            <h2>Schedule Personnel Deployment</h2>
            <p className="modal-subtitle">Set up permanent traffic control shifts with specific units</p>
          </div>
          <button className="modal-close-btn" onClick={onClose}>
            <FiX />
          </button>
        </div>

        <div className="modal-body">
          {/* Location Selection */}
          <div className="form-group">
            <label>
              <FiMapPin style={{ marginRight: '8px' }} />
              Select Deployment Location
            </label>
            <select
              value={selectedLocation}
              onChange={(e) => setSelectedLocation(e.target.value)}
              className="form-select"
            >
              <option value="">-- Choose a location --</option>
              {locations.map((loc) => (
                <option key={loc.id} value={loc.name}>
                  {loc.name} (Risk: {loc.riskScore}/100)
                </option>
              ))}
            </select>
          </div>

          {/* Selected Units Summary */}
          <div style={{ fontSize: '12px', fontWeight: '600', color: 'var(--text-secondary)', textTransform: 'uppercase', letterSpacing: '0.5px' }}>
            Selected Units: {selectedUnits.length}
          </div>

          {/* Available Units List */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
            {availableUnits.map((unit) => (
              <div 
                key={unit.id}
                style={{ 
                  background: selectedUnits.includes(unit.id) ? 'rgba(0, 184, 232, 0.1)' : 'var(--bg-dark)',
                  border: selectedUnits.includes(unit.id) ? '1px solid var(--primary-cyan)' : '1px solid var(--border-subtle)',
                  borderRadius: '8px',
                  overflow: 'hidden',
                  transition: 'all 0.2s ease'
                }}
              >
                <div 
                  onClick={() => {
                    toggleUnitSelection(unit.id);
                    setExpandedUnit(expandedUnit === unit.id ? null : unit.id);
                  }}
                  style={{
                    padding: '12px',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '12px',
                    cursor: 'pointer',
                    background: selectedUnits.includes(unit.id) ? 'rgba(0, 184, 232, 0.15)' : 'transparent'
                  }}
                >
                  {/* Checkbox */}
                  <div 
                    style={{
                      width: '20px',
                      height: '20px',
                      border: `2px solid ${selectedUnits.includes(unit.id) ? 'var(--primary-cyan)' : 'var(--border-color)'}`,
                      borderRadius: '4px',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      background: selectedUnits.includes(unit.id) ? 'var(--primary-cyan)' : 'transparent',
                      flexShrink: 0
                    }}
                  >
                    {selectedUnits.includes(unit.id) && <span style={{ color: 'var(--bg-dark)', fontSize: '12px', fontWeight: 'bold' }}>✓</span>}
                  </div>

                  {/* Unit Info */}
                  <div style={{ flex: 1 }}>
                    <div style={{ fontWeight: '700', color: 'var(--text-primary)', fontSize: '13px' }}>
                      {unit.code}
                    </div>
                    <div style={{ fontSize: '11px', color: 'var(--text-secondary)' }}>
                      {unit.type} • {unit.personnelCount} personnel
                    </div>
                  </div>

                  {/* Expand Button */}
                  {selectedUnits.includes(unit.id) && (
                    <FiChevronDown 
                      style={{ 
                        transform: expandedUnit === unit.id ? 'rotate(180deg)' : 'rotate(0deg)',
                        transition: 'transform 0.2s',
                        color: 'var(--primary-cyan)'
                      }}
                    />
                  )}
                </div>

                {/* Officer Selection (expanded) */}
                {selectedUnits.includes(unit.id) && expandedUnit === unit.id && (
                  <div style={{ borderTop: '1px solid var(--border-color)', padding: '12px', background: 'rgba(0, 184, 232, 0.05)' }}>
                    <div style={{ fontSize: '11px', fontWeight: '700', color: 'var(--text-secondary)', textTransform: 'uppercase', marginBottom: '8px', letterSpacing: '0.5px' }}>
                      Officer In Charge
                    </div>
                    <div 
                      onClick={() => toggleOfficerSelection(unit.id)}
                      style={{
                        padding: '10px',
                        background: 'var(--bg-input)',
                        border: '1px solid var(--border-color)',
                        borderRadius: '6px',
                        cursor: 'pointer',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '10px',
                        transition: 'all 0.2s'
                      }}
                    >
                      <div 
                        style={{
                          width: '16px',
                          height: '16px',
                          border: `2px solid ${selectedOfficers[unit.id] ? 'var(--primary-cyan)' : 'var(--border-color)'}`,
                          borderRadius: '3px',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          background: selectedOfficers[unit.id] ? 'var(--primary-cyan)' : 'transparent',
                          flexShrink: 0
                        }}
                      >
                        {selectedOfficers[unit.id] && <span style={{ color: 'var(--bg-dark)', fontSize: '10px', fontWeight: 'bold' }}>✓</span>}
                      </div>
                      <div>
                        <span style={{ color: 'var(--text-primary)', fontWeight: '600', fontSize: '12px' }}>
                          {unit.officerInCharge}
                        </span>
                        <span style={{ color: 'var(--text-secondary)', fontSize: '11px', marginLeft: '8px' }}>
                          {unit.contact}
                        </span>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            ))}

            {availableUnits.length === 0 && (
              <div style={{ textAlign: 'center', padding: '20px', color: 'var(--text-secondary)' }}>
                No available units for deployment
              </div>
            )}
          </div>

          {/* Deployment Type */}
          <div className="form-group">
            <label>Deployment Type</label>
            <div className="deployment-type-options">
              <button
                className={`type-option ${deploymentType === 'TEMPORARY' ? 'active' : ''}`}
                onClick={() => setDeploymentType('TEMPORARY')}
              >
                <div className="type-title">Temporary</div>
                <div className="type-desc">Single day deployment</div>
              </button>
              <button
                className={`type-option ${deploymentType === 'RECURRING' ? 'active' : ''}`}
                onClick={() => setDeploymentType('RECURRING')}
              >
                <div className="type-title">Recurring</div>
                <div className="type-desc">Repeat on selected days</div>
              </button>
            </div>
          </div>

          {/* Time Selection */}
          <div className="time-selection-grid">
            <div className="form-group">
              <label>
                <FiClock style={{ marginRight: '8px' }} />
                Start Time
              </label>
              <input
                type="time"
                value={startTime}
                onChange={(e) => setStartTime(e.target.value)}
                className="time-input"
              />
            </div>

            <div className="form-group">
              <label>
                <FiClock style={{ marginRight: '8px' }} />
                End Time
              </label>
              <input
                type="time"
                value={endTime}
                onChange={(e) => setEndTime(e.target.value)}
                className="time-input"
              />
            </div>
          </div>

          {/* Duration Display */}
          <div className="duration-display">
            <span className="duration-label">Shift Duration:</span>
            <span className="duration-value">
              {Math.round((parseInt(endTime.split(':')[0]) - parseInt(startTime.split(':')[0])) * 10) / 10} hours
            </span>
          </div>

          {/* Days Selection (for recurring) */}
          {deploymentType === 'RECURRING' && (
            <div className="form-group">
              <label>Select Days</label>
              <div className="days-grid">
                {daysOfWeek.map((day) => (
                  <button
                    key={day}
                    className={`day-button ${days.includes(day) ? 'active' : ''}`}
                    onClick={() => toggleDay(day)}
                  >
                    {day.slice(0, 3)}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Reason / Notes */}
          <div className="form-group">
            <label>Reason / Notes (Optional)</label>
            <textarea
              value={reason}
              onChange={(e) => setReason(e.target.value)}
              placeholder="e.g., Peak hour traffic control, Special event, etc."
              className="detail-textarea"
            />
          </div>

          {/* Summary */}
          {selectedUnits.length > 0 && selectedLocation && (
            <div className="schedule-summary">
              <div className="summary-title">Deployment Summary</div>
              <div className="summary-item">
                <span>Units:</span>
                <strong>
                  {selectedUnits.length}
                </strong>
              </div>
              <div className="summary-item">
                <span>Location:</span>
                <strong>{selectedLocation}</strong>
              </div>
              <div className="summary-item">
                <span>Time:</span>
                <strong>{startTime} - {endTime}</strong>
              </div>
              {deploymentType === 'RECURRING' && (
                <div className="summary-item">
                  <span>Days:</span>
                  <strong>{days.length > 0 ? days.join(', ') : 'No days selected'}</strong>
                </div>
              )}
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
            disabled={selectedUnits.length === 0 || !selectedLocation}
          >
            Schedule Deployment
          </button>
        </div>
      </div>
    </div>
  );
};

export default ScheduleDeploymentModal;

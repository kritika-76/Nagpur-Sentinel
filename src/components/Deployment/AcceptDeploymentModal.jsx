import React, { useState, useMemo } from 'react';
import { useApp } from '../../context/AppContext';
import { FiShield, FiX, FiCheckCircle, FiClock, FiUsers, FiChevronDown } from 'react-icons/fi';

const AcceptDeploymentModal = ({ deployment, onClose }) => {
  const { handleAcceptDeployment, policeUnits } = useApp();
  const [duration, setDuration] = useState('2 Hours');
  const [selectedUnits, setSelectedUnits] = useState([]);
  const [expandedUnit, setExpandedUnit] = useState(null);
  const [selectedOfficers, setSelectedOfficers] = useState({});

  if (!deployment) return null;

  const { id, locationName, recommendedUnits, priority } = deployment;

  // Get available units
  const availableUnits = useMemo(() => {
    return policeUnits.filter(u => u.status === 'Available' || u.status === 'Active');
  }, [policeUnits]);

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

  const onConfirm = () => {
    if (selectedUnits.length === 0) {
      alert('Please select at least one unit for deployment');
      return;
    }

    const selectedUnitDetails = availableUnits.filter(u => selectedUnits.includes(u.id));
    handleAcceptDeployment(id, duration, selectedUnitDetails, selectedOfficers);
    onClose();
  };

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal-content accept-deployment-modal" onClick={(e) => e.stopPropagation()}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', borderBottom: '1px solid var(--border-color)', paddingBottom: '12px', marginBottom: '16px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '18px', fontWeight: '800', color: '#ffffff' }}>
            <FiShield style={{ color: 'var(--risk-low)' }} />
            <span>Confirm Police Deployment</span>
          </div>
          <button className="icon-btn" onClick={onClose} style={{ width: '30px', height: '30px' }}>
            <FiX />
          </button>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '14px', maxHeight: '70vh', overflowY: 'auto', paddingRight: '8px' }}>
          {/* Deployment Summary */}
          <div style={{ background: 'var(--bg-dark)', padding: '14px', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-subtle)', display: 'flex', flexDirection: 'column', gap: '10px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span style={{ fontSize: '12px', color: 'var(--text-muted)' }}>Location:</span>
              <strong style={{ fontSize: '14px', color: 'var(--text-primary)' }}>{locationName}</strong>
            </div>

            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span style={{ fontSize: '12px', color: 'var(--text-muted)' }}>Required Units:</span>
              <span style={{ fontSize: '14px', fontWeight: '700', color: 'var(--primary-cyan)' }}>
                <FiUsers style={{ marginRight: '4px' }} /> {recommendedUnits} Units
              </span>
            </div>

            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span style={{ fontSize: '12px', color: 'var(--text-muted)' }}>Deployment Priority:</span>
              <span className={`stat-status-pill badge-${priority.toLowerCase()}`}>{priority}</span>
            </div>

            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span style={{ fontSize: '12px', color: 'var(--text-muted)' }}>Estimated Duration:</span>
              <select 
                value={duration} 
                onChange={(e) => setDuration(e.target.value)}
                style={{ background: 'var(--bg-input)', border: '1px solid var(--border-color)', color: '#fff', padding: '4px 8px', borderRadius: '4px', fontSize: '12px' }}
              >
                <option value="1 Hour">1 Hour</option>
                <option value="2 Hours">2 Hours</option>
                <option value="3 Hours">3 Hours</option>
                <option value="4 Hours">4 Hours</option>
                <option value="6 Hours">6 Hours</option>
              </select>
            </div>
          </div>

          {/* Selected Units Summary */}
          <div style={{ fontSize: '12px', fontWeight: '600', color: 'var(--text-secondary)', textTransform: 'uppercase', letterSpacing: '0.5px' }}>
            Selected Units: {selectedUnits.length} / {recommendedUnits}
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

          <div style={{ fontSize: '12px', color: 'var(--text-secondary)', lineHeight: '1.4' }}>
            Dispatch notification will be transmitted to selected unit commanders in real-time.
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px', marginTop: '8px' }}>
            <button className="btn-primary" onClick={onConfirm} style={{ background: 'linear-gradient(135deg, var(--risk-low), #059669)' }}>
              <FiCheckCircle style={{ marginRight: '6px' }} /> Confirm Deployment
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

export default AcceptDeploymentModal;

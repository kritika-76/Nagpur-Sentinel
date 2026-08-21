import React from 'react';
import { FiShield, FiPhone, FiUser, FiClock } from 'react-icons/fi';

const PoliceUnitCard = ({ unit }) => {
  const { code, officerInCharge, contact, assignedLocation, status, type, personnelCount, deployedSince, vehicleNumber } = unit;

  return (
    <div style={{ background: 'var(--bg-dark)', border: '1px solid var(--border-color)', borderRadius: 'var(--radius-md)', padding: '14px', display: 'flex', flexDirection: 'column', gap: '8px' }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <span style={{ fontWeight: '800', fontSize: '14px', color: 'var(--text-primary)' }}>{code}</span>
        <span className={`unit-status-pill ${status}`}>{status}</span>
      </div>

      <div style={{ fontSize: '12px', color: 'var(--text-secondary)' }}>
        <div><FiUser style={{ marginRight: '4px', color: 'var(--text-muted)' }} /> <strong>In-Charge:</strong> {officerInCharge}</div>
        <div><FiShield style={{ marginRight: '4px', color: 'var(--text-muted)' }} /> <strong>Location:</strong> {assignedLocation}</div>
        <div><FiClock style={{ marginRight: '4px', color: 'var(--text-muted)' }} /> <strong>Deployed Since:</strong> {deployedSince}</div>
      </div>

      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '11px', color: 'var(--text-muted)', borderTop: '1px solid var(--border-subtle)', paddingTop: '6px', marginTop: '4px' }}>
        <span>{type} ({personnelCount} Officers)</span>
        <span style={{ fontFamily: 'var(--font-mono)' }}>{vehicleNumber}</span>
      </div>
    </div>
  );
};

export default PoliceUnitCard;

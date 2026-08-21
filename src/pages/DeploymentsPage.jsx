import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import DeploymentCard from '../components/Deployment/DeploymentCard';
import PoliceUnitCard from '../components/Deployment/PoliceUnitCard';
import ScheduleDeploymentModal from '../components/Deployment/ScheduleDeploymentModal';
import ScheduledDeploymentCard from '../components/Deployment/ScheduledDeploymentCard';
import { FiShield, FiAlertTriangle, FiUsers, FiCheckCircle, FiClock, FiCheck, FiPlus } from 'react-icons/fi';
import '../styles/deployments.css';
import '../styles/scheduled-deployments.css';

const DeploymentsPage = () => {
  const { deployments, policeUnits, scheduledDeployments, recommendedDeploymentsCount, availableUnitsCount, activeUnitsCount, handleDeleteScheduledDeployment } = useApp();
  const [activeTab, setActiveTab] = useState('RECOMMENDED'); // RECOMMENDED, ALL, UNITS, SCHEDULED
  const [showScheduleModal, setShowScheduleModal] = useState(false);

  const filteredDeployments = deployments.filter((d) => {
    if (activeTab === 'RECOMMENDED') return d.status === 'RECOMMENDED';
    if (activeTab === 'DEPLOYED') return d.status === 'DEPLOYED';
    if (activeTab === 'SCHEDULED') return false; // Scheduled deployments handled separately
    return true;
  });

  return (
    <div className="deployments-page">
      <div className="dashboard-header">
        <div className="dashboard-title-group">
          <h1>
            <FiShield style={{ color: 'var(--primary-cyan)' }} />
            Police Deployment Decision Center
          </h1>
          <p className="dashboard-subtitle">
            AI recommendation engine for optimal traffic personnel deployment and active unit monitoring
          </p>
        </div>

        <div style={{ display: 'flex', gap: '8px' }}>
          <button
            className={`filter-pill ${activeTab === 'RECOMMENDED' ? 'active' : ''}`}
            onClick={() => setActiveTab('RECOMMENDED')}
          >
            Recommended ({recommendedDeploymentsCount})
          </button>
          <button
            className={`filter-pill ${activeTab === 'DEPLOYED' ? 'active' : ''}`}
            onClick={() => setActiveTab('DEPLOYED')}
          >
            Deployed Units
          </button>
          <button
            className={`filter-pill ${activeTab === 'SCHEDULED' ? 'active' : ''}`}
            onClick={() => setActiveTab('SCHEDULED')}
          >
            Scheduled ({scheduledDeployments.length})
          </button>
          <button
            className={`filter-pill ${activeTab === 'ALL' ? 'active' : ''}`}
            onClick={() => setActiveTab('ALL')}
          >
            All Logs ({deployments.length})
          </button>
          <button
            className="schedule-btn"
            onClick={() => setShowScheduleModal(true)}
            title="Schedule a new deployment"
          >
            <FiPlus /> Schedule
          </button>
        </div>
      </div>

      {/* Deployment Summary Bar */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '16px' }}>
        <div className="stat-card">
          <div className="stat-info">
            <span className="stat-label">Pending AI Recommendations</span>
            <span className="stat-value">{recommendedDeploymentsCount}</span>
          </div>
          <div className="stat-icon-wrapper">
            <FiAlertTriangle />
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-info">
            <span className="stat-label">Available Police Units</span>
            <span className="stat-value" style={{ color: 'var(--primary-cyan)' }}>{availableUnitsCount}</span>
          </div>
          <div className="stat-icon-wrapper">
            <FiUsers />
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-info">
            <span className="stat-label">Currently Deployed Units</span>
            <span className="stat-value" style={{ color: 'var(--risk-low)' }}>{activeUnitsCount}</span>
          </div>
          <div className="stat-icon-wrapper">
            <FiCheckCircle />
          </div>
        </div>
      </div>

      {/* Recommended Deployments Cards Grid */}
      <div>
        <h2 style={{ fontSize: '17px', fontWeight: '800', color: 'var(--text-primary)', marginBottom: '16px' }}>
          {activeTab === 'RECOMMENDED' ? 'AI Recommended Police Assignments' : 
           activeTab === 'SCHEDULED' ? 'Scheduled Personnel Deployments' :
           'Deployment History & Status'}
        </h2>

        <div className={activeTab === 'SCHEDULED' ? 'scheduled-deployments-grid' : 'deployments-grid'}>
          {activeTab === 'SCHEDULED' ? (
            scheduledDeployments.length > 0 ? (
              scheduledDeployments.map((sch) => (
                <ScheduledDeploymentCard
                  key={sch.id}
                  deployment={sch}
                  onEdit={() => setShowScheduleModal(true)}
                  onDelete={() => handleDeleteScheduledDeployment(sch.id)}
                />
              ))
            ) : (
              <div style={{ gridColumn: '1 / -1', background: 'var(--bg-card)', padding: '30px', borderRadius: 'var(--radius-lg)', textAlign: 'center', color: 'var(--text-muted)' }}>
                <p>No scheduled deployments yet. Click "Schedule" to create one.</p>
              </div>
            )
          ) : (
            <>
              {filteredDeployments.map((dep) => (
                <DeploymentCard key={dep.id} deployment={dep} />
              ))}
              {filteredDeployments.length === 0 && (
                <div style={{ gridColumn: '1 / -1', background: 'var(--bg-card)', padding: '30px', borderRadius: 'var(--radius-lg)', textAlign: 'center', color: 'var(--text-muted)' }}>
                  No deployments found for the selected view.
                </div>
              )}
            </>
          )}
        </div>
      </div>

      {/* Active Police Units Table / Roster */}
      <div className="units-table-card">
        <div className="table-header-title">
          <span>Active Nagpur Police Squads & Patrol Roster</span>
          <span style={{ fontSize: '12px', color: 'var(--text-muted)' }}>
            Real-time status updates from Central Control Room
          </span>
        </div>

        <div className="custom-table-container">
          <table className="custom-table">
            <thead>
              <tr>
                <th>Unit Code</th>
                <th>Officer In-Charge</th>
                <th>Assigned Location</th>
                <th>Status</th>
                <th>Squad Type</th>
                <th>Duration</th>
                <th>Vehicle No.</th>
              </tr>
            </thead>
            <tbody>
              {policeUnits.map((unit) => (
                <tr key={unit.id}>
                  <td><strong style={{ color: 'var(--text-primary)', fontFamily: 'var(--font-mono)' }}>{unit.code}</strong></td>
                  <td>{unit.officerInCharge}</td>
                  <td>{unit.assignedLocation}</td>
                  <td>
                    <span className={`unit-status-pill ${unit.status}`}>
                      {unit.status}
                    </span>
                  </td>
                  <td>{unit.type} ({unit.personnelCount} Personnel)</td>
                  <td>{unit.deployedSince}</td>
                  <td style={{ fontFamily: 'var(--font-mono)', fontSize: '12px' }}>{unit.vehicleNumber}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {showScheduleModal && (
        <ScheduleDeploymentModal onClose={() => setShowScheduleModal(false)} />
      )}
    </div>
  );
};

export default DeploymentsPage;

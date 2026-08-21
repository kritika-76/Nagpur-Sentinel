import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import StatCard from '../components/Common/StatCard';
import RiskHeatmap from '../components/Map/RiskHeatmap';
import MapInfoPanel from '../components/Map/MapInfoPanel';
import DeploymentCard from '../components/Deployment/DeploymentCard';

import { 
  FiAlertCircle, 
  FiMapPin, 
  FiBell, 
  FiShield, 
  FiActivity,
  FiFilter,
  FiLayers
} from 'react-icons/fi';

import '../styles/dashboard.css';
import '../styles/map.css';

const DashboardPage = () => {
  const {
    overallRiskScore,
    highRiskCount,
    activeAlertsCount,
    availableUnitsCount,
    recommendedDeploymentsCount,
    selectedLocation,
    deployments,
    locations
  } = useApp();

  const [mapFilter, setMapFilter] = useState('ALL');

  // Filter recommended deployments for quick action sidebar
  const pendingDeployments = deployments.filter((d) => d.status === 'RECOMMENDED').slice(0, 3);

  return (
    <div className="dashboard-page">
      {/* Dashboard Top Title Banner */}
      <div className="dashboard-header">
        <div className="dashboard-title-group">
          <h1>
            <FiShield style={{ color: 'var(--primary-cyan)' }} />
            Nagpur Traffic Risk Command Center
          </h1>
          <p className="dashboard-subtitle">
            AI-powered traffic risk monitoring and police deployment decision support system
          </p>
        </div>
      </div>

      {/* 5 Summary Stat Cards */}
      <div className="stat-cards-grid">
        <StatCard
          label="Overall Risk"
          value={`${overallRiskScore} / 100`}
          subStatus={overallRiskScore > 75 ? 'CRITICAL' : 'HIGH'}
          icon={FiAlertCircle}
          cardClass="risk-overall"
        />

        <StatCard
          label="High-Risk Zones"
          value={highRiskCount}
          subStatus="ACTION REQ"
          icon={FiMapPin}
          cardClass="risk-zones"
        />

        <StatCard
          label="Active Alerts"
          value={activeAlertsCount}
          subStatus="LIVE"
          icon={FiBell}
          cardClass="active-alerts"
        />

        <StatCard
          label="Police Units Available"
          value={availableUnitsCount}
          subStatus="READY"
          icon={FiShield}
          cardClass="police-avail"
        />

        <StatCard
          label="Recommended Deployments"
          value={recommendedDeploymentsCount}
          subStatus="PENDING"
          icon={FiActivity}
          cardClass="recommended-dep"
        />
      </div>

      {/* Main Map & Info Panel Grid */}
      <div className="map-dashboard-grid">
        <div className="map-container-card">
          <div className="map-header-bar">
            <div className="map-header-title">
              <FiLayers style={{ color: 'var(--primary-blue)' }} />
              Nagpur Live Traffic Risk Heatmap
            </div>

            <div className="map-legend">
              <div className="legend-item">
                <span className="legend-dot critical"></span> Critical (&gt;80)
              </div>
              <div className="legend-item">
                <span className="legend-dot high"></span> High (70-79)
              </div>
              <div className="legend-item">
                <span className="legend-dot medium"></span> Medium (50-69)
              </div>
              <div className="legend-item">
                <span className="legend-dot low"></span> Low (&lt;50)
              </div>

              <select 
                value={mapFilter} 
                onChange={(e) => setMapFilter(e.target.value)}
                style={{ background: 'var(--bg-input)', border: '1px solid var(--border-color)', color: '#fff', padding: '4px 8px', borderRadius: '4px', fontSize: '11px' }}
              >
                <option value="ALL">All Risk Zones ({locations.length})</option>
                <option value="CRITICAL">Critical Risk Only</option>
                <option value="HIGH">High Risk Only</option>
                <option value="MEDIUM">Medium Risk Only</option>
                <option value="LOW">Low Risk Only</option>
              </select>
            </div>
          </div>

          <RiskHeatmap filterLevel={mapFilter} />
        </div>

        {/* Selected Location Info Panel Drawer */}
        <div className="quick-action-panel">
          <MapInfoPanel location={selectedLocation} />
        </div>
      </div>

      {/* Active High-Priority Deployments Banner on Dashboard */}
      <div className="quick-card">
        <div className="quick-card-title">
          <span>Priority Police Deployment Recommendations</span>
          <span style={{ fontSize: '12px', color: 'var(--primary-cyan)', fontWeight: '600' }}>
            {recommendedDeploymentsCount} Action Items Pending
          </span>
        </div>

        <div className="deployments-grid" style={{ gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))' }}>
          {pendingDeployments.map((dep) => (
            <DeploymentCard key={dep.id} deployment={dep} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default DashboardPage;

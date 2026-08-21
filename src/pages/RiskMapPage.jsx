import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import RiskHeatmap from '../components/Map/RiskHeatmap';
import MapInfoPanel from '../components/Map/MapInfoPanel';
import { FiLayers, FiFilter, FiMapPin } from 'react-icons/fi';
import '../styles/dashboard.css';
import '../styles/map.css';

const RiskMapPage = () => {
  const { locations, selectedLocation, handleSelectLocation } = useApp();
  const [filterLevel, setFilterLevel] = useState('ALL');

  return (
    <div className="dashboard-page" style={{ height: 'calc(100vh - 110px)' }}>
      <div className="dashboard-header" style={{ marginBottom: '12px' }}>
        <div className="dashboard-title-group">
          <h1>
            <FiLayers style={{ color: 'var(--primary-cyan)' }} />
            Nagpur City Geographic Traffic Risk Map
          </h1>
          <p className="dashboard-subtitle">
            GIS spatial analysis of accident hotspots, congestion corridors, and traffic violation points
          </p>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <FiFilter style={{ color: 'var(--text-muted)' }} />
          <span style={{ fontSize: '12px', color: 'var(--text-muted)' }}>Filter Severity:</span>
          {['ALL', 'CRITICAL', 'HIGH', 'MEDIUM', 'LOW'].map((lvl) => (
            <button
              key={lvl}
              className={`filter-pill ${filterLevel === lvl ? 'active' : ''}`}
              onClick={() => setFilterLevel(lvl)}
            >
              {lvl}
            </button>
          ))}
        </div>
      </div>

      <div className="map-dashboard-grid" style={{ flex: 1, minHeight: '520px' }}>
        <div className="map-container-card" style={{ flex: 1 }}>
          <RiskHeatmap filterLevel={filterLevel} />
        </div>

        <div className="quick-action-panel">
          <MapInfoPanel location={selectedLocation} />
        </div>
      </div>
    </div>
  );
};

export default RiskMapPage;

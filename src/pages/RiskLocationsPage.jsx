import React, { useState, useMemo } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import RiskBadge from '../components/Common/RiskBadge';
import { FiSearch, FiFilter, FiMapPin, FiExternalLink, FiShield } from 'react-icons/fi';
import '../styles/locations.css';
import '../styles/deployments.css';

const RiskLocationsPage = () => {
  const { locations, handleSelectLocation } = useApp();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();

  const initialSearch = searchParams.get('search') || '';
  const [searchTerm, setSearchTerm] = useState(initialSearch);
  const [levelFilter, setLevelFilter] = useState('ALL');
  const [sortBy, setSortBy] = useState('SCORE_DESC');

  const filteredLocations = useMemo(() => {
    return locations
      .filter((loc) => {
        const matchesSearch = loc.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                              loc.area.toLowerCase().includes(searchTerm.toLowerCase());
        const matchesLevel = levelFilter === 'ALL' || loc.riskLevel === levelFilter;
        return matchesSearch && matchesLevel;
      })
      .sort((a, b) => {
        if (sortBy === 'SCORE_DESC') return b.riskScore - a.riskScore;
        if (sortBy === 'SCORE_ASC') return a.riskScore - b.riskScore;
        if (sortBy === 'CONGESTION') return b.congestionRisk - a.congestionRisk;
        if (sortBy === 'VIOLATION') return b.violationRisk - a.violationRisk;
        return 0;
      });
  }, [locations, searchTerm, levelFilter, sortBy]);

  const handleInspect = (loc) => {
    handleSelectLocation(loc);
    navigate(`/risk-locations/${loc.id}`);
  };

  return (
    <div className="locations-page">
      <div className="dashboard-header">
        <div className="dashboard-title-group">
          <h1>
            <FiMapPin style={{ color: 'var(--primary-cyan)' }} />
            Nagpur High-Risk Traffic Locations Registry
          </h1>
          <p className="dashboard-subtitle">
            Search, filter, and inspect detailed risk scores for all monitored traffic junctions across Nagpur
          </p>
        </div>
      </div>

      {/* Toolbar & Filters */}
      <div className="table-toolbar">
        <div className="search-input-group">
          <FiSearch className="search-icon-inside" />
          <input
            type="text"
            placeholder="Search location by name or zone (e.g. Sitabuldi, Wardha Rd)..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '12px', flexWrap: 'wrap' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
            <FiFilter style={{ color: 'var(--text-muted)' }} />
            <span style={{ fontSize: '12px', color: 'var(--text-muted)' }}>Risk Level:</span>
            <select
              className="filter-select"
              value={levelFilter}
              onChange={(e) => setLevelFilter(e.target.value)}
            >
              <option value="ALL">All Risk Levels ({locations.length})</option>
              <option value="CRITICAL">Critical Risk</option>
              <option value="HIGH">High Risk</option>
              <option value="MEDIUM">Medium Risk</option>
              <option value="LOW">Low Risk</option>
            </select>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
            <span style={{ fontSize: '12px', color: 'var(--text-muted)' }}>Sort By:</span>
            <select
              className="filter-select"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
            >
              <option value="SCORE_DESC">Highest Risk Score</option>
              <option value="SCORE_ASC">Lowest Risk Score</option>
              <option value="CONGESTION">Highest Congestion %</option>
              <option value="VIOLATION">Highest Violation %</option>
            </select>
          </div>
        </div>
      </div>

      {/* Locations Data Table */}
      <div className="locations-table-card">
        <div className="custom-table-container">
          <table className="custom-table">
            <thead>
              <tr>
                <th>Location & Zone</th>
                <th>Risk Score</th>
                <th>Risk Level</th>
                <th>Congestion %</th>
                <th>Accident Risk %</th>
                <th>Violation Risk %</th>
                <th>Police Assigned</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredLocations.map((loc) => (
                <tr key={loc.id}>
                  <td>
                    <div style={{ fontWeight: '700', color: 'var(--text-primary)' }}>{loc.name}</div>
                    <div style={{ fontSize: '11px', color: 'var(--text-muted)' }}>{loc.area}</div>
                  </td>
                  <td>
                    <span style={{ fontFamily: 'var(--font-mono)', fontWeight: '800', fontSize: '16px', color: loc.riskScore >= 80 ? 'var(--risk-critical)' : 'var(--risk-high)' }}>
                      {loc.riskScore}
                    </span>
                    <span style={{ fontSize: '11px', color: 'var(--text-muted)' }}>/100</span>
                  </td>
                  <td>
                    <RiskBadge level={loc.riskLevel} />
                  </td>
                  <td>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                      <span>{loc.congestionRisk}%</span>
                      <div className="bar-track" style={{ width: '60px' }}>
                        <div className="bar-fill" style={{ width: `${loc.congestionRisk}%`, background: 'var(--risk-high)' }}></div>
                      </div>
                    </div>
                  </td>
                  <td>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                      <span>{loc.accidentRisk}%</span>
                      <div className="bar-track" style={{ width: '60px' }}>
                        <div className="bar-fill" style={{ width: `${loc.accidentRisk}%`, background: 'var(--risk-critical)' }}></div>
                      </div>
                    </div>
                  </td>
                  <td>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                      <span>{loc.violationRisk}%</span>
                      <div className="bar-track" style={{ width: '60px' }}>
                        <div className="bar-fill" style={{ width: `${loc.violationRisk}%`, background: 'var(--risk-medium)' }}></div>
                      </div>
                    </div>
                  </td>
                  <td>
                    <span style={{ fontWeight: '700', color: loc.policeAssigned > 0 ? 'var(--risk-low)' : 'var(--risk-medium)' }}>
                      {loc.policeAssigned} Units
                    </span>
                  </td>
                  <td>
                    <div style={{ display: 'flex', gap: '8px' }}>
                      <button className="btn-outline" onClick={() => handleInspect(loc)} style={{ padding: '5px 10px', fontSize: '12px' }}>
                        <FiExternalLink style={{ marginRight: '4px' }} /> View Details
                      </button>
                      <button className="btn-primary" onClick={() => navigate('/deployments')} style={{ padding: '5px 10px', fontSize: '12px' }}>
                        <FiShield style={{ marginRight: '4px' }} /> Deploy
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
              {filteredLocations.length === 0 && (
                <tr>
                  <td colSpan="8" style={{ textAlign: 'center', padding: '30px', color: 'var(--text-muted)' }}>
                    No traffic locations match your search criteria.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default RiskLocationsPage;

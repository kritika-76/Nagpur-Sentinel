import React, { useState, useMemo } from 'react';
import { useApp } from '../context/AppContext';
import RedeployPersonnelModal from '../components/Deployment/RedeployPersonnelModal';
import UndeployPersonnelModal from '../components/Deployment/UndeployPersonnelModal';
import { 
  FiSearch, 
  FiFilter, 
  FiPhone, 
  FiMapPin, 
  FiClock, 
  FiTruck,
  FiUsers,
  FiChevronDown
} from 'react-icons/fi';
import '../styles/police-records.css';

const PoliceRecordsPage = () => {
  const { policeUnits } = useApp();
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('ALL');
  const [typeFilter, setTypeFilter] = useState('ALL');
  const [expandedId, setExpandedId] = useState(null);
  const [redeployUnit, setRedeployUnit] = useState(null);
  const [undeployUnit, setUndeployUnit] = useState(null);

  const filteredRecords = useMemo(() => {
    return policeUnits.filter(record => {
      const matchSearch = 
        record.code.toLowerCase().includes(searchTerm.toLowerCase()) ||
        record.officerInCharge.toLowerCase().includes(searchTerm.toLowerCase()) ||
        record.assignedLocation.toLowerCase().includes(searchTerm.toLowerCase()) ||
        record.vehicleNumber.toLowerCase().includes(searchTerm.toLowerCase());
      
      const matchStatus = statusFilter === 'ALL' || record.status === statusFilter;
      const matchType = typeFilter === 'ALL' || record.type === typeFilter;
      
      return matchSearch && matchStatus && matchType;
    });
  }, [searchTerm, statusFilter, typeFilter, policeUnits]);

  const uniqueStatuses = ['ALL', ...new Set(policeUnits.map(u => u.status))];
  const uniqueTypes = ['ALL', ...new Set(policeUnits.map(u => u.type))];

  const getStatusClass = (status) => {
    switch (status) {
      case 'Active':
        return 'status-active';
      case 'Available':
        return 'status-available';
      case 'Responding':
        return 'status-responding';
      case 'Offline':
        return 'status-offline';
      default:
        return 'status-default';
    }
  };

  return (
    <div className="police-records-page">
      {/* Header Section */}
      <div className="police-records-header">
        <div className="header-content">
          <h1>
            <FiUsers style={{ color: 'var(--primary-cyan)' }} />
            Police Officer Records
          </h1>
          <p className="header-subtitle">
            Search and manage police unit records and officer information
          </p>
        </div>
        <div className="records-summary">
          <div className="summary-item">
            <span className="summary-label">Total Units</span>
            <span className="summary-value">{policeUnits.length}</span>
          </div>
          <div className="summary-item">
            <span className="summary-label">Active Units</span>
            <span className="summary-value" style={{ color: '#00d084' }}>
              {policeUnits.filter(u => u.status === 'Active').length}
            </span>
          </div>
          <div className="summary-item">
            <span className="summary-label">Available</span>
            <span className="summary-value" style={{ color: '#00a8e8' }}>
              {policeUnits.filter(u => u.status === 'Available').length}
            </span>
          </div>
        </div>
      </div>

      {/* Search and Filter Section */}
      <div className="records-controls">
        <div className="search-box">
          <FiSearch className="search-icon" />
          <input
            type="text"
            placeholder="Search by unit code, officer name, location, or vehicle number..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="search-input"
          />
        </div>

        <div className="filters-group">
          <div className="filter-dropdown">
            <FiFilter style={{ fontSize: '16px' }} />
            <select 
              value={statusFilter} 
              onChange={(e) => setStatusFilter(e.target.value)}
              className="filter-select"
            >
              <option value="ALL">All Status</option>
              {uniqueStatuses.filter(s => s !== 'ALL').map(status => (
                <option key={status} value={status}>{status}</option>
              ))}
            </select>
          </div>

          <div className="filter-dropdown">
            <FiTruck style={{ fontSize: '16px' }} />
            <select 
              value={typeFilter} 
              onChange={(e) => setTypeFilter(e.target.value)}
              className="filter-select"
            >
              <option value="ALL">All Types</option>
              {uniqueTypes.filter(t => t !== 'ALL').map(type => (
                <option key={type} value={type}>{type}</option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Results Info */}
      <div className="results-info">
        <span>Showing {filteredRecords.length} of {policeUnits.length} records</span>
      </div>

      {/* Records List */}
      <div className="records-list">
        {filteredRecords.length > 0 ? (
          filteredRecords.map(record => (
            <div 
              key={record.id} 
              className={`record-card ${expandedId === record.id ? 'expanded' : ''}`}
            >
              <div 
                className="record-header"
                onClick={() => setExpandedId(expandedId === record.id ? null : record.id)}
              >
                <div className="record-title">
                  <h3>{record.code}</h3>
                  <span className={`status-badge ${getStatusClass(record.status)}`}>
                    {record.status}
                  </span>
                </div>
                <div className="record-type">
                  <span className="type-label">{record.type}</span>
                </div>
                <button className="expand-btn">
                  <FiChevronDown className={expandedId === record.id ? 'rotated' : ''} />
                </button>
              </div>

              {expandedId === record.id && (
                <div className="record-details">
                  <div className="details-grid">
                    <div className="detail-item">
                      <label>Officer in Charge</label>
                      <p>{record.officerInCharge}</p>
                    </div>

                    <div className="detail-item">
                      <label>Contact</label>
                      <div className="detail-value-with-icon">
                        <FiPhone className="detail-icon" />
                        <p>{record.contact}</p>
                      </div>
                    </div>

                    <div className="detail-item">
                      <label>Assigned Location</label>
                      <div className="detail-value-with-icon">
                        <FiMapPin className="detail-icon" />
                        <p>{record.assignedLocation}</p>
                      </div>
                    </div>

                    <div className="detail-item">
                      <label>Vehicle Number</label>
                      <p className="vehicle-number">{record.vehicleNumber}</p>
                    </div>

                    <div className="detail-item">
                      <label>Personnel Count</label>
                      <div className="detail-value-with-icon">
                        <FiUsers className="detail-icon" />
                        <p>{record.personnelCount} officers</p>
                      </div>
                    </div>

                    <div className="detail-item">
                      <label>Deployed Since</label>
                      <div className="detail-value-with-icon">
                        <FiClock className="detail-icon" />
                        <p>{record.deployedSince}</p>
                      </div>
                    </div>
                  </div>

                  <div className="record-actions">
                    <button className="action-btn primary">Contact Officer</button>
                    <button className="action-btn secondary">View Deployment</button>
                    {record.status === 'Active' && (
                      <>
                        <button 
                          className="action-btn secondary"
                          onClick={() => setRedeployUnit(record)}
                        >
                          Redeploy
                        </button>
                        <button 
                          className="action-btn secondary danger-text"
                          onClick={() => setUndeployUnit(record)}
                        >
                          Undeploy
                        </button>
                      </>
                    )}
                    <button className="action-btn secondary">Full Record</button>
                  </div>
                </div>
              )}
            </div>
          ))
        ) : (
          <div className="no-results">
            <p>No police records found matching your search criteria.</p>
          </div>
        )}
      </div>

      {redeployUnit && (
        <RedeployPersonnelModal
          unit={redeployUnit}
          onClose={() => setRedeployUnit(null)}
        />
      )}

      {undeployUnit && (
        <UndeployPersonnelModal
          unit={undeployUnit}
          onClose={() => setUndeployUnit(null)}
        />
      )}
    </div>
  );
};

export default PoliceRecordsPage;

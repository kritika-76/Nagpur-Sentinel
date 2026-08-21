import React from 'react';
import { useApp } from '../../context/AppContext';
import { useNavigate } from 'react-router-dom';
import { 
  FiShield, 
  FiBell, 
  FiSearch, 
  FiUser, 
  FiActivity, 
  FiCheckCircle 
} from 'react-icons/fi';
// comment
const Navbar = () => {
  const { user, activeAlertsCount, recommendedDeploymentsCount } = useApp();
  const navigate = useNavigate();

  return (
    <header className="navbar">
      <div className="navbar-brand">
        <div className="brand-logo">
          <FiShield />
        </div>
        <div className="brand-title">
          NAGPUR <span>SENTINEL</span>
        </div>
        <div className="system-status">
          <div className="status-dot"></div>
          System Operational
        </div>
        <div className="demo-badge">
          <div className="demo-dot"></div>
          Prototype Data
        </div>
      </div>

      <div className="navbar-actions">
        <div className="nav-search">
          <FiSearch className="nav-search-icon" />
          <input 
            type="text" 
            placeholder="Search Nagpur locations, police units..." 
            onKeyDown={(e) => {
              if (e.key === 'Enter' && e.target.value) {
                navigate(`/risk-locations?search=${encodeURIComponent(e.target.value)}`);
              }
            }}
          />
        </div>

        <button 
          className="icon-btn" 
          title="System Alerts" 
          onClick={() => navigate('/alerts')}
        >
          <FiBell />
          {activeAlertsCount > 0 && (
            <span className="badge-counter">{activeAlertsCount}</span>
          )}
        </button>

        <button 
          className="icon-btn" 
          title="Police Deployments" 
          onClick={() => navigate('/deployments')}
        >
          <FiActivity />
          {recommendedDeploymentsCount > 0 && (
            <span className="badge-counter">{recommendedDeploymentsCount}</span>
          )}
        </button>

        <div className="user-profile-badge" onClick={() => navigate('/settings')}>
          <div className="avatar">
            {user?.name ? user.name.split(' ').map(n => n[0]).join('').slice(0, 2) : 'TC'}
          </div>
          <div className="user-info">
            <span className="user-name">{user?.name || 'Traffic Control Officer'}</span>
            <span className="user-role">{user?.role || 'Administrator'}</span>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Navbar;

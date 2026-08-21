import React from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { useApp } from '../../context/AppContext';
import { 
  FiGrid, 
  FiMapPin, 
  FiLayers, 
  FiShield, 
  FiBell, 
  FiBarChart2, 
  FiSettings, 
  FiLogOut,
  FiUser,
  FiUsers
} from 'react-icons/fi';

const Sidebar = () => {
  const { user, logoutUser, activeAlertsCount, recommendedDeploymentsCount } = useApp();
  const navigate = useNavigate();

  const handleLogout = () => {
    logoutUser();
    navigate('/login');
  };

  return (
    <aside className="sidebar">
      <div>
        <div className="sidebar-label">COMMAND ROOM MENU</div>
        <ul className="sidebar-menu">
          <li>
            <NavLink to="/dashboard" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>
              <FiGrid className="nav-icon" />
              <span>Dashboard</span>
            </NavLink>
          </li>
          <li>
            <NavLink to="/risk-map" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>
              <FiLayers className="nav-icon" />
              <span>Risk Heatmap</span>
            </NavLink>
          </li>
          <li>
            <NavLink to="/risk-locations" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>
              <FiMapPin className="nav-icon" />
              <span>Risk Locations</span>
            </NavLink>
          </li>
          <li>
            <NavLink to="/deployments" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>
              <FiShield className="nav-icon" />
              <span>Police Deployment</span>
              {recommendedDeploymentsCount > 0 && (
                <span className="badge-counter" style={{ position: 'relative', top: '0', right: '0', marginLeft: 'auto' }}>
                  {recommendedDeploymentsCount}
                </span>
              )}
            </NavLink>
          </li>
          <li>
            <NavLink to="/police-records" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>
              <FiUsers className="nav-icon" />
              <span>Police Records</span>
            </NavLink>
          </li>
          <li>
            <NavLink to="/alerts" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>
              <FiBell className="nav-icon" />
              <span>Alerts</span>
              {activeAlertsCount > 0 && (
                <span className="badge-counter" style={{ position: 'relative', top: '0', right: '0', marginLeft: 'auto' }}>
                  {activeAlertsCount}
                </span>
              )}
            </NavLink>
          </li>
          <li>
            <NavLink to="/analytics" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>
              <FiBarChart2 className="nav-icon" />
              <span>Analytics</span>
            </NavLink>
          </li>
          <li>
            <NavLink to="/settings" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>
              <FiSettings className="nav-icon" />
              <span>Settings</span>
            </NavLink>
          </li>
        </ul>
      </div>

      <div className="sidebar-bottom">
        <div className="sidebar-user-card">
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <FiUser style={{ color: 'var(--primary-cyan)', fontSize: '18px' }} />
            <div className="sidebar-user-details">
              <span className="sidebar-user-name">{user?.name || 'Officer Sharma'}</span>
              <span className="sidebar-user-role">{user?.title || 'Control Room Officer'}</span>
            </div>
          </div>
        </div>

        <button className="logout-btn" onClick={handleLogout}>
          <FiLogOut />
          <span>Logout</span>
        </button>
      </div>
    </aside>
  );
};

export default Sidebar;

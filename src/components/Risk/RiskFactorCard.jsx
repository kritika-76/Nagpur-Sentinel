import React from 'react';
import { 
  FiClock, 
  FiSun, 
  FiTruck, 
  FiAlertTriangle, 
  FiCalendar, 
  FiActivity, 
  FiShield, 
  FiMapPin 
} from 'react-icons/fi';

const iconMap = {
  timeOfDay: FiClock,
  weatherCondition: FiSun,
  roadCondition: FiTruck,
  specialEvents: FiCalendar,
  trafficDensity: FiActivity,
  accidentHistory: FiAlertTriangle,
  trafficViolations: FiShield,
  locationZone: FiMapPin,
};

const RiskFactorCard = ({ label, value, type }) => {
  const IconComponent = iconMap[type] || FiActivity;

  return (
    <div className="factor-card">
      <div className="factor-icon">
        <IconComponent />
      </div>
      <div className="factor-details">
        <span className="factor-label">{label}</span>
        <span className="factor-val-text">{value}</span>
      </div>
    </div>
  );
};

export default RiskFactorCard;

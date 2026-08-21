import React, { createContext, useContext, useState, useEffect } from 'react';
import { initialRiskLocations } from '../data/riskLocations';
import { initialDeployments } from '../data/deployments';
import { initialPoliceUnits } from '../data/policeUnits';
import { initialAlerts } from '../data/alerts';

const AppContext = createContext();

export const AppProvider = ({ children }) => {
  // Demo authenticated user
  const [user, setUser] = useState({
    name: 'Officer R. S. Sharma',
    title: 'Traffic Control Officer',
    role: 'Administrator',
    badgeNumber: 'NGP-TP-042',
    station: 'Nagpur Central Command',
    isAuthenticated: true,
  });

  const [locations, setLocations] = useState(initialRiskLocations);
  const [deployments, setDeployments] = useState(initialDeployments);
  const [policeUnits, setPoliceUnits] = useState(initialPoliceUnits);
  const [alerts, setAlerts] = useState(initialAlerts);
  const [scheduledDeployments, setScheduledDeployments] = useState([]);
  const [selectedLocation, setSelectedLocation] = useState(initialRiskLocations[0]);
  const [toastNotification, setToastNotification] = useState(null);

  // Computed Summary Stats
  const overallRiskScore = Math.round(
    locations.reduce((acc, loc) => acc + loc.riskScore, 0) / (locations.length || 1)
  );

  const highRiskCount = locations.filter(
    (loc) => loc.riskLevel === 'CRITICAL' || loc.riskLevel === 'HIGH'
  ).length;

  const activeAlertsCount = alerts.filter((alt) => alt.status === 'ACTIVE').length;

  const availableUnitsCount = policeUnits.filter(
    (u) => u.status === 'Available'
  ).length;

  const activeUnitsCount = policeUnits.filter(
    (u) => u.status === 'Active' || u.status === 'Responding'
  ).length;

  const recommendedDeploymentsCount = deployments.filter(
    (dep) => dep.status === 'RECOMMENDED'
  ).length;

  // Toast Helper
  const showToast = (message, type = 'success') => {
    setToastNotification({ message, type, id: Date.now() });
    setTimeout(() => {
      setToastNotification(null);
    }, 4000);
  };

  // Demo Login / Logout
  const loginDemoUser = () => {
    setUser({
      name: 'Officer R. S. Sharma',
      title: 'Traffic Control Officer',
      role: 'Administrator',
      badgeNumber: 'NGP-TP-042',
      station: 'Nagpur Central Command',
      isAuthenticated: true,
    });
    showToast('Authenticated as Traffic Control Officer (Administrator)', 'info');
  };

  const logoutUser = () => {
    setUser((prev) => ({ ...prev, isAuthenticated: false }));
    showToast('Logged out of Command Center Session', 'info');
  };

  // Deployment Action: ACCEPT
  const handleAcceptDeployment = (deploymentId, estimatedDuration = '2 Hours', selectedUnitDetails = [], selectedOfficers = {}) => {
    const depToAccept = deployments.find((d) => d.id === deploymentId);
    if (!depToAccept) return;

    // If specific units are selected, use them; otherwise auto-assign
    const unitsToAssign = selectedUnitDetails && selectedUnitDetails.length > 0 
      ? selectedUnitDetails 
      : [];

    // Build assigned units list with officer info
    const assignedUnitsList = unitsToAssign.map(unit => {
      const officerSelected = selectedOfficers[unit.id];
      return `${unit.code} (${unit.officerInCharge})${officerSelected ? ' - Selected' : ''}`;
    });

    setDeployments((prev) =>
      prev.map((dep) =>
        dep.id === deploymentId
          ? {
              ...dep,
              status: 'DEPLOYED',
              assignedUnits: assignedUnitsList.length > 0 ? assignedUnitsList : ['Unit P-101 (Assigned)', 'Unit P-115 (Assigned)'],
              assignedUnitIds: unitsToAssign.map(u => u.id),
              timestamp: 'Just now',
              selectedOfficers,
            }
          : dep
      )
    );

    // Update location police count
    setLocations((prev) =>
      prev.map((loc) =>
        loc.id === depToAccept.locationId || loc.name === depToAccept.locationName
          ? { ...loc, policeAssigned: (loc.policeAssigned || 0) + unitsToAssign.length }
          : loc
      )
    );

    // Update police units status - only update selected units
    if (unitsToAssign.length > 0) {
      const unitIdsToUpdate = new Set(unitsToAssign.map(u => u.id));
      setPoliceUnits((prev) =>
        prev.map((unit) => {
          if (unitIdsToUpdate.has(unit.id)) {
            return {
              ...unit,
              status: 'Active',
              assignedLocation: depToAccept.locationName,
              deployedSince: 'Just now',
            };
          }
          return unit;
        })
      );
    }

    const unitInfo = unitsToAssign.length > 0 
      ? unitsToAssign.map(u => u.code).join(', ')
      : `${depToAccept.recommendedUnits} Units`;

    showToast(
      `Police deployment successfully assigned to ${depToAccept.locationName}: ${unitInfo} (${estimatedDuration} duration).`,
      'success'
    );
  };

  // Deployment Action: DECLINE
  const handleDeclineDeployment = (deploymentId, declineReason) => {
    const depToDecline = deployments.find((d) => d.id === deploymentId);
    if (!depToDecline) return;

    setDeployments((prev) =>
      prev.map((dep) =>
        dep.id === deploymentId
          ? {
              ...dep,
              status: 'DECLINED',
              declineReason: declineReason || 'Officer decision',
            }
          : dep
      )
    );

    showToast(`Deployment recommendation for ${depToDecline.locationName} declined (${declineReason}).`, 'warning');
  };

  // Resolve Alert Action
  const handleResolveAlert = (alertId) => {
    const alertItem = alerts.find((a) => a.id === alertId);
    setAlerts((prev) =>
      prev.map((alt) =>
        alt.id === alertId ? { ...alt, status: 'RESOLVED' } : alt
      )
    );
    showToast(
      `Alert "${alertItem?.title || 'System Alert'}" marked as RESOLVED by ${user.name}.`,
      'success'
    );
  };

  // Redeploy Personnel Action
  const handleRedeployPersonnel = (unitId, newLocation) => {
    const unitToRedeploy = policeUnits.find((u) => u.id === unitId);
    if (!unitToRedeploy) return;

    const oldLocation = unitToRedeploy.assignedLocation;

    // Update police unit with new location
    setPoliceUnits((prev) =>
      prev.map((unit) =>
        unit.id === unitId
          ? {
              ...unit,
              assignedLocation: newLocation,
              deployedSince: 'Just now',
            }
          : unit
      )
    );

    // Update locations - decrease count at old location
    setLocations((prev) =>
      prev.map((loc) =>
        loc.name === oldLocation
          ? { ...loc, policeAssigned: Math.max(0, (loc.policeAssigned || 0) - 1) }
          : loc.name === newLocation
          ? { ...loc, policeAssigned: (loc.policeAssigned || 0) + 1 }
          : loc
      )
    );

    showToast(
      `${unitToRedeploy.code} redeployed from ${oldLocation} to ${newLocation}.`,
      'success'
    );
  };

  // Undeploy Personnel Action
  const handleUndeployPersonnel = (unitId, reason = 'Officer decision') => {
    const unitToUndeploy = policeUnits.find((u) => u.id === unitId);
    if (!unitToUndeploy) return;

    const previousLocation = unitToUndeploy.assignedLocation;

    // Update police unit status to Available
    setPoliceUnits((prev) =>
      prev.map((unit) =>
        unit.id === unitId
          ? {
              ...unit,
              status: 'Available',
              assignedLocation: 'Base Station',
              deployedSince: '—',
            }
          : unit
      )
    );

    // Update location police count
    setLocations((prev) =>
      prev.map((loc) =>
        loc.name === previousLocation
          ? { ...loc, policeAssigned: Math.max(0, (loc.policeAssigned || 0) - 1) }
          : loc
      )
    );

    // Update deployment status if exists
    setDeployments((prev) =>
      prev.map((dep) =>
        dep.locationName === previousLocation && dep.status === 'DEPLOYED'
          ? {
              ...dep,
              status: 'COMPLETED',
              completedAt: 'Just now',
            }
          : dep
      )
    );

    showToast(
      `${unitToUndeploy.code} has been undeployed from ${previousLocation} (${reason}).`,
      'success'
    );
  };

  // Schedule Personnel Deployment
  const handleScheduleDeployment = (scheduleData) => {
    const {
      unitIds = [],
      unitDetails = [],
      locationName,
      startTime,
      endTime,
      days,
      deploymentType,
      reason,
      selectedOfficers = {},
    } = scheduleData;

    const newSchedule = {
      id: `sch-${Date.now()}`,
      unitIds,
      unitDetails,
      locationName,
      startTime,
      endTime,
      days,
      deploymentType,
      reason,
      selectedOfficers,
      createdDate: new Date().toLocaleDateString(),
      status: 'ACTIVE',
    };

    setScheduledDeployments((prev) => [...prev, newSchedule]);

    const unitInfo = unitDetails.length > 0 
      ? unitDetails.map(u => u.code).join(', ')
      : 'Units';
    const daysInfo = deploymentType === 'RECURRING' 
      ? ` on ${days.join(', ')}`
      : '';

    showToast(
      `${unitInfo} scheduled for ${locationName} from ${startTime} to ${endTime}${daysInfo}`,
      'success'
    );
  };

  // Delete Scheduled Deployment
  const handleDeleteScheduledDeployment = (scheduleId) => {
    setScheduledDeployments((prev) =>
      prev.filter(sch => sch.id !== scheduleId)
    );
    showToast('Scheduled deployment cancelled', 'success');
  };

  // Select Location for Details/Map
  const handleSelectLocation = (loc) => {
    if (typeof loc === 'string') {
      const found = locations.find((l) => l.id === loc || l.name.toLowerCase().includes(loc.toLowerCase()));
      if (found) setSelectedLocation(found);
    } else if (loc && loc.name) {
      setSelectedLocation(loc);
    }
  };

  return (
    <AppContext.Provider
      value={{
        user,
        locations,
        deployments,
        policeUnits,
        alerts,
        selectedLocation,
        toastNotification,
        scheduledDeployments,
        overallRiskScore,
        highRiskCount,
        activeAlertsCount,
        availableUnitsCount,
        activeUnitsCount,
        recommendedDeploymentsCount,
        loginDemoUser,
        logoutUser,
        handleAcceptDeployment,
        handleDeclineDeployment,
        handleResolveAlert,
        handleRedeployPersonnel,
        handleUndeployPersonnel,
        handleScheduleDeployment,
        handleDeleteScheduledDeployment,
        handleSelectLocation,
        showToast,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => useContext(AppContext);

import axios from 'axios';
import { initialRiskLocations } from '../data/riskLocations';
import { initialDeployments } from '../data/deployments';
import { initialAlerts } from '../data/alerts';
import { initialPoliceUnits } from '../data/policeUnits';

// API Base URL - Environment configurable for future Node.js backend integration
export const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
  timeout: 5000,
});

// Flag to simulate local mock mode vs real backend network calls
const USE_MOCK_FALLBACK = true;

/**
 * Fetch all Nagpur traffic risk locations
 */
export const getRiskLocations = async () => {
  if (USE_MOCK_FALLBACK) {
    return Promise.resolve({ data: initialRiskLocations });
  }
  try {
    const response = await api.get('/risk-locations');
    return response.data;
  } catch (error) {
    console.warn('API error, falling back to mock data:', error);
    return { data: initialRiskLocations };
  }
};

/**
 * Fetch detailed analysis for a specific location
 */
export const getRiskDetails = async (locationId) => {
  if (USE_MOCK_FALLBACK) {
    const location = initialRiskLocations.find((loc) => loc.id === locationId || loc.name.toLowerCase().includes(locationId.toLowerCase()));
    return Promise.resolve({ data: location || initialRiskLocations[0] });
  }
  try {
    const response = await api.get(`/risk-locations/${locationId}`);
    return response.data;
  } catch (error) {
    console.warn('API error, falling back to mock data:', error);
    const location = initialRiskLocations.find((loc) => loc.id === locationId);
    return { data: location || initialRiskLocations[0] };
  }
};

/**
 * Fetch all active alerts
 */
export const getAlerts = async () => {
  if (USE_MOCK_FALLBACK) {
    return Promise.resolve({ data: initialAlerts });
  }
  try {
    const response = await api.get('/alerts');
    return response.data;
  } catch (error) {
    console.warn('API error, falling back to mock data:', error);
    return { data: initialAlerts };
  }
};

/**
 * Fetch deployment recommendations
 */
export const getDeployments = async () => {
  if (USE_MOCK_FALLBACK) {
    return Promise.resolve({ data: initialDeployments });
  }
  try {
    const response = await api.get('/deployments');
    return response.data;
  } catch (error) {
    console.warn('API error, falling back to mock data:', error);
    return { data: initialDeployments };
  }
};

/**
 * Accept police deployment recommendation
 */
export const acceptDeployment = async (deploymentId, details = {}) => {
  if (USE_MOCK_FALLBACK) {
    return Promise.resolve({
      status: 'success',
      message: 'Police deployment successfully accepted & assigned.',
      data: { id: deploymentId, status: 'DEPLOYED', ...details },
    });
  }
  try {
    const response = await api.post(`/deployments/${deploymentId}/accept`, details);
    return response.data;
  } catch (error) {
    console.warn('API error, falling back to mock response:', error);
    return {
      status: 'success',
      message: 'Police deployment successfully accepted (mock).',
      data: { id: deploymentId, status: 'DEPLOYED', ...details },
    };
  }
};

/**
 * Decline police deployment recommendation
 */
export const declineDeployment = async (deploymentId, reason) => {
  if (USE_MOCK_FALLBACK) {
    return Promise.resolve({
      status: 'success',
      message: 'Police deployment declined.',
      data: { id: deploymentId, status: 'DECLINED', declineReason: reason },
    });
  }
  try {
    const response = await api.post(`/deployments/${deploymentId}/decline`, { reason });
    return response.data;
  } catch (error) {
    console.warn('API error, falling back to mock response:', error);
    return {
      status: 'success',
      message: 'Police deployment declined (mock).',
      data: { id: deploymentId, status: 'DECLINED', declineReason: reason },
    };
  }
};

/**
 * Fetch police units list
 */
export const getPoliceUnits = async () => {
  if (USE_MOCK_FALLBACK) {
    return Promise.resolve({ data: initialPoliceUnits });
  }
  try {
    const response = await api.get('/police-units');
    return response.data;
  } catch (error) {
    console.warn('API error, falling back to mock data:', error);
    return { data: initialPoliceUnits };
  }
};

/**
 * Resolve an alert
 */
export const resolveAlert = async (alertId) => {
  if (USE_MOCK_FALLBACK) {
    return Promise.resolve({
      status: 'success',
      message: 'Alert marked as resolved.',
      alertId,
    });
  }
  try {
    const response = await api.put(`/alerts/${alertId}/resolve`);
    return response.data;
  } catch (error) {
    console.warn('API error, falling back to mock response:', error);
    return { status: 'success', alertId };
  }
};

export default api;

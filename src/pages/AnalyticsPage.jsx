import React from 'react';
import { 
  ResponsiveContainer, 
  LineChart, 
  Line, 
  XAxis, 
  YAxis, 
  Tooltip, 
  CartesianGrid, 
  BarChart, 
  Bar, 
  PieChart, 
  Pie, 
  Cell, 
  Legend 
} from 'recharts';
import { useApp } from '../context/AppContext';
import { FiBarChart2, FiTrendingUp, FiCheckCircle, FiShield, FiXCircle } from 'react-icons/fi';
import '../styles/analytics.css';

const AnalyticsPage = () => {
  const { locations } = useApp();

  // Hourly Risk Trend Mock Data
  const trendData = [
    { time: '06:00', Sitabuldi: 45, MedicalSq: 40, WardhaRd: 50 },
    { time: '08:00', Sitabuldi: 78, MedicalSq: 72, WardhaRd: 82 },
    { time: '10:00', Sitabuldi: 82, MedicalSq: 79, WardhaRd: 85 },
    { time: '12:00', Sitabuldi: 68, MedicalSq: 80, WardhaRd: 70 },
    { time: '14:00', Sitabuldi: 62, MedicalSq: 74, WardhaRd: 68 },
    { time: '17:00', Sitabuldi: 91, MedicalSq: 86, WardhaRd: 92 },
    { time: '19:00', Sitabuldi: 87, MedicalSq: 84, WardhaRd: 89 },
    { time: '21:00', Sitabuldi: 70, MedicalSq: 65, WardhaRd: 72 },
  ];

  // Risk Distribution Data
  const distributionData = [
    { name: 'Critical Risk', count: locations.filter(l => l.riskLevel === 'CRITICAL').length, color: '#ef4444' },
    { name: 'High Risk', count: locations.filter(l => l.riskLevel === 'HIGH').length, color: '#f97316' },
    { name: 'Medium Risk', count: locations.filter(l => l.riskLevel === 'MEDIUM').length, color: '#eab308' },
    { name: 'Low Risk', count: locations.filter(l => l.riskLevel === 'LOW').length, color: '#10b981' },
  ];

  // Risk Factor Weight Distribution
  const factorWeightData = [
    { factor: 'Traffic Congestion', weight: 38 },
    { factor: 'Traffic Violations', weight: 28 },
    { factor: 'Accident History', weight: 22 },
    { factor: 'Vehicle Density', weight: 12 },
  ];

  return (
    <div className="analytics-page">
      <div className="dashboard-header">
        <div className="dashboard-title-group">
          <h1>
            <FiBarChart2 style={{ color: 'var(--primary-cyan)' }} />
            Nagpur Traffic Sentinel AI Analytics & Insights
          </h1>
          <p className="dashboard-subtitle">
            Longitudinal trend evaluation, risk factor contribution analytics, and police deployment performance metrics
          </p>
        </div>
      </div>

      {/* Deployment Performance KPI Cards */}
      <div className="kpi-performance-grid">
        <div className="kpi-card">
          <span className="kpi-title">Total Recommended Deployments</span>
          <span className="kpi-val">24</span>
          <span className="kpi-sub" style={{ color: 'var(--primary-cyan)' }}>
            <FiShield /> 100% AI Automated Signal Coverage
          </span>
        </div>

        <div className="kpi-card">
          <span className="kpi-title">Accepted Deployments</span>
          <span className="kpi-val" style={{ color: 'var(--risk-low)' }}>18</span>
          <span className="kpi-sub">
            <FiCheckCircle /> 75.0% Operational Acceptance Rate
          </span>
        </div>

        <div className="kpi-card">
          <span className="kpi-title">Declined Deployments</span>
          <span className="kpi-val" style={{ color: 'var(--risk-high)' }}>6</span>
          <span className="kpi-sub" style={{ color: 'var(--text-muted)' }}>
            <FiXCircle /> 25.0% Officer Availability Rejection
          </span>
        </div>

        <div className="kpi-card">
          <span className="kpi-title">Successful Interventions</span>
          <span className="kpi-val" style={{ color: 'var(--primary-cyan)' }}>15</span>
          <span className="kpi-sub">
            <FiTrendingUp /> 83.3% Collision & Violation Prevention
          </span>
        </div>
      </div>

      {/* Main Charts Grid */}
      <div className="charts-main-grid">
        {/* Risk Trend Chart */}
        <div className="chart-card">
          <div className="chart-header">
            <span className="chart-title">24-Hour Peak Risk Score Trend (Key Nagpur Corridors)</span>
          </div>
          <div className="chart-container">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={trendData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
                <XAxis dataKey="time" stroke="#94a3b8" />
                <YAxis domain={[0, 100]} stroke="#94a3b8" />
                <Tooltip contentStyle={{ backgroundColor: '#1e293b', borderColor: '#334155', borderRadius: '8px' }} />
                <Legend />
                <Line type="monotone" dataKey="Sitabuldi" stroke="#ef4444" strokeWidth={3} dot={{ r: 4 }} />
                <Line type="monotone" dataKey="WardhaRd" stroke="#f97316" strokeWidth={3} dot={{ r: 4 }} />
                <Line type="monotone" dataKey="MedicalSq" stroke="#06b6d4" strokeWidth={2} dot={{ r: 3 }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Risk Level Distribution Chart */}
        <div className="chart-card">
          <div className="chart-header">
            <span className="chart-title">Nagpur Risk Zone Severity Distribution</span>
          </div>
          <div className="chart-container">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={distributionData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={100}
                  paddingAngle={5}
                  dataKey="count"
                  label={({ name, count }) => `${name}: ${count}`}
                >
                  {distributionData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip contentStyle={{ backgroundColor: '#1e293b', borderColor: '#334155' }} />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Risk Factor Contribution Bar Chart */}
        <div className="chart-card" style={{ gridColumn: '1 / -1' }}>
          <div className="chart-header">
            <span className="chart-title">Global AI Risk Factor Contribution Weights (%)</span>
          </div>
          <div className="chart-container" style={{ height: '240px' }}>
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={factorWeightData} layout="vertical">
                <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
                <XAxis type="number" domain={[0, 50]} stroke="#94a3b8" />
                <YAxis dataKey="factor" type="category" stroke="#94a3b8" width={150} />
                <Tooltip contentStyle={{ backgroundColor: '#1e293b', borderColor: '#334155' }} />
                <Bar dataKey="weight" fill="#3b82f6" radius={[0, 6, 6, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AnalyticsPage;

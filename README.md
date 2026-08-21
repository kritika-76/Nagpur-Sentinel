# Nagpur Sentinel — AI Traffic Risk & Police Deployment Command Center

**Nagpur Sentinel** is an AI-based Traffic Risk Heatmap and Police Deployment Decision Support System for Nagpur City.

This frontend application is built using **React**, **Vite**, **JavaScript**, **React Router**, **Leaflet / React-Leaflet**, **Recharts**, **React Icons**, and modular **CSS3**.

---

## 🚀 Key Features & Command Center Capabilities

1. **Smart City Command Center UI**: Dark-themed, data-dense interface designed for traffic police control rooms.
2. **One-Click Demo Login (`/login`)**: Built-in authentication bypass for hackathon jury demonstration.
3. **Live Nagpur Risk Heatmap (`/dashboard`, `/risk-map`)**: Interactive Leaflet + OpenStreetMap spatial map centered around Nagpur (Sitabuldi, Sadar, Wardha Road, Kamptee Road, Medical Square, Cotton Market, etc.) with real-time risk markers.
4. **Location Risk Diagnostics (`/risk-locations/:id`)**: Comprehensive breakdown of Traffic Congestion %, Accident Risk %, and Violation Risk %, complete with 8 environmental risk factor cards.
5. **AI Risk Explanation Engine**: Explains *why* a location is high-risk with narrative analysis and percentage factor weights.
6. **Police Deployment Decision Center (`/deployments`)**:
   - Recommends police patrol dispatches based on AI risk assessments.
   - Interactive **Accept Deployment** flow with confirmation modal, shift duration selection, and live squad assignment.
   - Interactive **Decline Deployment** flow with operational reason capture.
   - Active Police Squad Roster tracking available, active, and responding units.
7. **Real-time System Alerts (`/alerts`)**: Live feed of critical accident risk spikes, traffic violation surges, and bottleneck congestion events with single-click resolution.
8. **AI Analytics & Insights (`/analytics`)**: 24-hour peak risk trend lines, severity distribution pie charts, risk factor weight bars, and deployment intervention performance KPIs.
9. **API-Ready Architecture (`src/services/api.js`)**: Configured with Axios and base endpoint URLs (`http://localhost:5000/api`) ready for Node.js / MySQL / Python AI backend integration in Prompt 2.

---

## 🛠️ Project Structure

```text
frontend/
├── index.html
├── package.json
├── vite.config.js
└── src/
    ├── components/
    │   ├── Common/
    │   │   ├── Navbar.jsx
    │   │   ├── Sidebar.jsx
    │   │   ├── StatCard.jsx
    │   │   ├── RiskBadge.jsx
    │   │   ├── RiskScore.jsx
    │   │   └── NotificationToast.jsx
    │   ├── Map/
    │   │   ├── RiskHeatmap.jsx
    │   │   └── MapInfoPanel.jsx
    │   ├── Deployment/
    │   │   ├── DeploymentCard.jsx
    │   │   ├── AcceptDeploymentModal.jsx
    │   │   ├── DeclineDeploymentModal.jsx
    │   │   └── PoliceUnitCard.jsx
    │   ├── Risk/
    │   │   ├── RiskFactorCard.jsx
    │   │   └── RiskDetailsCard.jsx
    │   └── Alerts/
    │       └── AlertCard.jsx
    ├── pages/
    │   ├── LoginPage.jsx
    │   ├── DashboardPage.jsx
    │   ├── RiskMapPage.jsx
    │   ├── RiskLocationsPage.jsx
    │   ├── RiskDetailsPage.jsx
    │   ├── DeploymentsPage.jsx
    │   ├── AlertsPage.jsx
    │   ├── AnalyticsPage.jsx
    │   └── SettingsPage.jsx
    ├── layouts/
    │   └── DashboardLayout.jsx
    ├── context/
    │   └── AppContext.jsx
    ├── data/
    │   ├── riskLocations.js
    │   ├── deployments.js
    │   ├── policeUnits.js
    │   └── alerts.js
    ├── services/
    │   └── api.js
    ├── styles/
    │   ├── variables.css
    │   ├── global.css
    │   ├── layout.css
    │   ├── login.css
    │   ├── dashboard.css
    │   ├── map.css
    │   ├── deployments.css
    │   ├── risk.css
    │   ├── alerts.css
    │   ├── analytics.css
    │   └── locations.css
    ├── App.jsx
    └── main.jsx
```

---

## 💻 How to Run Locally

```bash
cd frontend
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.
Click **"One-Click Jury Demo Login"** on the login page to access the live prototype.

// System Alerts Mock Data

export const initialAlerts = [
  {
    id: 'alt-501',
    locationId: 'loc-3',
    locationName: 'Wardha Road (Chhatrapati Sq)',
    type: 'Accident Risk Spike',
    riskLevel: 'CRITICAL',
    title: 'Accident Risk Spike Detected',
    description: 'Collision probability index jumped from 62 → 89 due to sudden evening vehicle acceleration and heavy freight lane mixing.',
    timestamp: '08 mins ago',
    timeExact: '12:04 PM',
    status: 'ACTIVE', // ACTIVE, RESOLVED, ACKNOWLEDGED
    category: 'Accident Risk',
    metricDelta: '+27 Risk Pts'
  },
  {
    id: 'alt-502',
    locationId: 'loc-1',
    locationName: 'Sitabuldi Interchange',
    type: 'Violation Surge',
    riskLevel: 'HIGH',
    title: 'Traffic Violation Surge',
    description: 'Automated ANPR camera system recorded 48 signal jumping and helmetless riding events in the last 30 minutes.',
    timestamp: '14 mins ago',
    timeExact: '11:58 AM',
    status: 'ACTIVE',
    category: 'Violation Surge',
    metricDelta: '48 Violations/hr'
  },
  {
    id: 'alt-503',
    locationId: 'loc-4',
    locationName: 'Kamptee Road Flyover Entry',
    type: 'Congestion Increase',
    riskLevel: 'HIGH',
    title: 'Flyover Ramp Congestion Spillover',
    description: 'Average traffic speed dropped to 7 km/h due to wrong-side motorcycle merging near the northern ramp entry.',
    timestamp: '22 mins ago',
    timeExact: '11:50 AM',
    status: 'ACTIVE',
    category: 'Congestion Spike',
    metricDelta: 'Speed < 7 km/h'
  },
  {
    id: 'alt-504',
    locationId: 'loc-2',
    locationName: 'Medical Square Junction',
    type: 'Emergency Corridor Delay',
    riskLevel: 'CRITICAL',
    title: 'Ambulance Route Obstruction Hazard',
    description: 'Emergency corridor transit delay index exceeded threshold. Auto-rickshaw double-parking blocking GMC entrance.',
    timestamp: '35 mins ago',
    timeExact: '11:37 AM',
    status: 'ACTIVE',
    category: 'Emergency Corridor',
    metricDelta: '+4.2 min transit delay'
  },
  {
    id: 'alt-505',
    locationId: 'loc-6',
    locationName: 'Cotton Market Square',
    type: 'Freight Bottleneck',
    riskLevel: 'MEDIUM',
    title: 'Wholesale Loader Blockade',
    description: 'Heavy tempo unloading spilling onto main traffic lane causing 1.2 km tailback towards Railway Station road.',
    timestamp: '50 mins ago',
    timeExact: '11:22 AM',
    status: 'ACTIVE',
    category: 'Freight Delay',
    metricDelta: '1.2 km Tailback'
  },
  {
    id: 'alt-506',
    locationId: 'loc-8',
    locationName: 'Manish Nagar Underpass',
    type: 'Weather Risk Alert',
    riskLevel: 'MEDIUM',
    title: 'Water Accumulation Hazard',
    description: 'Sensors detect localized waterlogging approaching 15cm depth in lower underpass lane, increasing hydroplaning risk.',
    timestamp: '1h 10m ago',
    timeExact: '11:02 AM',
    status: 'ACTIVE',
    category: 'Environmental',
    metricDelta: '15cm Water Depth'
  },
  {
    id: 'alt-507',
    locationId: 'loc-5',
    locationName: 'Sadar Residency Road',
    type: 'Pedestrian Flow Hazard',
    riskLevel: 'MEDIUM',
    title: 'Market Footfall Overflow',
    description: 'Evening shopping crowds forcing pedestrians onto main vehicle carriage path; speed restriction recommended.',
    timestamp: '1h 45m ago',
    timeExact: '10:27 AM',
    status: 'RESOLVED',
    category: 'Pedestrian Safety',
    metricDelta: 'Resolved by Unit P-130'
  }
];

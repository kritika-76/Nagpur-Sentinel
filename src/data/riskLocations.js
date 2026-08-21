// Mock Risk Locations Data for Nagpur Sentinel
// Coordinates centered around Nagpur, Maharashtra (21.1458° N, 79.0882° E)

export const initialRiskLocations = [
  {
    id: 'loc-1',
    name: 'Sitabuldi Interchange',
    area: 'Central Nagpur',
    coordinates: [21.1463, 79.0849],
    riskScore: 87,
    riskLevel: 'CRITICAL',
    congestionRisk: 82,
    accidentRisk: 76,
    violationRisk: 91,
    estimatedDensity: 'HIGH',
    recommendedUnits: 2,
    policeAssigned: 1,
    primaryRiskFactors: [
      'Heavy peak-hour commercial congestion',
      'High signal jumping & zebra line violations',
      'Accident-prone pedestrian crossing intersection',
      'Metro construction choke point'
    ],
    aiExplanation: 'The location is classified as CRITICAL due to extreme traffic density at the Sitabuldi metro interchange, repeated signal violations, and high conflict rate between pedestrian flow and heavy bus transit during peak hours.',
    factorBreakdown: [
      { name: 'Traffic Congestion', percentage: 35 },
      { name: 'Traffic Violations', percentage: 30 },
      { name: 'Accident History', percentage: 20 },
      { name: 'Vehicle Density', percentage: 15 }
    ],
    environmentalFactors: {
      timeOfDay: 'Evening Peak (17:30 - 20:30)',
      weatherCondition: 'Clear / Dry',
      roadCondition: 'Under Construction (Narrow Lane)',
      specialEvents: 'Commercial Market Footfall Spike'
    },
    historicalAccidents24h: 3,
    hourlyViolationsAvg: 48
  },
  {
    id: 'loc-2',
    name: 'Medical Square Junction',
    area: 'South Nagpur',
    coordinates: [21.1272, 79.0967],
    riskScore: 84,
    riskLevel: 'CRITICAL',
    congestionRisk: 89,
    accidentRisk: 81,
    violationRisk: 74,
    estimatedDensity: 'CRITICAL',
    recommendedUnits: 3,
    policeAssigned: 2,
    primaryRiskFactors: [
      'Emergency ambulance access lane blockages',
      'Speeding near hospital zones',
      'High auto-rickshaw parking clutter'
    ],
    aiExplanation: 'Medical Square is flagged CRITICAL due to acute congestion surrounding Government Medical College Hospital access routes, frequent ambulance delays, and illegal parking near signal points.',
    factorBreakdown: [
      { name: 'Emergency Transit Block', percentage: 40 },
      { name: 'Traffic Congestion', percentage: 30 },
      { name: 'Accident History', percentage: 18 },
      { name: 'Traffic Violations', percentage: 12 }
    ],
    environmentalFactors: {
      timeOfDay: 'All-Day High Transit',
      weatherCondition: 'Normal',
      roadCondition: 'Paved / High Friction',
      specialEvents: 'Outpatient Peak Hours'
    },
    historicalAccidents24h: 2,
    hourlyViolationsAvg: 35
  },
  {
    id: 'loc-3',
    name: 'Wardha Road (Chhatrapati Sq)',
    area: 'South-West Nagpur',
    coordinates: [21.1128, 79.0634],
    riskScore: 89,
    riskLevel: 'CRITICAL',
    congestionRisk: 91,
    accidentRisk: 84,
    violationRisk: 88,
    estimatedDensity: 'CRITICAL',
    recommendedUnits: 3,
    policeAssigned: 0,
    primaryRiskFactors: [
      'High-speed highway corridor entering city limits',
      'Aggressive lane changing near flyover exit',
      'Heavy commercial truck traffic mix'
    ],
    aiExplanation: 'Wardha Road near Chhatrapati Square exhibits an overall risk of 89/100 driven by high speed differentials between intercity highway freight traffic and local commuters, creating high collision vulnerability.',
    factorBreakdown: [
      { name: 'Accident History', percentage: 38 },
      { name: 'Traffic Congestion', percentage: 32 },
      { name: 'Speeding Violations', percentage: 20 },
      { name: 'Heavy Freight Mix', percentage: 10 }
    ],
    environmentalFactors: {
      timeOfDay: 'Morning & Evening Peak',
      weatherCondition: 'Clear',
      roadCondition: 'Multi-lane Asphalt Expressway',
      specialEvents: 'Airport Transit Surge'
    },
    historicalAccidents24h: 4,
    hourlyViolationsAvg: 62
  },
  {
    id: 'loc-4',
    name: 'Kamptee Road Flyover Entry',
    area: 'North Nagpur',
    coordinates: [21.1712, 79.0988],
    riskScore: 78,
    riskLevel: 'HIGH',
    congestionRisk: 79,
    accidentRisk: 74,
    violationRisk: 82,
    estimatedDensity: 'HIGH',
    recommendedUnits: 2,
    policeAssigned: 1,
    primaryRiskFactors: [
      'Wrong-way driving at flyover ramp entry',
      'Unregulated street vendor encroachment',
      'Poor street lighting at merge curve'
    ],
    aiExplanation: 'Kamptee Road is assessed at HIGH risk due to persistent wrong-side commuting, bottle-necking near railway overbridge ramps, and elevated evening motorcycle violations.',
    factorBreakdown: [
      { name: 'Traffic Violations', percentage: 42 },
      { name: 'Traffic Congestion', percentage: 31 },
      { name: 'Accident Vulnerability', percentage: 17 },
      { name: 'Road Encroachment', percentage: 10 }
    ],
    environmentalFactors: {
      timeOfDay: 'Evening (18:00 - 21:30)',
      weatherCondition: 'Low Visibility at Dusk',
      roadCondition: 'Narrow Flyover Merge',
      specialEvents: 'Weekly Bazaar Traffic'
    },
    historicalAccidents24h: 1,
    hourlyViolationsAvg: 41
  },
  {
    id: 'loc-5',
    name: 'Sadar Residency Road',
    area: 'North-Central Nagpur',
    coordinates: [21.1610, 79.0825],
    riskScore: 74,
    riskLevel: 'HIGH',
    congestionRisk: 77,
    accidentRisk: 68,
    violationRisk: 79,
    estimatedDensity: 'HIGH',
    recommendedUnits: 2,
    policeAssigned: 1,
    primaryRiskFactors: [
      'Illegal double parking on main artery',
      'Heavy evening shopping footfall',
      'Uncontrolled non-signalized intersections'
    ],
    aiExplanation: 'Sadar commercial strip experiences high friction from random pedestrian crossings, unauthorized roadside parking, and frequent double parking disrupting lane continuity.',
    factorBreakdown: [
      { name: 'Parking Violations', percentage: 45 },
      { name: 'Traffic Congestion', percentage: 30 },
      { name: 'Pedestrian Hazard', percentage: 15 },
      { name: 'Vehicle Density', percentage: 10 }
    ],
    environmentalFactors: {
      timeOfDay: 'Evening Shopping Peak',
      weatherCondition: 'Clear',
      roadCondition: 'Commercial High-Street',
      specialEvents: 'Weekend Market Crowds'
    },
    historicalAccidents24h: 1,
    hourlyViolationsAvg: 38
  },
  {
    id: 'loc-6',
    name: 'Cotton Market Square',
    area: 'East-Central Nagpur',
    coordinates: [21.1415, 79.0942],
    riskScore: 79,
    riskLevel: 'HIGH',
    congestionRisk: 88,
    accidentRisk: 69,
    violationRisk: 81,
    estimatedDensity: 'VERY HIGH',
    recommendedUnits: 2,
    policeAssigned: 1,
    primaryRiskFactors: [
      'Heavy wholesale goods loader movements',
      'Lack of demarcated pedestrian paths',
      'Unorganized handcart & tempo parking'
    ],
    aiExplanation: 'Cotton Market is a primary congestion hotspot due to early morning and mid-day freight loading, conflicting slow-moving goods transport with main road traffic.',
    factorBreakdown: [
      { name: 'Freight Congestion', percentage: 50 },
      { name: 'Traffic Violations', percentage: 25 },
      { name: 'Road Capacity Strain', percentage: 15 },
      { name: 'Accident Hazard', percentage: 10 }
    ],
    environmentalFactors: {
      timeOfDay: 'Early Morning & Noon',
      weatherCondition: 'Hot / Sunny',
      roadCondition: 'Market Corridor',
      specialEvents: 'Daily Agricultural Auctions'
    },
    historicalAccidents24h: 0,
    hourlyViolationsAvg: 52
  },
  {
    id: 'loc-7',
    name: 'Mominpura Central Road',
    area: 'Central Nagpur',
    coordinates: [21.1542, 79.0975],
    riskScore: 71,
    riskLevel: 'HIGH',
    congestionRisk: 75,
    accidentRisk: 62,
    violationRisk: 84,
    estimatedDensity: 'HIGH',
    recommendedUnits: 1,
    policeAssigned: 0,
    primaryRiskFactors: [
      'Narrow heritage lanes with high two-wheeler density',
      'Helmetless driving and over-speeding in residential corridors',
      'Peak night-time food street traffic'
    ],
    aiExplanation: 'Mominpura exhibits high violation density during late evening hours, characterized by compact lane networks, elevated two-wheeler activity, and double-parking near commercial stalls.',
    factorBreakdown: [
      { name: 'Traffic Violations', percentage: 48 },
      { name: 'Lane Narrowness', percentage: 26 },
      { name: 'Pedestrian Density', percentage: 16 },
      { name: 'Accident Risk', percentage: 10 }
    ],
    environmentalFactors: {
      timeOfDay: 'Late Evening & Night (19:00 - 23:00)',
      weatherCondition: 'Clear',
      roadCondition: 'Narrow Residential Arterial',
      specialEvents: 'Night Market Activity'
    },
    historicalAccidents24h: 1,
    hourlyViolationsAvg: 33
  },
  {
    id: 'loc-8',
    name: 'Manish Nagar Underpass',
    area: 'South-East Nagpur',
    coordinates: [21.0995, 79.0768],
    riskScore: 68,
    riskLevel: 'MEDIUM',
    congestionRisk: 76,
    accidentRisk: 65,
    violationRisk: 62,
    estimatedDensity: 'MODERATE',
    recommendedUnits: 1,
    policeAssigned: 1,
    primaryRiskFactors: [
      'Waterlogging potential during rainfall',
      'Narrow railway underpass bottleneck',
      'Abrupt lane convergence'
    ],
    aiExplanation: 'Manish Nagar railway underpass experiences localized bottlenecking during commuter surge hours, with risk escalating significantly under wet weather conditions.',
    factorBreakdown: [
      { name: 'Bottleneck Congestion', percentage: 45 },
      { name: 'Underpass Gradient Hazard', percentage: 25 },
      { name: 'Accident History', percentage: 18 },
      { name: 'Traffic Violations', percentage: 12 }
    ],
    environmentalFactors: {
      timeOfDay: 'Office Commute Hours',
      weatherCondition: 'Variable',
      roadCondition: 'Underpass Dip',
      specialEvents: 'Commuter Rush'
    },
    historicalAccidents24h: 0,
    hourlyViolationsAvg: 22
  },
  {
    id: 'loc-9',
    name: 'Hingna Road (MIDC T-Point)',
    area: 'West Nagpur',
    coordinates: [21.1215, 79.0345],
    riskScore: 64,
    riskLevel: 'MEDIUM',
    congestionRisk: 68,
    accidentRisk: 67,
    violationRisk: 58,
    estimatedDensity: 'MODERATE',
    recommendedUnits: 1,
    policeAssigned: 0,
    primaryRiskFactors: [
      'Industrial heavy vehicle turnings at T-junction',
      'Student commuter rush from nearby institutes',
      'High speed approach on main arterial'
    ],
    aiExplanation: 'Hingna MIDC T-Point presents medium risk linked to shift-change timing at industrial plants and colleges, creating short windows of intense turning conflict.',
    factorBreakdown: [
      { name: 'Industrial Heavy Vehicles', percentage: 38 },
      { name: 'Shift-Hour Density', percentage: 32 },
      { name: 'Accident History', percentage: 18 },
      { name: 'Traffic Violations', percentage: 12 }
    ],
    environmentalFactors: {
      timeOfDay: 'Shift Change (08:30 & 17:00)',
      weatherCondition: 'Normal',
      roadCondition: 'Industrial Arterial',
      specialEvents: 'College Shift Timing'
    },
    historicalAccidents24h: 1,
    hourlyViolationsAvg: 19
  },
  {
    id: 'loc-10',
    name: 'Ajni Railway Station Road',
    area: 'South-Central Nagpur',
    coordinates: [21.1298, 79.0832],
    riskScore: 59,
    riskLevel: 'MEDIUM',
    congestionRisk: 64,
    accidentRisk: 55,
    violationRisk: 58,
    estimatedDensity: 'MODERATE',
    recommendedUnits: 1,
    policeAssigned: 1,
    primaryRiskFactors: [
      'Train arrival passenger rush',
      'Auto-rickshaw queue spillover',
      'Pedestrian cross-movements'
    ],
    aiExplanation: 'Ajni Station road maintains moderate baseline risk, spiking briefly aligned with train schedule arrivals and drop-off traffic congestion.',
    factorBreakdown: [
      { name: 'Transit Node Congestion', percentage: 40 },
      { name: 'Rickshaw Staging Spill', percentage: 30 },
      { name: 'Violations', percentage: 18 },
      { name: 'Accident Risk', percentage: 12 }
    ],
    environmentalFactors: {
      timeOfDay: 'Train Schedule Dependent',
      weatherCondition: 'Clear',
      roadCondition: 'Station Approach',
      specialEvents: 'Express Train Express Arrival'
    },
    historicalAccidents24h: 0,
    hourlyViolationsAvg: 16
  },
  {
    id: 'loc-11',
    name: 'Dharampeth Zenda Chowk',
    area: 'West Nagpur',
    coordinates: [21.1448, 79.0620],
    riskScore: 42,
    riskLevel: 'LOW',
    congestionRisk: 46,
    accidentRisk: 38,
    violationRisk: 43,
    estimatedDensity: 'LOW',
    recommendedUnits: 0,
    policeAssigned: 1,
    primaryRiskFactors: [
      'Low speed internal market circulation',
      'Well-demarcated single lane traffic',
      'Regular automated signal compliance'
    ],
    aiExplanation: 'Dharampeth Zenda Chowk operates at LOW overall risk due to effective signal timings, moderate driving speeds, and high driver compliance.',
    factorBreakdown: [
      { name: 'Minor Slowdowns', percentage: 40 },
      { name: 'Parking Friction', percentage: 30 },
      { name: 'Violations', percentage: 20 },
      { name: 'Accident Risk', percentage: 10 }
    ],
    environmentalFactors: {
      timeOfDay: 'Afternoon / Mild Peak',
      weatherCondition: 'Clear',
      roadCondition: 'Well Maintained',
      specialEvents: 'None'
    },
    historicalAccidents24h: 0,
    hourlyViolationsAvg: 8
  },
  {
    id: 'loc-12',
    name: 'Civil Lines (High Court Zone)',
    area: 'West-Central Nagpur',
    coordinates: [21.1555, 79.0712],
    riskScore: 35,
    riskLevel: 'LOW',
    congestionRisk: 38,
    accidentRisk: 28,
    violationRisk: 39,
    estimatedDensity: 'LOW',
    recommendedUnits: 0,
    policeAssigned: 1,
    primaryRiskFactors: [
      'Wide avenue roads with low density',
      'High administrative surveillance presence',
      'Clear lane discipline'
    ],
    aiExplanation: 'Civil Lines maintains LOW risk (35/100) owing to wide multi-lane boulevards, lower traffic volumes outside VIP convoy movements, and strong baseline compliance.',
    factorBreakdown: [
      { name: 'Intermittent VIP Movements', percentage: 45 },
      { name: 'Signal Waiting Time', percentage: 30 },
      { name: 'Violations', percentage: 15 },
      { name: 'Accident Risk', percentage: 10 }
    ],
    environmentalFactors: {
      timeOfDay: 'Court Working Hours (10:00 - 17:00)',
      weatherCondition: 'Clear',
      roadCondition: 'Wide Asphalt Avenues',
      specialEvents: 'Government Convoys'
    },
    historicalAccidents24h: 0,
    hourlyViolationsAvg: 5
  }
];

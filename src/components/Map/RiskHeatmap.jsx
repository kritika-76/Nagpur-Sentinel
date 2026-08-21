import React, { useEffect } from 'react';
import { MapContainer, TileLayer, Marker, Popup, CircleMarker, useMap } from 'react-leaflet';
import L from 'leaflet';
import { useApp } from '../../context/AppContext';
import { useNavigate } from 'react-router-dom';
import 'leaflet/dist/leaflet.css';

// Fix standard Leaflet default icon URL issue
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
});

// Helper component to center map on selected location change
const MapController = ({ center }) => {
  const map = useMap();
  useEffect(() => {
    if (center) {
      map.flyTo(center, 13, { duration: 1.2 });
    }
  }, [center, map]);
  return null;
};

const createCustomIcon = (score, level) => {
  let levelClass = 'marker-low';
  if (level === 'CRITICAL') levelClass = 'marker-critical';
  else if (level === 'HIGH') levelClass = 'marker-high';
  else if (level === 'MEDIUM') levelClass = 'marker-medium';

  return L.divIcon({
    className: 'custom-leaflet-marker',
    html: `<div class="custom-risk-marker ${levelClass}">${score}</div>`,
    iconSize: [36, 36],
    iconAnchor: [18, 18],
    popupAnchor: [0, -18],
  });
};

const RiskHeatmap = ({ filterLevel = 'ALL', onMarkerSelect }) => {
  const { locations, selectedLocation, handleSelectLocation } = useApp();
  const navigate = useNavigate();

  const nagpurCenter = [21.1458, 79.0882]; // Centered on Nagpur

  const filteredLocations = filterLevel === 'ALL'
    ? locations
    : locations.filter(loc => loc.riskLevel === filterLevel);

  const activeCenter = selectedLocation ? selectedLocation.coordinates : nagpurCenter;

  return (
    <div style={{ width: '100%', height: '100%', minHeight: '460px', position: 'relative' }}>
      <MapContainer
        center={nagpurCenter}
        zoom={12}
        style={{ width: '100%', height: '100%', minHeight: '460px', borderRadius: '0 0 12px 12px' }}
        scrollWheelZoom={true}
      >
        <MapController center={activeCenter} />
        
        {/* Dark Mode OpenStreetMap TileLayer via CartoDB Dark Matter */}
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors &copy; <a href="https://carto.com/attributions">CARTO</a>'
          url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png"
          maxZoom={19}
        />

        {/* Heatmap intensity simulated via semi-transparent circles */}
        {filteredLocations.map((loc) => {
          let circleColor = '#10b981';
          let radius = 400;
          if (loc.riskLevel === 'CRITICAL') { circleColor = '#ef4444'; radius = 800; }
          else if (loc.riskLevel === 'HIGH') { circleColor = '#f97316'; radius = 650; }
          else if (loc.riskLevel === 'MEDIUM') { circleColor = '#eab308'; radius = 500; }

          return (
            <CircleMarker
              key={`circle-${loc.id}`}
              center={loc.coordinates}
              radius={loc.riskLevel === 'CRITICAL' ? 32 : 24}
              pathOptions={{
                color: circleColor,
                fillColor: circleColor,
                fillOpacity: 0.25,
                weight: 1.5,
              }}
            />
          );
        })}

        {/* Dynamic Risk Markers with Score Labels */}
        {filteredLocations.map((loc) => (
          <Marker
            key={loc.id}
            position={loc.coordinates}
            icon={createCustomIcon(loc.riskScore, loc.riskLevel)}
            eventHandlers={{
              click: () => {
                handleSelectLocation(loc);
                if (onMarkerSelect) onMarkerSelect(loc);
              },
            }}
          >
            <Popup>
              <div style={{ padding: '8px', minWidth: '180px' }}>
                <div style={{ fontWeight: '800', fontSize: '13px', color: '#fff' }}>{loc.name}</div>
                <div style={{ fontSize: '11px', color: '#94a3b8', marginBottom: '6px' }}>{loc.area}</div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', margin: '4px 0' }}>
                  <span style={{ fontSize: '11px', color: '#cbd5e1' }}>Risk Score:</span>
                  <span style={{ fontWeight: '800', color: loc.riskLevel === 'CRITICAL' ? '#ef4444' : '#f97316' }}>
                    {loc.riskScore}/100
                  </span>
                </div>
                <button
                  style={{
                    width: '100%',
                    marginTop: '8px',
                    padding: '5px',
                    background: '#3b82f6',
                    color: '#fff',
                    borderRadius: '4px',
                    fontSize: '11px',
                    fontWeight: '700',
                    cursor: 'pointer'
                  }}
                  onClick={() => navigate(`/risk-locations/${loc.id}`)}
                >
                  Inspect Risk Breakdown
                </button>
              </div>
            </Popup>
          </Marker>
        ))}
      </MapContainer>
    </div>
  );
};

export default RiskHeatmap;

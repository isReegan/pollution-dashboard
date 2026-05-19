import React, { useEffect } from 'react';
import { MapContainer, TileLayer, Marker, Popup, useMap } from 'react-leaflet';

// Component to dynamically change map view
const MapUpdater = ({ center }) => {
  const map = useMap();
  useEffect(() => {
    if (center) {
      map.setView(center, 10);
    }
  }, [center, map]);
  return null;
};

const MapComponent = ({ lat, lon, name }) => {
  if (!lat || !lon) return null;
  const position = [lat, lon];

  return (
    <div className="glass-panel">
      <div className="title-section">
        <h3>Location Map</h3>
      </div>
      <div className="map-container">
        <MapContainer center={position} zoom={10} style={{ height: '100%', width: '100%', zIndex: 0 }}>
          <TileLayer
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OSM</a>'
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          />
          <MapUpdater center={position} />
          <Marker position={position}>
            <Popup>{name || 'Selected Location'}</Popup>
          </Marker>
        </MapContainer>
      </div>
    </div>
  );
};

export default MapComponent;

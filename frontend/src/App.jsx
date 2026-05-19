import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Activity } from 'lucide-react';
import SearchBar from './components/SearchBar';
import AQICard from './components/AQICard';
import PollutantGrid from './components/PollutantGrid';
import PollutionChart from './components/PollutionChart';
import MapComponent from './components/MapComponent';

function App() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [locationName, setLocationName] = useState('London');
  const [coords, setCoords] = useState({ lat: 51.5085, lon: -0.1257 });
  const [airData, setAirData] = useState(null);

  // We are calling our Django Backend API
  const API_BASE = '/api'; // Setup for same-domain deployment

  const fetchLocationAndData = async (city) => {
    setLoading(true);
    setError(null);
    try {
      // 1. Search Location via our Django Proxy
      const locationRes = await axios.get(`${API_BASE}/location-search/?q=${city}`);
      if (!locationRes.data || locationRes.data.length === 0) {
        throw new Error('Location not found');
      }
      
      const loc = locationRes.data[0];
      setCoords({ lat: loc.latitude, lon: loc.longitude });
      setLocationName(loc.name + (loc.country ? `, ${loc.country}` : ''));

      // 2. Fetch Air Quality data via our Django Proxy
      const airRes = await axios.get(`${API_BASE}/air-quality/?lat=${loc.latitude}&lon=${loc.longitude}`);
      setAirData(airRes.data);
      
    } catch (err) {
      console.error(err);
      setError(err.response?.data?.error || err.message || 'Failed to fetch data');
    } finally {
      setLoading(false);
    }
  };

  // Initial load
  useEffect(() => {
    fetchLocationAndData('London');
  }, []);

  return (
    <div className="dashboard-container">
      <header className="header">
        <div className="logo">
          <Activity className="logo-icon" size={28} />
          AirSense Dashboard
        </div>
        <SearchBar onSearch={fetchLocationAndData} isLoading={loading} />
      </header>

      {error && (
        <div className="glass-panel error-state">
          <h3>Oops! Something went wrong.</h3>
          <p>{error}</p>
        </div>
      )}

      {loading && !airData && !error && (
        <div className="glass-panel loading-state">
          <h3>Loading telemetry...</h3>
        </div>
      )}

      {!loading && airData && !error && (
        <div className="grid-layout">
          {/* Left Column */}
          <div className="dashboard-col">
            <AQICard data={airData} />
            <PollutantGrid data={airData} />
          </div>
          
          {/* Right Column */}
          <div className="dashboard-col">
            <MapComponent lat={coords.lat} lon={coords.lon} name={locationName} />
            <PollutionChart data={airData} />
          </div>
        </div>
      )}
    </div>
  );
}

export default App;

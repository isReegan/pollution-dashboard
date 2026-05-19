import React from 'react';

const PollutantGrid = ({ data }) => {
  if (!data) return null;

  const metrics = [
    { label: 'PM2.5', value: data.current.pm2_5, unit: 'µg/m³' },
    { label: 'PM10', value: data.current.pm10, unit: 'µg/m³' },
    { label: 'NO2', value: data.current.nitrogen_dioxide, unit: 'µg/m³' },
    { label: 'Ozone', value: data.current.ozone, unit: 'µg/m³' },
  ];

  return (
    <div className="glass-panel">
      <div className="title-section">
        <h3>Detailed Pollutants</h3>
      </div>
      <div className="pollutant-grid">
        {metrics.map((m, i) => (
          <div key={i} className="metric-card">
            <span className="metric-title">{m.label}</span>
            <div>
              <span className="metric-value">{m.value ?? '--'}</span>
              <span className="metric-unit">{m.unit}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default PollutantGrid;

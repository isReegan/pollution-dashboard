import React from 'react';

const AQICard = ({ data }) => {
  if (!data) return null;

  const aqi = data.current.european_aqi;

  let status = 'Good';
  let colorVar = 'var(--color-good)';

  if (aqi > 20 && aqi <= 40) {
    status = 'Moderate';
    colorVar = 'var(--color-moderate)';
  } else if (aqi > 40 && aqi <= 60) {
    status = 'Poor';
    colorVar = 'var(--color-poor)';
  } else if (aqi > 60) {
    status = 'Dangerous';
    colorVar = 'var(--color-dangerous)';
  }

  return (
    <div className="glass-panel aqi-card" style={{ '--status-color': colorVar }}>
      <h3 style={{ color: 'var(--text-muted)', fontSize: '0.9rem', textTransform: 'uppercase', letterSpacing: '1px' }}>Current Air Quality</h3>
      <div className="aqi-value" style={{ color: colorVar }}>{aqi}</div>
      <div className="aqi-label" style={{ color: colorVar }}>{status}</div>
      <p style={{ marginTop: '1rem', color: 'var(--text-muted)', fontSize: '0.9rem' }}>
        Overall AQI (European scale)
      </p>
    </div>
  );
};

export default AQICard;

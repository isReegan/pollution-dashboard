import React from 'react';
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts';

const PollutionChart = ({ data }) => {
  if (!data || !data.hourly) return null;

  // Format data for Recharts (take next 24 hours)
  const chartData = data.hourly.time.slice(0, 24).map((timeStr, index) => {
    const date = new Date(timeStr);
    return {
      time: `${date.getHours()}:00`,
      pm25: data.hourly.pm2_5[index],
      pm10: data.hourly.pm10[index]
    };
  });

  return (
    <div className="glass-panel">
      <div className="title-section">
        <h3>24h Trend Forecast (PM2.5 vs PM10)</h3>
      </div>
      <div className="chart-container">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={chartData} margin={{ top: 5, right: 20, bottom: 5, left: 0 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#2d3748" vertical={false} />
            <XAxis dataKey="time" stroke="#a0aec0" fontSize={12} tickLine={false} axisLine={false} />
            <YAxis stroke="#a0aec0" fontSize={12} tickLine={false} axisLine={false} />
            <Tooltip 
              contentStyle={{ backgroundColor: 'rgba(22, 25, 33, 0.9)', borderColor: '#4a5568', color: '#fff', borderRadius: '8px' }}
              itemStyle={{ color: '#e2e8f0' }}
            />
            <Line type="monotone" dataKey="pm25" name="PM 2.5" stroke="#3b82f6" strokeWidth={3} dot={false} />
            <Line type="monotone" dataKey="pm10" name="PM 10" stroke="#f59e0b" strokeWidth={3} dot={false} />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default PollutionChart;

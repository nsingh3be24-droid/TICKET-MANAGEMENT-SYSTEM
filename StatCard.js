import React from 'react';
import '../styles/StatCard.css';

const StatCard = ({ label, value, color }) => {
  return (
    <div className="stat-card" style={{ borderTopColor: color || '#2563eb' }}>
      <div className="stat-value">{value}</div>
      <div className="stat-label">{label}</div>
    </div>
  );
};

export default StatCard;

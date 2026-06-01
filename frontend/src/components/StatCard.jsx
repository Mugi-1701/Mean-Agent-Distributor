import React from 'react';

const StatCard = ({ title, value, icon }) => {
  return (
    <div className="stat-card">
      <div style={{display:'flex',alignItems:'center',justifyContent:'space-between'}}>
        <div>
          <div className="stat-title">{title}</div>
          <div className="stat-value">{value}</div>
        </div>
        <div style={{fontSize:28,opacity:0.95}}>{icon}</div>
      </div>
    </div>
  );
};

export default StatCard;

import React from 'react';

const StatCard = ({ title, value, unit, icon, trend, colorClass = 'text-accent' }) => {
  return (
    <div className="glass-card" style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <span className="text-muted" style={{ fontSize: '0.9rem', fontWeight: 500, textTransform: 'uppercase' }}>{title}</span>
        <div className={colorClass} style={{ background: 'var(--bg-dark)', padding: '0.5rem', borderRadius: '8px' }}>
          {icon}
        </div>
      </div>
      
      <div style={{ display: 'flex', alignItems: 'baseline', gap: '0.5rem' }}>
        <h2 style={{ fontSize: '2.5rem', margin: 0, fontWeight: 700 }}>{value}</h2>
        {unit && <span className="text-muted" style={{ fontSize: '1rem' }}>{unit}</span>}
      </div>

      {trend && (
        <div style={{ fontSize: '0.85rem', color: trend > 0 ? 'var(--accent-primary)' : 'var(--accent-warning)', display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
          <span>{trend > 0 ? '↑' : '↓'}</span>
          <span>{Math.abs(trend)}% from last hour</span>
        </div>
      )}
    </div>
  );
};

export default StatCard;

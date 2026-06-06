import React from 'react';
import { NavLink } from 'react-router-dom';
import { LayoutDashboard, Map, Droplets, Settings, LogOut } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

const Sidebar = () => {
  const { t } = useLanguage();

  const menuItems = [
    { icon: <LayoutDashboard size={20} />, label: t('Dashboard'), path: '/' },
    { icon: <Map size={20} />, label: t('Fields'), path: '/fields' },
    { icon: <Droplets size={20} />, label: t('Irrigation'), path: '/irrigation' },
    { icon: <Settings size={20} />, label: t('Settings'), path: '/settings' },
  ];

  const handleLogout = () => {
    localStorage.removeItem('token');
    window.location.href = '/login';
  };

  return (
    <aside className="glass-card" style={{
      width: '280px',
      height: 'calc(100vh - 4rem)',
      margin: '2rem',
      display: 'flex',
      flexDirection: 'column',
      padding: '2rem 1.5rem',
      gap: '2rem'
    }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', padding: '0 0.5rem' }}>
        <div style={{ background: 'var(--accent-primary)', padding: '0.5rem', borderRadius: '10px', boxShadow: '0 0 15px var(--glow-primary)' }}>
          <Droplets color="white" size={24} />
        </div>
        <h2 style={{ fontSize: '1.5rem', margin: 0, color: 'var(--accent-primary)' }}>{t('SmartAgri')}</h2>
      </div>

      <nav style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', flex: 1 }}>
        {menuItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            style={({ isActive }) => ({
              display: 'flex',
              alignItems: 'center',
              gap: '1rem',
              padding: '0.875rem 1rem',
              borderRadius: '12px',
              textDecoration: 'none',
              color: isActive ? 'var(--text-main)' : 'var(--text-muted)',
              background: isActive ? 'var(--bg-card-hover)' : 'transparent',
              transition: 'all 0.2s',
              border: isActive ? '1px solid var(--border-color)' : '1px solid transparent',
            })}
          >
            {item.icon}
            <span style={{ fontWeight: 500 }}>{item.label}</span>
          </NavLink>
        ))}
      </nav>

      <button 
        onClick={handleLogout}
        className="btn" 
        style={{ 
          width: '100%', 
          justifyContent: 'flex-start', 
          background: 'rgba(239, 68, 68, 0.1)', 
          color: 'var(--accent-warning)',
          padding: '0.875rem 1rem'
        }}
      >
        <LogOut size={20} />
        <span style={{ fontWeight: 500 }}>{t('Logout')}</span>
      </button>
    </aside>
  );
};

export default Sidebar;

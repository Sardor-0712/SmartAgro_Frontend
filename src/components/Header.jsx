import React, { useState, useEffect, useRef } from 'react';
import { Bell, User, LogOut, Settings, ExternalLink, ChevronDown, CheckCircle2, AlertTriangle } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { useNavigate } from 'react-router-dom';

const Header = () => {
  const { t } = useLanguage();
  const navigate = useNavigate();
  const [avatar, setAvatar] = useState(localStorage.getItem('avatar') || null);
  const [userName, setUserName] = useState(localStorage.getItem('userName') || 'Admin User');
  
  const [showNotifications, setShowNotifications] = useState(false);
  const [showProfile, setShowProfile] = useState(false);
  
  const notifRef = useRef(null);
  const profileRef = useRef(null);

  useEffect(() => {
    const handleAvatarChange = () => setAvatar(localStorage.getItem('avatar'));
    const handleNameChange = () => setUserName(localStorage.getItem('userName') || 'Admin User');

    window.addEventListener('avatarChanged', handleAvatarChange);
    window.addEventListener('nameChanged', handleNameChange);

    const handleClickOutside = (event) => {
      if (notifRef.current && !notifRef.current.contains(event.target)) {
        setShowNotifications(false);
      }
      if (profileRef.current && !profileRef.current.contains(event.target)) {
        setShowProfile(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);

    return () => {
      window.removeEventListener('avatarChanged', handleAvatarChange);
      window.removeEventListener('nameChanged', handleNameChange);
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('token');
    window.location.href = '/login';
  };

  const notifications = [
    {
      id: 1,
      title: t('CriticalMoisture'),
      time: '2 mins ago',
      icon: <AlertTriangle size={16} color="var(--accent-warning)" />,
      desc: 'Field #3 is below 20%'
    },
    {
      id: 2,
      title: t('SystemUpdate'),
      time: '1 hour ago',
      icon: <CheckCircle2 size={16} color="var(--accent-primary)" />,
      desc: 'Firmware v2.4 installed'
    }
  ];

  return (
    <header style={{
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      marginBottom: '2rem',
      position: 'relative'
    }}>
      <div>
        <h1 style={{ margin: 0, fontSize: '1.8rem' }}>{t('Dashboard')}</h1>
        <p className="text-muted" style={{ margin: 0 }}>{t('WelcomeBack')}</p>
      </div>

      <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
        {/* Notifications */}
        <div className="dropdown-container" ref={notifRef}>
          <button 
            className="btn btn-secondary" 
            style={{ padding: '0.5rem', borderRadius: '50%', position: 'relative' }}
            onClick={() => {
              setShowNotifications(!showNotifications);
              setShowProfile(false);
            }}
          >
            <Bell size={20} />
            <span className="notification-dot"></span>
          </button>

          {showNotifications && (
            <div className="dropdown-menu">
              <div className="dropdown-header">{t('Notifications')}</div>
              {notifications.map(n => (
                <div key={n.id} className="notification-item">
                  <div style={{ display: 'flex', gap: '0.75rem' }}>
                    <div style={{ marginTop: '0.25rem' }}>{n.icon}</div>
                    <div>
                      <span className="notification-title">{n.title}</span>
                      <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-muted)' }}>{n.desc}</p>
                      <span className="notification-time">{n.time}</span>
                    </div>
                  </div>
                </div>
              ))}
              <div className="dropdown-divider"></div>
              <button className="dropdown-item" style={{ justifyContent: 'center', color: 'var(--accent-primary)', fontWeight: 600 }}>
                {t('ViewAll')}
              </button>
            </div>
          )}
        </div>

        {/* Profile */}
        <div className="dropdown-container" ref={profileRef}>
          <div 
            onClick={() => {
              setShowProfile(!showProfile);
              setShowNotifications(false);
            }}
            style={{ 
              display: 'flex', 
              alignItems: 'center', 
              gap: '0.75rem', 
              background: 'var(--bg-card)', 
              padding: '0.5rem 1rem', 
              borderRadius: '2rem', 
              border: '1px solid var(--border-color)',
              cursor: 'pointer',
              transition: 'all 0.2s',
              userSelect: 'none'
            }}
            className="profile-trigger"
          >
            {avatar ? (
              <img src={avatar} alt="Avatar" style={{ width: '24px', height: '24px', borderRadius: '50%', objectFit: 'cover' }} />
            ) : (
              <User size={20} className="text-accent" />
            )}
            <span style={{ fontWeight: 500 }}>{userName}</span>
            <ChevronDown size={16} className="text-muted" style={{ transform: showProfile ? 'rotate(180deg)' : 'rotate(0)', transition: 'transform 0.2s' }} />
          </div>

          {showProfile && (
            <div className="dropdown-menu">
              <div className="dropdown-header">{t('Profile')}</div>
              <button className="dropdown-item" onClick={() => { navigate('/settings'); setShowProfile(false); }}>
                <User size={18} />
                <span>{t('MyProfile')}</span>
              </button>
              <button className="dropdown-item" onClick={() => { navigate('/settings'); setShowProfile(false); }}>
                <Settings size={18} />
                <span>{t('AccountSettings')}</span>
              </button>
              <div className="dropdown-divider"></div>
              <button 
                className="dropdown-item" 
                onClick={handleLogout}
                style={{ color: 'var(--accent-warning)' }}
              >
                <LogOut size={18} />
                <span>{t('Logout')}</span>
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};

export default Header;

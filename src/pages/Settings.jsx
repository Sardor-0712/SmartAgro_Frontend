import React, { useState, useRef } from 'react';
import { User, Bell, Shield, Smartphone, Sliders, Check, Camera } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

const Settings = () => {
  const { t, setLanguage } = useLanguage();
  const [activeTab, setActiveTab] = useState('profile');
  const [isSaving, setIsSaving] = useState(false);
  const [saveSuccess, setSaveSuccess] = useState(false);
  const [showPasswordForm, setShowPasswordForm] = useState(false);
  const [avatar, setAvatar] = useState(localStorage.getItem('avatar') || null);
  const fileInputRef = useRef(null);

  // Profile State
  const [profile, setProfile] = useState({
    fullName: localStorage.getItem('userName') || 'Admin User',
    email: 'sardorboltayev491@gmail.com',
    phone: '+998 94 869 12 19',
    role: 'System Administrator'
  });

  // Preferences State
  const [preferences, setPreferences] = useState({
    language: localStorage.getItem('language') || 'English',
    theme: localStorage.getItem('theme') || 'Dark',
    units: 'Metric (°C, L, Ha)'
  });

  // Notifications State
  const [notifications, setNotifications] = useState({
    emailAlerts: true,
    smsAlerts: false,
    criticalMoisture: true,
    weeklyReports: true
  });

  // Security State
  const [security, setSecurity] = useState({
    twoFactor: localStorage.getItem('twoFactor') === 'true',
    lastPasswordChange: '2026-03-15'
  });

  // Devices State
  const [devices, setDevices] = useState([
    { id: 1, name: 'iPhone 13 Pro', location: 'Tashkent, Uzbekistan', status: 'Active Now', current: true },
    { id: 2, name: 'Redmi 10 C', location: 'Tashkent, Uzbekistan', status: 'Last active 5 mins ago', current: false },
    { id: 3, name: 'Windows 11 Chrome', location: 'Tashkent, Uzbekistan', status: 'Last active 2 hours ago', current: false },
    { id: 4, name: 'iPad Air', location: 'Samarkand, Uzbekistan', status: 'Last active 3 days ago', current: false }
  ]);

  const handleRevokeDevice = (id) => {
    setDevices(devices.filter(device => device.id !== id));
  };

  const handleSave = () => {
    setIsSaving(true);
    
    // Save to localStorage
    localStorage.setItem('userName', profile.fullName);
    localStorage.setItem('userEmail', profile.email);
    localStorage.setItem('userPhone', profile.phone);
    localStorage.setItem('twoFactor', security.twoFactor);
    
    // Dispatch event to notify other components (like Header)
    window.dispatchEvent(new Event('nameChanged'));

    // Simulate API call
    setTimeout(() => {
      setIsSaving(false);
      setSaveSuccess(true);
      setTimeout(() => setSaveSuccess(false), 3000);
    }, 1000);
  };

  const handleAvatarChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setAvatar(reader.result);
        localStorage.setItem('avatar', reader.result);
        window.dispatchEvent(new Event('avatarChanged'));
      };
      reader.readAsDataURL(file);
    }
  };

  const handleThemeChange = (e) => {
    const newTheme = e.target.value;
    setPreferences({...preferences, theme: newTheme});
    localStorage.setItem('theme', newTheme);
    window.dispatchEvent(new Event('themeChanged'));
  };

  const renderContent = () => {
    switch (activeTab) {
      case 'profile':
        return (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
            <h3 style={{ borderBottom: '1px solid var(--border-color)', paddingBottom: '1rem', margin: 0 }}>{t('ProfileInformation')}</h3>
            
            <div style={{ display: 'flex', alignItems: 'center', gap: '2rem' }}>
              <div 
                onClick={() => fileInputRef.current.click()}
                style={{ 
                width: '100px', height: '100px', borderRadius: '50%', background: 'var(--bg-card-hover)', 
                display: 'flex', alignItems: 'center', justifyContent: 'center', border: '2px solid var(--accent-primary)',
                position: 'relative', overflow: 'hidden', cursor: 'pointer'
              }}>
                {avatar ? (
                  <img src={avatar} alt="Profile" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                ) : (
                  <User size={40} className="text-muted" />
                )}
                <div style={{ position: 'absolute', bottom: 0, width: '100%', background: 'rgba(0,0,0,0.6)', padding: '4px', textAlign: 'center' }}>
                  <Camera size={14} color="white" />
                </div>
              </div>
              <div>
                <input 
                  type="file" 
                  ref={fileInputRef} 
                  onChange={handleAvatarChange} 
                  accept="image/png, image/jpeg, image/gif" 
                  style={{ display: 'none' }} 
                />
                <button className="btn btn-primary" onClick={() => fileInputRef.current.click()} style={{ marginBottom: '0.5rem' }}>{t('ChangeAvatar')}</button>
                <p className="text-muted" style={{ fontSize: '0.85rem' }}>{t('AvatarHint')}</p>
              </div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }}>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                <label className="text-muted" style={{ fontSize: '0.9rem' }}>{t('FullName')}</label>
                <input type="text" value={profile.fullName} onChange={(e) => setProfile({...profile, fullName: e.target.value})} style={inputStyle} />
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                <label className="text-muted" style={{ fontSize: '0.9rem' }}>{t('EmailAddress')}</label>
                <input type="email" value={profile.email} onChange={(e) => setProfile({...profile, email: e.target.value})} style={inputStyle} />
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                <label className="text-muted" style={{ fontSize: '0.9rem' }}>{t('PhoneNumber')}</label>
                <input type="tel" value={profile.phone} onChange={(e) => setProfile({...profile, phone: e.target.value})} style={inputStyle} />
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                <label className="text-muted" style={{ fontSize: '0.9rem' }}>{t('Role')}</label>
                <input type="text" value={profile.role} disabled style={{...inputStyle, background: 'rgba(255,255,255,0.02)', color: 'var(--text-muted)', cursor: 'not-allowed'}} />
              </div>
            </div>
          </div>
        );

      case 'preferences':
        return (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
            <h3 style={{ borderBottom: '1px solid var(--border-color)', paddingBottom: '1rem', margin: 0 }}>{t('SystemPrefs')}</h3>
            
            <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '1.5rem' }}>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                <label className="text-muted" style={{ fontSize: '0.9rem' }}>{t('Language')}</label>
                <select value={preferences.language} onChange={(e) => {
                  setPreferences({...preferences, language: e.target.value});
                  setLanguage(e.target.value);
                }} style={inputStyle}>
                  <option value="English">English</option>
                  <option value="Uzbek">Uzbek</option>
                  <option value="Russian">Russian</option>
                </select>
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                <label className="text-muted" style={{ fontSize: '0.9rem' }}>{t('Theme')}</label>
                <select value={preferences.theme} onChange={handleThemeChange} style={inputStyle}>
                  <option value="Dark">Dark</option>
                  <option value="Light">Light</option>
                </select>
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                <label className="text-muted" style={{ fontSize: '0.9rem' }}>{t('MeasUnits')}</label>
                <select value={preferences.units} onChange={(e) => setPreferences({...preferences, units: e.target.value})} style={inputStyle}>
                  <option>Metric (°C, L, Ha)</option>
                  <option>Imperial (°F, Gal, Acres)</option>
                </select>
              </div>
            </div>
          </div>
        );

      case 'notifications':
        return (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
            <h3 style={{ borderBottom: '1px solid var(--border-color)', paddingBottom: '1rem', margin: 0 }}>{t('NotifSettings')}</h3>
            
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
              <ToggleItem 
                title={t('EmailAlerts')}
                description={t('EmailAlertsDesc')}
                checked={notifications.emailAlerts}
                onChange={(v) => setNotifications({...notifications, emailAlerts: v})}
              />
              <ToggleItem 
                title={t('SMSAlerts')}
                description={t('SMSAlertsDesc')}
                checked={notifications.smsAlerts}
                onChange={(v) => setNotifications({...notifications, smsAlerts: v})}
              />
              <ToggleItem 
                title={t('CritMoistAlerts')}
                description={t('CritMoistAlertsDesc')}
                checked={notifications.criticalMoisture}
                onChange={(v) => setNotifications({...notifications, criticalMoisture: v})}
              />
              <ToggleItem 
                title={t('WeeklyReports')}
                description={t('WeeklyReportsDesc')}
                checked={notifications.weeklyReports}
                onChange={(v) => setNotifications({...notifications, weeklyReports: v})}
              />
            </div>
          </div>
        );

      case 'security':
        return (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
            <h3 style={{ borderBottom: '1px solid var(--border-color)', paddingBottom: '1rem', margin: 0 }}>{t('SecuritySettings')}</h3>
            
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                <div>
                  <h4 style={{ margin: 0 }}>{t('ChangePassword')}</h4>
                  <p className="text-muted" style={{ fontSize: '0.85rem', margin: 0 }}>{t('LastChanged')} {security.lastPasswordChange}</p>
                </div>
                {!showPasswordForm ? (
                  <button className="btn btn-secondary" onClick={() => setShowPasswordForm(true)}>{t('UpdatePassword')}</button>
                ) : (
                  <div style={{ background: 'var(--bg-dark)', padding: '1rem', borderRadius: '8px', border: '1px solid var(--border-color)', display: 'flex', flexDirection: 'column', gap: '1rem', minWidth: '300px' }}>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                      <label className="text-muted" style={{ fontSize: '0.9rem' }}>{t('CurrentPassword')}</label>
                      <input type="password" style={inputStyle} />
                    </div>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                      <label className="text-muted" style={{ fontSize: '0.9rem' }}>{t('NewPassword')}</label>
                      <input type="password" style={inputStyle} />
                    </div>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                      <label className="text-muted" style={{ fontSize: '0.9rem' }}>{t('ConfirmNewPassword')}</label>
                      <input type="password" style={inputStyle} />
                    </div>
                    <div style={{ display: 'flex', gap: '0.5rem', justifyContent: 'flex-end', marginTop: '0.5rem' }}>
                      <button className="btn btn-secondary" onClick={() => setShowPasswordForm(false)} style={{ padding: '0.5rem 1rem', fontSize: '0.85rem' }}>{t('Cancel')}</button>
                      <button className="btn btn-primary" onClick={() => {
                        setShowPasswordForm(false);
                        setSecurity({...security, lastPasswordChange: new Date().toISOString().split('T')[0]});
                        handleSave();
                      }} style={{ padding: '0.5rem 1rem', fontSize: '0.85rem' }}>{t('SavePassword')}</button>
                    </div>
                  </div>
                )}
              </div>
              
              <hr style={{ border: 'none', borderTop: '1px solid var(--border-color)' }} />
              
              <ToggleItem 
                title={t('TwoFactor')}
                description={t('TwoFactorDesc')}
                checked={security.twoFactor}
                onChange={(v) => setSecurity({...security, twoFactor: v})}
              />
            </div>
          </div>
        );

      case 'devices':
        return (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
            <h3 style={{ borderBottom: '1px solid var(--border-color)', paddingBottom: '1rem', margin: 0 }}>{t('ConnectedDevices')}</h3>
            
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              {devices.map(device => (
                <div key={device.id} style={{ background: 'var(--bg-dark)', padding: '1rem', borderRadius: '8px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                    {device.name.toLowerCase().includes('iphone') || device.name.toLowerCase().includes('android') ? 
                      <Smartphone size={24} className={device.current ? "text-accent" : "text-muted"} /> : 
                      <Sliders size={24} className={device.current ? "text-accent" : "text-muted"} />
                    }
                    <div>
                      <h4 style={{ margin: 0 }}>{device.name}</h4>
                      <p className="text-muted" style={{ fontSize: '0.85rem', margin: 0 }}>{device.location} • {device.status}</p>
                    </div>
                  </div>
                  {device.current ? (
                    <span style={{ color: 'var(--accent-primary)', fontSize: '0.85rem', fontWeight: 600 }}>{t('CurrentDevice') || 'Hozirgi qurilma'}</span>
                  ) : (
                    <button 
                      className="btn btn-secondary" 
                      onClick={() => handleRevokeDevice(device.id)}
                      style={{ padding: '0.25rem 0.75rem', fontSize: '0.85rem', color: 'var(--accent-warning)', borderColor: 'var(--accent-warning)' }}
                    >
                      {t('RevokeAccess') || 'Kirishni bekor qilish'}
                    </button>
                  )}
                </div>
              ))}
            </div>
          </div>
        );
      
      default:
        return null;
    }
  };

  return (
    <div className="animate-fade-in" style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
      <div>
        <h2>{t('SystemSettings')}</h2>
        <p className="text-muted">{t('ManageProfile')}</p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '250px 1fr', gap: '2rem' }}>
        
        {/* Settings Navigation */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
          <SettingsTab icon={<User size={18} />} label={t('ProfileInfo')} active={activeTab === 'profile'} onClick={() => setActiveTab('profile')} />
          <SettingsTab icon={<Sliders size={18} />} label={t('SystemPrefs')} active={activeTab === 'preferences'} onClick={() => setActiveTab('preferences')} />
          <SettingsTab icon={<Bell size={18} />} label={t('Notifications')} active={activeTab === 'notifications'} onClick={() => setActiveTab('notifications')} />
          <SettingsTab icon={<Shield size={18} />} label={t('Security')} active={activeTab === 'security'} onClick={() => setActiveTab('security')} />
          <SettingsTab icon={<Smartphone size={18} />} label={t('ConnectedDevices')} active={activeTab === 'devices'} onClick={() => setActiveTab('devices')} />
        </div>

        {/* Settings Content */}
        <div className="glass-card" style={{ display: 'flex', flexDirection: 'column', gap: '2rem', position: 'relative' }}>
          
          {renderContent()}

          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '1rem', borderTop: '1px solid var(--border-color)', paddingTop: '1.5rem' }}>
            <div>
              {saveSuccess && <span style={{ color: 'var(--accent-primary)', display: 'flex', alignItems: 'center', gap: '0.5rem' }}><Check size={18} /> {t('SavedSuccessfully')}</span>}
            </div>
            <div style={{ display: 'flex', gap: '1rem' }}>
              <button className="btn btn-secondary">{t('Cancel')}</button>
              <button className="btn btn-primary" onClick={handleSave} disabled={isSaving} style={{ minWidth: '130px' }}>
                {isSaving ? 'Saving...' : t('SaveChanges')}
              </button>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};

// Reusable Styles and Components
const inputStyle = {
  padding: '0.75rem 1rem', 
  background: 'var(--bg-dark)', 
  border: '1px solid var(--border-color)',
  borderRadius: '8px', 
  color: 'var(--text-main)', 
  outline: 'none',
  transition: 'border-color 0.2s'
};

const SettingsTab = ({ icon, label, active, onClick }) => (
  <button onClick={onClick} style={{
    display: 'flex', alignItems: 'center', gap: '0.75rem', padding: '0.875rem 1rem',
    background: active ? 'var(--bg-card)' : 'transparent', border: 'none', borderRadius: '8px',
    color: active ? 'var(--text-main)' : 'var(--text-muted)', cursor: 'pointer',
    textAlign: 'left', fontWeight: active ? 500 : 400,
    transition: 'all 0.2s', borderLeft: active ? '3px solid var(--accent-primary)' : '3px solid transparent'
  }}>
    {icon}
    {label}
  </button>
);

const ToggleItem = ({ title, description, checked, onChange }) => (
  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
    <div>
      <h4 style={{ margin: 0 }}>{title}</h4>
      <p className="text-muted" style={{ fontSize: '0.85rem', margin: 0 }}>{description}</p>
    </div>
    <label style={{ position: 'relative', display: 'inline-block', width: '50px', height: '24px' }}>
      <input type="checkbox" checked={checked} onChange={(e) => onChange(e.target.checked)} style={{ opacity: 0, width: 0, height: 0 }} />
      <span style={{
        position: 'absolute', cursor: 'pointer', top: 0, left: 0, right: 0, bottom: 0,
        backgroundColor: checked ? 'var(--accent-primary)' : 'var(--border-color)', transition: '.4s', borderRadius: '34px'
      }}>
        <span style={{
          position: 'absolute', content: '""', height: '16px', width: '16px', left: '4px', bottom: '4px',
          backgroundColor: 'white', transition: '.4s', borderRadius: '50%', transform: checked ? 'translateX(26px)' : 'translateX(0)'
        }}></span>
      </span>
    </label>
  </div>
);

export default Settings;

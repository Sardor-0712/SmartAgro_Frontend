import React, { useState } from 'react';
import { Droplets, Power } from 'lucide-react';
import axios from 'axios';
import { useLanguage } from '../context/LanguageContext';

const ControlPanel = ({ fieldId, isWatering, onToggle }) => {
  const { t } = useLanguage();
  const [loading, setLoading] = useState(false);

  const handleToggle = async () => {
    setLoading(true);
    try {
      if (isWatering) {
        await axios.post(`http://localhost:5000/api/irrigation/stop/${fieldId}`);
      } else {
        await axios.post(`http://localhost:5000/api/irrigation/start`, { fieldId, duration: 15 });
      }
      onToggle(!isWatering);
    } catch (error) {
      console.error("Failed to toggle irrigation", error);
      alert(`Xatolik yuz berdi: ${error.response?.data?.message || error.message}`);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="glass-card" style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
      <h3 style={{ margin: 0, display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
        <Droplets className="text-accent" /> {t('ControlPanel')}
      </h3>
      
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '1rem', background: 'var(--bg-dark)', borderRadius: '8px' }}>
        <div>
          <span style={{ display: 'block', fontWeight: 600 }}>{t('ManualIrrigation')}</span>
          <span className="text-muted" style={{ fontSize: '0.85rem' }}>{t('Status')}: {isWatering ? t('Active') : t('Standby')}</span>
        </div>
        
        <button 
          onClick={handleToggle}
          disabled={loading}
          className={`btn ${isWatering ? 'btn-danger' : 'btn-primary'}`}
          style={{ opacity: loading ? 0.7 : 1 }}
        >
          <Power size={18} />
          {isWatering ? t('StopWatering') : t('StartWatering')}
        </button>
      </div>

      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '1rem', background: 'var(--bg-dark)', borderRadius: '8px' }}>
        <div>
          <span style={{ display: 'block', fontWeight: 600 }}>{t('SmartOptimizer')}</span>
          <span className="text-muted" style={{ fontSize: '0.85rem' }}>{t('AIControls')}</span>
        </div>
        
        <label style={{ position: 'relative', display: 'inline-block', width: '50px', height: '24px' }}>
          <input type="checkbox" defaultChecked style={{ opacity: 0, width: 0, height: 0 }} />
          <span style={{
            position: 'absolute', cursor: 'pointer', top: 0, left: 0, right: 0, bottom: 0,
            backgroundColor: 'var(--accent-primary)', transition: '.4s', borderRadius: '34px'
          }}>
            <span style={{
              position: 'absolute', content: '""', height: '16px', width: '16px', left: '4px', bottom: '4px',
              backgroundColor: 'white', transition: '.4s', borderRadius: '50%', transform: 'translateX(26px)'
            }}></span>
          </span>
        </label>
      </div>
    </div>
  );
};

export default ControlPanel;

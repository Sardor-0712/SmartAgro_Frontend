import React, { useState, useEffect } from 'react';
import { Clock, Calendar, CheckCircle2, XCircle, Droplets } from 'lucide-react';
import axios from 'axios';
import { useLanguage } from '../context/LanguageContext';

const Irrigation = () => {
  const { t } = useLanguage();
  const [schedules, setSchedules] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchSchedules = async () => {
    try {
      const res = await axios.get('http://localhost:5000/api/irrigation');
      setSchedules(res.data);
    } catch (err) {
      console.error("Fetch schedules error", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchSchedules();
  }, []);

  const totalWater = schedules.reduce((sum, s) => sum + (s.waterUsed || 0), 0);
  const completedCount = schedules.filter(s => s.status === 'completed').length;
  const activeCount = schedules.filter(s => s.status === 'active').length;

  return (
    <div className="animate-fade-in" style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
      <div>
        <h2>{t('IrrigationManagement')}</h2>
        <p className="text-muted">{t('MonitorSchedule')}</p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1.5rem' }}>
        <div className="glass-card" style={{ display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
          <div style={{ padding: '1rem', background: 'rgba(59, 130, 246, 0.1)', borderRadius: '50%' }}>
            <Droplets size={32} className="text-secondary" />
          </div>
          <div>
            <span className="text-muted" style={{ fontSize: '0.9rem' }}>{t('TotalWaterUsed')}</span>
            <h3 style={{ margin: 0, fontSize: '1.8rem' }}>{totalWater.toLocaleString()} L</h3>
          </div>
        </div>
        
        <div className="glass-card" style={{ display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
          <div style={{ padding: '1rem', background: 'rgba(16, 185, 129, 0.1)', borderRadius: '50%' }}>
            <CheckCircle2 size={32} className="text-accent" />
          </div>
          <div>
            <span className="text-muted" style={{ fontSize: '0.9rem' }}>{t('CompletedSessions')}</span>
            <h3 style={{ margin: 0, fontSize: '1.8rem' }}>{completedCount}</h3>
          </div>
        </div>

        <div className="glass-card" style={{ display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
          <div style={{ padding: '1rem', background: 'rgba(245, 158, 11, 0.1)', borderRadius: '50%' }}>
            <Clock size={32} style={{ color: '#f59e0b' }} />
          </div>
          <div>
            <span className="text-muted" style={{ fontSize: '0.9rem' }}>{t('UpcomingSchedules')}</span>
            <h3 style={{ margin: 0, fontSize: '1.8rem' }}>{activeCount}</h3>
          </div>
        </div>
      </div>

      <div className="glass-card">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
          <h3 style={{ margin: 0 }}>{t('IrrigationLogs')}</h3>
          <button className="btn btn-secondary" onClick={fetchSchedules}><Calendar size={16} /> {t('FilterByDate')}</button>
        </div>

        <div style={{ overflowX: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
            <thead>
              <tr style={{ borderBottom: '1px solid var(--border-color)', color: 'var(--text-muted)' }}>
                <th style={{ padding: '1rem' }}>{t('Field')}</th>
                <th style={{ padding: '1rem' }}>{t('DateAndTime')}</th>
                <th style={{ padding: '1rem' }}>{t('Duration')}</th>
                <th style={{ padding: '1rem' }}>{t('WaterUsed')}</th>
                <th style={{ padding: '1rem' }}>{t('Mode')}</th>
                <th style={{ padding: '1rem' }}>{t('Status')}</th>
              </tr>
            </thead>
            <tbody>
              {loading ? (
                <tr><td colSpan="6" style={{ textAlign: 'center', padding: '2rem' }}>Loading logs...</td></tr>
              ) : schedules.length === 0 ? (
                <tr><td colSpan="6" style={{ textAlign: 'center', padding: '2rem' }}>No irrigation logs found.</td></tr>
              ) : schedules.map(sched => (
                <tr key={sched._id} style={{ borderBottom: '1px solid var(--border-color)' }}>
                  <td style={{ padding: '1rem', fontWeight: 500 }}>{sched.fieldId?.name || 'Unknown Field'}</td>
                  <td style={{ padding: '1rem' }}>
                    {new Date(sched.startTime).toLocaleDateString()} 
                    <span className="text-muted" style={{ marginLeft: '0.5rem' }}>
                      {new Date(sched.startTime).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                    </span>
                  </td>
                  <td style={{ padding: '1rem' }}>{sched.duration} mins</td>
                  <td style={{ padding: '1rem' }}>{sched.waterUsed} L</td>
                  <td style={{ padding: '1rem' }}>
                    <span style={{ 
                      padding: '0.2rem 0.6rem', 
                      borderRadius: '4px', 
                      fontSize: '0.8rem',
                      background: sched.mode === 'auto' ? 'rgba(16, 185, 129, 0.1)' : 'rgba(148, 163, 184, 0.1)',
                      color: sched.mode === 'auto' ? 'var(--accent-primary)' : 'var(--text-main)'
                    }}>
                      {t(sched.mode === 'auto' ? 'Auto' : 'Manual')}
                    </span>
                  </td>
                  <td style={{ padding: '1rem' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                      {sched.status === 'completed' ? (
                        <CheckCircle2 size={16} className="text-accent" />
                      ) : sched.status === 'active' ? (
                        <Droplets size={16} className="text-secondary" />
                      ) : (
                        <Clock size={16} style={{ color: '#f59e0b' }} />
                      )}
                      {t(sched.status.charAt(0).toUpperCase() + sched.status.slice(1))}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Irrigation;

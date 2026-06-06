import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Droplets, ThermometerSun, CloudRain, Activity } from 'lucide-react';
import StatCard from '../components/StatCard';
import ChartWidget from '../components/ChartWidget';
import MapWidget from '../components/MapWidget';
import ControlPanel from '../components/ControlPanel';
import SMSNotification from '../components/SMSNotification';
import { useLanguage } from '../context/LanguageContext';

const Dashboard = ({ socket }) => {
  const { t } = useLanguage();
  const [fields, setFields] = useState([]);
  const [selectedField, setSelectedField] = useState(null);
  const [sensorDataHistory, setSensorDataHistory] = useState([]);
  const [currentData, setCurrentData] = useState({
    moisture: 45,
    temperature: 24,
    humidity: 55
  });
  const [isWatering, setIsWatering] = useState(false);
  const [alerts, setAlerts] = useState([]);
  const [sms, setSms] = useState(null);

  useEffect(() => {
    const fetchFields = async () => {
      try {
        const response = await axios.get('http://localhost:5000/api/fields');
        if (response.data && response.data.length > 0) {
          setFields(response.data);
          setSelectedField(response.data[0]);
        } else {
          // Fallback if DB empty
          const demoFields = [
            { _id: '60d0fe4f5311236168a109cb', name: 'North Corn Field', location: { lat: 41.311081, lng: 69.240562 }, moisture: 45, status: 'Healthy' }
          ];
          setFields(demoFields);
          setSelectedField(demoFields[0]);
        }
      } catch (err) {
        console.error("Fetch fields error", err);
      }
    };
    
    fetchFields();

    const initialChartData = Array.from({ length: 20 }).map((_, i) => ({
      time: new Date(Date.now() - (20 - i) * 60000).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'}),
      moisture: 40 + Math.random() * 10,
      temperature: 25 + Math.random() * 5
    }));
    setSensorDataHistory(initialChartData);
  }, []);

  useEffect(() => {
    const fetchStatus = async () => {
      if (selectedField) {
        try {
          // Fetch current status
          const statusRes = await axios.get(`http://localhost:5000/api/irrigation/status/${selectedField._id}`);
          setIsWatering(statusRes.data.isWatering);

          // Fetch historical data for charts
          const dataRes = await axios.get(`http://localhost:5000/api/sensor-data/field/${selectedField._id}`);
          if (dataRes.data && dataRes.data.length > 0) {
            const formatted = dataRes.data.reverse().map(d => ({
              time: new Date(d.timestamp).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'}),
              moisture: d.soilMoisture,
              temperature: d.temperature
            }));
            setSensorDataHistory(formatted);
            
            // Set current stats from latest reading
            const latest = dataRes.data[dataRes.data.length - 1];
            setCurrentData({
              moisture: latest.soilMoisture,
              temperature: latest.temperature,
              humidity: latest.humidity
            });
          }
        } catch (err) {
          console.error("Fetch data error", err);
        }
      }
    };
    fetchStatus();
  }, [selectedField]);

  useEffect(() => {
    if (socket) {
      socket.on('sensorDataUpdate', (data) => {
        if (selectedField && data.fieldId === selectedField._id) {
          setCurrentData({
            moisture: data.soilMoisture,
            temperature: data.temperature,
            humidity: data.humidity
          });
        }

        const timeString = new Date(data.timestamp || Date.now()).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit', second:'2-digit'});
        
        setSensorDataHistory(prev => {
          const newData = [...prev, { time: timeString, moisture: data.soilMoisture, temperature: data.temperature }];
          return newData.slice(-20);
        });
      });

      socket.on('irrigationStarted', (data) => {
        if (selectedField && data.fieldId === selectedField._id) {
          setIsWatering(true);
        }
      });

      socket.on('irrigationStopped', (data) => {
        if (selectedField && data.fieldId === selectedField._id) {
          setIsWatering(false);
        }
      });

      socket.on('alert', (alertData) => {
        setAlerts(prev => [alertData, ...prev].slice(0, 5));
      });

      socket.on('smsReceived', (data) => {
        setSms(data);
        // Auto clear after 10 seconds
        setTimeout(() => setSms(null), 10000);
      });
    }
    
    return () => {
      if (socket) {
        socket.off('sensorDataUpdate');
        socket.off('irrigationStarted');
        socket.off('irrigationStopped');
        socket.off('alert');
        socket.off('smsReceived');
      }
    };
  }, [socket, selectedField]);

  // Format fields for map
  const mapFields = fields.map(f => ({
    id: f._id,
    name: f.name,
    lat: f.location.lat,
    lng: f.location.lng,
    moisture: f._id === selectedField?._id ? (selectedField.moisture || f.moisture) : f.moisture,
    status: f._id === selectedField?._id ? (selectedField.status || f.status) : f.status
  }));

  const displayData = selectedField ? {
    moisture: selectedField.moisture || currentData.moisture,
    temperature: currentData.temperature,
    humidity: currentData.humidity
  } : currentData;

  return (
    <div className="animate-fade-in" style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
      <SMSNotification sms={sms} onClear={() => setSms(null)} />
      
      {/* Top Header & Stats */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
        <div style={{ flex: 1, marginRight: '2rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1.5rem' }}>
             <h2 style={{ margin: 0 }}>{selectedField ? selectedField.name : t('Dashboard')}</h2>
             {selectedField && (
               <button 
                 onClick={() => setSelectedField(null)} 
                 className="btn btn-secondary" 
                 style={{ padding: '0.25rem 0.75rem', fontSize: '0.8rem' }}
               >
                 {t('Cancel')}
               </button>
             )}
          </div>
          
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1.5rem' }}>
            <StatCard 
              title={t('SoilMoisture')} 
              value={`${displayData.moisture}`} 
              unit="%" 
              icon={<Droplets size={24} />} 
              colorClass="text-accent"
              trend={isWatering ? 5.2 : -1.1}
            />
            <StatCard 
              title={t('AirTemp')} 
              value={`${displayData.temperature}`} 
              unit="°C" 
              icon={<ThermometerSun size={24} />} 
              colorClass="text-warning"
            />
            <StatCard 
              title={t('Humidity')} 
              value={`${displayData.humidity}`} 
              unit="%" 
              icon={<CloudRain size={24} />} 
              colorClass="text-secondary"
            />
          </div>
        </div>

        {/* Right Panel: Control Panel */}
        <div style={{ width: '350px' }}>
          {selectedField ? (
            <ControlPanel 
              fieldId={selectedField._id} 
              isWatering={isWatering} 
              onToggle={() => setIsWatering(!isWatering)} 
            />
          ) : (
            <div className="glass-card" style={{ height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', textAlign: 'center', color: 'var(--text-muted)', minHeight: '200px' }}>
              <p>{t('SelectFieldPlaceholder')}</p>
            </div>
          )}
        </div>
      </div>

      {/* Alerts */}
      {alerts.length > 0 && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
          {alerts.map((alert, idx) => (
            <div key={idx} style={{ 
              padding: '1rem', background: 'rgba(239, 68, 68, 0.1)', border: '1px solid var(--accent-warning)', 
              borderRadius: '8px', color: 'var(--accent-warning)', display: 'flex', alignItems: 'center', gap: '0.5rem' 
            }}>
              <Activity size={20} />
              {alert.fieldName}: {t(alert.messageKey)}
            </div>
          ))}
        </div>
      )}

      {/* Main Charts & Map Grid */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '2rem' }}>
        <ChartWidget data={sensorDataHistory} />
        
        <div>
          <h3 style={{ marginBottom: '1rem' }}>{t('GlobalFieldMap')}</h3>
          <MapWidget fields={mapFields} onMarkerClick={setSelectedField} />
        </div>
      </div>
      
    </div>
  );
};

export default Dashboard;

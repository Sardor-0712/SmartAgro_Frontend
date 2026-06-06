import React, { useState, useEffect } from 'react';
import { Map, Leaf, Maximize, Plus, X } from 'lucide-react';
import axios from 'axios';
import MapWidget from '../components/MapWidget';
import { useLanguage } from '../context/LanguageContext';

const Fields = () => {
  const { t } = useLanguage();
  const [fields, setFields] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [newField, setNewField] = useState({
    name: '',
    cropType: 'Corn',
    areaSize: '',
    lat: 41.3110,
    lng: 69.2405
  });

  const fetchFields = async () => {
    try {
      const res = await axios.get('http://localhost:5000/api/fields');
      setFields(res.data);
    } catch (err) {
      console.error("Fetch fields error", err);
    }
  };

  useEffect(() => {
    fetchFields();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post('http://localhost:5000/api/fields', {
        name: newField.name,
        cropType: newField.cropType,
        areaSize: Number(newField.areaSize),
        location: { lat: Number(newField.lat), lng: Number(newField.lng) }
      });
      setShowModal(false);
      setNewField({ name: '', cropType: 'Corn', areaSize: '', lat: 41.3110, lng: 69.2405 });
      fetchFields();
    } catch (err) {
      console.error("Add field error", err);
      alert("Failed to add field");
    }
  };

  return (
    <div className="animate-fade-in" style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div>
          <h2>{t('MyFields')}</h2>
          <p className="text-muted">{t('ManageAgri')}</p>
        </div>
        <button className="btn btn-primary" onClick={() => setShowModal(true)}>
          <Plus size={18} /> {t('AddNewField')}
        </button>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '1.5rem' }}>
        {fields.map(field => (
          <div key={field._id} className="glass-card" style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
              <h3 style={{ margin: 0, fontSize: '1.2rem' }}>{field.name}</h3>
              <span style={{ 
                padding: '0.25rem 0.75rem', 
                borderRadius: '1rem', 
                fontSize: '0.8rem', 
                fontWeight: 600,
                backgroundColor: 'rgba(16, 185, 129, 0.2)',
                color: 'var(--accent-primary)'
              }}>
                {t('Healthy')}
              </span>
            </div>
            
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', marginTop: '0.5rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--text-muted)' }}>
                <Leaf size={16} /> <span>{t('Crop')}: <strong style={{ color: 'var(--text-main)' }}>{t(field.cropType)}</strong></span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--text-muted)' }}>
                <Maximize size={16} /> <span>{t('Area')}: <strong style={{ color: 'var(--text-main)' }}>{field.areaSize} Ha</strong></span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--text-muted)' }}>
                <Map size={16} /> <span>{t('Location')}: <strong style={{ color: 'var(--text-main)' }}>{field.location?.lat.toFixed(4)}, {field.location?.lng.toFixed(4)}</strong></span>
              </div>
            </div>

            <div style={{ marginTop: 'auto', paddingTop: '1rem', borderTop: '1px solid var(--border-color)' }}>
              <button className="btn btn-secondary" style={{ width: '100%' }}>{t('ViewDetails')}</button>
            </div>
          </div>
        ))}
      </div>

      {/* Add Field Modal */}
      {showModal && (
        <div style={{
          position: 'fixed', top: 0, left: 0, right: 0, bottom: 0,
          background: 'rgba(0,0,0,0.8)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 2000,
          padding: '1rem'
        }}>
          <div className="glass-card animate-fade-in" style={{ width: '100%', maxWidth: '500px', position: 'relative' }}>
            <button 
              onClick={() => setShowModal(false)}
              style={{ position: 'absolute', top: '1.5rem', right: '1.5rem', background: 'transparent', border: 'none', color: 'var(--text-muted)', cursor: 'pointer' }}
            >
              <X size={24} />
            </button>
            
            <h3 style={{ marginBottom: '1.5rem' }}>{t('AddNewField')}</h3>
            
            <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                <label className="text-muted">{t('FieldName')}</label>
                <input 
                  type="text" 
                  required 
                  style={inputStyle} 
                  value={newField.name}
                  onChange={e => setNewField({...newField, name: e.target.value})}
                  placeholder="e.g. West Corn Field"
                />
              </div>
              
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                  <label className="text-muted">{t('Crop')}</label>
                  <select 
                    style={inputStyle}
                    value={newField.cropType}
                    onChange={e => setNewField({...newField, cropType: e.target.value})}
                  >
                    <option value="Corn">{t('Corn')}</option>
                    <option value="Wheat">{t('Wheat')}</option>
                    <option value="Apple Trees">{t('Apple Trees')}</option>
                  </select>
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                  <label className="text-muted">{t('AreaSize')}</label>
                  <input 
                    type="number" 
                    required 
                    style={inputStyle} 
                    value={newField.areaSize}
                    onChange={e => setNewField({...newField, areaSize: e.target.value})}
                    placeholder="Ha"
                  />
                </div>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                  <label className="text-muted">{t('Latitude')}</label>
                  <input 
                    type="number" 
                    step="0.0001" 
                    required 
                    style={inputStyle} 
                    value={newField.lat}
                    onChange={e => setNewField({...newField, lat: e.target.value})}
                  />
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                  <label className="text-muted">{t('Longitude')}</label>
                  <input 
                    type="number" 
                    step="0.0001" 
                    required 
                    style={inputStyle} 
                    value={newField.lng}
                    onChange={e => setNewField({...newField, lng: e.target.value})}
                  />
                </div>
              </div>

              <div style={{ display: 'flex', gap: '1rem', marginTop: '1rem' }}>
                <button type="button" className="btn btn-secondary" style={{ flex: 1 }} onClick={() => setShowModal(false)}>{t('Cancel')}</button>
                <button type="submit" className="btn btn-primary" style={{ flex: 1 }}>{t('Submit')}</button>
              </div>
            </form>
          </div>
        </div>
      )}

      <div style={{ marginTop: '1rem' }}>
        <h3>{t('GlobalFieldMap')}</h3>
        <p className="text-muted" style={{ marginBottom: '1rem' }}>{t('OverviewFields')}</p>
        <MapWidget fields={fields.map(f => ({
          id: f._id,
          name: f.name,
          lat: f.location.lat,
          lng: f.location.lng,
          moisture: 50,
          status: 'Healthy'
        }))} />
      </div>
    </div>
  );
};

const inputStyle = {
  padding: '0.75rem 1rem', 
  background: 'var(--bg-dark)', 
  border: '1px solid var(--border-color)',
  borderRadius: '8px', 
  color: 'var(--text-main)', 
  outline: 'none'
};

export default Fields;

import React from 'react';
import { MapContainer, TileLayer, Marker, Popup, Circle } from 'react-leaflet';
import { useLanguage } from '../context/LanguageContext';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';

// Fix for default marker icon in react-leaflet
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
});

const MapWidget = ({ fields, onMarkerClick }) => {
  const { t } = useLanguage();
  // Default to a generic center if no fields
  const center = fields && fields.length > 0 
    ? [fields[0].lat, fields[0].lng] 
    : [41.2995, 69.2401]; // Tashkent, Uzbekistan as default

  return (
    <div className="glass-card" style={{ height: '400px', display: 'flex', flexDirection: 'column', padding: 0, overflow: 'hidden' }}>
      <MapContainer center={center} zoom={13} style={{ height: '100%', width: '100%' }}>
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png" // Dark theme map
        />
        {fields && fields.map((field) => (
          <React.Fragment key={field.id}>
            <Marker 
              position={[field.lat, field.lng]} 
              eventHandlers={{
                click: () => onMarkerClick && onMarkerClick(field),
              }}
            >
              <Popup>
                <div style={{ color: 'black' }}>
                  <strong>{field.name}</strong><br/>
                  {t('SoilMoisture')}: {field.moisture}%<br/>
                  {t('Status')}: {field.status === 'Critical' ? t('Critical') : field.status === 'Watering' ? t('Watering') : t('Healthy')}
                </div>
              </Popup>
            </Marker>
            <Circle 
              center={[field.lat, field.lng]} 
              pathOptions={{ fillColor: field.status === 'Critical' ? 'red' : 'green', color: 'transparent', fillOpacity: 0.2 }} 
              radius={500} 
            />
          </React.Fragment>
        ))}
      </MapContainer>
    </div>
  );
};

export default MapWidget;

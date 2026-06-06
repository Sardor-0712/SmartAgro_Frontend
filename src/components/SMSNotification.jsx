import React, { useState, useEffect } from 'react';
import { MessageSquare, X } from 'lucide-react';

const SMSNotification = ({ sms, onClear }) => {
  if (!sms) return null;

  return (
    <div style={{
      position: 'fixed',
      top: '1.5rem',
      right: '1.5rem',
      width: '320px',
      background: 'rgba(30, 41, 59, 0.95)',
      backdropFilter: 'blur(10px)',
      borderLeft: '4px solid #3b82f6',
      borderRadius: '12px',
      boxShadow: '0 10px 25px -5px rgba(0, 0, 0, 0.3)',
      padding: '1rem',
      zIndex: 9999,
      animation: 'slideIn 0.3s ease-out'
    }}>
      <style>
        {`
          @keyframes slideIn {
            from { transform: translateX(100%); opacity: 0; }
            to { transform: translateX(0); opacity: 1; }
          }
        `}
      </style>
      
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '0.5rem' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <div style={{ background: '#3b82f6', padding: '4px', borderRadius: '6px' }}>
            <MessageSquare size={14} color="white" />
          </div>
          <span style={{ fontSize: '0.75rem', fontWeight: 700, color: '#3b82f6', textTransform: 'uppercase', letterSpacing: '0.05em' }}>MESSAGES</span>
        </div>
        <button onClick={onClear} style={{ background: 'transparent', border: 'none', color: '#94a3b8', cursor: 'pointer' }}>
          <X size={16} />
        </button>
      </div>

      <div style={{ paddingLeft: '0.25rem' }}>
        <div style={{ fontWeight: 600, fontSize: '0.9rem', marginBottom: '0.2rem' }}>{sms.from}</div>
        <div style={{ fontSize: '0.85rem', color: '#cbd5e1', lineHeight: '1.4' }}>{sms.text}</div>
        <div style={{ fontSize: '0.7rem', color: '#64748b', marginTop: '0.5rem' }}>
          {new Date(sms.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
        </div>
      </div>
    </div>
  );
};

export default SMSNotification;

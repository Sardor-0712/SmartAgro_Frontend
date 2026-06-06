import React, { useState } from 'react';
import { Droplets, Mail, Lock, Smartphone } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { useNavigate } from 'react-router-dom';

const Login = ({ setAuth }) => {
  const { t } = useLanguage();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [twoFactorCode, setTwoFactorCode] = useState('');
  const [isTwoFactorStep, setIsTwoFactorStep] = useState(false);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();
    
    // Check if 2FA is enabled
    const is2FAEnabled = localStorage.getItem('twoFactor') === 'true';
    
    if (is2FAEnabled) {
      setIsTwoFactorStep(true);
      setError('');
    } else {
      completeLogin();
    }
  };

  const handleTwoFactorSubmit = (e) => {
    e.preventDefault();
    // Demo code: 123456
    if (twoFactorCode === '123456') {
      completeLogin();
    } else {
      setError(t('Invalid2FACode') || 'Noto\'g\'ri kod. Qayta urinib ko\'ring (Demo: 123456)');
    }
  };

  const completeLogin = () => {
    localStorage.setItem('token', 'dummy-token');
    setAuth(true);
    // Clear inputs
    setEmail('');
    setPassword('');
    setTwoFactorCode('');
    setIsTwoFactorStep(false);
    navigate('/');
  };

  return (
    <div style={{
      height: '100vh',
      width: '100vw',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      background: 'var(--bg-dark)',
      position: 'absolute',
      top: 0,
      left: 0,
      zIndex: 1000
    }}>
      <div className="glass-card" style={{ width: '100%', maxWidth: '400px', padding: '2.5rem' }}>
        <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
          <div style={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'center', width: '64px', height: '64px', borderRadius: '50%', background: 'var(--glow-primary)', marginBottom: '1rem' }}>
            {isTwoFactorStep ? <Smartphone size={32} className="text-accent" /> : <Droplets size={32} className="text-accent" />}
          </div>
          <h2 style={{ margin: 0, fontSize: '1.75rem', color: 'var(--text-main)' }}>
            {isTwoFactorStep ? t('TwoFactorAuth') || 'Ikki bosqichli autentifikatsiya' : t('SmartAgri')}
          </h2>
          <p className="text-muted" style={{ marginTop: '0.5rem' }}>
            {isTwoFactorStep 
              ? (t('Enter2FACodeSentTo') || 'Tasdiqlash kodi +998 (94) 869-12-19 raqamiga yuborildi. Uni quyida kiriting:') 
              : t('LoginToDashboard')}
          </p>
        </div>

        {error && (
          <div style={{ background: 'rgba(239, 68, 68, 0.1)', color: 'var(--accent-warning)', padding: '0.75rem', borderRadius: '8px', marginBottom: '1rem', fontSize: '0.9rem', textAlign: 'center', border: '1px solid rgba(239, 68, 68, 0.2)' }}>
            {error}
          </div>
        )}

        {!isTwoFactorStep ? (
          <form onSubmit={handleLogin} style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
            <div>
              <label style={{ display: 'block', marginBottom: '0.5rem', color: 'var(--text-muted)' }}>{t('EmailAddress')}</label>
              <div style={{ position: 'relative' }}>
                <Mail size={18} style={{ position: 'absolute', top: '50%', left: '1rem', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
                <input 
                  type="email" 
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  style={inputStyle}
                  onFocus={(e) => e.target.style.borderColor = 'var(--accent-primary)'}
                  onBlur={(e) => e.target.style.borderColor = 'var(--border-color)'}
                  placeholder="admin@smartagri.com"
                  required
                />
              </div>
            </div>

            <div>
              <label style={{ display: 'block', marginBottom: '0.5rem', color: 'var(--text-muted)' }}>{t('Password')}</label>
              <div style={{ position: 'relative' }}>
                <Lock size={18} style={{ position: 'absolute', top: '50%', left: '1rem', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
                <input 
                  type="password" 
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  style={inputStyle}
                  onFocus={(e) => e.target.style.borderColor = 'var(--accent-primary)'}
                  onBlur={(e) => e.target.style.borderColor = 'var(--border-color)'}
                  placeholder="••••••••"
                  required
                />
              </div>
            </div>

            <button 
              type="submit" 
              className="btn btn-primary" 
              style={{ width: '100%', padding: '0.875rem', fontSize: '1rem', marginTop: '0.5rem' }}
            >
              {t('SignIn')}
            </button>
          </form>
        ) : (
          <form onSubmit={handleTwoFactorSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
            <div>
              <label style={{ display: 'block', marginBottom: '0.5rem', color: 'var(--text-muted)' }}>{t('VerificationCode') || 'Tasdiqlash kodi'}</label>
              <div style={{ position: 'relative' }}>
                <Smartphone size={18} style={{ position: 'absolute', top: '50%', left: '1rem', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
                <input 
                  type="text" 
                  value={twoFactorCode}
                  onChange={(e) => setTwoFactorCode(e.target.value.replace(/\D/g, '').slice(0, 6))}
                  style={{...inputStyle, textAlign: 'center', letterSpacing: '0.5rem', fontSize: '1.25rem', fontWeight: 'bold'}}
                  onFocus={(e) => e.target.style.borderColor = 'var(--accent-primary)'}
                  onBlur={(e) => e.target.style.borderColor = 'var(--border-color)'}
                  placeholder="000000"
                  required
                />
              </div>
            </div>

            <button 
              type="submit" 
              className="btn btn-primary" 
              style={{ width: '100%', padding: '0.875rem', fontSize: '1rem', marginTop: '0.5rem' }}
            >
              {t('VerifyAndSignIn') || 'Tasdiqlash va kirish'}
            </button>
            <button 
              type="button" 
              className="btn btn-secondary" 
              onClick={() => setIsTwoFactorStep(false)}
              style={{ width: '100%', padding: '0.875rem', fontSize: '1rem' }}
            >
              {t('BackToLogin') || 'Orqaga'}
            </button>
          </form>
        )}
      </div>
    </div>
  );
};

const inputStyle = {
  width: '100%',
  padding: '0.75rem 1rem 0.75rem 2.5rem',
  background: 'var(--bg-dark)',
  border: '1px solid var(--border-color)',
  borderRadius: '8px',
  color: 'var(--text-main)',
  outline: 'none',
  transition: 'border-color 0.2s'
};

export default Login;

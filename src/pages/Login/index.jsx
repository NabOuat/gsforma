import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Box } from '@mui/material';
import { useAppContext } from '../../context/AppContext';
import LoginHeader from './components/LoginHeader';
import LoginForm from './components/LoginForm';
import LoginFooter from './components/LoginFooter';

const CSS = `
  @keyframes shimmerBar {
    0%   { background-position:0%   50%; }
    100% { background-position:300% 50%; }
  }
  @keyframes dotPulse {
    0%,100% { box-shadow:0 0 0 0   rgba(46,139,87,.7); }
    50%      { box-shadow:0 0 0 8px rgba(46,139,87,0);  }
  }
`;

export default function Login() {
  const navigate = useNavigate();
  const { login } = useAppContext();
  const [loading, setLoading] = useState(false);
  const [error,   setError]   = useState('');
  const [ready,   setReady]   = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setReady(true), 80);
    return () => clearTimeout(t);
  }, []);

  const handleSubmit = async ({ email, password }) => {
    if (!email || !password) { setError('Veuillez remplir tous les champs.'); return; }
    setError(''); setLoading(true);
    try {
      await login({ email, password });
      navigate('/', { replace: true });
    } catch {
      setError('Identifiants incorrects.');
      setLoading(false);
    }
  };

  return (
    <>
      <style>{CSS}</style>
      <Box sx={{
        minHeight: '100vh', width: '100vw', display: 'flex', alignItems: 'center',
        justifyContent: 'center', position: 'relative', overflow: 'hidden',
        backgroundImage: 'url(/bg-login.jpg)', backgroundSize: 'cover',
        backgroundPosition: 'center', backgroundRepeat: 'no-repeat',
      }}>
        <Box sx={{ position: 'absolute', inset: 0, background: 'linear-gradient(135deg, rgba(10,35,20,.80) 0%, rgba(12,20,40,.75) 55%, rgba(30,15,5,.78) 100%)' }}/>
        <Box sx={{ position: 'absolute', inset: 0, background: 'radial-gradient(ellipse 90% 90% at 50% 50%, transparent 35%, rgba(0,0,0,.5) 100%)' }}/>
        <Box sx={{ position: 'absolute', width: 500, height: 500, borderRadius: '50%', background: 'radial-gradient(circle, rgba(46,139,87,.18) 0%, transparent 70%)', filter: 'blur(60px)', pointerEvents: 'none' }}/>
        <Box sx={{ position: 'absolute', bottom: -80, left: '50%', transform: 'translateX(-50%)', width: 600, height: 280, borderRadius: '50%', background: 'radial-gradient(circle, rgba(255,152,0,.12) 0%, transparent 70%)', filter: 'blur(50px)', pointerEvents: 'none' }}/>

        <Box sx={{
          position: 'relative', zIndex: 10, width: '100%', maxWidth: 460, mx: 2,
          borderRadius: '20px', background: '#F8F9FA',
          border: '1px solid rgba(255,255,255,.9)',
          boxShadow: '0 32px 80px rgba(0,0,0,.55), 0 0 0 1px rgba(46,139,87,.15)',
          overflow: 'hidden', px: { xs: 3, sm: 4.5 }, py: { xs: 4, sm: 4.5 },
          opacity: ready ? 1 : 0,
          transform: ready ? 'translateY(0) scale(1)' : 'translateY(20px) scale(.98)',
          transition: 'opacity .65s ease, transform .65s cubic-bezier(.22,1,.36,1)',
        }}>
          <Box sx={{
            position: 'absolute', top: 0, left: 0, right: 0, height: '4px',
            background: 'linear-gradient(90deg, #2E8B57, #4CAF50, #FF9800, #2E8B57)',
            backgroundSize: '300% auto', animation: 'shimmerBar 4s linear infinite',
          }}/>
          <LoginHeader />
          <LoginForm onSubmit={handleSubmit} loading={loading} error={error} />
          <LoginFooter />
        </Box>
      </Box>
    </>
  );
}

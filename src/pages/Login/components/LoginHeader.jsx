import React from 'react';
import { Box, Typography } from '@mui/material';
import ShieldOutlinedIcon from '@mui/icons-material/ShieldOutlined';

const LoginHeader = () => (
  <Box sx={{ textAlign: 'center', mb: 3.5, pt: .5 }}>
    <Box sx={{ display: 'flex', justifyContent: 'center', mb: 2 }}>
      <img src="/logologin.png" alt="GSFORMA" style={{ width: 120, height: 120, objectFit: 'contain' }} />
    </Box>

    <Box sx={{
      display: 'inline-flex', alignItems: 'center', gap: .75,
      px: 1.5, py: .55, borderRadius: '30px', mb: 2,
      background: 'rgba(46,139,87,.08)', border: '1px solid rgba(46,139,87,.25)',
    }}>
      <Box sx={{
        width: 7, height: 7, borderRadius: '50%', bgcolor: '#4CAF50',
        animation: 'dotPulse 1.8s ease-in-out infinite',
      }}/>
      <ShieldOutlinedIcon sx={{ fontSize: 12, color: '#2E8B57' }}/>
      <Typography sx={{ fontSize: '11px', color: '#2E8B57', fontWeight: 700, letterSpacing: '.3px' }}>
        GSFORMA — Accès sécurisé
      </Typography>
    </Box>

    <Typography sx={{
      fontFamily: 'Montserrat', fontWeight: 900,
      fontSize: { xs: '24px', sm: '28px' }, color: '#34495E', lineHeight: 1.2, mb: .6,
    }}>
      Bon retour{' '}
      <Box component="span" sx={{
        background: 'linear-gradient(135deg, #FF9800, #FFB74D)',
        WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent',
      }}>!</Box>
    </Typography>

    <Typography sx={{ fontSize: '13.5px', color: '#607D8B', lineHeight: 1.65 }}>
      Connectez-vous à votre espace AFOR pour continuer.
    </Typography>

    <Box sx={{ display: 'flex', justifyContent: 'center', gap: .75, mt: 2 }}>
      <Box sx={{ width: 32, height: 3, borderRadius: 2, bgcolor: '#2E8B57' }}/>
      <Box sx={{ width: 10, height: 3, borderRadius: 2, bgcolor: '#FF9800' }}/>
      <Box sx={{ width: 5,  height: 3, borderRadius: 2, bgcolor: '#e0e0e0' }}/>
    </Box>
  </Box>
);

export default LoginHeader;

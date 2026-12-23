import React from 'react';
import { Box, Typography } from '@mui/material';

const LoginFooter = () => (
  <>
    <Box sx={{
      mt: 2.5, p: 1.75, borderRadius: '10px', textAlign: 'center',
      background: 'rgba(46,139,87,.04)', border: '1px solid rgba(46,139,87,.12)',
    }}>
      <Typography sx={{ fontSize: '12px', color: '#78909C', lineHeight: 1.7 }}>
        Identifiants fournis par votre administrateur AFOR. Besoin d'aide ?{' '}
        <Box component="span" sx={{
          color: '#FF9800', fontWeight: 600, cursor: 'pointer',
          '&:hover': { color: '#e68900', textDecoration: 'underline' },
          transition: 'color .2s',
        }}>
          support@afor.ci
        </Box>
      </Typography>
    </Box>

    <Typography sx={{ textAlign: 'center', fontSize: '11px', color: '#9eaab4', mt: 3 }}>
      © 2026 AFOR Côte d'Ivoire — GSFORMA v1.0.0
    </Typography>
    <Typography sx={{ textAlign: 'center', fontSize: '10px', color: '#9eaab4', mt: 1, fontWeight: 600 }}>
      Powered by AFOR
    </Typography>
  </>
);

export default LoginFooter;

import React, { useState } from 'react';
import {
  Box, Typography, TextField, Button, IconButton,
  InputAdornment, Checkbox, FormControlLabel, Alert, CircularProgress,
} from '@mui/material';
import VisibilityOutlinedIcon    from '@mui/icons-material/VisibilityOutlined';
import VisibilityOffOutlinedIcon from '@mui/icons-material/VisibilityOffOutlined';
import LockOutlinedIcon          from '@mui/icons-material/LockOutlined';
import EmailOutlinedIcon         from '@mui/icons-material/EmailOutlined';
import ArrowForwardIcon          from '@mui/icons-material/ArrowForward';

const fieldSx = (focused, accent, accentLight) => ({
  '& .MuiOutlinedInput-root': {
    borderRadius: '10px', background: '#ffffff',
    fontSize: '14.5px', fontFamily: '"Open Sans", sans-serif', color: '#34495E',
    transition: 'border-color .2s ease, box-shadow .2s ease',
    '& input:-webkit-autofill, & input:-webkit-autofill:hover, & input:-webkit-autofill:focus': {
      WebkitBoxShadow: '0 0 0 100px #ffffff inset !important',
      WebkitTextFillColor: '#34495E !important', caretColor: '#34495E', borderRadius: '10px',
    },
    '& input': { padding: '13px 12px 13px 4px', color: '#34495E', caretColor: accent, background: 'transparent' },
    '& input::placeholder': { color: '#b0bec5', opacity: 1, fontSize: '14px' },
    '& fieldset': {
      borderColor: focused ? accent : '#dde2e8',
      borderWidth: focused ? '2px' : '1.5px',
      transition: 'border-color .2s ease, border-width .2s ease',
    },
    '&:hover:not(.Mui-focused) fieldset': { borderColor: '#aab4be' },
    '&.Mui-focused': { boxShadow: `0 0 0 3px ${accentLight}`, background: '#ffffff' },
  },
});

const LoginForm = ({ onSubmit, loading, error }) => {
  const [email,    setEmail]    = useState('');
  const [password, setPassword] = useState('');
  const [showPwd,  setShowPwd]  = useState(false);
  const [remember, setRemember] = useState(false);
  const [eFocus,   setEFocus]   = useState(false);
  const [pFocus,   setPFocus]   = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit({ email, password, remember });
  };

  return (
    <>
      {error && (
        <Alert severity="error" sx={{
          mb: 2.5, borderRadius: '10px', fontSize: '13px',
          bgcolor: 'rgba(244,67,54,.06)', border: '1px solid rgba(244,67,54,.25)',
        }}>
          {error}
        </Alert>
      )}

      <Box component="form" onSubmit={handleSubmit} noValidate>
        {/* Email */}
        <Box sx={{ mb: 2.5 }}>
          <Typography sx={{
            fontSize: '11.5px', fontWeight: 700, letterSpacing: '1px', textTransform: 'uppercase', mb: .8,
            color: eFocus ? '#2E8B57' : '#607D8B', transition: 'color .2s',
          }}>
            Adresse email
          </Typography>
          <TextField
            fullWidth type="email" value={email}
            onChange={e => setEmail(e.target.value)}
            onFocus={() => setEFocus(true)} onBlur={() => setEFocus(false)}
            placeholder="agent@afor.ci"
            InputProps={{
              startAdornment: (
                <InputAdornment position="start" sx={{ mr: .5 }}>
                  <EmailOutlinedIcon sx={{ fontSize: 19, color: eFocus ? '#2E8B57' : '#9eaab4', transition: 'color .2s' }}/>
                </InputAdornment>
              ),
            }}
            sx={fieldSx(eFocus, '#2E8B57', 'rgba(46,139,87,.1)')}
          />
        </Box>

        {/* Mot de passe */}
        <Box sx={{ mb: 1.5 }}>
          <Typography sx={{
            fontSize: '11.5px', fontWeight: 700, letterSpacing: '1px', textTransform: 'uppercase', mb: .8,
            color: pFocus ? '#FF9800' : '#607D8B', transition: 'color .2s',
          }}>
            Mot de passe
          </Typography>
          <TextField
            fullWidth type={showPwd ? 'text' : 'password'} value={password}
            onChange={e => setPassword(e.target.value)}
            onFocus={() => setPFocus(true)} onBlur={() => setPFocus(false)}
            placeholder="••••••••••"
            InputProps={{
              startAdornment: (
                <InputAdornment position="start" sx={{ mr: .5 }}>
                  <LockOutlinedIcon sx={{ fontSize: 19, color: pFocus ? '#FF9800' : '#9eaab4', transition: 'color .2s' }}/>
                </InputAdornment>
              ),
              endAdornment: (
                <InputAdornment position="end">
                  <IconButton onClick={() => setShowPwd(v => !v)} edge="end" size="small"
                    sx={{ color: '#9eaab4', '&:hover': { color: '#FF9800', bgcolor: 'rgba(255,152,0,.06)' } }}>
                    {showPwd ? <VisibilityOffOutlinedIcon sx={{ fontSize: 18 }}/> : <VisibilityOutlinedIcon sx={{ fontSize: 18 }}/>}
                  </IconButton>
                </InputAdornment>
              ),
            }}
            sx={fieldSx(pFocus, '#FF9800', 'rgba(255,152,0,.08)')}
          />
        </Box>

        {/* Se souvenir / Oublié */}
        <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 3 }}>
          <FormControlLabel
            control={
              <Checkbox checked={remember} onChange={e => setRemember(e.target.checked)} size="small"
                sx={{ color: '#c5cdd5', '&.Mui-checked': { color: '#2E8B57' }, p: .75 }}/>
            }
            label={<Typography sx={{ fontSize: '13px', color: '#607D8B', userSelect: 'none' }}>Se souvenir de moi</Typography>}
          />
          <Typography component="span" sx={{
            fontSize: '13px', fontWeight: 600, color: '#FF9800', cursor: 'pointer', transition: 'all .2s',
            '&:hover': { color: '#e68900', textDecoration: 'underline' },
          }}>
            Mot de passe oublié ?
          </Typography>
        </Box>

        {/* Bouton */}
        <Button
          type="submit" fullWidth disabled={loading}
          endIcon={!loading && <ArrowForwardIcon sx={{ fontSize: 17, transition: 'transform .25s' }}/>}
          sx={{
            py: 1.7, borderRadius: '11px', fontFamily: 'Montserrat', fontWeight: 800, fontSize: '15px',
            textTransform: 'none', letterSpacing: '.3px', color: '#fff',
            background: loading ? '#e0e0e0' : 'linear-gradient(130deg, #1d6b3e 0%, #2E8B57 50%, #d97706 100%)',
            backgroundSize: '220% 100%',
            boxShadow: loading ? 'none' : '0 6px 24px rgba(46,139,87,.35), 0 2px 8px rgba(0,0,0,.15)',
            transition: 'all .3s cubic-bezier(.22,1,.36,1)',
            position: 'relative', overflow: 'hidden',
            '&:hover:not(:disabled)': {
              backgroundPosition: '100% 0',
              boxShadow: '0 10px 30px rgba(255,152,0,.3), 0 2px 8px rgba(0,0,0,.15)',
              transform: 'translateY(-2px)',
              '& .MuiButton-endIcon': { transform: 'translateX(5px)' },
            },
            '&:active:not(:disabled)': { transform: 'translateY(0)' },
            '&::after': {
              content: '""', position: 'absolute', inset: 0,
              background: 'linear-gradient(90deg,transparent,rgba(255,255,255,.1),transparent)',
              transform: 'translateX(-100%)', transition: 'transform .5s ease',
            },
            '&:hover:not(:disabled)::after': { transform: 'translateX(100%)' },
            '& .MuiButton-endIcon': { transition: 'transform .25s' },
          }}
        >
          {loading
            ? <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
                <CircularProgress size={16} sx={{ color: '#607D8B' }}/>
                <span style={{ color: '#607D8B' }}>Connexion en cours…</span>
              </Box>
            : 'Se connecter'
          }
        </Button>
      </Box>
    </>
  );
};

export default LoginForm;

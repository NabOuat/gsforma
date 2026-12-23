import React, { useState } from 'react';
import {
  AppBar, Toolbar, IconButton, Typography, Box, Avatar,
  Tooltip, useTheme, Popover, Divider, Button, Chip,
} from '@mui/material';
import MenuIcon               from '@mui/icons-material/Menu';
import LogoutIcon             from '@mui/icons-material/Logout';
import BadgeIcon              from '@mui/icons-material/Badge';
import EmailIcon              from '@mui/icons-material/Email';
import AdminPanelSettingsIcon from '@mui/icons-material/AdminPanelSettings';
import DarkModeIcon           from '@mui/icons-material/DarkMode';
import LightModeIcon          from '@mui/icons-material/LightMode';
import { useNavigate }        from 'react-router-dom';
import { useAppContext }      from '../../context/AppContext';
import { useThemeMode }       from '../../context/ThemeContext';
import { LAYOUT_COLORS }      from '../../styles/theme';

const DRAWER_WIDTH = 240;

const Header = () => {
  const theme    = useTheme();
  const navigate = useNavigate();
  const { sidebarOpen, toggleSidebar, pageTitle, user, logout } = useAppContext();
  const { mode, toggleTheme } = useThemeMode();
  const colors = LAYOUT_COLORS[mode];
  const [anchorEl, setAnchorEl] = useState(null);

  const openProfile  = (e) => setAnchorEl(e.currentTarget);
  const closeProfile = ()  => setAnchorEl(null);

  const handleLogout = () => {
    closeProfile();
    logout();
    navigate('/login', { replace: true });
  };

  return (
    <>
      <AppBar
        position="fixed"
        sx={{
          zIndex: theme.zIndex.drawer + 1,
          bgcolor: colors.header,
          boxShadow: '0 2px 8px rgba(0,0,0,0.4)',
          borderBottom: '1px solid rgba(255,255,255,0.06)',
          width: { sm: sidebarOpen ? `calc(100% - ${DRAWER_WIDTH}px)` : '100%' },
          ml:    { sm: sidebarOpen ? `${DRAWER_WIDTH}px` : 0 },
          transition: theme.transitions.create(['width', 'margin-left'], {
            easing:   theme.transitions.easing.easeInOut,
            duration: theme.transitions.duration.standard,
          }),
        }}
      >
        <Toolbar sx={{ minHeight: 64, px: { xs: 1, sm: 2 } }}>
          <IconButton
            color="inherit" edge="start" onClick={toggleSidebar}
            aria-label="Ouvrir le menu de navigation"
            sx={{
              mr: 1.5, color: 'rgba(255,255,255,0.75)',
              '&:hover': { bgcolor: 'rgba(255,255,255,0.08)', color: '#4CAF50' },
              transition: 'all 0.18s ease',
            }}
          >
            <MenuIcon />
          </IconButton>

          <Box sx={{ flexGrow: 1, display: 'flex', alignItems: 'center', gap: 0.5 }}>
            <Typography sx={{ fontSize: '13px', fontWeight: 700, color: '#4CAF50', letterSpacing: '0.5px' }}>
              GSFORMA
            </Typography>
            <Typography sx={{ fontSize: '12px', color: 'rgba(255,255,255,0.35)', mx: 0.25 }}>/</Typography>
            <Typography sx={{ fontSize: '12px', color: 'rgba(255,255,255,0.55)' }}>
              Agence Foncière Rurale
            </Typography>
            <Typography sx={{ fontSize: '12px', color: 'rgba(255,255,255,0.35)', mx: 0.25 }}>/</Typography>
            <Typography sx={{ fontSize: '12px', fontWeight: 600, color: '#fff' }}>
              {pageTitle}
            </Typography>
          </Box>

          <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
            <Tooltip title={mode === 'dark' ? 'Mode clair' : 'Mode sombre'}>
              <IconButton
                onClick={toggleTheme}
                aria-label="Changer le thème"
                sx={{
                  color: 'rgba(255,255,255,0.75)',
                  '&:hover': { bgcolor: 'rgba(255,255,255,0.08)', color: '#FFB74D' },
                }}
              >
                {mode === 'dark' ? <LightModeIcon /> : <DarkModeIcon />}
              </IconButton>
            </Tooltip>

            <Box sx={{ display: { xs: 'none', sm: 'block' }, textAlign: 'right' }}>
              <Typography sx={{ fontSize: '11px', fontWeight: 700, color: '#fff', lineHeight: 1.3 }}>
                USER : {user?.nom || 'Administrateur'}
              </Typography>
              <Typography sx={{ fontSize: '10px', color: 'rgba(255,255,255,0.5)' }}>
                {user?.role || 'Admin'}
              </Typography>
            </Box>

            <Tooltip title="Mon profil">
              <Avatar
                onClick={openProfile}
                sx={{
                  width: 34, height: 34, bgcolor: '#2E8B57',
                  fontSize: '13px', fontWeight: 800, cursor: 'pointer',
                  border: '2px solid rgba(255,255,255,0.15)',
                  '&:hover': { borderColor: '#4CAF50', bgcolor: '#1d6b3e' },
                  transition: 'all 0.18s ease',
                }}
              >
                {user?.avatar || 'A'}
              </Avatar>
            </Tooltip>

            <Box
              component="img" src="/logo.png" alt="AFOR"
              sx={{ height: 44, objectFit: 'contain', display: { xs: 'none', sm: 'block' } }}
            />
          </Box>
        </Toolbar>
      </AppBar>

      <Popover
        open={Boolean(anchorEl)} anchorEl={anchorEl} onClose={closeProfile}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
        transformOrigin={{ vertical: 'top', horizontal: 'right' }}
        slotProps={{
          paper: {
            sx: {
              mt: 1, width: 280, borderRadius: '14px',
              boxShadow: '0 8px 32px rgba(0,0,0,0.18)',
              border: '1px solid rgba(0,0,0,0.07)', overflow: 'hidden',
            },
          },
        }}
      >
        <Box sx={{ bgcolor: colors.sidebar, px: 2.5, py: 2.5, display: 'flex', alignItems: 'center', gap: 2 }}>
          <Avatar sx={{
            width: 52, height: 52, bgcolor: '#2E8B57',
            fontSize: '20px', fontWeight: 800, border: '3px solid rgba(255,255,255,0.2)',
          }}>
            {user?.avatar || 'A'}
          </Avatar>
          <Box>
            <Typography sx={{ fontWeight: 800, fontSize: '15px', color: '#fff', fontFamily: 'Montserrat' }}>
              {user?.nom || 'Administrateur'}
            </Typography>
            <Chip
              label={user?.role || 'Admin'} size="small"
              sx={{ mt: 0.5, bgcolor: '#2E8B57', color: '#fff', fontSize: '10px', fontWeight: 700, height: 20 }}
            />
          </Box>
        </Box>

        <Box sx={{ px: 2.5, py: 2 }}>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, mb: 1.5 }}>
            <EmailIcon sx={{ fontSize: 16, color: 'text.secondary' }} />
            <Typography sx={{ fontSize: '12.5px' }}>{user?.email || 'admin@afor.ci'}</Typography>
          </Box>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, mb: 1.5 }}>
            <AdminPanelSettingsIcon sx={{ fontSize: 16, color: 'text.secondary' }} />
            <Typography sx={{ fontSize: '12.5px' }}>{user?.role || 'Administrateur'}</Typography>
          </Box>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
            <BadgeIcon sx={{ fontSize: 16, color: 'text.secondary' }} />
            <Typography sx={{ fontSize: '12.5px' }}>GSFORMA v1.0.0</Typography>
          </Box>
        </Box>

        <Divider />

        <Box sx={{ px: 2, py: 1.5 }}>
          <Button
            fullWidth onClick={handleLogout}
            startIcon={<LogoutIcon sx={{ fontSize: 16 }} />}
            sx={{
              justifyContent: 'flex-start', color: '#F44336', borderRadius: '8px',
              py: 1, px: 1.5, fontSize: '13px', fontWeight: 600, textTransform: 'none',
              '&:hover': { bgcolor: 'rgba(244,67,54,0.08)' }, transition: 'all 0.18s ease',
            }}
          >
            Se déconnecter
          </Button>
        </Box>
      </Popover>
    </>
  );
};

export default Header;

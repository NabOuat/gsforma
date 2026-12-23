import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import {
  Drawer, Box, List, ListItem, ListItemButton,
  ListItemIcon, ListItemText, Typography, Tooltip, Button,
} from '@mui/material';
import HomeIcon              from '@mui/icons-material/Home';
import SchoolIcon            from '@mui/icons-material/School';
import CampaignIcon          from '@mui/icons-material/Campaign';
import EditNoteIcon          from '@mui/icons-material/EditNote';
import SettingsIcon          from '@mui/icons-material/Settings';
import SystemUpdateAltIcon   from '@mui/icons-material/SystemUpdateAlt';
import BuildIcon             from '@mui/icons-material/Build';
import LogoutIcon            from '@mui/icons-material/Logout';
import { useAppContext }     from '../../context/AppContext';
import { useThemeMode }      from '../../context/ThemeContext';
import { LAYOUT_COLORS }     from '../../styles/theme';

const DRAWER_WIDTH = 240;

const NAV_GROUPS = [
  {
    section: null,
    items: [{ label: 'Accueil', icon: <HomeIcon />, path: '/' }],
  },
  {
    section: 'MODULES',
    items: [
      { label: 'Formation',       icon: <SchoolIcon />,        path: '/formation' },
      { label: 'Sensibilisation', icon: <CampaignIcon />,      path: '/sensibilisation' },
      { label: 'Edition',         icon: <EditNoteIcon />,      path: '/edition' },
    ],
  },
  {
    section: 'SYSTÈME',
    items: [
      { label: 'Paramètres',  icon: <SettingsIcon />,        path: '/parametres' },
      { label: 'Mise à jour', icon: <SystemUpdateAltIcon />, path: '/mise-a-jour' },
      { label: 'Maintenance', icon: <BuildIcon />,           path: '/maintenance' },
    ],
  },
];

const NavItem = ({ item, isActive, onClick, sidebarOpen, colors }) => (
  <ListItem disablePadding>
    <Tooltip title={item.label} placement="right" disableHoverListener={sidebarOpen}>
      <ListItemButton
        onClick={onClick}
        sx={{
          mx: 1, my: 0.2, borderRadius: '6px',
          color: isActive ? colors.sidebarText : colors.sidebarDim,
          bgcolor: isActive ? `${colors.sidebarActive} !important` : 'transparent',
          '&:hover': { bgcolor: `${colors.sidebarHover} !important`, color: colors.sidebarText },
          transition: 'background-color 0.18s ease, color 0.18s ease',
        }}
      >
        <ListItemIcon sx={{ minWidth: 38, color: 'inherit' }}>{item.icon}</ListItemIcon>
        <ListItemText
          primary={item.label}
          slotProps={{ primary: { fontSize: '13.5px', fontWeight: isActive ? 700 : 500 } }}
        />
      </ListItemButton>
    </Tooltip>
  </ListItem>
);

const Sidebar = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { sidebarOpen, setPageTitle, logout } = useAppContext();
  const { mode } = useThemeMode();
  const colors = LAYOUT_COLORS[mode];

  const handleNav = (item) => {
    navigate(item.path);
    setPageTitle(item.label);
  };

  const handleLogout = () => {
    logout();
    navigate('/login', { replace: true });
  };

  return (
    <Drawer
      variant="persistent" open={sidebarOpen}
      sx={{
        width: DRAWER_WIDTH, flexShrink: 0,
        '& .MuiDrawer-paper': {
          width: DRAWER_WIDTH, boxSizing: 'border-box', border: 'none',
          boxShadow: '3px 0 16px rgba(0,0,0,0.25)',
          transition: (theme) => theme.transitions.create('width', {
            easing: theme.transitions.easing.easeInOut,
            duration: theme.transitions.duration.standard,
          }),
        },
      }}
    >
      <Box sx={{ height: '100%', display: 'flex', flexDirection: 'column', bgcolor: colors.sidebar, color: colors.sidebarText }}>
        <Box sx={{
          px: 2.5, minHeight: 64, display: 'flex', alignItems: 'center',
          borderBottom: `1px solid ${colors.sidebarDivider}`,
        }}>
          <Typography sx={{
            fontSize: '18px', fontWeight: 900, letterSpacing: '4px',
            color: colors.sidebarText, textTransform: 'uppercase',
          }}>
            MENU
          </Typography>
        </Box>

        <Box sx={{ flexGrow: 1, overflowY: 'auto', py: 1 }}>
          {NAV_GROUPS.map((group, gi) => (
            <Box key={gi} sx={{ mb: 0.5 }}>
              {group.section && (
                <Typography sx={{
                  px: 2.5, pt: gi === 0 ? 1 : 1.5, pb: 0.5,
                  fontSize: '10px', fontWeight: 700, letterSpacing: '1.5px', color: colors.sidebarLabel,
                }}>
                  {group.section}
                </Typography>
              )}
              {gi > 0 && <Box sx={{ mx: 2, mb: 0.5, height: 1, bgcolor: colors.sidebarDivider }} />}
              <List dense disablePadding>
                {group.items.map((item) => (
                  <NavItem
                    key={item.path} item={item} colors={colors}
                    isActive={location.pathname === item.path}
                    onClick={() => handleNav(item)}
                    sidebarOpen={sidebarOpen}
                  />
                ))}
              </List>
            </Box>
          ))}
        </Box>

        <Box sx={{ px: 1.5, py: 1.5, borderTop: `1px solid ${colors.sidebarDivider}` }}>
          <Button
            fullWidth onClick={handleLogout}
            startIcon={<LogoutIcon sx={{ fontSize: 17 }} />}
            sx={{
              justifyContent: 'flex-start', color: colors.sidebarDim,
              borderRadius: '6px', py: 1.1, px: 2, fontSize: '13px', fontWeight: 600, textTransform: 'none',
              transition: 'all 0.18s ease',
              '&:hover': { bgcolor: 'rgba(244,67,54,0.22)', color: '#ffcdd2' },
            }}
          >
            Quitter
          </Button>
        </Box>

        <Typography sx={{ textAlign: 'center', fontSize: '10px', color: colors.sidebarLabel, pb: 1.5 }}>
          GSFORMA v1.0.0
        </Typography>
      </Box>
    </Drawer>
  );
};

export default Sidebar;

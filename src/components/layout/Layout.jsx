import React from 'react';
import { Box, Toolbar } from '@mui/material';
import Header from './Header';
import Sidebar from './Sidebar';
import { useAppContext } from '../../context/AppContext';
import { useThemeMode } from '../../context/ThemeContext';

const DRAWER_WIDTH = 240;

/* ── Orb config per theme ─────────────────────────────────── */
const getOrbs = (isDark) => [
  {
    width: 640,
    height: 640,
    top: '-160px',
    left: '-180px',
    color: isDark ? 'rgba(46,139,87,0.18)' : 'rgba(46,139,87,0.07)',
    blur: 100,
    animation: 'orbFloat1 22s ease-in-out infinite',
  },
  {
    width: 520,
    height: 520,
    bottom: '-100px',
    right: '-130px',
    color: isDark ? 'rgba(76,175,80,0.12)' : 'rgba(76,175,80,0.05)',
    blur: 90,
    animation: 'orbFloat2 28s ease-in-out infinite',
  },
  {
    width: 380,
    height: 380,
    top: '35%',
    right: '8%',
    color: isDark ? 'rgba(21,90,28,0.22)' : 'rgba(46,139,87,0.04)',
    blur: 80,
    animation: 'orbFloat3 20s ease-in-out infinite',
  },
  {
    width: 300,
    height: 300,
    bottom: '18%',
    left: '12%',
    color: isDark ? 'rgba(52,73,94,0.22)' : 'rgba(52,73,94,0.04)',
    blur: 70,
    animation: 'orbFloat4 24s ease-in-out infinite reverse',
  },
];

/* ── Background Orbs ──────────────────────────────────────── */
const BackgroundOrbs = ({ isDark }) => (
  <Box
    aria-hidden="true"
    sx={{
      position: 'fixed',
      inset: 0,
      pointerEvents: 'none',
      zIndex: 0,
      overflow: 'hidden',
    }}
  >
    {getOrbs(isDark).map((orb, i) => (
      <Box
        key={i}
        sx={{
          position: 'absolute',
          width: orb.width,
          height: orb.height,
          top: orb.top ?? 'auto',
          left: orb.left ?? 'auto',
          bottom: orb.bottom ?? 'auto',
          right: orb.right ?? 'auto',
          borderRadius: '50%',
          bgcolor: orb.color,
          filter: `blur(${orb.blur}px)`,
          animation: orb.animation,
          transition: 'background-color 0.6s ease',
          willChange: 'transform',
        }}
      />
    ))}
  </Box>
);

/* ── Layout ───────────────────────────────────────────────── */
const Layout = ({ children }) => {
  const { sidebarOpen } = useAppContext();
  const { mode } = useThemeMode();
  const isDark = mode === 'dark';

  return (
    <Box sx={{ display: 'flex', minHeight: '100vh', bgcolor: 'background.default', position: 'relative' }}>
      <BackgroundOrbs isDark={isDark} />

      <Header />
      <Sidebar />

      <Box
        component="main"
        sx={{
          flexGrow: 1,
          minHeight: '100vh',
          position: 'relative',
          zIndex: 1,
          ml: { sm: sidebarOpen ? `${DRAWER_WIDTH}px` : 0 },
          width: { sm: sidebarOpen ? `calc(100% - ${DRAWER_WIDTH}px)` : '100%' },
          transition: (theme) =>
            theme.transitions.create(['margin-left', 'width'], {
              easing: theme.transitions.easing.easeInOut,
              duration: theme.transitions.duration.standard,
            }),
        }}
      >
        <Toolbar sx={{ minHeight: 64 }} />
        <Box sx={{ p: { xs: 2, sm: 3 } }}>
          <Box sx={{ maxWidth: 1280, mx: 'auto', width: '100%' }}>
            {children}
          </Box>
        </Box>
      </Box>
    </Box>
  );
};

export default Layout;

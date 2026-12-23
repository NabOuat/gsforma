import React, { forwardRef } from 'react';
import { createTheme } from '@mui/material/styles';
import Slide from '@mui/material/Slide';

/* Slide-up transition for all MUI Dialogs (createElement — no JSX in .js files) */
const SlideUp = forwardRef((props, ref) =>
  React.createElement(Slide, { direction: 'up', ref, ...props })
);
SlideUp.displayName = 'SlideUp';

const LIGHT = {
  primary:    { main: '#2E8B57', light: '#4CAF50', dark: '#1a5c38', contrastText: '#ffffff' },
  secondary:  { main: '#34495E', light: '#4a6278', dark: '#1f2f3d', contrastText: '#ffffff' },
  warning:    { main: '#FF9800', light: '#FFB74D', dark: '#e65100' },
  error:      { main: '#F44336' },
  success:    { main: '#4CAF50' },
  background: { default: '#F8F9FA', paper: '#ffffff' },
  text:       { primary: '#34495E', secondary: '#607D8B', disabled: '#B0BEC5' },
  divider:    'rgba(0,0,0,0.08)',
};

const DARK = {
  primary:    { main: '#4CAF50', light: '#66BB6A', dark: '#2E8B57', contrastText: '#ffffff' },
  secondary:  { main: '#B0BEC5', light: '#CFD8DC', dark: '#78909C', contrastText: '#000000' },
  warning:    { main: '#FFB74D', light: '#FFCC02', dark: '#FF9800' },
  error:      { main: '#EF5350' },
  success:    { main: '#66BB6A' },
  background: { default: '#121212', paper: '#1E1E1E' },
  text:       { primary: '#E0E0E0', secondary: '#9E9E9E', disabled: '#616161' },
  divider:    'rgba(255,255,255,0.08)',
};

export const LAYOUT_COLORS = {
  light: {
    header:        '#1C2331',
    sidebar:       '#155a1c',
    sidebarHover:  '#1a7226',
    sidebarActive: '#2E8B57',
    sidebarText:   '#ffffff',
    sidebarDim:    'rgba(255,255,255,0.68)',
    sidebarLabel:  'rgba(255,255,255,0.38)',
    sidebarDivider:'rgba(255,255,255,0.10)',
  },
  dark: {
    header:        '#0D1117',
    sidebar:       '#161B22',
    sidebarHover:  '#21262D',
    sidebarActive: '#2E8B57',
    sidebarText:   '#E0E0E0',
    sidebarDim:    'rgba(255,255,255,0.55)',
    sidebarLabel:  'rgba(255,255,255,0.30)',
    sidebarDivider:'rgba(255,255,255,0.06)',
  },
};

export const createAppTheme = (mode = 'light') => {
  const palette = mode === 'dark' ? DARK : LIGHT;
  const isDark = mode === 'dark';

  return createTheme({
    palette: { mode, ...palette },

    typography: {
      fontFamily: '"Open Sans", "Roboto", "Helvetica Neue", sans-serif',
      h1: { fontFamily: '"Montserrat", sans-serif', fontWeight: 700, fontSize: '24px' },
      h2: { fontFamily: '"Montserrat", sans-serif', fontWeight: 700, fontSize: '22px' },
      h3: { fontFamily: '"Montserrat", sans-serif', fontWeight: 700, fontSize: '20px' },
      h4: { fontFamily: '"Montserrat", sans-serif', fontWeight: 700, fontSize: '18px' },
      h5: { fontFamily: '"Montserrat", sans-serif', fontWeight: 600, fontSize: '16px' },
      h6: { fontFamily: '"Montserrat", sans-serif', fontWeight: 600, fontSize: '14px' },
      body1:   { fontSize: '15px', lineHeight: 1.6 },
      body2:   { fontSize: '14px', lineHeight: 1.5 },
      caption: { fontSize: '12px', lineHeight: 1.4 },
      button:  { fontFamily: '"Montserrat", sans-serif', fontWeight: 600, textTransform: 'none', fontSize: '14px' },
      overline: { fontSize: '11px', fontWeight: 700, letterSpacing: '1.2px' },
    },

    shape: { borderRadius: 10 },

    shadows: [
      'none',
      isDark ? '0px 1px 4px rgba(0,0,0,0.3)'  : '0px 1px 4px rgba(0,0,0,0.06)',
      isDark ? '0px 2px 8px rgba(0,0,0,0.4)'  : '0px 2px 8px rgba(0,0,0,0.08)',
      isDark ? '0px 4px 16px rgba(0,0,0,0.5)' : '0px 4px 16px rgba(0,0,0,0.10)',
      isDark ? '0px 6px 24px rgba(0,0,0,0.6)' : '0px 6px 24px rgba(0,0,0,0.12)',
      ...Array(20).fill(isDark ? '0px 8px 32px rgba(0,0,0,0.7)' : '0px 8px 32px rgba(0,0,0,0.14)'),
    ],

    components: {
      MuiButton: {
        styleOverrides: {
          root: {
            borderRadius: 8, padding: '8px 20px', boxShadow: 'none',
            fontWeight: 600, fontSize: '14px', transition: 'all .2s ease',
            '&:hover': { boxShadow: '0px 4px 12px rgba(46,139,87,0.25)', transform: 'translateY(-1px)' },
            '&:active': { transform: 'translateY(0)' },
          },
          containedPrimary: {
            background: 'linear-gradient(135deg, #2E8B57 0%, #4CAF50 100%)',
            '&:hover': { background: 'linear-gradient(135deg, #1a5c38 0%, #2E8B57 100%)' },
          },
          containedWarning: {
            background: '#FF9800', color: '#fff',
            '&:hover': { background: '#e65100', boxShadow: '0px 4px 12px rgba(255,152,0,0.35)' },
          },
          outlinedPrimary: {
            borderColor: isDark ? '#4CAF50' : '#2E8B57',
            color: isDark ? '#4CAF50' : '#2E8B57',
            '&:hover': { background: 'rgba(46,139,87,0.06)', borderColor: isDark ? '#66BB6A' : '#1a5c38' },
          },
          sizeLarge: { padding: '10px 28px', fontSize: '15px' },
          sizeSmall: { padding: '5px 14px', fontSize: '13px' },
        },
      },

      MuiCard: {
        styleOverrides: {
          root: {
            borderRadius: 12,
            boxShadow: isDark ? '0px 2px 12px rgba(0,0,0,0.4)' : '0px 2px 12px rgba(0,0,0,0.07)',
            border: isDark ? '1px solid rgba(255,255,255,0.06)' : '1px solid rgba(0,0,0,0.05)',
            transition: 'box-shadow .2s',
            '&:hover': { boxShadow: isDark ? '0px 4px 20px rgba(0,0,0,0.5)' : '0px 4px 20px rgba(0,0,0,0.10)' },
          },
        },
      },

      MuiOutlinedInput: {
        styleOverrides: {
          root: {
            borderRadius: 8, background: isDark ? '#2A2A2A' : '#fff', fontSize: '14px',
            '& fieldset': { borderColor: isDark ? 'rgba(255,255,255,0.15)' : '#dde2e8', borderWidth: '1.5px' },
            '&:hover fieldset': { borderColor: isDark ? 'rgba(255,255,255,0.3)' : '#aab4be' },
            '&.Mui-focused fieldset': { borderColor: isDark ? '#4CAF50' : '#2E8B57', borderWidth: '2px' },
            '&.Mui-focused': { boxShadow: '0 0 0 3px rgba(46,139,87,0.12)' },
          },
          input: {
            padding: '11px 14px',
            '&::placeholder': { opacity: 1 },
            '&:-webkit-autofill': {
              WebkitBoxShadow: isDark ? '0 0 0 100px #2A2A2A inset' : '0 0 0 100px #fff inset',
              WebkitTextFillColor: isDark ? '#E0E0E0' : '#34495E',
            },
          },
        },
      },

      MuiInputLabel: {
        styleOverrides: {
          root: { fontSize: '14px', '&.Mui-focused': { color: isDark ? '#4CAF50' : '#2E8B57' } },
        },
      },

      MuiChip: {
        styleOverrides: {
          root: { borderRadius: 6, fontWeight: 600, fontSize: '12px' },
          colorPrimary:   { background: 'rgba(46,139,87,0.1)',   color: isDark ? '#66BB6A' : '#2E8B57',  border: '1px solid rgba(46,139,87,0.25)' },
          colorWarning:   { background: 'rgba(255,152,0,0.1)',   color: isDark ? '#FFB74D' : '#e65100',  border: '1px solid rgba(255,152,0,0.25)' },
          colorError:     { background: 'rgba(244,67,54,0.1)',   color: isDark ? '#EF5350' : '#c62828',  border: '1px solid rgba(244,67,54,0.25)' },
          colorSuccess:   { background: 'rgba(76,175,80,0.1)',   color: isDark ? '#66BB6A' : '#2e7d32',  border: '1px solid rgba(76,175,80,0.25)' },
          colorSecondary: { background: 'rgba(52,73,94,0.08)',   color: isDark ? '#B0BEC5' : '#34495E',  border: '1px solid rgba(52,73,94,0.2)'  },
        },
      },

      MuiTableHead: {
        styleOverrides: {
          root: {
            '& .MuiTableCell-head': {
              background: isDark ? '#252525' : '#F8F9FA',
              fontFamily: '"Montserrat", sans-serif', fontWeight: 700, fontSize: '13px',
              borderBottom: '2px solid rgba(46,139,87,0.2)', padding: '12px 16px',
            },
          },
        },
      },
      MuiTableCell: {
        styleOverrides: {
          root: {
            fontSize: '14px', padding: '12px 16px',
            borderBottom: isDark ? '1px solid rgba(255,255,255,0.06)' : '1px solid rgba(0,0,0,0.06)',
          },
        },
      },
      MuiTableRow: {
        styleOverrides: {
          root: {
            '&:hover': { background: 'rgba(46,139,87,0.03)' },
            '&:last-child td': { borderBottom: 'none' },
          },
        },
      },

      MuiAppBar: { styleOverrides: { root: { boxShadow: '0px 1px 8px rgba(0,0,0,0.12)' } } },

      MuiListItemButton: {
        styleOverrides: {
          root: {
            borderRadius: 8, margin: '2px 8px', transition: 'all .2s',
            '&.Mui-selected': {
              backgroundColor: 'rgba(46,139,87,0.12)',
              '& .MuiListItemIcon-root': { color: isDark ? '#4CAF50' : '#2E8B57' },
              '&:hover': { backgroundColor: 'rgba(46,139,87,0.18)' },
            },
            '&:hover': { backgroundColor: 'rgba(46,139,87,0.06)' },
          },
        },
      },

      MuiTab: {
        styleOverrides: {
          root: {
            fontFamily: '"Montserrat", sans-serif', fontWeight: 600, fontSize: '13px', textTransform: 'none',
            '&.Mui-selected': { color: isDark ? '#4CAF50' : '#2E8B57' },
          },
        },
      },
      MuiTabs: {
        styleOverrides: {
          indicator: { backgroundColor: isDark ? '#4CAF50' : '#2E8B57', height: 3, borderRadius: 2 },
        },
      },

      MuiPaginationItem: {
        styleOverrides: {
          root: {
            borderRadius: 8,
            '&.Mui-selected': { background: isDark ? '#4CAF50' : '#2E8B57', color: '#fff', '&:hover': { background: '#1a5c38' } },
          },
        },
      },

      MuiPaper: { styleOverrides: { root: { backgroundImage: 'none' } } },

      MuiDialog: {
        defaultProps: {
          TransitionComponent: SlideUp,
        },
        styleOverrides: {
          paper: {
            transition: 'box-shadow 0.2s ease !important',
          },
        },
      },
    },
  });
};

export default createAppTheme;

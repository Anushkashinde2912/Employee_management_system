// Professional, enterprise-grade theme
// Colors: Soft whites, light blues, pale greens, soft purples, light grays

import { createTheme } from '@mui/material/styles';

export const professionalTheme = createTheme({
  palette: {
    primary: {
      main: '#4F46E5',        // Professional Indigo
      light: '#E0E7FF',       // Very light indigo
      dark: '#3730A3',        // Dark indigo
      contrastText: '#FFFFFF'
    },
    secondary: {
      main: '#10B981',        // Soft green
      light: '#ECFDF5',       // Very light green
      dark: '#059669',
      contrastText: '#FFFFFF'
    },
    success: {
      main: '#10B981',
      light: '#ECFDF5',
      dark: '#059669'
    },
    warning: {
      main: '#F59E0B',
      light: '#FEF3C7',
      dark: '#D97706'
    },
    error: {
      main: '#EF4444',
      light: '#FEE2E2',
      dark: '#DC2626'
    },
    info: {
      main: '#3B82F6',
      light: '#EFF6FF',
      dark: '#1D4ED8'
    },
    background: {
      default: '#F9FAFB',     // Very light gray
      paper: '#FFFFFF'
    },
    text: {
      primary: '#111827',     // Dark charcoal
      secondary: '#6B7280',   // Medium gray
      disabled: '#D1D5DB'     // Light gray
    },
    divider: '#E5E7EB',       // Light border gray
    action: {
      hover: '#F3F4F6',
      selected: '#F0F9FF',
      disabled: '#F3F4F6'
    }
  },

  typography: {
    fontFamily: [
      '-apple-system',
      'BlinkMacSystemFont',
      '"Segoe UI"',
      '"Helvetica Neue"',
      'Arial',
      'sans-serif'
    ].join(','),
    h1: {
      fontSize: '2rem',
      fontWeight: 700,
      lineHeight: 1.2,
      color: '#111827',
      letterSpacing: '-0.5px'
    },
    h2: {
      fontSize: '1.5rem',
      fontWeight: 700,
      lineHeight: 1.3,
      color: '#111827',
      letterSpacing: '-0.3px'
    },
    h3: {
      fontSize: '1.25rem',
      fontWeight: 600,
      lineHeight: 1.4,
      color: '#111827'
    },
    h4: {
      fontSize: '1.125rem',
      fontWeight: 600,
      lineHeight: 1.4,
      color: '#111827'
    },
    h5: {
      fontSize: '1rem',
      fontWeight: 600,
      lineHeight: 1.5,
      color: '#111827'
    },
    h6: {
      fontSize: '0.875rem',
      fontWeight: 600,
      lineHeight: 1.5,
      color: '#111827'
    },
    body1: {
      fontSize: '0.95rem',
      fontWeight: 400,
      lineHeight: 1.6,
      color: '#374151'
    },
    body2: {
      fontSize: '0.875rem',
      fontWeight: 400,
      lineHeight: 1.5,
      color: '#6B7280'
    },
    caption: {
      fontSize: '0.75rem',
      fontWeight: 500,
      lineHeight: 1.4,
      color: '#9CA3AF'
    },
    button: {
      textTransform: 'none',
      fontWeight: 600,
      fontSize: '0.875rem'
    }
  },

  shape: {
    borderRadius: 8
  },

  shadows: [
    'none',
    '0 1px 2px 0 rgba(0, 0, 0, 0.05)',
    '0 1px 3px 0 rgba(0, 0, 0, 0.1)',
    '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)',
    '0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)',
    '0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)',
    '0 25px 50px -12px rgba(0, 0, 0, 0.25)',
    '0 25px 50px -12px rgba(0, 0, 0, 0.25)',
    '0 25px 50px -12px rgba(0, 0, 0, 0.25)',
    '0 25px 50px -12px rgba(0, 0, 0, 0.25)',
    '0 25px 50px -12px rgba(0, 0, 0, 0.25)',
    '0 25px 50px -12px rgba(0, 0, 0, 0.25)',
    '0 25px 50px -12px rgba(0, 0, 0, 0.25)',
    '0 25px 50px -12px rgba(0, 0, 0, 0.25)',
    '0 25px 50px -12px rgba(0, 0, 0, 0.25)',
    '0 25px 50px -12px rgba(0, 0, 0, 0.25)',
    '0 25px 50px -12px rgba(0, 0, 0, 0.25)',
    '0 25px 50px -12px rgba(0, 0, 0, 0.25)',
    '0 25px 50px -12px rgba(0, 0, 0, 0.25)',
    '0 25px 50px -12px rgba(0, 0, 0, 0.25)',
    '0 25px 50px -12px rgba(0, 0, 0, 0.25)',
    '0 25px 50px -12px rgba(0, 0, 0, 0.25)',
    '0 25px 50px -12px rgba(0, 0, 0, 0.25)',
    '0 25px 50px -12px rgba(0, 0, 0, 0.25)',
    '0 25px 50px -12px rgba(0, 0, 0, 0.25)',
    '0 25px 50px -12px rgba(0, 0, 0, 0.25)'
  ],

  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          transition: 'all 0.2s ease',
          fontWeight: 600,
          textTransform: 'none',
          borderRadius: 8,
          '&:hover': {
            transform: 'translateY(-1px)',
            boxShadow: '0 4px 12px rgba(79, 70, 229, 0.15)'
          }
        },
        contained: {
          background: 'linear-gradient(135deg, #4F46E5 0%, #4338CA 100%)',
          color: '#FFFFFF',
          '&:hover': {
            background: 'linear-gradient(135deg, #4338CA 0%, #3730A3 100%)',
            boxShadow: '0 4px 12px rgba(79, 70, 229, 0.25)'
          }
        },
        outlined: {
          borderColor: '#E5E7EB',
          color: '#111827',
          '&:hover': {
            borderColor: '#4F46E5',
            backgroundColor: '#E0E7FF'
          }
        }
      }
    },
    MuiCard: {
      styleOverrides: {
        root: {
          borderRadius: 12,
          border: '1px solid #E5E7EB',
          backgroundColor: '#FFFFFF',
          transition: 'all 0.3s ease',
          '&:hover': {
            boxShadow: '0 10px 25px rgba(0, 0, 0, 0.08)',
            transform: 'translateY(-2px)',
            borderColor: '#D1D5DB'
          }
        }
      }
    },
    MuiTextField: {
      styleOverrides: {
        root: {
          '& .MuiOutlinedInput-root': {
            backgroundColor: '#F9FAFB',
            borderRadius: 8,
            '&:hover': {
              backgroundColor: '#F3F4F6'
            },
            '&.Mui-focused': {
              backgroundColor: '#FFFFFF',
              '& .MuiOutlinedInput-notchedOutline': {
                borderColor: '#4F46E5',
                borderWidth: 2
              }
            }
          }
        }
      }
    },
    MuiTableHead: {
      styleOverrides: {
        root: {
          backgroundColor: '#F9FAFB',
          borderBottom: '2px solid #E5E7EB'
        }
      }
    },
    MuiTableRow: {
      styleOverrides: {
        root: {
          transition: 'background-color 0.2s ease',
          '&:hover': {
            backgroundColor: '#F9FAFB !important'
          }
        }
      }
    },
    MuiChip: {
      styleOverrides: {
        root: {
          borderRadius: 6,
          fontWeight: 600,
          fontSize: '0.75rem'
        }
      }
    },
    MuiAppBar: {
      styleOverrides: {
        root: {
          boxShadow: '0 1px 3px rgba(0, 0, 0, 0.1)',
          backgroundColor: '#FFFFFF',
          borderBottom: '1px solid #E5E7EB'
        }
      }
    },
    MuiDrawer: {
      styleOverrides: {
        paper: {
          backgroundColor: '#FFFFFF',
          borderRight: '1px solid #E5E7EB'
        }
      }
    }
  }
});

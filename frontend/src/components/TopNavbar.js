import React, { useState } from 'react';
import {
  AppBar,
  Toolbar,
  Box,
  TextField,
  InputAdornment,
  Avatar,
  IconButton,
  Menu,
  MenuItem,
  Typography,
  useMediaQuery,
  useTheme as useMuiTheme,
  Badge
} from '@mui/material';
import {
  Search as SearchIcon,
  Notifications as NotificationsIcon,
  Settings as SettingsIcon,
  Menu as MenuIcon,
  Close as CloseIcon,
  Logout as LogoutIcon,
  Person as PersonIcon
} from '@mui/icons-material';
import { useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { logout } from '../store/authSlice';

const NAVBAR_HEIGHT = 64;

export default function TopNavbar({ onMenuOpen }) {
  const theme = useMuiTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { user } = useSelector((state) => state.auth);

  const [anchorEl, setAnchorEl] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');

  const handleProfileClick = (event) => {
    setAnchorEl(event.currentTarget);
  };

  const handleProfileClose = () => {
    setAnchorEl(null);
  };

  const handleLogout = () => {
    dispatch(logout());
    navigate('/login');
  };

  const handleSearch = (e) => {
    if (e.key === 'Enter') {
      console.log('Search:', searchQuery);
      // Can be expanded to implement global search
    }
  };

  return (
    <AppBar
      position="fixed"
      sx={{
        backgroundColor: '#FFFFFF',
        color: '#111827',
        boxShadow: '0 1px 3px rgba(0, 0, 0, 0.1)',
        borderBottom: '1px solid #E5E7EB',
        height: NAVBAR_HEIGHT
      }}
    >
      <Toolbar sx={{ justifyContent: 'space-between', px: { xs: 2, md: 3 } }}>
        {/* Left Side */}
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, flex: 1 }}>
          {isMobile && (
            <IconButton
              color="primary"
              onClick={onMenuOpen}
              sx={{ mr: 1 }}
            >
              <MenuIcon />
            </IconButton>
          )}

          {/* Logo/Title */}
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
            <Box
              sx={{
                width: 32,
                height: 32,
                borderRadius: 1,
                background: 'linear-gradient(135deg, #4F46E5 0%, #7C3AED 100%)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
              }}
            >
              <Typography
                sx={{
                  color: '#FFFFFF',
                  fontWeight: 700,
                  fontSize: '1.2rem'
                }}
              >
                E
              </Typography>
            </Box>
            {!isMobile && (
              <Typography
                variant="h6"
                sx={{
                  fontWeight: 700,
                  background: 'linear-gradient(135deg, #4F46E5 0%, #7C3AED 100%)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  backgroundClip: 'text'
                }}
              >
                Employee Portal
              </Typography>
            )}
          </Box>
        </Box>

        {/* Center - Search Bar (Hidden on Mobile) */}
        {!isMobile && (
          <Box sx={{ flex: 1, maxWidth: 400, mx: 2 }}>
            <TextField
              fullWidth
              size="small"
              placeholder="Search employees..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              onKeyPress={handleSearch}
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <SearchIcon sx={{ color: '#9CA3AF', fontSize: '1.2rem' }} />
                  </InputAdornment>
                )
              }}
              sx={{
                backgroundColor: '#F9FAFB',
                borderRadius: 1,
                '& .MuiOutlinedInput-root': {
                  '&:hover': {
                    backgroundColor: '#F3F4F6'
                  }
                }
              }}
            />
          </Box>
        )}

        {/* Right Side */}
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
          {/* Search Icon on Mobile */}
          {isMobile && (
            <IconButton color="primary" size="small">
              <SearchIcon />
            </IconButton>
          )}

          {/* Notifications */}
          <IconButton
            color="primary"
            size="small"
            sx={{
              '&:hover': {
                backgroundColor: '#F0F9FF'
              }
            }}
          >
            <Badge badgeContent={3} color="error">
              <NotificationsIcon />
            </Badge>
          </IconButton>

          {/* Settings */}
          <IconButton
            color="primary"
            size="small"
            sx={{
              '&:hover': {
                backgroundColor: '#F0F9FF'
              }
            }}
          >
            <SettingsIcon />
          </IconButton>

          {/* User Profile */}
          <Box sx={{ ml: 1, display: 'flex', alignItems: 'center', gap: 1 }}>
            <Box sx={{ textAlign: 'right', display: { xs: 'none', sm: 'block' } }}>
              <Typography
                variant="body2"
                sx={{ fontWeight: 600, color: '#111827' }}
              >
                {user?.username || 'User'}
              </Typography>
              <Typography
                variant="caption"
                sx={{ color: '#6B7280' }}
              >
                {user?.roles?.[0]?.replace('ROLE_', '') || 'Admin'}
              </Typography>
            </Box>
            <IconButton
              onClick={handleProfileClick}
              sx={{
                p: 0.5,
                '&:hover': {
                  backgroundColor: '#F0F9FF'
                }
              }}
            >
              <Avatar
                sx={{
                  width: 36,
                  height: 36,
                  background: 'linear-gradient(135deg, #4F46E5 0%, #7C3AED 100%)',
                  fontSize: '0.9rem',
                  fontWeight: 700
                }}
              >
                {user?.username?.[0]?.toUpperCase() || 'A'}
              </Avatar>
            </IconButton>
          </Box>
        </Box>
      </Toolbar>

      {/* Profile Menu */}
      <Menu
        anchorEl={anchorEl}
        open={Boolean(anchorEl)}
        onClose={handleProfileClose}
        anchorOrigin={{
          vertical: 'bottom',
          horizontal: 'right'
        }}
        transformOrigin={{
          vertical: 'top',
          horizontal: 'right'
        }}
      >
        <MenuItem
          onClick={() => {
            navigate('/profile');
            handleProfileClose();
          }}
          sx={{
            '&:hover': { backgroundColor: '#F0F9FF' }
          }}
        >
          <PersonIcon sx={{ mr: 2, color: '#4F46E5' }} />
          <Typography>My Profile</Typography>
        </MenuItem>
        <MenuItem
          onClick={() => {
            navigate('/settings');
            handleProfileClose();
          }}
          sx={{
            '&:hover': { backgroundColor: '#F0F9FF' }
          }}
        >
          <SettingsIcon sx={{ mr: 2, color: '#4F46E5' }} />
          <Typography>Settings</Typography>
        </MenuItem>
        <MenuItem
          onClick={handleLogout}
          sx={{
            '&:hover': { backgroundColor: '#FEE2E2' }
          }}
        >
          <LogoutIcon sx={{ mr: 2, color: '#EF4444' }} />
          <Typography sx={{ color: '#EF4444' }}>Logout</Typography>
        </MenuItem>
      </Menu>
    </AppBar>
  );
}

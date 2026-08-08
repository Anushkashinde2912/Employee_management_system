import React from 'react';
import { AppBar, Toolbar, Typography, Button, Box, Avatar } from '@mui/material';
import { Link, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { logout } from '../store/authSlice';
import LogoutIcon from '@mui/icons-material/Logout';
import HomeIcon from '@mui/icons-material/Home';
import PeopleIcon from '@mui/icons-material/People';
import DashboardIcon from '@mui/icons-material/Dashboard';

const Navbar = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const username = useSelector(state => state.auth.username);

  const handleLogout = () => {
    dispatch(logout());
    navigate('/login');
  };

  return (
    <AppBar
      position="sticky"
      sx={{
        background: '#ffffff',
        color: '#2d3748',
        boxShadow: '0 4px 12px rgba(0, 0, 0, 0.08)',
        borderBottom: '1px solid #e2e8f0'
      }}
    >
      <Toolbar sx={{ display: 'flex', justifyContent: 'space-between', py: 1.5 }}>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 3 }}>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
            <Box sx={{
              width: 40,
              height: 40,
              background: 'linear-gradient(135deg, #5a67d8 0%, #667eea 100%)',
              borderRadius: 2,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: '#fff',
              fontWeight: 700
            }}>
              EMP
            </Box>
            <Box>
              <Typography variant="h6" sx={{ fontWeight: 700, color: '#2d3748' }}>
                Employee Hub
              </Typography>
              <Typography variant="caption" sx={{ color: '#a0aec0' }}>
                Management System
              </Typography>
            </Box>
          </Box>

          <Box sx={{ display: 'flex', gap: 1 }}>
            <Button
              color="inherit"
              component={Link}
              to="/"
              startIcon={<DashboardIcon />}
              sx={{
                textTransform: 'none',
                fontWeight: 600,
                color: '#2d3748',
                '&:hover': { background: '#edf2f7' }
              }}
            >
              Dashboard
            </Button>
            <Button
              color="inherit"
              component={Link}
              to="/employees"
              startIcon={<PeopleIcon />}
              sx={{
                textTransform: 'none',
                fontWeight: 600,
                color: '#2d3748',
                '&:hover': { background: '#edf2f7' }
              }}
            >
              Employees
            </Button>
          </Box>
        </Box>

        <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
          <Box sx={{ textAlign: 'right' }}>
            <Typography variant="body2" sx={{ fontWeight: 600, color: '#2d3748' }}>
              {username || 'User'}
            </Typography>
            <Typography variant="caption" sx={{ color: '#a0aec0' }}>
              Administrator
            </Typography>
          </Box>
          <Avatar sx={{ background: 'linear-gradient(135deg, #5a67d8 0%, #667eea 100%)' }}>
            {(username || 'U')[0].toUpperCase()}
          </Avatar>
          <Button
            color="inherit"
            onClick={handleLogout}
            startIcon={<LogoutIcon />}
            sx={{
              textTransform: 'none',
              fontWeight: 600,
              color: '#e53e3e',
              '&:hover': { background: '#fed7d7' }
            }}
          >
            Logout
          </Button>
        </Box>
      </Toolbar>
    </AppBar>
  );
};

export default Navbar;

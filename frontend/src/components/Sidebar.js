import React, { useState } from 'react';
import {
  Drawer,
  Box,
  Avatar,
  Typography,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  Divider,
  Collapse,
  useMediaQuery,
  useTheme as useMuiTheme,
  IconButton,
  Button
} from '@mui/material';
import {
  Dashboard as DashboardIcon,
  People as PeopleIcon,
  Business as BusinessIcon,
  EventNote as AttendanceIcon,
  Assignment as LeaveIcon,
  Receipt as PayrollIcon,
  BarChart as ReportsIcon,
  Settings as SettingsIcon,
  Logout as LogoutIcon,
  ExpandLess,
  ExpandMore,
  Menu as MenuIcon,
  Close as CloseIcon
} from '@mui/icons-material';
import { useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { logout } from '../store/authSlice';

const DRAWER_WIDTH = 280;

export default function Sidebar({ open, onClose }) {
  const theme = useMuiTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { user } = useSelector((state) => state.auth);
  const [expandedMenu, setExpandedMenu] = useState(null);

  const toggleMenu = (menu) => {
    setExpandedMenu(expandedMenu === menu ? null : menu);
  };

  const menuItems = [
    { label: 'Dashboard', icon: DashboardIcon, path: '/dashboard' },
    { label: 'Employees', icon: PeopleIcon, path: '/employees' },
    { label: 'Departments', icon: BusinessIcon, path: '/departments' },
    { label: 'Attendance', icon: AttendanceIcon, path: '/attendance' },
    { label: 'Leave Management', icon: LeaveIcon, path: '/leave-management' },
    { label: 'Payroll', icon: PayrollIcon, path: '/payroll' },
    { label: 'Reports', icon: ReportsIcon, path: '/reports' },
    { label: 'Settings', icon: SettingsIcon, path: '/settings' }
  ];

  const handleNavigation = (path) => {
    navigate(path);
    if (isMobile) onClose();
  };

  const handleLogout = () => {
    dispatch(logout());
    navigate('/login');
    if (isMobile) onClose();
  };

  const sidebarContent = (
    <Box sx={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
      {/* Header */}
      <Box sx={{ p: 3, textAlign: 'center', borderBottom: '1px solid #E5E7EB' }}>
        <Avatar
          sx={{
            width: 60,
            height: 60,
            mx: 'auto',
            mb: 1.5,
            background: 'linear-gradient(135deg, #4F46E5 0%, #7C3AED 100%)'
          }}
        >
          {user?.username?.[0]?.toUpperCase() || 'A'}
        </Avatar>
        <Typography variant="h6" sx={{ fontWeight: 700, mb: 0.5 }}>
          {user?.username || 'User'}
        </Typography>
        <Typography variant="caption" sx={{ color: '#6B7280' }}>
          {user?.roles?.[0]?.replace('ROLE_', '') || 'Admin'}
        </Typography>
      </Box>

      {/* Navigation Menu */}
      <Box sx={{ flex: 1, overflow: 'auto', py: 2 }}>
        <List disablePadding>
          {menuItems.map((item) => (
            <ListItem
              key={item.label}
              button
              onClick={() => handleNavigation(item.path)}
              sx={{
                mx: 1,
                mb: 0.5,
                borderRadius: 1,
                color: '#6B7280',
                '&:hover': {
                  backgroundColor: '#F0F9FF',
                  color: '#4F46E5'
                },
                transition: 'all 0.2s ease'
              }}
            >
              <ListItemIcon sx={{ minWidth: 40, color: 'inherit' }}>
                <item.icon fontSize="small" />
              </ListItemIcon>
              <ListItemText primary={item.label} />
            </ListItem>
          ))}
        </List>
      </Box>

      {/* Footer */}
      <Box sx={{ p: 2, borderTop: '1px solid #E5E7EB' }}>
        <Button
          fullWidth
          variant="outlined"
          startIcon={<LogoutIcon />}
          onClick={handleLogout}
          sx={{
            color: '#EF4444',
            borderColor: '#FEE2E2',
            '&:hover': {
              backgroundColor: '#FEE2E2',
              borderColor: '#EF4444'
            }
          }}
        >
          Logout
        </Button>
      </Box>
    </Box>
  );

  if (isMobile) {
    return (
      <Drawer
        anchor="left"
        open={open}
        onClose={onClose}
        sx={{
          '& .MuiDrawer-paper': {
            width: DRAWER_WIDTH,
            backgroundImage: 'none'
          }
        }}
      >
        {sidebarContent}
      </Drawer>
    );
  }

  return (
    <Drawer
      variant="permanent"
      sx={{
        width: DRAWER_WIDTH,
        flexShrink: 0,
        '& .MuiDrawer-paper': {
          width: DRAWER_WIDTH,
          boxSizing: 'border-box',
          backgroundImage: 'none',
          top: 64
        }
      }}
    >
      {sidebarContent}
    </Drawer>
  );
}

import React, { useState } from 'react';
import { Box, useMediaQuery, useTheme as useMuiTheme } from '@mui/material';
import TopNavbar from './TopNavbar';
import Sidebar from './Sidebar';

const DRAWER_WIDTH = 280;
const NAVBAR_HEIGHT = 64;

export default function Layout({ children }) {
  const theme = useMuiTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleDrawerToggle = () => {
    setMobileOpen(!mobileOpen);
  };

  return (
    <Box sx={{ display: 'flex', minHeight: '100vh', backgroundColor: '#F9FAFB' }}>
      {/* Navbar */}
      <TopNavbar onMenuOpen={handleDrawerToggle} />

      {/* Sidebar */}
      <Sidebar open={mobileOpen} onClose={() => setMobileOpen(false)} />

      {/* Main Content */}
      <Box
        sx={{
          flex: 1,
          marginTop: `${NAVBAR_HEIGHT}px`,
          marginLeft: { xs: 0, md: `${DRAWER_WIDTH}px` },
          transition: 'margin 0.3s ease',
          minHeight: `calc(100vh - ${NAVBAR_HEIGHT}px)`,
          backgroundColor: '#F9FAFB'
        }}
      >
        <Box sx={{ p: { xs: 2, sm: 3, md: 4 }, minHeight: '100%' }}>
          {children}
        </Box>
      </Box>
    </Box>
  );
}

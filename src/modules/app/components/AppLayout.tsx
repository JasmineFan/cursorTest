import React from 'react';
import { Link as RouterLink, Outlet, useLocation, useNavigate } from 'react-router-dom';
import { AppBar, Box, Button, Container, Link, Toolbar, Typography } from '@mui/material';
import { useAuthStore } from '../../auth/store';

export function AppLayout(): JSX.Element {
  const navigate = useNavigate();
  const location = useLocation();
  const { isAuthenticated, logout } = useAuthStore();

  return (
    <Box sx={{ flex: 1 }}>
      <AppBar position="static">
        <Toolbar>
          <Typography variant="h6" sx={{ flexGrow: 1 }}>React TS 3D Template</Typography>
          <Button color={location.pathname.startsWith('/dashboard') ? 'secondary' : 'inherit'} component={RouterLink} to="/dashboard">Dashboard</Button>
          <Button color={location.pathname.startsWith('/globe') ? 'secondary' : 'inherit'} component={RouterLink} to="/globe">Globe</Button>
          <Button color={location.pathname.startsWith('/about') ? 'secondary' : 'inherit'} component={RouterLink} to="/about">About</Button>
          {isAuthenticated ? (
            <Button color="inherit" onClick={() => { logout(); navigate('/login'); }}>退出</Button>
          ) : (
            <Button color="inherit" component={RouterLink} to="/login">登录</Button>
          )}
        </Toolbar>
      </AppBar>
      <Container sx={{ py: 3 }}>
        <Outlet />
        <Box sx={{ textAlign: 'center', mt: 6 }}>
          <Typography variant="body2" color="text.secondary">
            Built with <Link href="https://mui.com/" target="_blank" rel="noreferrer">MUI</Link>, <Link href="https://echarts.apache.org/" target="_blank" rel="noreferrer">ECharts</Link>, <Link href="https://cesium.com/" target="_blank" rel="noreferrer">Cesium</Link> & <Link href="https://github.com/reearth/resium" target="_blank" rel="noreferrer">Resium</Link>.
          </Typography>
        </Box>
      </Container>
    </Box>
  );
}



import React from 'react';
import { Navigate, Route, Routes } from 'react-router-dom';
import { Box } from '@mui/material';
import { AppLayout } from './components/AppLayout';
import { LoginPage } from '../auth/LoginPage';
import { DashboardPage } from '../dashboard/DashboardPage';
import { GlobePage } from '../globe/GlobePage';
import { AboutPage } from '../misc/AboutPage';
import { ProtectedRoute } from '../auth/ProtectedRoute';

export default function App(): JSX.Element {
  return (
    <Box sx={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <Routes>
        <Route path="/login" element={<LoginPage />} />
        <Route element={<ProtectedRoute />}> 
          <Route element={<AppLayout />}> 
            <Route path="/" element={<Navigate to="/dashboard" replace />} />
            <Route path="/dashboard" element={<DashboardPage />} />
            <Route path="/globe" element={<GlobePage />} />
            <Route path="/about" element={<AboutPage />} />
          </Route>
        </Route>
        <Route path="*" element={<Navigate to="/dashboard" replace />} />
      </Routes>
    </Box>
  );
}



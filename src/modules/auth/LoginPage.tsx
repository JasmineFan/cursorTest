import React, { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { Box, Button, Card, CardContent, Stack, TextField, Typography } from '@mui/material';
import { useAuthStore } from './store';

export function LoginPage(): JSX.Element {
  const navigate = useNavigate();
  const location = useLocation() as any;
  const { login } = useAuthStore();
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const fakeToken = btoa(`${username}:${password}:${Date.now()}`);
    login(fakeToken);
    const redirectTo = location.state?.from?.pathname || '/dashboard';
    navigate(redirectTo, { replace: true });
  };

  return (
    <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'center', minHeight: '70vh' }}>
      <Card sx={{ maxWidth: 380, width: '100%' }}>
        <CardContent>
          <Typography variant="h5" gutterBottom>登录</Typography>
          <Box component="form" onSubmit={handleSubmit}>
            <Stack spacing={2}>
              <TextField label="用户名" value={username} onChange={(e) => setUsername(e.target.value)} required />
              <TextField label="密码" type="password" value={password} onChange={(e) => setPassword(e.target.value)} required />
              <Button type="submit" variant="contained">登录</Button>
            </Stack>
          </Box>
        </CardContent>
      </Card>
    </Box>
  );
}



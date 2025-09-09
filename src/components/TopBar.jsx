
import React from 'react';
import { AppBar, Toolbar, Typography, Button, Stack } from '@mui/material';
import { useLocation, useNavigate } from 'react-router-dom';

export default function TopBar() {
  const nav = useNavigate();
  const { pathname } = useLocation();
  const to = (p) => () => nav(p);

  return (
    <AppBar position="static" elevation={1}>
      <Toolbar sx={{ gap: 2 }}>
        <Typography variant="h6" sx={{ flexGrow: 1 }}>URL Shortener</Typography>
        <Stack direction="row" spacing={1}>
          <Button variant={pathname==='/'?'contained':'text'} onClick={to('/')}>
            Shorten
          </Button>
          <Button variant={pathname==='/stats'?'contained':'text'} onClick={to('/stats')}>
            Stats
          </Button>
        </Stack>
      </Toolbar>
    </AppBar>
  );
}

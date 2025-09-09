
import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Card, CardContent, CardHeader, Button, Typography, Stack } from '@mui/material';
import { addClick, getByCode } from '../lib/storage';
import { useLogger } from '../lib/logger';
import { enrichClick } from '../lib/analytics';

export default function Redirector() {
  const { code } = useParams();
  const nav = useNavigate();
  const logger = useLogger();
  const [state, setState] = useState({ status: 'loading', message: '' });

  useEffect(() => {
    async function go() {
      const rec = getByCode(code);
      if (!rec) {
        setState({ status: 'error', message: 'Short link not found.' });
        logger.log('redirect_not_found', { code });
        return;
      }
      const now = Date.now();
      const expired = new Date(rec.expiresAt).getTime() < now;
      const click = await enrichClick();
      if (expired) {
        click.error = 'expired';
        addClick(code, click);
        setState({ status: 'error', message: 'This short link has expired.' });
        logger.log('redirect_expired', { code });
        return;
      }
      addClick(code, click);
      logger.log('redirect_ok', { code, to: rec.longUrl });
      // Give a brief moment to persist
      setTimeout(() => {
        window.location.replace(rec.longUrl);
      }, 250);
    }
    go();
  }, [code, logger]);

  if (state.status === 'loading') {
    return (
      <Card>
        <CardHeader title="Redirecting…" />
        <CardContent>
          <Typography variant="body2">Please wait while we take you to the destination.</Typography>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card>
      <CardHeader title="Cannot Redirect" />
      <CardContent>
        <Stack spacing={2}>
          <Typography>{state.message}</Typography>
          <Button variant="contained" onClick={() => nav('/')}>Go to Shortener</Button>
        </Stack>
      </CardContent>
    </Card>
  );
}

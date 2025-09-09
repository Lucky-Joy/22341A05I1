
import React from 'react';
import {
  Card, CardContent, CardHeader, Chip, Stack, Typography, IconButton, Tooltip, Link
} from '@mui/material';
import ContentCopyIcon from '@mui/icons-material/ContentCopy';

export default function UrlList({ items }) {
  const copy = async (text) => {
    try {
      await navigator.clipboard.writeText(text);
      alert('Copied: ' + text);
    } catch {
      // ignore
    }
  };

  if (!items?.length) return null;

  return (
    <Card sx={{ mt: 3 }}>
      <CardHeader title="Shortened URLs" />
      <CardContent>
        <Stack spacing={2}>
          {items.map((u) => {
            const short = `${window.location.origin}/${u.code}`;
            const left = Math.max(0, Math.floor((new Date(u.expiresAt) - Date.now()) / 60000));
            return (
              <Stack
                key={u.code}
                direction={{ xs: 'column', sm: 'row' }}
                spacing={1}
                alignItems="center"
                justifyContent="space-between"
              >
                <Stack spacing={0.5}>
                  <Typography variant="body1">
                    <Link href={`/${u.code}`} target="_blank" rel="noopener">{short}</Link>
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    Expires: {new Date(u.expiresAt).toLocaleString()} ({left} min left)
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    Original: <Link href={u.longUrl} target="_blank" rel="noopener">{u.longUrl}</Link>
                  </Typography>
                </Stack>
                <Stack direction="row" spacing={1} alignItems="center">
                  <Chip label={`Clicks: ${u.clicks?.length || 0}`} />
                  <Tooltip title="Copy short URL">
                    <IconButton onClick={() => copy(short)}>
                      <ContentCopyIcon />
                    </IconButton>
                  </Tooltip>
                </Stack>
              </Stack>
            );
          })}
        </Stack>
      </CardContent>
    </Card>
  );
}

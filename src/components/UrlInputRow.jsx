
import React from 'react';
import { Grid, TextField, IconButton, Tooltip } from '@mui/material';
import DeleteOutlineIcon from '@mui/icons-material/DeleteOutline';

export default function UrlInputRow({ idx, data, onChange, onRemove, errors }) {
  const handle = (k) => (e) => onChange(idx, { ...data, [k]: e.target.value });

  return (
    <Grid container spacing={2} alignItems="center" sx={{ mb: 1 }}>
      <Grid item xs={12} sm={7}>
        <TextField
          fullWidth
          label={`Long URL #${idx+1}`}
          placeholder="https://example.com/some/very/long/path"
          value={data.longUrl}
          onChange={handle('longUrl')}
          error={!!errors.longUrl}
          helperText={errors.longUrl || ' '}
        />
      </Grid>
      <Grid item xs={6} sm={2.5}>
        <TextField
          fullWidth
          label="Validity (min)"
          placeholder="30"
          value={data.minutes}
          onChange={handle('minutes')}
          error={!!errors.minutes}
          helperText={errors.minutes || ' '}
        />
      </Grid>
      <Grid item xs={6} sm={2.5}>
        <TextField
          fullWidth
          label="Custom code (opt)"
          placeholder="my-link"
          value={data.code}
          onChange={handle('code')}
          error={!!errors.code}
          helperText={errors.code || ' '}
        />
      </Grid>
      <Grid item xs={12} sm="auto">
        <Tooltip title="Remove">
          <span>
            <IconButton onClick={() => onRemove(idx)} aria-label="remove row">
              <DeleteOutlineIcon />
            </IconButton>
          </span>
        </Tooltip>
      </Grid>
    </Grid>
  );
}

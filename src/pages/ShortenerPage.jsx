
import React, { useMemo, useState } from 'react';
import {
  Alert, Button, Card, CardContent, CardHeader, Stack, Typography
} from '@mui/material';
import UrlInputRow from '../components/UrlInputRow';
import UrlList from '../components/UrlList';
import { useLogger } from '../lib/logger';
import { listUrls, upsertUrl } from '../lib/storage';
import { ensureUniqueCode } from '../lib/shortcode';
import { isValidUrl, isValidMinutes, isValidCode, normalizeUrl } from '../lib/validators';

const MAX_ROWS = 5;
const DEFAULT_MINUTES = 30;

function emptyRow() {
  return { longUrl: '', minutes: '', code: '' };
}

export default function ShortenerPage() {
  const logger = useLogger();
  const [rows, setRows] = useState([emptyRow()]);
  const [errors, setErrors] = useState([{}]);
  const [created, setCreated] = useState([]);
  const existingList = useMemo(() => listUrls(), []);

  const addRow = () => {
    if (rows.length >= MAX_ROWS) return;
    setRows([...rows, emptyRow()]);
    setErrors([...errors, {}]);
  };

  const removeRow = (idx) => {
    const r = rows.slice(); r.splice(idx,1);
    const e = errors.slice(); e.splice(idx,1);
    setRows(r); setErrors(e);
  };

  const updateRow = (idx, data) => {
    const r = rows.slice(); r[idx] = data; setRows(r);
  };

  const validate = () => {
    const out = rows.map(() => ({}));
    let ok = true;
    rows.forEach((row, i) => {
      if (!row.longUrl) return;
      if (!isValidUrl(row.longUrl)) {
        out[i].longUrl = 'Enter a valid http(s) URL';
        ok = false;
      }
      if (!isValidMinutes(row.minutes)) {
        out[i].minutes = 'Enter a positive integer (minutes)';
        ok = false;
      }
      if (!isValidCode(row.code)) {
        out[i].code = '3-20 chars: letters, numbers, _ or -';
        ok = false;
      }
    });
    setErrors(out);
    return ok;
  };

  const submitAll = () => {
    const nonEmpty = rows.filter(r => r.longUrl.trim());
    if (nonEmpty.length === 0) {
      setErrors(rows.map((e,i)=> i===0?{ longUrl: 'Please enter at least one URL' } : {}));
      return;
    }
    if (!validate()) {
      logger.log('validation_error', { rows });
      return;
    }

    const results = [];
    nonEmpty.forEach(row => {
      const minutes = row.minutes ? parseInt(row.minutes, 10) : DEFAULT_MINUTES;
      const code = ensureUniqueCode(row.code);
      const now = Date.now();
      const rec = {
        code,
        longUrl: normalizeUrl(row.longUrl),
        createdAt: new Date(now).toISOString(),
        expiresAt: new Date(now + minutes * 60 * 1000).toISOString(),
        clicks: [],
      };
      upsertUrl(rec);
      results.push(rec);
      logger.log('shorten_created', { code, longUrl: rec.longUrl, minutes });
    });

    setCreated(results);
  };

  return (
    <Stack spacing={2}>
      <Card>
        <CardHeader title="Create short links (up to 5 at once)" subheader="Provide a long URL, optional validity in minutes, and an optional custom shortcode." />
        <CardContent>
          <Stack>
            {rows.map((row, idx) => (
              <UrlInputRow
                key={idx}
                idx={idx}
                data={row}
                errors={errors[idx] || {}}
                onChange={updateRow}
                onRemove={removeRow}
              />
            ))}
            {rows.length < MAX_ROWS && (
              <Button variant="outlined" onClick={addRow} sx={{ alignSelf: 'start', mt: 1 }}>
                + Add another
              </Button>
            )}
            <Stack direction="row" spacing={2} sx={{ mt: 2 }}>
              <Button variant="contained" onClick={submitAll}>Shorten</Button>
              <Typography variant="body2" color="text.secondary">
                Default validity: {DEFAULT_MINUTES} minutes
              </Typography>
            </Stack>
            <Alert severity="info" sx={{ mt: 2 }}>
              Your links and stats are stored locally in your browser (no server). Redirection happens on this app at <strong>/:code</strong>.
            </Alert>
          </Stack>
        </CardContent>
      </Card>

      <UrlList items={created.length ? created : existingList} />
    </Stack>
  );
}


import React, { useMemo, useState } from 'react';
import {
  Card, CardHeader, CardContent, Table, TableHead, TableRow, TableCell, TableBody,
  IconButton, Tooltip, Chip, Stack, Typography
} from '@mui/material';
import InfoOutlinedIcon from '@mui/icons-material/InfoOutlined';
import ClickDetailsDialog from '../components/ClickDetailsDialog';
import { listUrls } from '../lib/storage';

function status(u) {
  const now = Date.now();
  const expired = new Date(u.expiresAt).getTime() < now;
  return expired ? 'Expired' : 'Active';
}

export default function StatsPage() {
  const urls = useMemo(() => listUrls().sort((a,b)=> new Date(b.createdAt)-new Date(a.createdAt)), []);
  const [open, setOpen] = useState(false);
  const [sel, setSel] = useState(null);

  const openClicks = (u) => {
    setSel(u);
    setOpen(true);
  };

  return (
    <>
      <Card>
        <CardHeader title="URL Shortener — Statistics" />
        <CardContent>
          {urls.length === 0 ? (
            <Typography variant="body2" color="text.secondary">No data yet. Create a short link first.</Typography>
          ) : (
            <Table size="small">
              <TableHead>
                <TableRow>
                  <TableCell>Short URL</TableCell>
                  <TableCell>Original URL</TableCell>
                  <TableCell>Created</TableCell>
                  <TableCell>Expires</TableCell>
                  <TableCell>Status</TableCell>
                  <TableCell align="right">Total Clicks</TableCell>
                  <TableCell align="center">Details</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {urls.map(u => (
                  <TableRow key={u.code} hover>
                    <TableCell>
                      <a href={`/${u.code}`} target="_blank" rel="noreferrer">
                        {window.location.origin}/{u.code}
                      </a>
                    </TableCell>
                    <TableCell style={{maxWidth:280, overflow:'hidden', textOverflow:'ellipsis', whiteSpace:'nowrap'}}>
                      <a href={u.longUrl} target="_blank" rel="noreferrer">{u.longUrl}</a>
                    </TableCell>
                    <TableCell>{new Date(u.createdAt).toLocaleString()}</TableCell>
                    <TableCell>{new Date(u.expiresAt).toLocaleString()}</TableCell>
                    <TableCell>
                      <Chip label={status(u)} color={status(u)==='Active' ? 'success' : 'default'} size="small" />
                    </TableCell>
                    <TableCell align="right">
                      <Chip label={u.clicks?.length || 0} />
                    </TableCell>
                    <TableCell align="center">
                      <Tooltip title="View click details">
                        <IconButton onClick={() => openClicks(u)}>
                          <InfoOutlinedIcon />
                        </IconButton>
                      </Tooltip>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          )}
        </CardContent>
      </Card>

      <ClickDetailsDialog
        open={open}
        code={sel?.code}
        clicks={sel?.clicks || []}
        onClose={() => setOpen(false)}
      />
    </>
  );
}

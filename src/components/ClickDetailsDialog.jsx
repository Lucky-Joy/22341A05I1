
import React from 'react';
import {
  Dialog, DialogTitle, DialogContent, DialogActions,
  Button, Table, TableHead, TableRow, TableCell, TableBody, Typography
} from '@mui/material';

export default function ClickDetailsDialog({ open, onClose, clicks = [], code }) {
  return (
    <Dialog open={open} onClose={onClose} maxWidth="lg" fullWidth>
      <DialogTitle>Click details — {code}</DialogTitle>
      <DialogContent dividers>
        {clicks.length === 0 ? (
          <Typography variant="body2">No clicks yet.</Typography>
        ) : (
          <Table size="small">
            <TableHead>
              <TableRow>
                <TableCell>Time</TableCell>
                <TableCell>IP</TableCell>
                <TableCell>Country</TableCell>
                <TableCell>Region</TableCell>
                <TableCell>City</TableCell>
                <TableCell>Referrer</TableCell>
                <TableCell>Browser</TableCell>
                <TableCell>OS</TableCell>
                <TableCell>Device</TableCell>
                <TableCell>Error</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {clicks.map((c, i) => (
                <TableRow key={i}>
                  <TableCell>{new Date(c.at).toLocaleString()}</TableCell>
                  <TableCell>{c.ip}</TableCell>
                  <TableCell>{c.country}</TableCell>
                  <TableCell>{c.region}</TableCell>
                  <TableCell>{c.city}</TableCell>
                  <TableCell sx={{ maxWidth: 160, overflow: 'hidden', textOverflow: 'ellipsis' }}>{c.referrer}</TableCell>
                  <TableCell>{c.browser}</TableCell>
                  <TableCell>{c.os}</TableCell>
                  <TableCell>{c.device}</TableCell>
                  <TableCell>{c.error || ''}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        )}
      </DialogContent>
      <DialogActions>
        <Button onClick={onClose}>Close</Button>
      </DialogActions>
    </Dialog>
  );
}

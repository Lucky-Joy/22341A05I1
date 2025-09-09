
import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import Container from '@mui/material/Container';
import ShortenerPage from './pages/ShortenerPage';
import StatsPage from './pages/StatsPage';
import Redirector from './routes/Redirector';
import TopBar from './components/TopBar';

export default function App() {
  return (
    <>
      <TopBar />
      <Container maxWidth="md" sx={{ py: 3 }}>
        <Routes>
          <Route path="/" element={<ShortenerPage />} />
          <Route path="/stats" element={<StatsPage />} />
          {/* Keep parameter route LAST, so /stats is not captured by it */}
          <Route path="/:code" element={<Redirector />} />
          <Route path="*" element={<Navigate to="/" />} />
        </Routes>
      </Container>
    </>
  );
}

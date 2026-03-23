import React from 'react';
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import { ThemeProvider } from '@mfe-demo/ui-kit';
import '@mfe-demo/ui-kit/styles.css';
import './styles.css';
import { SchedulePage } from './components/SchedulePage';
import { SpeakerPage } from './components/SpeakerPage';

/**
 * Standalone-режим schedule remote.
 * Когда приложение открыто напрямую (localhost:3001), показывает свой хедер и роутинг.
 */
const App: React.FC = () => (
  <ThemeProvider>
    <BrowserRouter>
      <div style={{ minHeight: '100vh', background: 'var(--uikit-color-background)' }}>
        <div className="standalone-header">
          <h2>
            📅 Schedule Remote
            <span>(standalone mode — localhost:3001)</span>
          </h2>
          <nav style={{ marginTop: 8, display: 'flex', gap: 16 }}>
            <Link to="/" style={{ color: 'var(--uikit-color-secondary)', textDecoration: 'none' }}>
              Расписание
            </Link>
          </nav>
        </div>
        <div style={{ padding: '0 24px 48px' }}>
          <Routes>
            <Route path="/" element={<SchedulePage />} />
            <Route path="/speaker/:id" element={<SpeakerPage />} />
          </Routes>
        </div>
      </div>
    </BrowserRouter>
  </ThemeProvider>
);

export default App;

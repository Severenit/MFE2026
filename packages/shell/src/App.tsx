import React, { Suspense } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { ThemeProvider } from '@mfe-demo/ui-kit';
import '@mfe-demo/ui-kit/styles.css';
import './styles.css';
import './event-bus'; // инициализируем event bus

import { Header } from './components/Header';
import { HomePage } from './components/HomePage';
import { LoadingSpinner } from './components/LoadingSpinner';
import { RemoteUnavailable } from './components/RemoteUnavailable';
import { ErrorBoundary } from './components/ErrorBoundary';
import { NotificationContainer } from './components/Notification';
import { RemoteWrapper } from './components/RemoteWrapper';
import { loadRemoteModule } from './load-remote';

// Динамическая загрузка remote-компонентов через Module Federation Runtime.
// Загружаем отдельные страницы (не ScheduleApp с MemoryRouter),
// чтобы они работали внутри BrowserRouter shell'а без конфликта роутеров.
const RemoteSchedulePage = React.lazy(() => loadRemoteModule('schedule', './SchedulePage'));
const RemoteSpeakerPage = React.lazy(() => loadRemoteModule('schedule', './SpeakerPage'));

const App: React.FC = () => (
  <ThemeProvider>
    <BrowserRouter>
      <div className="shell-app">
        <Header />
        <NotificationContainer />

        <main className="shell-content">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route
              path="/schedule"
              element={
                <ErrorBoundary
                  fallback={<RemoteUnavailable moduleName="Расписание" />}
                >
                  <Suspense fallback={<LoadingSpinner />}>
                    <RemoteWrapper name="schedule" url="localhost:3001">
                      <RemoteSchedulePage />
                    </RemoteWrapper>
                  </Suspense>
                </ErrorBoundary>
              }
            />
            <Route
              path="/speaker/:id"
              element={
                <ErrorBoundary
                  fallback={<RemoteUnavailable moduleName="Спикер" />}
                >
                  <Suspense fallback={<LoadingSpinner />}>
                    <RemoteWrapper name="schedule" url="localhost:3001">
                      <RemoteSpeakerPage />
                    </RemoteWrapper>
                  </Suspense>
                </ErrorBoundary>
              }
            />
          </Routes>
        </main>

        <footer className="shell-footer">
          PodlodkaConf 2025 Demo — React{' '}
          <span className="shell-footer__react-version">v{React.version}</span>
          {' '}(singleton, загружен один раз)
        </footer>
      </div>
    </BrowserRouter>
  </ThemeProvider>
);

export default App;

import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Button, Card } from '@mfe-demo/ui-kit';

export const HomePage: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="home-page">
      <div className="home-hero">
        <h1>PodlodkaConf 2025</h1>
        <p className="home-hero__subtitle">
          Микрофронты в React: когда они реально нужны
          <br />и при чём тут Module Federation
        </p>
        <Button onClick={() => navigate('/schedule')} style={{ marginTop: 24 }}>
          Смотреть расписание →
        </Button>
      </div>

      {/* Архитектурная схема */}
      <div className="home-architecture">
        <h2 style={{ textAlign: 'center', marginBottom: 20, fontSize: 20 }}>
          Что здесь происходит
        </h2>
        <div className="home-arch-grid">
          <Card>
            <div className="home-arch-card">
              <div className="home-arch-card__header home-arch-card__header--host">
                Shell (Host) — :3000
              </div>
              <ul className="home-arch-card__list">
                <li>Rsbuild + Rspack</li>
                <li>BrowserRouter, лейаут</li>
                <li>Загружает remote динамически</li>
                <li>Event Bus для связи с remote</li>
              </ul>
            </div>
          </Card>
          <div className="home-arch-arrow">
            <div className="home-arch-arrow__line" />
            <div className="home-arch-arrow__label">
              Module Federation 2.0
              <br />
              <small>runtime загрузка по URL из конфига</small>
            </div>
            <div className="home-arch-arrow__line" />
          </div>
          <Card>
            <div className="home-arch-card">
              <div className="home-arch-card__header home-arch-card__header--remote">
                Schedule (Remote) — :3001
              </div>
              <ul className="home-arch-card__list">
                <li>Vite (другой бандлер!)</li>
                <li>Экспозирует SchedulePage</li>
                <li>Работает и standalone</li>
                <li>Шлёт события через Event Bus</li>
              </ul>
            </div>
          </Card>
        </div>
      </div>

      {/* Демо-сценарии */}
      <div className="home-demos">
        <h2 style={{ textAlign: 'center', marginBottom: 20, fontSize: 20 }}>
          Попробуй сам
        </h2>
        <div className="home-features">
          <Card>
            <div className="home-feature">
              <span className="home-feature__icon">1</span>
              <h3>Remote загрузка</h3>
              <p>
                Открой <strong>/schedule</strong> — контент загружается
                из другого приложения (порт 3001). Видишь пунктирную рамку? Это граница MFE.
              </p>
            </div>
          </Card>
          <Card>
            <div className="home-feature">
              <span className="home-feature__icon">2</span>
              <h3>Event Bus</h3>
              <p>
                Кликни на любой доклад в расписании — появится toast-нотификация.
                Remote отправил событие → Shell его поймал.
              </p>
            </div>
          </Card>
          <Card>
            <div className="home-feature">
              <span className="home-feature__icon">3</span>
              <h3>Fallback</h3>
              <p>
                Останови schedule (<code>Ctrl+C</code> в терминале),
                перейди на /schedule — увидишь заглушку вместо краша.
              </p>
            </div>
          </Card>
          <Card>
            <div className="home-feature">
              <span className="home-feature__icon">4</span>
              <h3>Singleton React</h3>
              <p>
                Внизу страницы — версия React. Она одна для shell и remote.
                Без дублирования бандла.
              </p>
            </div>
          </Card>
          <Card>
            <div className="home-feature">
              <span className="home-feature__icon">5</span>
              <h3>Standalone</h3>
              <p>
                Открой{' '}
                <a
                  href="http://localhost:3001"
                  target="_blank"
                  rel="noreferrer"
                  style={{ color: 'var(--uikit-color-secondary)' }}
                >
                  localhost:3001
                </a>{' '}
                — schedule работает как самостоятельное приложение.
              </p>
            </div>
          </Card>
          <Card>
            <div className="home-feature">
              <span className="home-feature__icon">6</span>
              <h3>DevTools</h3>
              <p>
                Открой Network → на /schedule видны запросы к <code>localhost:3001</code>:
                remoteEntry.js, чанки компонентов.
              </p>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
};

import React from 'react';
import { Card, Button } from '@mfe-demo/ui-kit';

interface RemoteUnavailableProps {
  moduleName: string;
}

export const RemoteUnavailable: React.FC<RemoteUnavailableProps> = ({ moduleName }) => (
  <div className="remote-unavailable">
    <Card>
      <div style={{ textAlign: 'center', padding: '40px 20px' }}>
        <div style={{ fontSize: 48, marginBottom: 16 }}>🔌</div>
        <h2 style={{ marginBottom: 8 }}>Модуль временно недоступен</h2>
        <p style={{ color: 'var(--uikit-color-text-muted)', marginBottom: 24 }}>
          Remote-модуль <strong>«{moduleName}»</strong> не отвечает.
          <br />
          Убедитесь, что сервис запущен и доступен.
        </p>
        <Button variant="secondary" onClick={() => window.location.reload()}>
          Попробовать снова
        </Button>
      </div>
    </Card>
  </div>
);

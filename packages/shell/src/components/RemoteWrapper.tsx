import React from 'react';

interface RemoteWrapperProps {
  name: string;
  url: string;
  children: React.ReactNode;
}

/**
 * Визуальная обёртка для remote-модулей.
 * Показывает пунктирную рамку и бейдж с информацией об источнике —
 * чтобы на демо было наглядно видно, ГДЕ проходит граница MFE.
 */
export const RemoteWrapper: React.FC<RemoteWrapperProps> = ({ name, url, children }) => (
  <div className="remote-wrapper">
    <div className="remote-wrapper__badge">
      <span className="remote-wrapper__dot" />
      Remote: <strong>{name}</strong> — загружен из <code>{url}</code>
    </div>
    {children}
  </div>
);

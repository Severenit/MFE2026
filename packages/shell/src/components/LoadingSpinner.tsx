import React from 'react';

export const LoadingSpinner: React.FC = () => (
  <div className="loading-spinner">
    <div className="loading-spinner__ring" />
    <p>Загрузка модуля...</p>
  </div>
);

import React from 'react';
import { MemoryRouter, Routes, Route, useInRouterContext } from 'react-router-dom';
import { SchedulePage } from './SchedulePage';
import { SpeakerPage } from './SpeakerPage';

/**
 * ScheduleApp — обёртка для встраивания schedule как единого виджета.
 *
 * Если компонент уже находится внутри Router (загружен в shell),
 * рендерит Routes напрямую — без собственного роутера.
 * Если standalone (без внешнего роутера) — оборачивает в MemoryRouter.
 */

const ScheduleRoutes: React.FC = () => (
  <Routes>
    <Route path="/" element={<SchedulePage />} />
    <Route path="/speaker/:id" element={<SpeakerPage />} />
  </Routes>
);

export const ScheduleApp: React.FC = () => {
  const inRouter = useInRouterContext();

  if (inRouter) {
    return <ScheduleRoutes />;
  }

  return (
    <MemoryRouter>
      <ScheduleRoutes />
    </MemoryRouter>
  );
};

export default ScheduleApp;

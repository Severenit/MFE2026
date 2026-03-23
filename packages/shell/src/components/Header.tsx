import React from 'react';
import { NavLink } from 'react-router-dom';

export const Header: React.FC = () => (
  <header className="shell-header">
    <div className="shell-header__brand">
      <span className="shell-header__logo">🚀</span>
      <h1 className="shell-header__title">PodlodkaConf 2025</h1>
    </div>
    <nav className="shell-header__nav">
      <NavLink
        to="/"
        end
        className={({ isActive }) =>
          `shell-header__link ${isActive ? 'shell-header__link--active' : ''}`
        }
      >
        Главная
      </NavLink>
      <NavLink
        to="/schedule"
        className={({ isActive }) =>
          `shell-header__link ${isActive ? 'shell-header__link--active' : ''}`
        }
      >
        Расписание
      </NavLink>
    </nav>
  </header>
);

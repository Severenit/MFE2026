# MFE Conference Demo

Демо-проект для мастер-класса **"Микрофронты в React: когда они реально нужны и при чём тут Module Federation"** на Podlodka React Crew.

## Архитектура

```
mfe-conference-demo/
├── packages/
│   ├── shell/          # Host-приложение (лейаут конференции)
│   ├── schedule/       # Remote-приложение (расписание и спикеры)
│   └── ui-kit/         # Shared UI-кит (кнопки, карточки, тема)
├── package.json
├── pnpm-workspace.yaml
└── README.md
```

### Две ветки — два стека

| Ветка | Shell (Host) | Schedule (Remote) |
|-------|-------------|-------------------|
| `main` | Rsbuild + `@module-federation/enhanced` | Vite + `@module-federation/vite` |
| `vite-host` | Vite + `@module-federation/vite` | Rsbuild + `@module-federation/enhanced` |

Обе ветки демонстрируют **кросс-бандлерную совместимость** Module Federation 2.0.

## Быстрый старт

```bash
# Установка зависимостей
pnpm install

# Запуск всех приложений одной командой
pnpm dev
```

- Shell (host): http://localhost:3000
- Schedule (remote): http://localhost:3001

## Что демонстрирует проект

### 1. Shared Dependencies (singleton React)
React загружается **один раз** и переиспользуется всеми MFE. Версия React отображается в footer shell-приложения.

```js
shared: {
  react: { singleton: true, requiredVersion: '^18.0.0' },
  'react-dom': { singleton: true, requiredVersion: '^18.0.0' },
  'react-router-dom': { singleton: true, requiredVersion: '^6.0.0' },
}
```

### 2. Fallback при недоступности remote
Если schedule remote не запущен, shell показывает красивую заглушку «Модуль временно недоступен», а не падает.

```tsx
<ErrorBoundary fallback={<RemoteUnavailable moduleName="Расписание" />}>
  <Suspense fallback={<LoadingSpinner />}>
    <RemoteScheduleApp />
  </Suspense>
</ErrorBoundary>
```

**Как проверить:** остановите schedule (`Ctrl+C` в его терминале), перейдите на `/schedule` в shell.

### 3. Динамическая загрузка remote
URL remote-модуля **не захардкожен** в конфиге бандлера. Вместо этого:

1. При старте shell загружает `/remotes.json`
2. URL remote определяется из конфига
3. Используется `@module-federation/runtime` для динамической регистрации

```json
// public/remotes.json
{
  "remotes": {
    "schedule": "http://localhost:3001/mf-manifest.json"
  }
}
```

### 4. Event Bus — коммуникация между MFE
При клике на доклад в schedule отправляется событие через шину:

```ts
eventBus.emit('talk:selected', { talkId, title });
```

Shell подписывается и показывает toast-нотификацию в правом верхнем углу.

### 5. Standalone-режим remote
Schedule работает как самостоятельное приложение на http://localhost:3001 — со своим хедером, роутингом и темой.

### 6. MemoryRouter для встраивания
При загрузке в shell schedule использует `MemoryRouter`, чтобы не конфликтовать с `BrowserRouter` хоста.

## Структура пакетов

### Shell (Host)
- Rsbuild (main) / Vite (vite-host) + Module Federation 2.0
- React Router (browser router)
- Динамическая загрузка remote через `@module-federation/runtime`
- Event bus для коммуникации с remote

### Schedule (Remote)
- Vite (main) / Rsbuild (vite-host) + Module Federation
- Экспозирует: `ScheduleApp`, `SchedulePage`, `SpeakerPage`, `SpeakerCard`
- Моковые данные: 8 докладов, 8 спикеров, 3 трека
- Standalone-режим с собственным роутингом

### UI Kit (Shared)
- Подключается как **workspace-зависимость** (build-time sharing)
- Компоненты: `Button`, `Card`, `Badge`, `Avatar`, `ThemeProvider`
- CSS-переменные для темизации
- Сборка через tsup

## Скрипты

```bash
pnpm dev              # Запуск всех приложений
pnpm build            # Сборка всех приложений
pnpm build:ui-kit     # Сборка только UI-кита
```

## Технологии

- React 18, TypeScript
- pnpm workspaces
- Module Federation 2.0 (`@module-federation/enhanced`, `@module-federation/vite`)
- Rsbuild (Rspack)
- Vite
- tsup (для UI-кита)

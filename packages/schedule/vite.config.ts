import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { federation } from '@module-federation/vite';

export default defineConfig({
  plugins: [
    // Module Federation для Vite — экспозируем компоненты как remote
    federation({
      name: 'schedule',
      filename: 'remoteEntry.js',
      exposes: {
        './ScheduleApp': './src/components/ScheduleApp.tsx',
        './SchedulePage': './src/components/SchedulePage.tsx',
        './SpeakerPage': './src/components/SpeakerPage.tsx',
        './SpeakerCard': './src/components/SpeakerCard.tsx',
      },
      // manifest: true — включает генерацию mf-manifest.json (обязательно для dev-режима)
      manifest: true,
      dts: false, // отключаем генерацию типов — не нужно для демо
      shared: {
        react: { singleton: true, requiredVersion: '^18.0.0' },
        'react-dom': { singleton: true, requiredVersion: '^18.0.0' },
        'react-router-dom': { singleton: true, requiredVersion: '^6.0.0' },
      },
    }),
    react(),
  ],
  server: {
    port: 3001,
    strictPort: true,
    // origin нужен, чтобы ассеты remote отдавались с правильным URL при загрузке из shell
    origin: 'http://localhost:3001',
    // CORS — разрешаем shell (localhost:3000) загружать модули
    cors: true,
  },
  build: {
    target: 'esnext',
  },
});

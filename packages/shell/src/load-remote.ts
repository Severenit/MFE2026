import { registerRemotes, loadRemote } from '@module-federation/runtime';

/**
 * Динамическая загрузка remote-модулей через MF Runtime.
 *
 * URL remote-модулей НЕ захардкожен в бандлер-конфиге,
 * а загружается из /remotes.json при старте приложения.
 *
 * ModuleFederationPlugin в rsbuild.config.ts уже вызывает init() —
 * поэтому здесь используем registerRemotes() для добавления remote'ов в runtime.
 */

interface RemotesConfig {
  remotes: Record<string, string>;
}

let registered = false;

async function ensureRemotesRegistered(): Promise<void> {
  if (registered) return;

  // Загружаем конфиг с URL remote-модулей
  const response = await fetch('/remotes.json');
  const config: RemotesConfig = await response.json();

  // Регистрируем remote'ы динамически (init() уже вызван плагином)
  registerRemotes(
    Object.entries(config.remotes).map(([name, entry]) => ({
      name,
      entry,
    })),
    { force: true }
  );

  registered = true;
}

/**
 * Загружает remote-модуль по имени. Возвращает Promise, совместимый с React.lazy().
 *
 * Пример: loadRemoteModule('schedule', './ScheduleApp')
 */
export async function loadRemoteModule(
  remoteName: string,
  modulePath: string
): Promise<{ default: React.ComponentType<any> }> {
  await ensureRemotesRegistered();

  const module = await loadRemote<{ default: React.ComponentType<any> }>(
    `${remoteName}/${modulePath.replace('./', '')}`
  );

  if (!module) {
    throw new Error(`Failed to load remote module: ${remoteName}/${modulePath}`);
  }

  return module;
}

export type Track = 'React' | 'Architecture' | 'DevOps';

export interface Talk {
  id: string;
  title: string;
  speakerId: string;
  speakerName: string;
  track: Track;
  time: string;
  description: string;
}

export const talks: Talk[] = [
  {
    id: 'talk-1',
    title: 'React Server Components на практике',
    speakerId: 'anna-smirnova',
    speakerName: 'Анна Смирнова',
    track: 'React',
    time: '10:00',
    description:
      'Разберём реальный опыт внедрения RSC в продакшн: какие паттерны работают, где подводные камни, и как правильно разделить серверные и клиентские компоненты.',
  },
  {
    id: 'talk-2',
    title: 'Монорепы: от хаоса к порядку',
    speakerId: 'ivan-petrov',
    speakerName: 'Иван Петров',
    track: 'Architecture',
    time: '10:00',
    description:
      'История миграции монолита Яндекс.Маркета на монорепу: инструменты, процессы, ошибки и метрики, которые помогли убедить менеджмент.',
  },
  {
    id: 'talk-3',
    title: 'GitOps для фронтендеров',
    speakerId: 'maria-kozlova',
    speakerName: 'Мария Козлова',
    track: 'DevOps',
    time: '10:00',
    description:
      'Как применить GitOps-подход к деплою фронтенд-приложений: декларативные конфиги, автоматические ролбэки и preview-окружения для каждого PR.',
  },
  {
    id: 'talk-4',
    title: 'Zustand vs Jotai: битва стейт-менеджеров',
    speakerId: 'dmitry-volkov',
    speakerName: 'Дмитрий Волков',
    track: 'React',
    time: '11:30',
    description:
      'Детальное сравнение двух популярных стейт-менеджеров: API, производительность, DevTools, паттерны использования и реальные бенчмарки на большом приложении.',
  },
  {
    id: 'talk-5',
    title: 'Event-Driven архитектура во фронтенде',
    speakerId: 'elena-novikova',
    speakerName: 'Елена Новикова',
    track: 'Architecture',
    time: '11:30',
    description:
      'Как event-driven подход помогает строить слабо связанные микрофронты: паттерны коммуникации, event bus, CQRS на клиенте и обработка ошибок.',
  },
  {
    id: 'talk-6',
    title: 'Docker Compose для MFE',
    speakerId: 'alexey-sidorov',
    speakerName: 'Алексей Сидоров',
    track: 'DevOps',
    time: '11:30',
    description:
      'Локальная разработка микрофронтов с Docker Compose: как поднять 10 сервисов одной командой, настроить hot-reload и не сойти с ума от портов.',
  },
  {
    id: 'talk-7',
    title: 'Тестирование React-компонентов в 2025',
    speakerId: 'olga-fedorova',
    speakerName: 'Ольга Фёдорова',
    track: 'React',
    time: '14:00',
    description:
      'Обзор современного стека тестирования: Vitest, Testing Library, Playwright Component Testing. Стратегии покрытия и интеграция с CI/CD.',
  },
  {
    id: 'talk-8',
    title: 'API Design для микрофронтов',
    speakerId: 'sergey-ilin',
    speakerName: 'Сергей Ильин',
    track: 'Architecture',
    time: '14:00',
    description:
      'Contract-first подход к проектированию API между микрофронтами: версионирование, обратная совместимость, генерация типов и автоматическое тестирование контрактов.',
  },
];

export const timeSlots = ['10:00', '11:30', '14:00'] as const;
export const tracks: Track[] = ['React', 'Architecture', 'DevOps'];

export function getTalksByTimeAndTrack(time: string, track: Track): Talk | undefined {
  return talks.find((t) => t.time === time && t.track === track);
}

export function getTalksBySpeaker(speakerId: string): Talk[] {
  return talks.filter((t) => t.speakerId === speakerId);
}

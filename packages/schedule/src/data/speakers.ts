export interface Speaker {
  id: string;
  name: string;
  title: string;
  company: string;
  bio: string;
  socials: { type: string; url: string }[];
}

export const speakers: Speaker[] = [
  {
    id: 'anna-smirnova',
    name: 'Анна Смирнова',
    title: 'Senior Frontend Developer',
    company: 'VK',
    bio: 'Эксперт по React с 7-летним опытом. Активно внедряет RSC в продакшн-проектах VK. Контрибьютор React и автор нескольких популярных open-source библиотек.',
    socials: [
      { type: 'github', url: 'https://github.com/anna-smirnova' },
      { type: 'telegram', url: 'https://t.me/anna_dev' },
    ],
  },
  {
    id: 'ivan-petrov',
    name: 'Иван Петров',
    title: 'Tech Lead',
    company: 'Яндекс',
    bio: 'Руководит командой из 15 фронтенд-разработчиков. Перевёл монолитный фронтенд Яндекс.Маркета на монорепу с 40+ пакетами. Спикер конференций HolyJS и FrontendConf.',
    socials: [
      { type: 'github', url: 'https://github.com/ivan-petrov' },
      { type: 'twitter', url: 'https://twitter.com/ivanpetrov_dev' },
    ],
  },
  {
    id: 'maria-kozlova',
    name: 'Мария Козлова',
    title: 'DevOps Engineer',
    company: 'Авито',
    bio: 'Специализируется на CI/CD для фронтенд-проектов. Построила платформу деплоя для 200+ микрофронтов в Авито. Евангелист GitOps-подхода.',
    socials: [
      { type: 'github', url: 'https://github.com/maria-kozlova' },
    ],
  },
  {
    id: 'dmitry-volkov',
    name: 'Дмитрий Волков',
    title: 'Frontend Developer',
    company: 'Тинькофф',
    bio: 'Фанат стейт-менеджмента и реактивного программирования. Мейнтейнер нескольких библиотек для управления состоянием. Автор курса по продвинутому React.',
    socials: [
      { type: 'github', url: 'https://github.com/dmitry-volkov' },
      { type: 'telegram', url: 'https://t.me/volkov_react' },
    ],
  },
  {
    id: 'elena-novikova',
    name: 'Елена Новикова',
    title: 'Software Architect',
    company: 'СберТех',
    bio: 'Проектирует распределённые фронтенд-системы в масштабе Сбера. 10+ лет в разработке, из них 5 — в архитектуре микрофронтов и event-driven систем.',
    socials: [
      { type: 'github', url: 'https://github.com/elena-novikova' },
      { type: 'twitter', url: 'https://twitter.com/novikova_arch' },
    ],
  },
  {
    id: 'alexey-sidorov',
    name: 'Алексей Сидоров',
    title: 'Platform Engineer',
    company: 'Ozon',
    bio: 'Строит инфраструктуру для фронтенд-разработки в Ozon. Эксперт по контейнеризации и оркестрации фронтенд-приложений. Docker Captain.',
    socials: [
      { type: 'github', url: 'https://github.com/alexey-sidorov' },
    ],
  },
  {
    id: 'olga-fedorova',
    name: 'Ольга Фёдорова',
    title: 'QA Lead',
    company: 'Kaspersky',
    bio: 'Руководит направлением тестирования фронтенда. Построила фреймворк для компонентного тестирования, покрывающий 3000+ компонентов. Спикер TestCon и Heisenbug.',
    socials: [
      { type: 'github', url: 'https://github.com/olga-fedorova' },
      { type: 'telegram', url: 'https://t.me/olga_qa' },
    ],
  },
  {
    id: 'sergey-ilin',
    name: 'Сергей Ильин',
    title: 'API Architect',
    company: 'MTS Digital',
    bio: 'Разрабатывает стандарты API для экосистемы микрофронтов МТС. Эксперт по contract-first подходу и API governance. Автор внутреннего фреймворка API Gateway.',
    socials: [
      { type: 'github', url: 'https://github.com/sergey-ilin' },
      { type: 'twitter', url: 'https://twitter.com/ilin_api' },
    ],
  },
];

export function getSpeakerById(id: string): Speaker | undefined {
  return speakers.find((s) => s.id === id);
}

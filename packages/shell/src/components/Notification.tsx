import React, { useState, useEffect, useCallback } from 'react';
import { eventBus } from '../event-bus';

interface NotificationData {
  id: number;
  message: string;
}

let nextId = 0;

export const NotificationContainer: React.FC = () => {
  const [notifications, setNotifications] = useState<NotificationData[]>([]);

  const addNotification = useCallback((message: string) => {
    const id = nextId++;
    setNotifications((prev) => [...prev, { id, message }]);

    // Автоматически убираем через 4 секунды
    setTimeout(() => {
      setNotifications((prev) => prev.filter((n) => n.id !== id));
    }, 4000);
  }, []);

  useEffect(() => {
    const unsubscribe = eventBus.on('talk:selected', (data: { talkId: string; title: string }) => {
      addNotification(`Вы выбрали доклад: «${data.title}»`);
    });
    return unsubscribe;
  }, [addNotification]);

  if (notifications.length === 0) return null;

  return (
    <div className="notification-container">
      {notifications.map((n) => (
        <div key={n.id} className="notification-toast">
          <span className="notification-toast__icon">🎯</span>
          <span>{n.message}</span>
        </div>
      ))}
    </div>
  );
};

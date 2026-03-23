type EventCallback = (data: any) => void;

/**
 * Простая шина событий для коммуникации между MFE.
 * Shell создаёт экземпляр и кладёт его в window.__EVENT_BUS__,
 * remote-модули подписываются и отправляют события через него.
 */
class EventBus {
  private events: Map<string, Set<EventCallback>> = new Map();

  emit(event: string, data?: any): void {
    this.events.get(event)?.forEach((cb) => {
      try {
        cb(data);
      } catch (e) {
        console.error(`[EventBus] Error in handler for "${event}":`, e);
      }
    });
  }

  on(event: string, callback: EventCallback): () => void {
    if (!this.events.has(event)) {
      this.events.set(event, new Set());
    }
    this.events.get(event)!.add(callback);

    // Возвращаем функцию отписки
    return () => {
      this.events.get(event)?.delete(callback);
    };
  }
}

// Singleton — один экземпляр на всё окно
if (!(window as any).__EVENT_BUS__) {
  (window as any).__EVENT_BUS__ = new EventBus();
}

export const eventBus: EventBus = (window as any).__EVENT_BUS__;

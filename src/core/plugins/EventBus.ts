
/**
 * EventBus - Central event system for component communication
 */

import { IEventBus } from '../interfaces';

export class EventBus implements IEventBus {
  private events: Map<string, Function[]> = new Map();
  private onceEvents: Map<string, Function[]> = new Map();
  private maxListeners: number = 100;

  on(event: string, callback: Function): void {
    if (!this.events.has(event)) {
      this.events.set(event, []);
    }

    const listeners = this.events.get(event)!;
    
    // Check max listeners
    if (listeners.length >= this.maxListeners) {
      console.warn(`Max listeners (${this.maxListeners}) exceeded for event '${event}'`);
    }

    listeners.push(callback);
  }

  off(event: string, callback: Function): void {
    const listeners = this.events.get(event);
    if (listeners) {
      const index = listeners.indexOf(callback);
      if (index > -1) {
        listeners.splice(index, 1);
      }
      
      // Clean up empty listener arrays
      if (listeners.length === 0) {
        this.events.delete(event);
      }
    }

    // Also remove from once events
    const onceListeners = this.onceEvents.get(event);
    if (onceListeners) {
      const index = onceListeners.indexOf(callback);
      if (index > -1) {
        onceListeners.splice(index, 1);
      }
      
      if (onceListeners.length === 0) {
        this.onceEvents.delete(event);
      }
    }
  }

  emit(event: string, data?: any): void {
    // Execute regular listeners
    const listeners = this.events.get(event);
    if (listeners) {
      // Create a copy to avoid issues with listeners being removed during emission
      const listenersCopy = [...listeners];
      listenersCopy.forEach(callback => {
        try {
          callback(data);
        } catch (error) {
          console.error(`Error in event listener for '${event}':`, error);
        }
      });
    }

    // Execute once listeners
    const onceListeners = this.onceEvents.get(event);
    if (onceListeners) {
      const onceListenersCopy = [...onceListeners];
      this.onceEvents.delete(event); // Clear once listeners before execution
      
      onceListenersCopy.forEach(callback => {
        try {
          callback(data);
        } catch (error) {
          console.error(`Error in once event listener for '${event}':`, error);
        }
      });
    }
  }

  once(event: string, callback: Function): void {
    if (!this.onceEvents.has(event)) {
      this.onceEvents.set(event, []);
    }

    const listeners = this.onceEvents.get(event)!;
    
    // Check max listeners
    if (listeners.length >= this.maxListeners) {
      console.warn(`Max listeners (${this.maxListeners}) exceeded for once event '${event}'`);
    }

    listeners.push(callback);
  }

  removeAllListeners(event?: string): void {
    if (event) {
      this.events.delete(event);
      this.onceEvents.delete(event);
    } else {
      this.events.clear();
      this.onceEvents.clear();
    }
  }

  // Event management utilities
  listenerCount(event: string): number {
    const regularListeners = this.events.get(event)?.length || 0;
    const onceListeners = this.onceEvents.get(event)?.length || 0;
    return regularListeners + onceListeners;
  }

  eventNames(): string[] {
    const regularEvents = Array.from(this.events.keys());
    const onceEvents = Array.from(this.onceEvents.keys());
    return [...new Set([...regularEvents, ...onceEvents])];
  }

  hasListeners(event: string): boolean {
    return this.events.has(event) || this.onceEvents.has(event);
  }

  // Configuration
  setMaxListeners(n: number): void {
    this.maxListeners = Math.max(1, n);
  }

  getMaxListeners(): number {
    return this.maxListeners;
  }

  // Event utilities
  prependListener(event: string, callback: Function): void {
    if (!this.events.has(event)) {
      this.events.set(event, []);
    }

    const listeners = this.events.get(event)!;
    listeners.unshift(callback);
  }

  prependOnceListener(event: string, callback: Function): void {
    if (!this.onceEvents.has(event)) {
      this.onceEvents.set(event, []);
    }

    const listeners = this.onceEvents.get(event)!;
    listeners.unshift(callback);
  }

  // Async event handling
  emitAsync(event: string, data?: any): Promise<any[]> {
    const listeners = this.events.get(event);
    const onceListeners = this.onceEvents.get(event);
    
    const promises: Promise<any>[] = [];
    
    // Add regular listeners
    if (listeners) {
      listeners.forEach(callback => {
        promises.push(Promise.resolve(callback(data)));
      });
    }
    
    // Add once listeners
    if (onceListeners) {
      onceListeners.forEach(callback => {
        promises.push(Promise.resolve(callback(data)));
      });
      this.onceEvents.delete(event);
    }
    
    return Promise.allSettled(promises);
  }

  // Event wildcard support
  onWildcard(pattern: string, callback: Function): void {
    const regex = new RegExp(pattern.replace(/\*/g, '.*'));
    
    const wildcardCallback = (data: any) => {
      const eventName = data?.event || '';
      if (regex.test(eventName)) {
        callback(data);
      }
    };
    
    this.on('wildcard', wildcardCallback);
  }

  // Event debouncing and throttling
  debounce(event: string, callback: Function, delay: number): void {
    let timeoutId: NodeJS.Timeout;
    
    const debouncedCallback = (data: any) => {
      clearTimeout(timeoutId);
      timeoutId = setTimeout(() => callback(data), delay);
    };
    
    this.on(event, debouncedCallback);
  }

  throttle(event: string, callback: Function, limit: number): void {
    let inThrottle: boolean;
    
    const throttledCallback = (data: any) => {
      if (!inThrottle) {
        callback(data);
        inThrottle = true;
        setTimeout(() => inThrottle = false, limit);
      }
    };
    
    this.on(event, throttledCallback);
  }

  // Event persistence
  getPersistentEvents(): string[] {
    return this.eventNames().filter(event => event.startsWith('persistent:'));
  }

  setPersistentEvent(event: string, data?: any): void {
    const persistentEvent = `persistent:${event}`;
    this.emit(persistentEvent, data);
  }

  // Event statistics
  getEventStats(): {
    totalEvents: number;
    totalListeners: number;
    topEvents: Array<{ event: string; listeners: number }>;
  } {
    const eventStats = this.eventNames().map(event => ({
      event,
      listeners: this.listenerCount(event)
    }));

    const totalListeners = eventStats.reduce((sum, stat) => sum + stat.listeners, 0);
    
    const topEvents = eventStats
      .sort((a, b) => b.listeners - a.listeners)
      .slice(0, 10);

    return {
      totalEvents: this.eventNames().length,
      totalListeners,
      topEvents
    };
  }

  // Debug utilities
  dumpEventListeners(): void {
    console.log('=== Event Listeners Dump ===');
    console.log('Regular Events:');
    this.events.forEach((listeners, event) => {
      console.log(`  ${event}: ${listeners.length} listeners`);
    });
    
    console.log('Once Events:');
    this.onceEvents.forEach((listeners, event) => {
      console.log(`  ${event}: ${listeners.length} listeners`);
    });
  }

  // Cleanup
  destroy(): void {
    this.removeAllListeners();
  }
}

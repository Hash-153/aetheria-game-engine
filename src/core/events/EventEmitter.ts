/**
 * EventEmitter.ts
 * Strongly typed, high-performance publish/subscribe event emitter.
 */

type Listener<T> = (data: T) => void;

interface ListenerEntry<T> {
  callback: Listener<T>;
  once: boolean;
  priority: number;
}

export class EventEmitter<TEvents extends Record<string, any>> {
  private listeners = new Map<keyof TEvents, ListenerEntry<any>[]>();

  public on<K extends keyof TEvents>(
    event: K,
    callback: Listener<TEvents[K]>,
    priority: number = 0
  ): this {
    let list = this.listeners.get(event);
    if (!list) {
      list = [];
      this.listeners.set(event, list);
    }
    list.push({ callback, once: false, priority });
    list.sort((a, b) => b.priority - a.priority);
    return this;
  }

  public once<K extends keyof TEvents>(
    event: K,
    callback: Listener<TEvents[K]>,
    priority: number = 0
  ): this {
    let list = this.listeners.get(event);
    if (!list) {
      list = [];
      this.listeners.set(event, list);
    }
    list.push({ callback, once: true, priority });
    list.sort((a, b) => b.priority - a.priority);
    return this;
  }

  public off<K extends keyof TEvents>(event: K, callback: Listener<TEvents[K]>): this {
    const list = this.listeners.get(event);
    if (!list) return this;

    for (let i = 0; i < list.length; i++) {
      if (list[i].callback === callback) {
        list.splice(i, 1);
        break;
      }
    }
    return this;
  }

  public emit<K extends keyof TEvents>(event: K, data: TEvents[K]): boolean {
    const list = this.listeners.get(event);
    if (!list || list.length === 0) return false;

    // Snapshot listeners to safely allow additions/removals during dispatch
    const copy = list.slice();
    for (let i = 0; i < copy.length; i++) {
      const entry = copy[i];
      entry.callback(data);
      if (entry.once) {
        this.off(event, entry.callback);
      }
    }
    return true;
  }

  public removeAllListeners<K extends keyof TEvents>(event?: K): this {
    if (event) {
      this.listeners.delete(event);
    } else {
      this.listeners.clear();
    }
    return this;
  }

  public listenerCount<K extends keyof TEvents>(event: K): number {
    const list = this.listeners.get(event);
    return list ? list.length : 0;
  }
}

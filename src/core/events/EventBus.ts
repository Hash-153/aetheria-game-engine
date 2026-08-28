/**
 * EventBus.ts
 * Global singleton and channel-scoped event distribution bus.
 */

import { EventEmitter } from './EventEmitter';
import { EngineEventMap } from './EventTypes';

export class EventBus {
  private static instance: EventBus;
  private emitter: EventEmitter<EngineEventMap>;
  private channels = new Map<string, EventEmitter<any>>();

  private constructor() {
    this.emitter = new EventEmitter<EngineEventMap>();
  }

  public static get global(): EventBus {
    if (!EventBus.instance) {
      EventBus.instance = new EventBus();
    }
    return EventBus.instance;
  }

  public on<K extends keyof EngineEventMap>(
    event: K,
    callback: (data: EngineEventMap[K]) => void,
    priority: number = 0
  ): void {
    this.emitter.on(event, callback, priority);
  }

  public once<K extends keyof EngineEventMap>(
    event: K,
    callback: (data: EngineEventMap[K]) => void,
    priority: number = 0
  ): void {
    this.emitter.once(event, callback, priority);
  }

  public off<K extends keyof EngineEventMap>(
    event: K,
    callback: (data: EngineEventMap[K]) => void
  ): void {
    this.emitter.off(event, callback);
  }

  public emit<K extends keyof EngineEventMap>(event: K, data: EngineEventMap[K]): void {
    this.emitter.emit(event, data);
  }

  /** Gets or creates an isolated named event channel */
  public channel<T extends Record<string, any>>(channelName: string): EventEmitter<T> {
    let chan = this.channels.get(channelName);
    if (!chan) {
      chan = new EventEmitter<T>();
      this.channels.set(channelName, chan);
    }
    return chan;
  }

  public clear(): void {
    this.emitter.removeAllListeners();
    this.channels.clear();
  }
}

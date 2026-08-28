/**
 * Logger.ts
 * Structured logging system for engine development and runtime error reporting.
 */

export enum LogLevel {
  DEBUG = 0,
  INFO = 1,
  WARN = 2,
  ERROR = 3,
  NONE = 4
}

export class Logger {
  public static currentLevel: LogLevel = LogLevel.DEBUG;
  public static logHistory: Array<{ timestamp: number; level: LogLevel; tag: string; message: string }> = [];
  public static maxHistory: number = 200;

  private tag: string;

  constructor(tag: string = 'Engine') {
    this.tag = tag;
  }

  public debug(message: string, ...args: any[]): void {
    this.log(LogLevel.DEBUG, message, args);
  }

  public info(message: string, ...args: any[]): void {
    this.log(LogLevel.INFO, message, args);
  }

  public warn(message: string, ...args: any[]): void {
    this.log(LogLevel.WARN, message, args);
  }

  public error(message: string, ...args: any[]): void {
    this.log(LogLevel.ERROR, message, args);
  }

  private log(level: LogLevel, message: string, args: any[]): void {
    if (level < Logger.currentLevel) return;

    const time = performance.now();
    Logger.logHistory.push({ timestamp: time, level, tag: this.tag, message });
    if (Logger.logHistory.length > Logger.maxHistory) {
      Logger.logHistory.shift();
    }

    const prefix = `[${time.toFixed(1)}ms][${this.tag}]`;

    switch (level) {
      case LogLevel.DEBUG:
        console.debug(`%c${prefix} ${message}`, 'color: #8b949e', ...args);
        break;
      case LogLevel.INFO:
        console.info(`%c${prefix} ${message}`, 'color: #58a6ff', ...args);
        break;
      case LogLevel.WARN:
        console.warn(`%c${prefix} ${message}`, 'color: #e3b341', ...args);
        break;
      case LogLevel.ERROR:
        console.error(`%c${prefix} ${message}`, 'color: #f85149; font-weight: bold', ...args);
        break;
    }
  }
}

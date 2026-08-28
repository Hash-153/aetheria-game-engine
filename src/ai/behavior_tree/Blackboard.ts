/**
 * Blackboard.ts
 * Shared key-value blackboard memory for Behavior Tree AI nodes.
 */

export class Blackboard {
  private data = new Map<string, any>();

  public set<T>(key: string, value: T): void {
    this.data.set(key, value);
  }

  public get<T>(key: string, defaultValue?: T): T {
    if (this.data.has(key)) {
      return this.data.get(key);
    }
    return defaultValue as T;
  }

  public has(key: string): boolean {
    return this.data.has(key);
  }

  public delete(key: string): boolean {
    return this.data.delete(key);
  }

  public clear(): void {
    this.data.clear();
  }
}

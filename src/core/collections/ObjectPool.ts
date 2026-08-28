/**
 * ObjectPool.ts
 * Zero-allocation reusable object pool for particles, projectiles, vectors, and event packets.
 */

export interface IPoolable {
  reset?(): void;
}

export class ObjectPool<T extends IPoolable> {
  private factory: () => T;
  private pool: T[] = [];
  private activeCount: number = 0;

  constructor(factory: () => T, initialCapacity: number = 32) {
    this.factory = factory;
    for (let i = 0; i < initialCapacity; i++) {
      this.pool.push(this.factory());
    }
  }

  public acquire(): T {
    let item: T;
    if (this.pool.length > 0) {
      item = this.pool.pop()!;
    } else {
      item = this.factory();
    }
    this.activeCount++;
    if (item.reset) {
      item.reset();
    }
    return item;
  }

  public release(item: T): void {
    if (item.reset) {
      item.reset();
    }
    this.pool.push(item);
    this.activeCount = Math.max(0, this.activeCount - 1);
  }

  public get available(): number {
    return this.pool.length;
  }

  public get active(): number {
    return this.activeCount;
  }

  public clear(): void {
    this.pool.length = 0;
    this.activeCount = 0;
  }
}

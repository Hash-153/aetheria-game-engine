/**
 * RingBuffer.ts
 * Fixed-capacity circular FIFO buffer.
 * Provides constant-time O(1) push and pop operations with zero reallocation.
 */

export class RingBuffer<T> {
  private buffer: (T | undefined)[];
  private head: number = 0;
  private tail: number = 0;
  private _size: number = 0;
  public readonly capacity: number;

  constructor(capacity: number = 128) {
    this.capacity = capacity;
    this.buffer = new Array(capacity);
  }

  public push(item: T): void {
    if (this._size === this.capacity) {
      // Overwrite oldest item
      this.head = (this.head + 1) % this.capacity;
    } else {
      this._size++;
    }

    this.buffer[this.tail] = item;
    this.tail = (this.tail + 1) % this.capacity;
  }

  public pop(): T | undefined {
    if (this._size === 0) return undefined;

    const item = this.buffer[this.head];
    this.buffer[this.head] = undefined;
    this.head = (this.head + 1) % this.capacity;
    this._size--;

    return item;
  }

  public peek(): T | undefined {
    if (this._size === 0) return undefined;
    return this.buffer[this.head];
  }

  public get size(): number {
    return this._size;
  }

  public isFull(): boolean {
    return this._size === this.capacity;
  }

  public isEmpty(): boolean {
    return this._size === 0;
  }

  public toArray(): T[] {
    const arr: T[] = [];
    for (let i = 0; i < this._size; i++) {
      const idx = (this.head + i) % this.capacity;
      arr.push(this.buffer[idx] as T);
    }
    return arr;
  }

  public clear(): void {
    this.buffer.fill(undefined);
    this.head = 0;
    this.tail = 0;
    this._size = 0;
  }
}

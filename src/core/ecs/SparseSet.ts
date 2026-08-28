/**
 * SparseSet.ts
 * High-performance O(1) insertion, deletion, and lookup sparse-set data structure.
 * Maps sparse indices (such as Entity IDs) to densely packed contiguous arrays.
 */

export class SparseSet<T> {
  private dense: number[] = [];
  private sparse: number[] = [];
  private values: (T | undefined)[] = [];
  private _size: number = 0;

  constructor(initialCapacity: number = 256) {
    this.sparse = new Array(initialCapacity).fill(-1);
  }

  public get size(): number {
    return this._size;
  }

  public has(index: number): boolean {
    if (index < 0 || index >= this.sparse.length) return false;
    const denseIdx = this.sparse[index];
    return denseIdx >= 0 && denseIdx < this._size && this.dense[denseIdx] === index;
  }

  public get(index: number): T | undefined {
    if (!this.has(index)) return undefined;
    return this.values[this.sparse[index]];
  }

  public set(index: number, value: T): this {
    if (index >= this.sparse.length) {
      const newCapacity = Math.max(index + 1, this.sparse.length * 2);
      while (this.sparse.length < newCapacity) {
        this.sparse.push(-1);
      }
    }

    if (this.has(index)) {
      // Overwrite existing value in dense storage
      this.values[this.sparse[index]] = value;
      return this;
    }

    const denseIdx = this._size;
    this.dense[denseIdx] = index;
    this.sparse[index] = denseIdx;
    this.values[denseIdx] = value;
    this._size++;

    return this;
  }

  public add(index: number, value?: T): this {
    return this.set(index, value as T);
  }

  public remove(index: number): boolean {
    if (!this.has(index)) return false;

    const denseIdx = this.sparse[index];
    const lastDenseIdx = this._size - 1;
    const lastIndex = this.dense[lastDenseIdx];

    // Swap and pop with last dense element
    this.dense[denseIdx] = lastIndex;
    this.values[denseIdx] = this.values[lastDenseIdx];
    this.sparse[lastIndex] = denseIdx;

    this.sparse[index] = -1;
    this.values[lastDenseIdx] = undefined;
    this._size--;

    return true;
  }

  public clear(): void {
    for (let i = 0; i < this._size; i++) {
      this.sparse[this.dense[i]] = -1;
      this.values[i] = undefined;
    }
    this._size = 0;
    this.dense.length = 0;
    this.values.length = 0;
  }

  public getDenseEntities(): readonly number[] {
    return this.dense.slice(0, this._size);
  }

  public getDenseValues(): readonly T[] {
    return this.values.slice(0, this._size) as T[];
  }
}

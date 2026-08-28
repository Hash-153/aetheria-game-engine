/**
 * PriorityQueue.ts
 * Binary Heap based Priority Queue.
 * Supports custom comparator for Min-Heap (e.g. A* pathfinding F-score) and Max-Heap.
 */

export class PriorityQueue<T> {
  private heap: T[] = [];
  private comparator: (a: T, b: T) => number;

  constructor(comparator: (a: T, b: T) => number) {
    this.comparator = comparator;
  }

  public get size(): number {
    return this.heap.length;
  }

  public isEmpty(): boolean {
    return this.heap.length === 0;
  }

  public peek(): T | undefined {
    return this.heap[0];
  }

  public push(item: T): void {
    this.heap.push(item);
    this.bubbleUp(this.heap.length - 1);
  }

  public pop(): T | undefined {
    if (this.isEmpty()) return undefined;

    const root = this.heap[0];
    const last = this.heap.pop()!;

    if (this.heap.length > 0) {
      this.heap[0] = last;
      this.sinkDown(0);
    }

    return root;
  }

  public clear(): void {
    this.heap.length = 0;
  }

  private bubbleUp(index: number): void {
    const item = this.heap[index];
    while (index > 0) {
      const parentIdx = (index - 1) >>> 1;
      const parent = this.heap[parentIdx];
      if (this.comparator(item, parent) >= 0) break;

      this.heap[index] = parent;
      index = parentIdx;
    }
    this.heap[index] = item;
  }

  private sinkDown(index: number): void {
    const length = this.heap.length;
    const item = this.heap[index];

    while (true) {
      const leftChildIdx = (index << 1) + 1;
      const rightChildIdx = leftChildIdx + 1;
      let swapIdx = -1;

      if (leftChildIdx < length) {
        if (this.comparator(this.heap[leftChildIdx], item) < 0) {
          swapIdx = leftChildIdx;
        }
      }

      if (rightChildIdx < length) {
        const compareTarget = swapIdx === -1 ? item : this.heap[leftChildIdx];
        if (this.comparator(this.heap[rightChildIdx], compareTarget) < 0) {
          swapIdx = rightChildIdx;
        }
      }

      if (swapIdx === -1) break;

      this.heap[index] = this.heap[swapIdx];
      index = swapIdx;
    }

    this.heap[index] = item;
  }
}

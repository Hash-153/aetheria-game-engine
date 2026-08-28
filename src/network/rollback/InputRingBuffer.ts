/**
 * InputRingBuffer.ts
 * Frame-indexed cyclic input ringbuffer for deterministic rollback netcode.
 */

export interface FrameInput {
  frame: number;
  buttons: number; // Bitmask of inputs
  axes: [number, number];
}

export class InputRingBuffer {
  private buffer: (FrameInput | null)[];
  public capacity: number;

  constructor(capacity: number = 128) {
    this.capacity = capacity;
    this.buffer = new Array(capacity).fill(null);
  }

  public setInput(frame: number, input: FrameInput): void {
    const idx = frame % this.capacity;
    this.buffer[idx] = input;
  }

  public getInput(frame: number): FrameInput | null {
    const idx = frame % this.capacity;
    const input = this.buffer[idx];
    if (input && input.frame === frame) {
      return input;
    }
    return null;
  }
}

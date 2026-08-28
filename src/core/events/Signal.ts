/**
 * Signal.ts
 * Lightweight, direct-coupling signal dispatcher without string lookups.
 */

export class Signal<T = void> {
  private bindings: Array<{ fn: (val: T) => void; once: boolean }> = [];

  public connect(fn: (val: T) => void): this {
    this.bindings.push({ fn, once: false });
    return this;
  }

  public connectOnce(fn: (val: T) => void): this {
    this.bindings.push({ fn, once: true });
    return this;
  }

  public disconnect(fn: (val: T) => void): this {
    for (let i = 0; i < this.bindings.length; i++) {
      if (this.bindings[i].fn === fn) {
        this.bindings.splice(i, 1);
        break;
      }
    }
    return this;
  }

  public dispatch(val: T): void {
    const list = this.bindings.slice();
    for (let i = 0; i < list.length; i++) {
      const binding = list[i];
      binding.fn(val);
      if (binding.once) {
        this.disconnect(binding.fn);
      }
    }
  }

  public disconnectAll(): void {
    this.bindings.length = 0;
  }

  public get count(): number {
    return this.bindings.length;
  }
}

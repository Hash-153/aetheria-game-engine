/**
 * Keyboard.ts
 * Keyboard state tracker with isDown, isJustPressed, and isJustReleased checks.
 */

export class Keyboard {
  private currentKeys = new Set<string>();
  private previousKeys = new Set<string>();
  private justPressedKeys = new Set<string>();
  private justReleasedKeys = new Set<string>();

  constructor() {
    if (typeof window !== 'undefined') {
      window.addEventListener('keydown', (e) => this.onKeyDown(e));
      window.addEventListener('keyup', (e) => this.onKeyUp(e));
    }
  }

  private onKeyDown(e: KeyboardEvent): void {
    this.currentKeys.add(e.code);
  }

  private onKeyUp(e: KeyboardEvent): void {
    this.currentKeys.delete(e.code);
  }

  public update(): void {
    this.justPressedKeys.clear();
    this.justReleasedKeys.clear();

    for (const key of this.currentKeys) {
      if (!this.previousKeys.has(key)) {
        this.justPressedKeys.add(key);
      }
    }

    for (const key of this.previousKeys) {
      if (!this.currentKeys.has(key)) {
        this.justReleasedKeys.add(key);
      }
    }

    this.previousKeys.clear();
    for (const key of this.currentKeys) {
      this.previousKeys.add(key);
    }
  }

  public isDown(code: string): boolean {
    return this.currentKeys.has(code);
  }

  public isKeyDown(code: string): boolean {
    return this.isDown(code);
  }

  public isJustPressed(code: string): boolean {
    return this.justPressedKeys.has(code);
  }

  public isKeyPressed(code: string): boolean {
    return this.isJustPressed(code);
  }

  public isJustReleased(code: string): boolean {
    return this.justReleasedKeys.has(code);
  }

  public isKeyReleased(code: string): boolean {
    return this.isJustReleased(code);
  }

  public reset(): void {
    this.currentKeys.clear();
    this.previousKeys.clear();
    this.justPressedKeys.clear();
    this.justReleasedKeys.clear();
  }
}

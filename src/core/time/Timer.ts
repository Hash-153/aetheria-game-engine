/**
 * Timer.ts
 * Game timer system supporting one-shot countdowns, looping ticks, and delayed callbacks.
 */

export class Timer {
  public duration: number;
  public remaining: number;
  public loop: boolean;
  public paused: boolean = false;
  public isFinished: boolean = false;
  private onComplete?: () => void;
  private onTick?: (progress: number) => void;

  constructor(duration: number, loop: boolean = false, onComplete?: () => void) {
    this.duration = duration;
    this.remaining = duration;
    this.loop = loop;
    this.onComplete = onComplete;
  }

  public update(deltaTime: number): boolean {
    if (this.paused || this.isFinished) return false;

    this.remaining -= deltaTime;

    if (this.onTick) {
      this.onTick(this.progress);
    }

    if (this.remaining <= 0) {
      if (this.onComplete) {
        this.onComplete();
      }

      if (this.loop) {
        this.remaining = this.duration + this.remaining; // Maintain precise cadence
      } else {
        this.remaining = 0;
        this.isFinished = true;
      }
      return true;
    }

    return false;
  }

  public reset(newDuration?: number): void {
    if (newDuration !== undefined) {
      this.duration = newDuration;
    }
    this.remaining = this.duration;
    this.isFinished = false;
    this.paused = false;
  }

  public pause(): void {
    this.paused = true;
  }

  public resume(): void {
    this.paused = false;
  }

  public get progress(): number {
    if (this.duration === 0) return 1;
    return Math.max(0, Math.min(1, 1 - this.remaining / this.duration));
  }
}

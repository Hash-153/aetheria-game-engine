/**
 * TimeStep.ts
 * Fixed-timestep physics accumulator for deterministic simulation loops.
 * Prevents tunneling and variable framerate inconsistencies.
 */

export class TimeStep {
  public fixedDeltaTime: number;
  private accumulator: number = 0;
  private maxSubSteps: number;

  constructor(targetHz: number = 60, maxSubSteps: number = 5) {
    this.fixedDeltaTime = 1.0 / targetHz;
    this.maxSubSteps = maxSubSteps;
  }

  public accumulate(deltaTime: number): void {
    this.accumulator += deltaTime;
  }

  public update(deltaTime: number, callback: (fixedDt: number) => void): void {
    this.accumulate(deltaTime);
    this.process(callback);
  }

  /** Runs callback for each fixed physics substep */
  public process(callback: (fixedDt: number) => void): void {
    let steps = 0;
    while (this.accumulator >= this.fixedDeltaTime && steps < this.maxSubSteps) {
      callback(this.fixedDeltaTime);
      this.accumulator -= this.fixedDeltaTime;
      steps++;
    }

    // Drop remaining accumulator if lagging to avoid spiral of death
    if (steps >= this.maxSubSteps) {
      this.accumulator = 0;
    }
  }

  /** Interpolation alpha factor [0, 1] between physics ticks for rendering */
  public get alpha(): number {
    return this.accumulator / this.fixedDeltaTime;
  }

  public reset(): void {
    this.accumulator = 0;
  }
}

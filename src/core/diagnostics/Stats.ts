/**
 * Stats.ts
 * Real-time performance metrics: FPS, frame time, draw calls, vertex count, and body count.
 * Hooks into the browser DOM diagnostics panel when available.
 */

export class Stats {
  public fps: number = 60;
  public frameTime: number = 16.6;
  public drawCalls: number = 1;
  public vertexCount: number = 0;
  public entityCount: number = 0;
  public bodyCount: number = 0;

  private frameCounter: number = 0;
  private timeAccumulator: number = 0;
  private lastTimestamp: number = performance.now();
  private frameStart: number = performance.now();

  public beginFrame(): void {
    this.frameStart = performance.now();
    this.drawCalls = 1;
  }

  public endFrame(): void {
    const now = performance.now();
    this.frameTime = Math.max(1, now - this.frameStart);
    const delta = now - this.lastTimestamp;
    this.lastTimestamp = now;

    this.timeAccumulator += delta;
    this.frameCounter++;

    if (this.timeAccumulator >= 200 || this.frameCounter === 1) {
      this.fps = Math.round((this.frameCounter * 1000) / Math.max(1, this.timeAccumulator));
      if (this.timeAccumulator >= 200) {
        this.frameCounter = 0;
        this.timeAccumulator = 0;
      }
      this.syncDOM();
    }
  }

  public syncDOM(): void {
    if (typeof document === 'undefined') return;

    const elFps = document.getElementById('stat-fps');
    if (elFps) elFps.textContent = this.fps.toFixed(1);

    const elFt = document.getElementById('stat-frametime');
    if (elFt) elFt.textContent = this.frameTime.toFixed(1) + ' ms';

    const elEnt = document.getElementById('stat-entities');
    if (elEnt) elEnt.textContent = this.entityCount.toString();

    const elBodies = document.getElementById('stat-bodies');
    if (elBodies) elBodies.textContent = this.bodyCount.toString();

    const elDraw = document.getElementById('stat-drawcalls');
    if (elDraw) elDraw.textContent = this.drawCalls.toString();
  }

  public update(): void {
    this.endFrame();
  }

  public resetPerFrameCounters(): void {
    this.drawCalls = 0;
    this.vertexCount = 0;
  }
}

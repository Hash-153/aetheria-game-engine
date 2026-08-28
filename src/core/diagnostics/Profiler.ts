/**
 * Profiler.ts
 * Hierarchical CPU execution time profiler for tracking subsystem bottlenecks.
 */

export interface ProfileSample {
  name: string;
  durationMs: number;
  calls: number;
}

export class Profiler {
  private static activeMarkers = new Map<string, number>();
  private static samples = new Map<string, { totalMs: number; calls: number }>();
  public static enabled: boolean = true;

  public static begin(name: string): void {
    if (!this.enabled) return;
    this.activeMarkers.set(name, performance.now());
  }

  public static end(name: string): number {
    if (!this.enabled) return 0;
    const start = this.activeMarkers.get(name);
    if (start === undefined) return 0;

    const duration = performance.now() - start;
    this.activeMarkers.delete(name);

    let sample = this.samples.get(name);
    if (!sample) {
      sample = { totalMs: 0, calls: 0 };
      this.samples.set(name, sample);
    }
    sample.totalMs += duration;
    sample.calls++;

    return duration;
  }

  public static getReport(): ProfileSample[] {
    const report: ProfileSample[] = [];
    for (const [name, data] of this.samples) {
      report.push({
        name,
        durationMs: data.totalMs,
        calls: data.calls
      });
    }
    return report.sort((a, b) => b.durationMs - a.durationMs);
  }

  public static reset(): void {
    this.activeMarkers.clear();
    this.samples.clear();
  }
}

/**
 * Benchmark.ts
 * Micro-benchmarking utility to measure operations per second and iteration latency.
 */

export interface BenchmarkResult {
  name: string;
  operationsPerSec: number;
  avgTimeMs: number;
  totalTimeMs: number;
  iterations: number;
}

export class Benchmark {
  public static run(name: string, fn: () => void, iterations: number = 100_000): BenchmarkResult {
    // Warm up
    for (let i = 0; i < Math.min(1000, iterations / 10); i++) {
      fn();
    }

    const start = performance.now();
    for (let i = 0; i < iterations; i++) {
      fn();
    }
    const totalTimeMs = performance.now() - start;
    const avgTimeMs = totalTimeMs / iterations;
    const operationsPerSec = (iterations / totalTimeMs) * 1000;

    return {
      name,
      operationsPerSec,
      avgTimeMs,
      totalTimeMs,
      iterations
    };
  }
}

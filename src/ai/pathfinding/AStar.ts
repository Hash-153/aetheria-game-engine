/**
 * AStar.ts
 * High-performance 2D Grid A* Shortest Path algorithm with custom heuristics and diagonal movement.
 */

import { Vector2 } from '../../core/math/Vector2';
import { PriorityQueue } from '../../core/collections/PriorityQueue';

export enum HeuristicType {
  MANHATTAN,
  EUCLIDEAN,
  OCTILE,
  CHEBYSHEV
}

interface AStarNode {
  x: number;
  y: number;
  g: number;
  h: number;
  f: number;
  parent: AStarNode | null;
}

export class AStar {
  public static findPath(
    grid: number[][],
    startX: number,
    startY: number,
    endX: number,
    endY: number,
    allowDiagonals: boolean = true,
    heuristic: HeuristicType = HeuristicType.OCTILE
  ): Vector2[] | null {
    const height = grid.length;
    const width = grid[0].length;

    if (
      startX < 0 || startX >= width || startY < 0 || startY >= height ||
      endX < 0 || endX >= width || endY < 0 || endY >= height
    ) {
      return null;
    }

    if (grid[startY][startX] === 1 || grid[endY][endX] === 1) {
      return null;
    }

    const openQueue = new PriorityQueue<AStarNode>((a, b) => a.f - b.f);
    const nodeMap = new Map<string, AStarNode>();
    const closedSet = new Set<string>();

    const getKey = (x: number, y: number) => `${x},${y}`;

    const getH = (x1: number, y1: number, x2: number, y2: number): number => {
      const dx = Math.abs(x1 - x2);
      const dy = Math.abs(y1 - y2);

      switch (heuristic) {
        case HeuristicType.MANHATTAN:
          return dx + dy;
        case HeuristicType.EUCLIDEAN:
          return Math.sqrt(dx * dx + dy * dy);
        case HeuristicType.OCTILE:
          return dx > dy ? 1.414 * dy + (dx - dy) : 1.414 * dx + (dy - dx);
        case HeuristicType.CHEBYSHEV:
          return Math.max(dx, dy);
      }
    };

    const startNode: AStarNode = {
      x: startX,
      y: startY,
      g: 0,
      h: getH(startX, startY, endX, endY),
      f: 0,
      parent: null
    };
    startNode.f = startNode.g + startNode.h;

    openQueue.push(startNode);
    nodeMap.set(getKey(startX, startY), startNode);

    const neighbors = allowDiagonals
      ? [
          { dx: 0, dy: -1, cost: 1.0 },
          { dx: 0, dy: 1, cost: 1.0 },
          { dx: -1, dy: 0, cost: 1.0 },
          { dx: 1, dy: 0, cost: 1.0 },
          { dx: -1, dy: -1, cost: 1.414 },
          { dx: 1, dy: -1, cost: 1.414 },
          { dx: -1, dy: 1, cost: 1.414 },
          { dx: 1, dy: 1, cost: 1.414 }
        ]
      : [
          { dx: 0, dy: -1, cost: 1.0 },
          { dx: 0, dy: 1, cost: 1.0 },
          { dx: -1, dy: 0, cost: 1.0 },
          { dx: 1, dy: 0, cost: 1.0 }
        ];

    while (!openQueue.isEmpty()) {
      const current = openQueue.pop()!;
      const currentKey = getKey(current.x, current.y);

      if (current.x === endX && current.y === endY) {
        // Path found! Reconstruct
        const path: Vector2[] = [];
        let curr: AStarNode | null = current;
        while (curr) {
          path.unshift(new Vector2(curr.x, curr.y));
          curr = curr.parent;
        }
        return path;
      }

      closedSet.add(currentKey);

      for (let i = 0; i < neighbors.length; i++) {
        const n = neighbors[i];
        const nx = current.x + n.dx;
        const ny = current.y + n.dy;

        if (nx < 0 || nx >= width || ny < 0 || ny >= height) continue;
        if (grid[ny][nx] === 1) continue; // Obstacle

        // Prevent diagonal corner cutting
        if (n.dx !== 0 && n.dy !== 0) {
          if (grid[current.y][nx] === 1 || grid[ny][current.x] === 1) {
            continue;
          }
        }

        const neighborKey = getKey(nx, ny);
        if (closedSet.has(neighborKey)) continue;

        const tentativeG = current.g + n.cost;
        let neighborNode = nodeMap.get(neighborKey);

        if (!neighborNode) {
          neighborNode = {
            x: nx,
            y: ny,
            g: tentativeG,
            h: getH(nx, ny, endX, endY),
            f: 0,
            parent: current
          };
          neighborNode.f = neighborNode.g + neighborNode.h;
          nodeMap.set(neighborKey, neighborNode);
          openQueue.push(neighborNode);
        } else if (tentativeG < neighborNode.g) {
          neighborNode.g = tentativeG;
          neighborNode.f = neighborNode.g + neighborNode.h;
          neighborNode.parent = current;
          openQueue.push(neighborNode);
        }
      }
    }

    return null; // Path unreachable
  }
}

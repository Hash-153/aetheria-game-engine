/**
 * LobbyAndMatchmaking.test.ts & HexOverworld.test.ts
 * Tests for Multiplayer Lobby ELO ranking, Team Balancer, Hexagonal Grid Coordinate math, and MST Road generation.
 */

import { Matchmaker, LobbyRoom, LobbyPlayer } from '../src/network/lobby/LobbyRoom';
import { HexOverworldMap } from '../src/procgen/overworld/HexOverworldMap';
import { OverworldRoadNetwork } from '../src/procgen/overworld/OverworldRoadNetwork';
import { Vector2 } from '../src/core/math/Vector2';
import { Assert } from '../src/core/diagnostics/Assert';

export function runLobbyAndHexTests(): void {
  console.log('--- Running Lobby & Hex Overworld Tests ---');

  // 1. ELO Rating Calculation Test
  const newElo = Matchmaker.calculateElo(1200, 1400, 1); // Win against higher rated
  Assert.isTrue(newElo > 1200, 'ELO rating should increase after a win against higher rated opponent');

  // 2. Team Balancing Test
  const players: LobbyPlayer[] = [
    { id: '1', name: 'P1', mmr: 2000, ping: 30, isReady: true, team: 1 },
    { id: '2', name: 'P2', mmr: 1800, ping: 40, isReady: true, team: 1 },
    { id: '3', name: 'P3', mmr: 1500, ping: 50, isReady: true, team: 1 },
    { id: '4', name: 'P4', mmr: 1400, ping: 60, isReady: true, team: 1 }
  ];
  const balanced = Matchmaker.balanceTeams(players);
  Assert.isTrue(balanced.team1.length === 2 && balanced.team2.length === 2, 'Team balancer failed to split players evenly');

  // 3. Hex Coordinate Distance Test
  const d = HexOverworldMap.hexDistance(0, 0, 3, -1);
  Assert.isTrue(d === 3, 'Hex distance calculation failed');

  // 4. Overworld Road MST Test
  const points = [new Vector2(0, 0), new Vector2(100, 0), new Vector2(100, 100), new Vector2(0, 100)];
  const mst = OverworldRoadNetwork.computeRoadMST(points);
  Assert.isTrue(mst.length === 3, 'Kruskal MST failed to connect 4 points with 3 edges');

  console.log('✓ All Lobby & Hex Overworld tests passed successfully.');
}

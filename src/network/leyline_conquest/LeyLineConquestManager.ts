/**
 * LeyLineConquestManager.ts
 * Realm-Wide Megalithic Ley-Line Node Capture Wars and Solstice Power Surge Buffs.
 */

export interface LeyLineNode {
  nodeId: string;
  nodeName: string;
  controllingFaction: 'SOLAR_ALLIANCE' | 'LUNAR_COVEN' | 'NEUTRAL';
  captureProgressPct: number;
  energyCharged: number;
}

export class LeyLineConquestManager {
  public nodes = new Map<string, LeyLineNode>();
  public solarTotalPoints: number = 0;
  public lunarTotalPoints: number = 0;

  constructor() {
    this.nodes.set('node_heel_stone', {
      nodeId: 'node_heel_stone',
      nodeName: 'The Solstice Heel Stone',
      controllingFaction: 'NEUTRAL',
      captureProgressPct: 0,
      energyCharged: 0
    });
    this.nodes.set('node_dolmen_altar', {
      nodeId: 'node_dolmen_altar',
      nodeName: 'The Great Dolmen Altar',
      controllingFaction: 'NEUTRAL',
      captureProgressPct: 0,
      energyCharged: 0
    });
  }

  public captureNode(nodeId: string, faction: 'SOLAR_ALLIANCE' | 'LUNAR_COVEN', amount: number = 25): { captured: boolean; controller: string } {
    const node = this.nodes.get(nodeId);
    if (!node) return { captured: false, controller: 'NEUTRAL' };

    node.captureProgressPct = Math.min(100, node.captureProgressPct + amount);
    if (node.captureProgressPct >= 100) {
      node.controllingFaction = faction;
    }

    return { captured: node.captureProgressPct >= 100, controller: node.controllingFaction };
  }

  public tickPoints(): void {
    for (const node of this.nodes.values()) {
      if (node.controllingFaction === 'SOLAR_ALLIANCE') this.solarTotalPoints += 10;
      if (node.controllingFaction === 'LUNAR_COVEN') this.lunarTotalPoints += 10;
    }
  }
}

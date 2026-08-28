/**
 * GraphGrammarDungeon.ts
 * Procedural Mission Graph Grammar Dungeon Generator.
 * Generates topological mission graphs with lock-and-key puzzle dependencies, boss gates, and treasure branches.
 */

export interface MissionNode {
  id: string;
  type: 'START' | 'ROOM' | 'KEY' | 'LOCK' | 'BOSS' | 'TREASURE' | 'EXIT';
  label: string;
  keyId?: string;
  connections: string[];
}

export class GraphGrammarDungeon {
  public nodes = new Map<string, MissionNode>();
  public rootNodeId: string = 'start';

  constructor() {
    this.nodes.set('start', {
      id: 'start',
      type: 'START',
      label: 'Dungeon Entrance Foyer',
      connections: []
    });
  }

  public addNode(node: MissionNode): this {
    this.nodes.set(node.id, node);
    return this;
  }

  public connect(fromId: string, toId: string): void {
    const from = this.nodes.get(fromId);
    const to = this.nodes.get(toId);
    if (from && to) {
      if (!from.connections.includes(toId)) from.connections.push(toId);
      if (!to.connections.includes(fromId)) to.connections.push(fromId);
    }
  }

  /** Generates a complete 7-room mission graph with a key/lock puzzle branch */
  public static generateStandardDungeon(): GraphGrammarDungeon {
    const d = new GraphGrammarDungeon();

    d.addNode({ id: 'hallway1', type: 'ROOM', label: 'Shadowed Hallway', connections: [] });
    d.addNode({ id: 'vault_key', type: 'KEY', label: 'Ancient Silver Key Crypt', keyId: 'key_silver', connections: [] });
    d.addNode({ id: 'locked_gate', type: 'LOCK', label: 'Sealed Iron Gate', keyId: 'key_silver', connections: [] });
    d.addNode({ id: 'sanctum', type: 'ROOM', label: 'Grand Antechamber', connections: [] });
    d.addNode({ id: 'boss_arena', type: 'BOSS', label: 'Throne Room of the Archon', connections: [] });
    d.addNode({ id: 'treasury', type: 'TREASURE', label: 'Royal Treasury Vault', connections: [] });

    d.connect('start', 'hallway1');
    d.connect('hallway1', 'vault_key'); // Branch for the key
    d.connect('hallway1', 'locked_gate'); // Requires the key
    d.connect('locked_gate', 'sanctum');
    d.connect('sanctum', 'boss_arena');
    d.connect('boss_arena', 'treasury');

    return d;
  }
}

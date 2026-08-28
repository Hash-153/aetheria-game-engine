/**
 * NameGenerator.ts
 * Procedural name generator for dungeons, legendary weapons, boss monsters, and mythical realms.
 */

export class NameGenerator {
  private static prefixes = [
    'Shadow', 'Blood', 'Astral', 'Void', 'Dread', 'Frost', 'Thunder', 'Abyssal',
    'Celestial', 'Ember', 'Gloom', 'Iron', 'Soul', 'Ancient', 'Crimson', 'Vortex'
  ];

  private static dungeonNouns = [
    'Crypt', 'Sanctum', 'Keep', 'Catacombs', 'Spire', 'Vault', 'Caverns', 'Labyrinth',
    'Abyss', 'Hollow', 'Citadel', 'Dungeon', 'Bastion', 'Necropolis', 'Tomb'
  ];

  private static suffixes = [
    'of Despair', 'of Eternity', 'of the Forgotten', 'of Chaos', 'of Torment',
    'of the Void', 'of Whispers', 'of the Eclipse', 'of the Sovereign', 'of Doom'
  ];

  public static generateDungeonName(): string {
    const p = this.prefixes[Math.floor(Math.random() * this.prefixes.length)];
    const n = this.dungeonNouns[Math.floor(Math.random() * this.dungeonNouns.length)];
    const s = this.suffixes[Math.floor(Math.random() * this.suffixes.length)];
    return `${p} ${n} ${s}`;
  }

  public static generateBossName(): string {
    const titles = ['Lord', 'Devourer', 'Archon', 'Bane', 'Herald', 'Tyrant', 'Warmonger'];
    const p = this.prefixes[Math.floor(Math.random() * this.prefixes.length)];
    const t = titles[Math.floor(Math.random() * titles.length)];
    const s = this.suffixes[Math.floor(Math.random() * this.suffixes.length)];
    return `${p} the ${t} ${s}`;
  }
}

/**
 * LoreCodex.ts
 * In-game world history, celestial myths, factions, and artifact chronicles.
 */

export interface CodexEntry {
  id: string;
  title: string;
  category: 'History' | 'Factions' | 'Artifacts' | 'Cosmology';
  author: string;
  text: string;
}

export class LoreCodex {
  public static readonly ENTRIES: CodexEntry[] = [
    {
      id: 'codex_the_shattering',
      title: 'The Great Shattering of Aetheria',
      category: 'History',
      author: 'Chronicler Varis of the Grand Library',
      text: 'Long before the mortal ages, the World Keystones maintained equilibrium between the primal celestial fires and the deep void abyss. When the Archon Malakor attempted to harness the Keystones for personal ascendance, the resonant frequencies fractured, sundering continents into drifting sky-islands and subterranean abysses.'
    },
    {
      id: 'codex_void_order',
      title: 'The Stalkers of the Eclipse',
      category: 'Factions',
      author: 'Inquisitor Teresa',
      text: 'An ancient brotherhood of battle-mages who voluntarily bound themselves to void-tainted relics. By walking the razor edge of madness, they wield the forbidden gravitational and spatial magic required to slay astral aberrations.'
    },
    {
      id: 'codex_astral_blade',
      title: 'Chronicle of the Voidblade',
      category: 'Artifacts',
      author: 'Ancient Inscription on the Crypt Pedestal',
      text: 'Forged in the dying embers of the supernova of Lyra. The blade weighs nothing, casts no shadow, and passes through enchanted plate armor as if it were vapor.'
    }
  ];

  public static getEntry(id: string): CodexEntry | undefined {
    return this.ENTRIES.find(e => e.id === id);
  }
}

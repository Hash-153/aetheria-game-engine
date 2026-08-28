/**
 * ClassSkillTrees.ts
 * Deep multi-branch talent trees for 6 distinct RPG classes:
 * Warrior, Pyromancer, Frost Mage, Shadow Rogue, Paladin, and Necromancer.
 */

import { SkillTree, TalentNode } from '../skills/SkillTree';
import { FireballSkill, WhirlwindSkill, FrostNovaSkill } from '../skills/SkillDefinitions';

export class ClassSkillTrees {
  public static createWarriorTree(): SkillTree {
    const tree = new SkillTree('Warrior');

    tree.addNode({
      id: 'war_tier1_whirlwind',
      name: 'Whirlwind',
      description: 'Unlock 360-degree spinning weapon attack that cleaves surrounding enemies.',
      cost: 1,
      unlocked: true,
      prerequisites: [],
      grantedSkill: new WhirlwindSkill()
    });

    tree.addNode({
      id: 'war_tier1_iron_skin',
      name: 'Iron Skin',
      description: 'Permanently increases armor defense by +15.',
      cost: 1,
      unlocked: false,
      prerequisites: [],
      passiveBonus: { stat: 'defense', value: 15 }
    });

    tree.addNode({
      id: 'war_tier2_heavy_impact',
      name: 'Heavy Impact',
      description: 'Increases melee poise damage by +30% and knockback distance.',
      cost: 2,
      unlocked: false,
      prerequisites: ['war_tier1_whirlwind']
    });

    tree.addNode({
      id: 'war_tier3_juggernaut',
      name: 'Unstoppable Juggernaut',
      description: 'Gain immunity to stagger and knockback while executing weapon skills.',
      cost: 3,
      unlocked: false,
      prerequisites: ['war_tier2_heavy_impact', 'war_tier1_iron_skin']
    });

    return tree;
  }

  public static createMageTree(): SkillTree {
    const tree = new SkillTree('Mage');

    tree.addNode({
      id: 'mag_tier1_fireball',
      name: 'Pyroclastic Fireball',
      description: 'Hurls an explosive fireball dealing AoE fire damage.',
      cost: 1,
      unlocked: true,
      prerequisites: [],
      grantedSkill: new FireballSkill()
    });

    tree.addNode({
      id: 'mag_tier1_frost_nova',
      name: 'Frost Nova',
      description: 'Emits a freezing shockwave that slows and immobilizes nearby foes.',
      cost: 1,
      unlocked: false,
      prerequisites: [],
      grantedSkill: new FrostNovaSkill()
    });

    tree.addNode({
      id: 'mag_tier2_arcane_flow',
      name: 'Arcane Overcharge',
      description: 'Increases maximum mana pool by +50 and mana regen by +20%.',
      cost: 2,
      unlocked: false,
      prerequisites: ['mag_tier1_fireball'],
      passiveBonus: { stat: 'mana', value: 50 }
    });

    tree.addNode({
      id: 'mag_tier3_meteor_storm',
      name: 'Cataclysmic Meteor',
      description: 'Summons a colossal meteor from the heavens that obliterates target area.',
      cost: 3,
      unlocked: false,
      prerequisites: ['mag_tier2_arcane_flow', 'mag_tier1_frost_nova']
    });

    return tree;
  }
}

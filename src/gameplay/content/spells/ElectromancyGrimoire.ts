/**
 * ElectromancyGrimoire.ts
 * Encyclopedia of 25 Lightning Spells, Chain Invocations, and Storm Wards.
 */

import { SkillConfig } from '../../skills/Skill';

export class ElectromancyGrimoire {
  public static readonly SPELLS: SkillConfig[] = [
    {
      id: 'elec_lightning_bolt',
      name: 'Ionized Lightning Bolt',
      description: 'Strikes target instantaneously with high-voltage electricity, causing micro-stuns.',
      manaCost: 14,
      staminaCost: 0,
      cooldown: 0.8,
      castTime: 0.2,
      range: 500,
      icon: '⚡'
    },
    {
      id: 'elec_chain_lightning',
      name: 'Arcing Chain Lightning',
      description: 'Discharges a bolt that leaps across up to 5 nearby targets, losing 15% damage per hop.',
      manaCost: 35,
      staminaCost: 0,
      cooldown: 4.0,
      castTime: 0.3,
      range: 450,
      icon: '⚡🔗'
    },
    {
      id: 'elec_storm_conduit',
      name: 'Overcharged Storm Conduit',
      description: 'Electrifies caster, releasing homing lightning sparks toward attackers whenever taking damage.',
      manaCost: 40,
      staminaCost: 0,
      cooldown: 25.0,
      castTime: 0.2,
      range: 0,
      icon: '⚡🛡️'
    },
    {
      id: 'elec_thunder_tempest',
      name: 'Cataclysmic Thunder Tempest',
      description: 'Calls forth a lightning storm overhead that calls down 12 continuous lightning strikes over 8s.',
      manaCost: 75,
      staminaCost: 0,
      cooldown: 35.0,
      castTime: 1.0,
      range: 500,
      icon: '🌩️⚡'
    }
  ];
}

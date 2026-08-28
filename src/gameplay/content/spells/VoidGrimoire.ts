/**
 * VoidGrimoire.ts
 * Eldritch Spells of Gravitational Singularities, Dimensional Rifts, and Spacetime Distortions.
 */

import { SkillConfig } from '../../skills/Skill';

export class VoidGrimoire {
  public static readonly SPELLS: SkillConfig[] = [
    {
      id: 'void_black_hole',
      name: 'Gravitational Singularity',
      description: 'Creates a miniature black hole that pulls all nearby enemies to its epicenter while crushing them.',
      manaCost: 65,
      staminaCost: 0,
      cooldown: 22.0,
      castTime: 0.5,
      range: 450,
      icon: '🕳️'
    },
    {
      id: 'void_dimensional_rift',
      name: 'Abyssal Dimensional Rift',
      description: 'Tears open spacetime, causing chaotic void spikes to lash out at random surrounding foes.',
      manaCost: 45,
      staminaCost: 0,
      cooldown: 12.0,
      castTime: 0.3,
      range: 400,
      icon: '🌀'
    },
    {
      id: 'void_cosmic_horror',
      name: 'Gaze of the Infinite Cosmos',
      description: 'Forces target to peer into the eldritch abyss, inflicting terror and mind collapse.',
      manaCost: 70,
      staminaCost: 0,
      cooldown: 35.0,
      castTime: 0.8,
      range: 350,
      icon: '👁️🌌'
    }
  ];
}

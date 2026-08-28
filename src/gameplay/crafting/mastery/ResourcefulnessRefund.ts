/**
 * ResourcefulnessRefund.ts
 * Material Conservation & Resourcefulness Calculator
 * Production profession mastery stats, inspiration procs, and resource conservation.
 */

export class ResourcefulnessRefund {
  public inspirationChance: number = 0.15;
  public resourcefulnessRate: number = 0.20;
  public multicraftChance: number = 0.12;

  public evaluateInspiration(crafterSkill: number, difficulty: number): { inspired: boolean; bonusSkill: number } {
    const roll = Math.random();
    const inspired = roll <= this.inspirationChance;
    const bonusSkill = inspired ? Math.round(difficulty * 0.33) : 0;
    return { inspired, bonusSkill };
  }

  public evaluateResourcefulness(materials: { id: string; count: number }[]): { savedMaterials: { id: string; count: number }[] } {
    const saved: { id: string; count: number }[] = [];
    for (const mat of materials) {
      if (Math.random() <= this.resourcefulnessRate) {
        saved.push({ id: mat.id, count: Math.max(1, Math.floor(mat.count * 0.3)) });
      }
    }
    return { savedMaterials: saved };
  }
}

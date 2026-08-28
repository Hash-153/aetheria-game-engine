/**
 * ArtifactFragmentRestoration.ts
 * Fragment Assembly, Keystone Inscription & Artifact Restoration
 * Production archaeology mini-games, fragment restoration, and museum exhibition curations.
 */

export interface ArtifactProject {
  id: string;
  race: 'Dwarven' | 'Nightborne' | 'Titan' | 'Tolvir' | 'Vrykul';
  name: string;
  requiredFragments: number;
  currentFragments: number;
  completed: boolean;
}

export class ArtifactFragmentRestoration {
  public activeProjects = new Map<string, ArtifactProject>();

  constructor() {
    this.seedProjects();
  }

  private seedProjects(): void {
    const races: ('Dwarven' | 'Nightborne' | 'Titan' | 'Tolvir' | 'Vrykul')[] = ['Dwarven', 'Nightborne', 'Titan', 'Tolvir', 'Vrykul'];
    for (let r = 0; r < races.length; r++) {
      for (let i = 1; i <= 3; i++) {
        const id = 'proj_' + races[r].toLowerCase() + '_' + i;
        this.activeProjects.set(id, {
          id,
          race: races[r],
          name: races[r] + ' Ancient Relic ' + i,
          requiredFragments: 45 + (i * 15),
          currentFragments: 0,
          completed: false
        });
      }
    }
  }

  public addFragments(projectId: string, count: number): boolean {
    const proj = this.activeProjects.get(projectId);
    if (!proj || proj.completed) return false;

    proj.currentFragments += count;
    if (proj.currentFragments >= proj.requiredFragments) {
      proj.completed = true;
    }
    return true;
  }
}

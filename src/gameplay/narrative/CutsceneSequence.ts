/**
 * CutsceneSequence.ts
 * Cinematic Cutscene Sequencer managing timeline camera tracks, actor dialogue speech, and fade transitions.
 */

import { Vector2 } from '../../core/math/Vector2';

export interface CutsceneKeyframe {
  time: number;
  cameraTarget: Vector2;
  cameraZoom: number;
  speakerName?: string;
  dialogueText?: string;
  onTrigger?: () => void;
}

export class CutsceneSequence {
  public name: string;
  public duration: number;
  public keyframes: CutsceneKeyframe[] = [];
  public currentTime: number = 0;
  public isPlaying: boolean = false;
  public isCompleted: boolean = false;

  constructor(name: string, duration: number) {
    this.name = name;
    this.duration = duration;
  }

  public addKeyframe(kf: CutsceneKeyframe): this {
    this.keyframes.push(kf);
    this.keyframes.sort((a, b) => a.time - b.time);
    return this;
  }

  public play(): void {
    this.currentTime = 0;
    this.isPlaying = true;
    this.isCompleted = false;
  }

  public update(deltaTime: number): { cameraPos: Vector2; zoom: number; currentDialogue?: string; speaker?: string } | null {
    if (!this.isPlaying) return null;

    this.currentTime += deltaTime;

    if (this.currentTime >= this.duration) {
      this.isPlaying = false;
      this.isCompleted = true;
    }

    // Evaluate camera position
    let target = this.keyframes[0].cameraTarget;
    let zoom = this.keyframes[0].cameraZoom;
    let activeDialogue: string | undefined;
    let speaker: string | undefined;

    for (let i = 0; i < this.keyframes.length; i++) {
      const kf = this.keyframes[i];
      if (this.currentTime >= kf.time) {
        target = kf.cameraTarget;
        zoom = kf.cameraZoom;
        if (kf.dialogueText) {
          activeDialogue = kf.dialogueText;
          speaker = kf.speakerName;
        }
      }
    }

    return { cameraPos: target, zoom, currentDialogue: activeDialogue, speaker };
  }
}

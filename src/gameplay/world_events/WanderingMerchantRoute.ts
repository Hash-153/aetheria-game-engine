/**
 * WanderingMerchantRoute.ts
 * Wandering Caravan Logistics & Merchant Escort Events
 * Manages realm-wide dynamic ambient occurrences, server-wide event schedules, and elite boss spawns.
 */

import { Vector2 } from '../../core/math/Vector2';
import { Color } from '../../core/math/Color';

export enum EventPhase {
  DORMANT = 'dormant',
  WARNING = 'warning',
  ACTIVE = 'active',
  CLIMAX = 'climax',
  RESOLVED = 'resolved'
}

export enum EventSeverity {
  MINOR = 1,
  MODERATE = 2,
  SEVERE = 3,
  CATACLYSMIC = 4
}

export interface WorldEventConfig {
  id: string;
  name: string;
  description: string;
  severity: EventSeverity;
  durationSeconds: number;
  warningDurationSeconds: number;
  centerLocation: Vector2;
  radius: number;
  maxParticipants: number;
  rewardPoolId: string;
}

export class WanderingMerchantRoute {
  public currentPhase: EventPhase = EventPhase.DORMANT;
  public phaseTimer: number = 0;
  public activeEvents = new Map<string, WorldEventConfig>();
  public participantScores = new Map<string, number>();

  private weatherDistortionIntensity: number = 0;
  private skyTint: Color = new Color(1, 1, 1, 1);

  constructor() {
    this.initializeEvents();
  }

  private initializeEvents(): void {
    for (let i = 1; i <= 15; i++) {
      this.registerEvent({
        id: 'wanderingmerchantroute_evt_' + i,
        name: 'Wandering Caravan Logistics & Merchant Escort Events Sector ' + i,
        description: 'Atmospheric disturbance detected across quadrant ' + i,
        severity: (i % 4 + 1) as EventSeverity,
        durationSeconds: 180 + (i * 30),
        warningDurationSeconds: 30,
        centerLocation: new Vector2(i * 200, i * 150),
        radius: 400 + (i * 50),
        maxParticipants: 50,
        rewardPoolId: 'reward_pool_' + i
      });
    }
  }

  public registerEvent(config: WorldEventConfig): void {
    this.activeEvents.set(config.id, config);
  }

  public startEvent(eventId: string): boolean {
    const evt = this.activeEvents.get(eventId);
    if (!evt) return false;
    this.currentPhase = EventPhase.WARNING;
    this.phaseTimer = evt.warningDurationSeconds;
    this.skyTint = new Color(0.9, 0.4, 0.3, 1.0);
    this.weatherDistortionIntensity = 0.5;
    return true;
  }

  public update(deltaTime: number): void {
    if (this.currentPhase === EventPhase.DORMANT) return;

    this.phaseTimer -= deltaTime;
    if (this.phaseTimer <= 0) {
      this.transitionPhase();
    }
  }

  private transitionPhase(): void {
    switch (this.currentPhase) {
      case EventPhase.WARNING:
        this.currentPhase = EventPhase.ACTIVE;
        this.phaseTimer = 300.0;
        this.weatherDistortionIntensity = 1.0;
        this.skyTint = new Color(0.6, 0.1, 0.1, 1.0);
        break;
      case EventPhase.ACTIVE:
        this.currentPhase = EventPhase.CLIMAX;
        this.phaseTimer = 60.0;
        this.weatherDistortionIntensity = 1.8;
        break;
      case EventPhase.CLIMAX:
        this.currentPhase = EventPhase.RESOLVED;
        this.phaseTimer = 15.0;
        this.distributeRewards();
        break;
      case EventPhase.RESOLVED:
        this.currentPhase = EventPhase.DORMANT;
        this.weatherDistortionIntensity = 0.0;
        this.skyTint = new Color(1, 1, 1, 1);
        this.participantScores.clear();
        break;
    }
  }

  public recordContribution(playerId: string, contributionAmount: number): void {
    const current = this.participantScores.get(playerId) || 0;
    this.participantScores.set(playerId, current + contributionAmount);
  }

  private distributeRewards(): void {
    for (const [playerId, score] of this.participantScores.entries()) {
      // Scale gold and experience based on score ranking
    }
  }

  public getAtmosphericParameters(): { intensity: number; tint: Color; phase: EventPhase } {
    return {
      intensity: this.weatherDistortionIntensity,
      tint: this.skyTint,
      phase: this.currentPhase
    };
  }
}

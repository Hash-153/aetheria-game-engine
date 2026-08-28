/**
 * DungeonScene.ts
 * Top-Down Action-RPG Dungeon Gameplay Scene.
 * Integrates Procedural BSP/Cave generation, 2D Camera, Player controls, Enemy AI swarms,
 * Hitbox combat, Projectile rendering, 2D dynamic point lighting, particle emitters, and Canvas rendering.
 */

import { Scene } from './Scene';
import { Camera2D } from '../renderer/2d/Camera2D';
import { BSPDungeon } from '../procgen/BSPDungeon';
import { PlayerFactory } from '../gameplay/entities/Player';
import { EnemyFactory, EnemyArchetype } from '../gameplay/entities/Enemy';
import { ChestFactory } from '../gameplay/entities/Chest';
import { LightingEngine2D } from '../renderer/2d/LightingEngine2D';
import { ParticleEmitter } from '../renderer/particles/ParticleEmitter';
import { ParticlePresets } from '../renderer/particles/ParticlePresets';
import { DamageSystem } from '../gameplay/combat/DamageSystem';
import { Vector2 } from '../core/math/Vector2';
import { Color } from '../core/math/Color';
import { RigidBody2D } from '../physics/2d/RigidBody2D';
import { CharacterStats } from '../gameplay/stats/CharacterStats';
import { ExperienceSystem } from '../gameplay/stats/ExperienceSystem';
import { SpellCaster } from '../gameplay/skills/SpellCaster';
import { BehaviorTree } from '../ai/behavior_tree/BehaviorTree';
import { EntityId } from '../core/ecs/Entity';
import { ItemDatabase } from '../gameplay/inventory/ItemDatabase';
import { Hitbox } from '../gameplay/combat/Hitbox';

export class DungeonScene extends Scene {
  public camera!: Camera2D;
  public lighting = new LightingEngine2D();
  public fireEmitter!: ParticleEmitter;
  public dungeonGrid: number[][] = [];
  public tileSize: number = 40;

  public playerId!: EntityId;
  public spawnPoint: Vector2 = new Vector2(1000, 800);
  public enemyIds: EntityId[] = [];
  public showParticles: boolean = true;
  public showHitboxes: boolean = false;

  constructor() {
    super('DungeonScene');
  }

  public onEnter(): void {
    ItemDatabase.initialize();

    this.camera = new Camera2D(this.engine.canvas.width, this.engine.canvas.height);
    this.fireEmitter = new ParticleEmitter(ParticlePresets.fire());

    // Register combat damage system to ECS world
    this.engine.ecsWorld.addSystem(new DamageSystem(this.engine.ecsWorld));

    this.generateDungeon('catacombs');
  }

  public isTileSolid(worldX: number, worldY: number): boolean {
    const gx = Math.floor(worldX / this.tileSize);
    const gy = Math.floor(worldY / this.tileSize);
    const gridRows = this.dungeonGrid.length;
    const gridCols = gridRows > 0 ? this.dungeonGrid[0].length : 0;
    if (gx < 0 || gx >= gridCols || gy < 0 || gy >= gridRows) return true;
    return this.dungeonGrid[gy] ? this.dungeonGrid[gy][gx] === 1 : true;
  }

  public generateDungeon(preset: string = 'catacombs'): void {
    // Clear previous entities and physics
    this.engine.ecsWorld.clear();
    this.engine.physics2D.clear();
    this.enemyIds.length = 0;
    this.lighting.clear();

    // Expansive 80x60 multi-chamber dungeon (3200x2400 world space)
    const bsp = new BSPDungeon(80, 60);
    this.dungeonGrid = bsp.generate(5);

    let spawnX = 40 * this.tileSize;
    let spawnY = 30 * this.tileSize;

    if (bsp.rooms.length > 0) {
      spawnX = (bsp.rooms[0].x + Math.floor(bsp.rooms[0].width / 2)) * this.tileSize;
      spawnY = (bsp.rooms[0].y + Math.floor(bsp.rooms[0].height / 2)) * this.tileSize;
    }

    this.spawnPoint.set(spawnX, spawnY);

    // Spawn Player
    this.playerId = PlayerFactory.create(this.engine.ecsWorld, new Vector2(spawnX, spawnY));
    const playerBody = this.engine.ecsWorld.getComponent(this.playerId, RigidBody2D);
    if (playerBody) {
      this.engine.physics2D.addBody(playerBody);
    }

    // Set initial Camera Position
    this.camera.position.set(spawnX, spawnY);
    this.camera.updateMatrices();

    // Hook player stats to HUD
    const playerStats = this.engine.ecsWorld.getComponent(this.playerId, CharacterStats);
    const playerExp = this.engine.ecsWorld.getComponent(this.playerId, ExperienceSystem);
    const playerCaster = this.engine.ecsWorld.getComponent(this.playerId, SpellCaster);

    this.engine.ui.hud.stats = playerStats || null;
    this.engine.ui.hud.exp = playerExp || null;
    this.engine.ui.hud.caster = playerCaster || null;

    // Add Player Torch Light (Generous radius)
    this.lighting.addLight({
      position: new Vector2(spawnX, spawnY),
      radius: 350,
      color: new Color(1, 0.88, 0.65, 1),
      intensity: 0.95
    });

    // Spawn Dungeon Sconces & Torches across all chambers
    for (let i = 0; i < bsp.rooms.length; i++) {
      const room = bsp.rooms[i];
      const rx = (room.x + Math.floor(room.width / 2)) * this.tileSize;
      const ry = (room.y + Math.floor(room.height / 2)) * this.tileSize;

      this.lighting.addLight({
        position: new Vector2(rx, ry),
        radius: 250,
        color: new Color(0.95, 0.75, 0.45, 1),
        intensity: 0.85
      });
    }

    // Spawn Enemies in other rooms
    for (let i = 1; i < bsp.rooms.length; i++) {
      const room = bsp.rooms[i];
      const ex = (room.x + Math.floor(room.width / 2)) * this.tileSize;
      const ey = (room.y + Math.floor(room.height / 2)) * this.tileSize;

      const eid = EnemyFactory.create(
        this.engine.ecsWorld,
        new Vector2(ex, ey),
        i % 2 === 0 ? EnemyArchetype.BRUTE : EnemyArchetype.SWARMER,
        this.playerId
      );
      const eBody = this.engine.ecsWorld.getComponent(eid, RigidBody2D);
      if (eBody) this.engine.physics2D.addBody(eBody);
      this.enemyIds.push(eid);
    }

    // Spawn Chests in distant rooms
    for (let i = 2; i < bsp.rooms.length; i += 2) {
      const room = bsp.rooms[i];
      const cx = (room.x + 2) * this.tileSize;
      const cy = (room.y + 2) * this.tileSize;
      ChestFactory.create(this.engine.ecsWorld, new Vector2(cx, cy));
    }
  }

  public onUpdate(deltaTime: number): void {
    const playerBody = this.engine.ecsWorld.getComponent(this.playerId, RigidBody2D);
    const playerStats = this.engine.ecsWorld.getComponent(this.playerId, CharacterStats);
    const playerCaster = this.engine.ecsWorld.getComponent(this.playerId, SpellCaster);

    // Respawn handler if dead
    if (playerStats && playerStats.isDead) {
      if (
        this.engine.input.keyboard.isKeyPressed('KeyR') ||
        this.engine.input.keyboard.isKeyPressed('Space') ||
        this.engine.input.mouse.isButtonPressed(0)
      ) {
        playerStats.isDead = false;
        playerStats.health = playerStats.maxHealth;
        playerStats.mana = playerStats.maxMana;
        playerStats.stamina = playerStats.maxStamina;
        if (playerBody) {
          playerBody.position.copy(this.spawnPoint);
          playerBody.linearVelocity.set(0, 0);
          this.camera.position.copy(playerBody.position);
          this.camera.updateMatrices();
        }
      }
      return;
    }

    if (playerBody && playerStats && !playerStats.isDead) {
      // Natural health & mana regen
      playerStats.heal(5 * deltaTime);
      playerStats.mana = Math.min(playerStats.maxMana, playerStats.mana + 8 * deltaTime);

      // 1. Movement input
      const move = new Vector2();
      if (this.engine.input.keyboard.isKeyDown('KeyW') || this.engine.input.keyboard.isKeyDown('ArrowUp')) move.y -= 1;
      if (this.engine.input.keyboard.isKeyDown('KeyS') || this.engine.input.keyboard.isKeyDown('ArrowDown')) move.y += 1;
      if (this.engine.input.keyboard.isKeyDown('KeyA') || this.engine.input.keyboard.isKeyDown('ArrowLeft')) move.x -= 1;
      if (this.engine.input.keyboard.isKeyDown('KeyD') || this.engine.input.keyboard.isKeyDown('ArrowRight')) move.x += 1;

      if (move.lengthSq() > 0) {
        move.normalize().scale(playerStats.moveSpeed);
        playerBody.linearVelocity.copy(move);

        // Smooth sliding collision
        const nextX = playerBody.position.x + move.x * deltaTime;
        const nextY = playerBody.position.y + move.y * deltaTime;
        const r = 12;

        if (!this.isTileSolid(nextX - r, playerBody.position.y) &&
            !this.isTileSolid(nextX + r, playerBody.position.y) &&
            !this.isTileSolid(nextX, playerBody.position.y - r) &&
            !this.isTileSolid(nextX, playerBody.position.y + r)) {
          playerBody.position.x = nextX;
        }

        if (!this.isTileSolid(playerBody.position.x - r, nextY) &&
            !this.isTileSolid(playerBody.position.x + r, nextY) &&
            !this.isTileSolid(playerBody.position.x, nextY - r) &&
            !this.isTileSolid(playerBody.position.x, nextY + r)) {
          playerBody.position.y = nextY;
        }
      } else {
        playerBody.linearVelocity.set(0, 0);
      }

      // 2. Ability Casting & Attack
      const mouseWorld = this.camera.screenToWorld(this.engine.input.mouse.position);

      if ((this.engine.input.mouse.isButtonPressed(0) || this.engine.input.keyboard.isKeyPressed('Digit1') || this.engine.input.keyboard.isKeyPressed('KeyJ')) && playerCaster) {
        // Fireball
        playerCaster.castSkill(0, this.engine.ecsWorld, this.playerId, mouseWorld);
      }
      if ((this.engine.input.keyboard.isKeyPressed('Space') || this.engine.input.keyboard.isKeyPressed('Digit2')) && playerCaster) {
        // Whirlwind
        playerCaster.castSkill(1, this.engine.ecsWorld, this.playerId, mouseWorld);
      }
      if ((this.engine.input.keyboard.isKeyPressed('KeyE') || this.engine.input.mouse.isButtonPressed(2) || this.engine.input.keyboard.isKeyPressed('Digit3')) && playerCaster) {
        // Frost Nova
        playerCaster.castSkill(2, this.engine.ecsWorld, this.playerId, mouseWorld);
      }

      // 3. Update Camera & Torch Position
      this.camera.position.lerp(playerBody.position, 0.12);
      this.camera.updateMatrices();

      if (this.lighting.lights.length > 0) {
        this.lighting.lights[0].position.copy(playerBody.position);
      }

      this.fireEmitter.position.copy(playerBody.position);
      this.fireEmitter.update(deltaTime);

      playerStats.update(deltaTime);
      if (playerCaster) playerCaster.update(deltaTime);
    }

    // Update AI behavior trees for enemies
    for (const eid of this.enemyIds) {
      const eBody = this.engine.ecsWorld.getComponent(eid, RigidBody2D);
      const eStats = this.engine.ecsWorld.getComponent(eid, CharacterStats);
      const bt = this.engine.ecsWorld.getComponent(eid, BehaviorTree);

      if (eStats && !eStats.isDead) {
        if (bt) bt.update(deltaTime);
        if (eBody) {
          // Smooth enemy sliding
          const nextX = eBody.position.x + eBody.linearVelocity.x * deltaTime;
          const nextY = eBody.position.y + eBody.linearVelocity.y * deltaTime;
          const r = 10;
          if (!this.isTileSolid(nextX - r, eBody.position.y) && !this.isTileSolid(nextX + r, eBody.position.y)) {
            eBody.position.x = nextX;
          }
          if (!this.isTileSolid(eBody.position.x, nextY - r) && !this.isTileSolid(eBody.position.x, nextY + r)) {
            eBody.position.y = nextY;
          }
        }
      }
    }
  }

  public onRender(ctx: CanvasRenderingContext2D): void {
    ctx.save();

    // 1. Dynamic Viewport Tile Frustum (No hardcoded 50/40 clamps!)
    const halfW = (this.camera.viewportWidth * 0.5) / this.camera.zoom;
    const halfH = (this.camera.viewportHeight * 0.5) / this.camera.zoom;
    const startCol = Math.floor((this.camera.position.x - halfW) / this.tileSize) - 1;
    const endCol = Math.ceil((this.camera.position.x + halfW) / this.tileSize) + 2;
    const startRow = Math.floor((this.camera.position.y - halfH) / this.tileSize) - 1;
    const endRow = Math.ceil((this.camera.position.y + halfH) / this.tileSize) + 2;

    const gridRows = this.dungeonGrid.length;
    const gridCols = gridRows > 0 ? this.dungeonGrid[0].length : 0;

    for (let y = startRow; y < endRow; y++) {
      for (let x = startCol; x < endCol; x++) {
        const screenPos = this.camera.worldToScreen(new Vector2(x * this.tileSize, y * this.tileSize));
        const inBounds = y >= 0 && y < gridRows && x >= 0 && x < gridCols;
        const isWall = !inBounds || (this.dungeonGrid[y] && this.dungeonGrid[y][x] === 1);

        // Stone Dungeon Tile Styling
        if (isWall) {
          ctx.fillStyle = '#1c2128';
          ctx.fillRect(screenPos.x, screenPos.y, this.tileSize, this.tileSize);
          ctx.fillStyle = '#2d333b';
          ctx.fillRect(screenPos.x + 2, screenPos.y + 2, this.tileSize - 4, this.tileSize - 4);
          ctx.strokeStyle = '#444c56';
          ctx.lineWidth = 1;
          ctx.strokeRect(screenPos.x, screenPos.y, this.tileSize, this.tileSize);
        } else {
          // Cobblestone floor pattern
          const isAlt = (x + y) % 2 === 0;
          ctx.fillStyle = isAlt ? '#161b22' : '#0f141c';
          ctx.fillRect(screenPos.x, screenPos.y, this.tileSize, this.tileSize);
          ctx.strokeStyle = '#21262d';
          ctx.lineWidth = 0.5;
          ctx.strokeRect(screenPos.x, screenPos.y, this.tileSize, this.tileSize);
        }
      }
    }

    // 2. Render Enemies
    for (const eid of this.enemyIds) {
      const eBody = this.engine.ecsWorld.getComponent(eid, RigidBody2D);
      const eStats = this.engine.ecsWorld.getComponent(eid, CharacterStats);
      if (eBody && eStats && !eStats.isDead) {
        const sp = this.camera.worldToScreen(eBody.position);
        
        // Shadow
        ctx.fillStyle = 'rgba(0, 0, 0, 0.4)';
        ctx.beginPath();
        ctx.ellipse(sp.x, sp.y + 12, 14, 6, 0, 0, Math.PI * 2);
        ctx.fill();

        // Body
        ctx.fillStyle = '#f85149';
        ctx.beginPath();
        ctx.arc(sp.x, sp.y, 14, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#ff7b72';
        ctx.lineWidth = 2;
        ctx.stroke();

        // Skull / Horn details
        ctx.fillStyle = '#ffffff';
        ctx.fillRect(sp.x - 4, sp.y - 4, 3, 3);
        ctx.fillRect(sp.x + 2, sp.y - 4, 3, 3);

        // Enemy Health Bar
        ctx.fillStyle = '#000000';
        ctx.fillRect(sp.x - 16, sp.y - 24, 32, 5);
        ctx.fillStyle = '#f85149';
        ctx.fillRect(sp.x - 16, sp.y - 24, 32 * Math.max(0, eStats.health / eStats.maxHealth), 5);
        ctx.strokeStyle = '#30363d';
        ctx.lineWidth = 1;
        ctx.strokeRect(sp.x - 16, sp.y - 24, 32, 5);
      }
    }

    // 3. Render Projectiles / Hitboxes
    const hitboxQuery = this.engine.ecsWorld.createQuery({ all: [Hitbox, RigidBody2D] });
    for (const hid of hitboxQuery.getEntities()) {
      const hb = this.engine.ecsWorld.getComponent(hid, Hitbox);
      const hBody = this.engine.ecsWorld.getComponent(hid, RigidBody2D);
      if (hb && hBody) {
        const sp = this.camera.worldToScreen(hBody.position);
        ctx.fillStyle = '#ffa657';
        ctx.beginPath();
        ctx.arc(sp.x, sp.y, 10, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#ff7b72';
        ctx.beginPath();
        ctx.arc(sp.x, sp.y, 6, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    // 4. Render Particles
    if (this.showParticles) {
      for (const p of this.fireEmitter.pool.getActiveParticles()) {
        const pScreen = this.camera.worldToScreen(p.position);
        ctx.fillStyle = p.color.toCSS();
        ctx.beginPath();
        ctx.arc(pScreen.x, pScreen.y, p.size, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    // 5. Render Player
    const playerBody = this.engine.ecsWorld.getComponent(this.playerId, RigidBody2D);
    const playerStats = this.engine.ecsWorld.getComponent(this.playerId, CharacterStats);

    if (playerBody && playerStats && !playerStats.isDead) {
      const sp = this.camera.worldToScreen(playerBody.position);

      // Player Shadow
      ctx.fillStyle = 'rgba(0, 0, 0, 0.4)';
      ctx.beginPath();
      ctx.ellipse(sp.x, sp.y + 14, 16, 7, 0, 0, Math.PI * 2);
      ctx.fill();

      // Hero Aura / Body
      ctx.fillStyle = '#58a6ff';
      ctx.beginPath();
      ctx.arc(sp.x, sp.y, 16, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = '#79c0ff';
      ctx.lineWidth = 2.5;
      ctx.stroke();

      // Knight Helm Visor
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(sp.x - 6, sp.y - 3, 12, 4);

      // Level / Name Tag
      ctx.fillStyle = '#e3b341';
      ctx.font = 'bold 11px sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('Hero Lvl 1', sp.x, sp.y - 24);
    }

    // 6. Apply Dynamic 2D Lighting
    this.lighting.render(ctx, this.camera);

    // 7. Death / Respawn Overlay
    if (playerStats && playerStats.isDead) {
      ctx.fillStyle = 'rgba(0, 0, 0, 0.75)';
      ctx.fillRect(0, 0, this.camera.viewportWidth, this.camera.viewportHeight);

      ctx.fillStyle = '#f85149';
      ctx.font = 'bold 36px sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('HERO FALLEN', this.camera.viewportWidth * 0.5, this.camera.viewportHeight * 0.45);

      ctx.fillStyle = '#e6edf3';
      ctx.font = '16px sans-serif';
      ctx.fillText('Press [R] or Click to Respawn in Bastion', this.camera.viewportWidth * 0.5, this.camera.viewportHeight * 0.55);
    }

    ctx.restore();

    // 8. Render UI Overlay & HUD
    this.engine.ui.render(ctx, this.camera);
  }
}

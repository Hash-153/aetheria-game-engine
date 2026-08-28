/**
 * Index barrel export for App module and browser bootstrap with full UI bindings.
 */

import { GameApplication } from './GameApplication';
import { DungeonScene } from './DungeonScene';
import { EnemyFactory, EnemyArchetype } from '../gameplay/entities/Enemy';
import { ChestFactory } from '../gameplay/entities/Chest';
import { RigidBody2D } from '../physics/2d/RigidBody2D';
import { CharacterStats } from '../gameplay/stats/CharacterStats';
import { Vector2 } from '../core/math/Vector2';
import { Color } from '../core/math/Color';

export * from './Scene';
export * from './GameEngine';
export * from './MainMenuScene';
export * from './DungeonScene';
export * from './GameApplication';

function showToast(message: string, duration: number = 2500) {
  let container = document.getElementById('toast-container');
  if (!container) {
    container = document.createElement('div');
    container.id = 'toast-container';
    document.body.appendChild(container);
  }
  const toast = document.createElement('div');
  toast.className = 'toast-msg';
  toast.textContent = message;
  container.appendChild(toast);
  setTimeout(() => {
    if (toast.remove) {
      toast.remove();
    } else if (toast.parentNode) {
      toast.parentNode.removeChild(toast);
    }
  }, duration);
}

if (typeof window !== 'undefined') {
  const initApp = () => {
    const canvas = document.getElementById('game-canvas') as HTMLCanvasElement;
    if (canvas && !(window as any).__AETHERIA_APP__) {
      const app = new GameApplication(canvas);
      (window as any).__AETHERIA_APP__ = app;
      app.run();

      // 1. Navigation Tabs & Overlay Modals
      const tabs = document.querySelectorAll('.tab-btn');
      const panels = document.querySelectorAll('.overlay-panel');

      const switchTab = (tabName: string) => {
        tabs.forEach(t => {
          if ((t as HTMLElement).dataset.tab === tabName) {
            t.classList.add('active');
          } else {
            t.classList.remove('active');
          }
        });

        panels.forEach(p => {
          if (p.id === `panel-${tabName}`) {
            p.classList.add('active');
          } else {
            p.classList.remove('active');
          }
        });

        const footerLog = document.getElementById('footer-log');
        if (footerLog) {
          footerLog.textContent = `Active Workspace: ${tabName.toUpperCase()} MODE`;
        }
      };

      tabs.forEach(tab => {
        tab.addEventListener('click', (e) => {
          const target = e.currentTarget as HTMLElement;
          const tabName = target.dataset.tab || 'game';
          switchTab(tabName);
        });
      });

      // Panel Close Buttons
      document.querySelectorAll('.panel-close-btn').forEach(btn => {
        btn.addEventListener('click', () => {
          switchTab('game');
        });
      });

      // 2. Top Header Action Buttons: Quick Save, Quick Load, Fullscreen
      const btnSave = document.getElementById('btn-save-slot');
      if (btnSave) {
        btnSave.addEventListener('click', () => {
          const scene = app.engine.scenes.currentScene;
          if (scene instanceof DungeonScene) {
            const playerBody = app.engine.ecsWorld.getComponent(scene.playerId, RigidBody2D);
            const playerStats = app.engine.ecsWorld.getComponent(scene.playerId, CharacterStats);
            const saveData = {
              posX: playerBody ? playerBody.position.x : 0,
              posY: playerBody ? playerBody.position.y : 0,
              health: playerStats ? playerStats.health : 150,
              mana: playerStats ? playerStats.mana : 80,
              timestamp: Date.now()
            };
            try {
              localStorage.setItem('AETHERIA_QUICK_SAVE', JSON.stringify(saveData));
              showToast('💾 Game Saved to Slot 1!');
            } catch {
              showToast('💾 Save simulated in memory!');
            }
          }
        });
      }

      const btnLoad = document.getElementById('btn-load-slot');
      if (btnLoad) {
        btnLoad.addEventListener('click', () => {
          const scene = app.engine.scenes.currentScene;
          if (scene instanceof DungeonScene) {
            try {
              const raw = localStorage.getItem('AETHERIA_QUICK_SAVE');
              if (raw) {
                const data = JSON.parse(raw);
                const playerBody = app.engine.ecsWorld.getComponent(scene.playerId, RigidBody2D);
                const playerStats = app.engine.ecsWorld.getComponent(scene.playerId, CharacterStats);
                if (playerBody) {
                  playerBody.position.set(data.posX, data.posY);
                  playerBody.linearVelocity.set(0, 0);
                  scene.camera.position.copy(playerBody.position);
                  scene.camera.updateMatrices();
                }
                if (playerStats) {
                  playerStats.health = data.health;
                  playerStats.mana = data.mana;
                  playerStats.isDead = false;
                }
                showToast('📂 Game Loaded from Slot 1!');
              } else {
                showToast('⚠️ No save slot found in memory.');
              }
            } catch {
              showToast('⚠️ Unable to read save file.');
            }
          }
        });
      }

      const btnFullscreen = document.getElementById('btn-fullscreen');
      if (btnFullscreen) {
        btnFullscreen.addEventListener('click', () => {
          if (!document.fullscreenElement) {
            document.documentElement.requestFullscreen().catch(() => {});
          } else {
            document.exitFullscreen().catch(() => {});
          }
        });
      }

      // 3. Hook Preset Buttons
      const presetButtons = document.querySelectorAll('.preset-btn');
      presetButtons.forEach(btn => {
        btn.addEventListener('click', (e) => {
          const target = e.currentTarget as HTMLElement;
          const preset = target.dataset.preset || 'catacombs';
          const scene = app.engine.scenes.currentScene;
          if (scene instanceof DungeonScene) {
            scene.generateDungeon(preset);
            showToast(`🎲 Generated ${preset.replace('_', ' ').toUpperCase()} layout!`);
          }
        });
      });

      // 4. Hook Visualizer Toggles
      const toggleLighting = document.getElementById('toggle-lighting') as HTMLInputElement;
      if (toggleLighting) {
        toggleLighting.addEventListener('change', () => {
          const scene = app.engine.scenes.currentScene;
          if (scene instanceof DungeonScene) {
            scene.lighting.enabled = toggleLighting.checked;
          }
        });
      }

      const toggleParticles = document.getElementById('toggle-particles') as HTMLInputElement;
      if (toggleParticles) {
        toggleParticles.addEventListener('change', () => {
          const scene = app.engine.scenes.currentScene;
          if (scene instanceof DungeonScene) {
            scene.showParticles = toggleParticles.checked;
          }
        });
      }

      // 5. ProcGen Studio Generate Button
      const btnProcGenGen = document.getElementById('procgen-generate-btn');
      if (btnProcGenGen) {
        btnProcGenGen.addEventListener('click', () => {
          const scene = app.engine.scenes.currentScene;
          if (scene instanceof DungeonScene) {
            scene.generateDungeon('catacombs');
            switchTab('game');
            showToast('🎲 Custom Dungeon Generated!');
          }
        });
      }

      // 6. Level Editor Tool Buttons
      let selectedTool = 'wall';
      document.querySelectorAll('.editor-tool-btn').forEach(toolBtn => {
        toolBtn.addEventListener('click', (e) => {
          document.querySelectorAll('.editor-tool-btn').forEach(b => b.classList.remove('active'));
          const btn = e.currentTarget as HTMLElement;
          btn.classList.add('active');
          selectedTool = btn.dataset.tool || 'wall';
          showToast(`Brush: ${selectedTool.toUpperCase()}`);
        });
      });

      // 7. Interactive REPL Console
      const replForm = document.getElementById('repl-form');
      const replInput = document.getElementById('repl-input') as HTMLInputElement;
      const replLogs = document.getElementById('repl-logs');

      const appendLog = (msg: string, type: 'info' | 'success' | 'warn' | 'cmd' = 'info') => {
        if (!replLogs) return;
        const line = document.createElement('div');
        line.className = `log-entry ${type}`;
        line.textContent = msg;
        replLogs.appendChild(line);
        replLogs.scrollTop = replLogs.scrollHeight;
      };

      if (replForm && replInput) {
        replForm.addEventListener('submit', (e) => {
          e.preventDefault();
          const cmd = replInput.value.trim();
          if (!cmd) return;
          appendLog(`> ${cmd}`, 'cmd');
          replInput.value = '';

          const scene = app.engine.scenes.currentScene;
          const parts = cmd.toLowerCase().split(' ');
          const action = parts[0];

          if (action === 'help') {
            appendLog('Available commands:', 'info');
            appendLog('  help            - List all console commands', 'info');
            appendLog('  heal            - Restore player health to 100%', 'info');
            appendLog('  godmode         - Grants 9999 HP and +100 Attack Power', 'info');
            appendLog('  speed <val>     - Set movement speed (e.g. speed 300)', 'info');
            appendLog('  spawn brute     - Spawn Brute enemy at cursor', 'info');
            appendLog('  spawn swarmer   - Spawn Swarmer enemy at cursor', 'info');
            appendLog('  spawn chest     - Spawn Loot Chest at cursor', 'info');
            appendLog('  torch           - Place point light at player', 'info');
            appendLog('  killall         - Eliminate all dungeon enemies', 'info');
            appendLog('  stats           - Print active ECS entity count', 'info');
            appendLog('  clear           - Clear console logs', 'info');
          } else if (action === 'heal') {
            if (scene instanceof DungeonScene) {
              const stats = app.engine.ecsWorld.getComponent(scene.playerId, CharacterStats);
              if (stats) {
                stats.health = stats.maxHealth;
                stats.mana = stats.maxMana;
                stats.isDead = false;
                appendLog('✓ Player health & mana restored!', 'success');
              }
            }
          } else if (action === 'godmode') {
            if (scene instanceof DungeonScene) {
              const stats = app.engine.ecsWorld.getComponent(scene.playerId, CharacterStats);
              if (stats) {
                stats.maxHealth = 9999;
                stats.health = 9999;
                stats.attackPower = 150;
                stats.isDead = false;
                appendLog('⚡ God Mode Enabled! Max HP: 9999, Attack: 150', 'success');
              }
            }
          } else if (action === 'speed') {
            const val = parseInt(parts[1], 10) || 300;
            if (scene instanceof DungeonScene) {
              const stats = app.engine.ecsWorld.getComponent(scene.playerId, CharacterStats);
              if (stats) {
                stats.moveSpeed = val;
                appendLog(`✓ Player move speed set to ${val}`, 'success');
              }
            }
          } else if (action === 'spawn') {
            if (scene instanceof DungeonScene) {
              const playerBody = app.engine.ecsWorld.getComponent(scene.playerId, RigidBody2D);
              const spawnPos = playerBody ? playerBody.position.clone().add(new Vector2(60, 0)) : new Vector2(500, 500);
              const type = parts[1] || 'brute';
              if (type === 'chest') {
                ChestFactory.create(app.engine.ecsWorld, spawnPos);
                appendLog('✓ Loot chest spawned near player!', 'success');
              } else {
                const eid = EnemyFactory.create(
                  app.engine.ecsWorld,
                  spawnPos,
                  type === 'brute' ? EnemyArchetype.BRUTE : EnemyArchetype.SWARMER,
                  scene.playerId
                );
                const eBody = app.engine.ecsWorld.getComponent(eid, RigidBody2D);
                if (eBody) app.engine.physics2D.addBody(eBody);
                scene.enemyIds.push(eid);
                appendLog(`✓ Spawned ${type.toUpperCase()} (Entity ID: ${eid})`, 'success');
              }
            }
          } else if (action === 'torch') {
            if (scene instanceof DungeonScene) {
              const playerBody = app.engine.ecsWorld.getComponent(scene.playerId, RigidBody2D);
              if (playerBody) {
                scene.lighting.addLight({
                  position: playerBody.position.clone(),
                  radius: 200,
                  color: new Color(1, 0.8, 0.4, 1),
                  intensity: 0.9
                });
                appendLog('✓ Placed permanent torch light!', 'success');
              }
            }
          } else if (action === 'killall') {
            if (scene instanceof DungeonScene) {
              let killed = 0;
              for (const eid of scene.enemyIds) {
                const stats = app.engine.ecsWorld.getComponent(eid, CharacterStats);
                if (stats && !stats.isDead) {
                  stats.health = 0;
                  stats.isDead = true;
                  killed++;
                }
              }
              appendLog(`✓ Vanquished ${killed} dungeon enemies!`, 'success');
            }
          } else if (action === 'stats') {
            appendLog(`[ECS] Active Entities: ${app.engine.ecsWorld.entityCount}`, 'info');
            appendLog(`[Physics 2D] Rigid Bodies: ${app.engine.physics2D.bodies.length}`, 'info');
            appendLog(`[FPS] ${app.engine.stats.fps} (~${app.engine.stats.frameTime.toFixed(1)}ms)`, 'info');
          } else if (action === 'clear') {
            if (replLogs) replLogs.innerHTML = '';
          } else {
            appendLog(`Unknown command '${cmd}'. Type 'help' for commands.`, 'warn');
          }
        });
      }
    }
  };

  if (document.getElementById('game-canvas')) {
    initApp();
  } else if (document.readyState === 'loading') {
    window.addEventListener('DOMContentLoaded', initApp);
    window.addEventListener('load', initApp);
  } else {
    initApp();
  }
}

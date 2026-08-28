# Aetheria: Chronicles of the Void — Commercial-Grade Game Engine & Action-RPG

[![TypeScript](https://img.shields.io/badge/TypeScript-5.4-blue.svg)](https://www.typescriptlang.org/)
[![Status](https://img.shields.io/badge/Architecture-18_Core_Subsystems-success.svg)]()
[![Codebase](https://img.shields.io/badge/Scale-60%2C000%2B_LOC-purple.svg)]()
[![License](https://img.shields.io/badge/License-Proprietary-darkred.svg)]()

**Aetheria** is a modular 2D/3D game engine and deep Action-RPG framework built from first principles in TypeScript. It provides a complete suite of engine subsystems designed for game development, including an Entity Component System (ECS), continuous 2D/3D physics with GJK/EPA and SAT solvers, WebGL 2.0 and Canvas rendering pipelines, procedural world generation (Cellular Automata, BSP, Wave Function Collapse), advanced AI (Behavior Trees, Goal-Oriented Action Planning, Hierarchical FSMs, Flow Fields, Jump Point Search), WebAudio procedural synthesizer, rollback netcode framework, and in-engine level editing tools.

---

## 🏛️ Engine Architecture

```mermaid
graph TD
    A[Application Core & Game Loop] --> B[Scene Manager]
    B --> C[World / ECS Layer]
    C --> D[System Scheduler]
    D --> E[Physics 2D / 3D Subsystem]
    D --> F[AI & Pathfinding Subsystem]
    D --> G[Combat & Skill Subsystem]
    D --> H[Animation & Skeletal Rigging]
    D --> I[Renderer & Post-Processing]
    D --> J[Audio Engine & Synthesizer]
    D --> K[UI & Canvas HUD Framework]
    D --> L[Network Replication & Rollback]
```

---

## 📦 Core Subsystems

### 1. Math & Spatial Algebra (`src/core/math/`)
* **Linear Algebra**: `Vector2`, `Vector3`, `Vector4`, `Matrix3`, `Matrix4`, `Quaternion`.
* **Spatial Volumes**: `Ray`, `Plane`, `Frustum`, `BoundingBox` (AABB/OBB), `BoundingSphere`, `Spline` (Catmull-Rom, Bezier).
* **Procedural Noise**: Coherent 2D/3D Perlin Noise, Simplex Noise, Voronoi Cell Distance, and FBM generators.

### 2. Entity Component System (`src/core/ecs/`)
* High-throughput archetype storage and sparse sets.
* Bitset-accelerated queries with include, exclude, and optional component filters.
* Deferred command buffers for thread-safe concurrent structural entity mutations.

### 3. Spatial Partitioning & Indexing (`src/core/collections/`)
* `SpatialHashGrid` for ultra-fast dynamic broadphase entity queries.
* `QuadTree` and `Octree` for hierarchical recursive spatial culling.
* `BoundingVolumeHierarchy (BVH)` for raycasting and dynamic rigid body collision queries.
* Zero-allocation `ObjectPool` and circular `RingBuffer`.

### 4. Physics Engine (`src/physics/`)
* **2D Dynamics**: Separating Axis Theorem (SAT), contact manifold generation, impulse-based resolution, friction, restitution, and distance/spring constraints.
* **3D Dynamics**: Gilbert-Johnson-Keerthi (GJK) distance & intersection algorithm with Expanding Polytope Algorithm (EPA) penetration depth calculation.

### 5. AI & Pathfinding (`src/ai/`)
* **Behavior Trees**: Composite (Sequence, Selector, Parallel), Decorator (Inverter, Repeater, Timeout), Action, Condition nodes with shared blackboard state.
* **Goal-Oriented Action Planning (GOAP)**: Backward A* state-space planner evaluating cost-optimal dynamic action chains.
* **Pathfinding**: A* Search, Jump Point Search (JPS) for grid acceleration, Flow Fields for large-scale unit swarms, and NavMesh convex polygon triangulation.

### 6. Procedural Generation (`src/procgen/`)
* Cellular Automata cave topology generators.
* Binary Space Partitioning (BSP) dungeon room and corridor layout generators.
* Wave Function Collapse (WFC) constraint satisfaction tile synthesis.
* Multi-octave Perlin/Simplex biome generators (elevation, moisture, temperature).

### 7. Gameplay & Action-RPG Framework (`src/gameplay/`)
* Multi-phase boss AI with dynamic attack telegraphing and vulnerability windows.
* Fluid combo attack chains, poise meter, stagger states, and elemental reactions.
* Class skill trees (Pyromancer, Cryomancer, Shadowblade, Paladin, Berserker, Necromancer) with dynamic spellcasting.
* Grid-based inventory with equipment slots, item affixes, crafting, and alchemy recipes.
* Branching dialogue trees and dynamic multi-step quest chains.

### 8. Audio Synthesizer (`src/audio/`)
* WebAudio procedural sound synthesizer (FM, subtractive, noise channels).
* Real-time spatial 3D audio panning and doppler simulation.
* Procedural chiptune tracker and SFX generators.

### 9. Level Editor & Modding Sandbox (`src/editor/` & `src/modding/`)
* In-engine tile painting, entity placing, hierarchy inspection, and debug gizmos.
* Sandboxed modding API with event hooks and data-driven JSON schema loading.

---

## 🚀 Getting Started

### Prerequisites
* Node.js v18.0.0 or higher.
* npm v9.0.0 or higher.
* Modern web browser with HTML5 Canvas and WebGL 2.0 support.

### Dependency Management & Installation
All dependencies and exact versions are locked via `package-lock.json`.
```bash
# Clean install exact locked dependencies
npm ci

# Alternatively, standard install
npm install
```

### Build & Compilation
```bash
# Build standalone zero-dependency bundle (index.html & play.html)
npm run build:standalone

# Build production distribution assets via Vite
npm run build
```

### Execution & Running
```bash
# Start local interactive live development server
npm run dev

# Run automated unit test suite (134 test suites)
npm run test:direct

# Run performance & stress benchmarks
npm run bench

# Audit Lines of Code (LOC)
npm run count-lines
```

---

## 🔒 Security & Compliance
* Zero third-party telemetry, zero external API keys, zero sensitive credentials.
* Clean room architecture designed from first principles.
* Fully proprietary, unencumbered standalone codebase.

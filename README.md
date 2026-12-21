# INFERNO REALMS

**Create 2D and 3D worlds. Build them. Play them.**

INFERNO REALMS is a visual-first game creation engine project. The goal is to make world-building approachable through a scene editor and node-based workflows, while keeping traditional code available for creators who want it.

> **Status: Early foundation.** This repository currently contains the first editor shell and architecture scaffolding. It is not yet a functioning game engine or runtime.

## The vision

- **2D + 3D creation** — from pixel-art scenes to 3D environments.
- **Visual editor** — scene hierarchy, viewport, inspector, assets, and timeline.
- **Visual scripting** — connect logic with nodes, with code workflows planned too.
- **Browser + desktop** — start in the browser and add a desktop app as the editor matures.
- **Creator ecosystem** — future project sharing, publishing, and asset workflows.

## Current editor shell

The initial interface includes:
- Project workspace header and project naming dialog.
- Scene hierarchy with selectable objects.
- 3D viewport preview placeholder.
- Inspector with transform and component sections.
- Asset, console, audio, and script dock tabs.

These panels are currently UI scaffolding. Scene persistence, rendering, physics, script execution, importers, and export pipelines are future work.

## Run locally

Requirements: Node.js 20+ and npm.

```bash
npm install
npm run dev
```

Open the local address printed by Vite.

## Repository map

- `apps/editor` — React + TypeScript editor shell.
- `docs` — architecture, roadmap, and development notes.
- `integrations/inferno-ai` — reserved for the owner's existing INFERNO AI; placeholder only.
- `integrations/inferno-voice` — reserved for the owner's existing INFERNO VOICE; placeholder only.

## AI and voice integrations

The AI and voice implementations belong to the owner and are maintained separately. They are deliberately not recreated here. No third-party AI or voice API is configured. Integration will happen only when the owner supplies and approves the actual interfaces.

## Ownership

This repository is public for viewing, but the code is proprietary. All rights are reserved. No permission to copy, modify, redistribute, or commercially use the code is granted by public visibility. See [LICENSE](./LICENSE).

## Development roadmap

1. Editor foundation and design system.
2. Project creation, opening, saving, and versioned project format.
3. 2D scene workflow.
4. 3D scene workflow and asset importing.
5. Visual scripting and runtime.
6. Animation, audio, and physics tools.
7. Browser and desktop build pipelines.
8. Optional integrations with the owner's INFERNO AI and INFERNO VOICE.

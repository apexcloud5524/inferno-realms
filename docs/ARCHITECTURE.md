# INFERNO REALMS — Architecture Direction

This is the proposed architecture, not a claim that every subsystem is implemented.

## Layers
1. Editor shell: project dashboard, panels, commands, and workspace.
2. Authoring: scene graph, 2D/3D editing, inspector, assets, animation, audio, and visual scripting.
3. Runtime: scene execution, rendering, input, physics, and resource loading.
4. Build pipeline: validation, packaging, browser export, and desktop export.
5. Platform services: accounts, cloud projects, collaboration, publishing, and marketplace.

## Initial web stack
- React + TypeScript + Vite for the editor shell.
- Desktop shell to be evaluated after core workflows stabilize.
- Runtime foundation to be selected after a small technical and licensing evaluation.
- Versioned project format before long-term project persistence is implemented.

## Editor layout
- Left: scene hierarchy and project navigation.
- Center: 2D/3D viewport, game preview, and asset views.
- Right: selected-object inspector and component properties.
- Bottom: assets, console, audio, and scripting tools.
- Top: project actions, build controls, and preferences.

## Safety and trust boundaries
Treat imported projects, scripts, assets, and plugins as untrusted input. Future script execution should use isolation, resource limits, and explicit permissions for filesystem or network access.

## Integrations
INFERNO AI and INFERNO VOICE remain separate owner-controlled projects. This repository contains placeholders only until their actual interfaces are supplied.

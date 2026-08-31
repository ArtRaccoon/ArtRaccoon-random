# ArtRaccoon

Standalone ArtRaccoon prompt atelier. The project is being extracted from its original Grok Build workspace and rebuilt as an independent, offline-first application.

## Product

ArtRaccoon is a prompt construction atelier for AI-art workflows. Its core is the local prompt engine, character roster, scene/action/clothing pools, heat controls, locks, presets and history.

## Standalone goals

- No Grok runtime dependency.
- No mandatory account or backend.
- Prompt generation works offline.
- Local history and presets are first-class data.
- Android APK distribution through Capacitor.
- Web/PWA remains a secondary target.

## Repository layout

- `src/lib/prompt/` - prompt engine and pools.
- `src/components/` - atelier, constructor, roster and result UI.
- `src/store/` - persistent local application state.
- `src/data/` - character and content data.
- `public/` - bundled visual assets.
- `mobile/` - Capacitor Android wrapper.

The original source archive is retained under `workspace/grok-workspace-source.zip` as a recovery snapshot.

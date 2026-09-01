# ArtRaccoon Random

A standalone, offline-first prompt atelier. It has no Grok runtime, account, backend, or required network request. The local Prompt Engine combines roster characters (including Stefan), editable content pools, locks, heat, presets, history, and backup/import.

## Development

```bash
npm install
npm run dev
npm run check
npm test
npm run build
```

## Android / Capacitor

```bash
npm install
npx cap add android
npm run mobile:build
```

This produces `android/app/build/outputs/apk/debug/app-debug.apk` only after the Android build actually succeeds. See [the migration audit](docs/MIGRATION_AUDIT.md) for the source-recovery result and current environment blockers.

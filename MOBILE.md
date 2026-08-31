# Standalone Android plan

ArtRaccoon is being separated from the Grok Build runtime and packaged as an independent Android application.

## Goals

- No Grok dependency at runtime.
- Core prompt generation works offline.
- Local history and presets remain local-first.
- Android APK is built with Capacitor 8.
- Web/PWA remains a secondary target.

## Android setup

```bash
cd mobile
npm install
npx cap add android
cd ..
npm install
npm run mobile:build
```

The generated `mobile/android/` directory is intentionally ignored by Git because it is generated native build output. It can be regenerated from `mobile/capacitor.config.ts`.

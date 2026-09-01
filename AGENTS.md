# ArtRaccoon contributor guide

- Preserve the full local Prompt Engine: roster, content pools, locks, heat, presets and history.
- Prompt generation must remain pure, deterministic when given an RNG, and independent of UI/platform APIs.
- Do not add Grok SDKs, runtime globals, accounts, servers, or required network requests.
- Persist state through `src/store/local.ts`; imports must validate before replacing saved data.
- Keep native bridge code in `src/lib/platform/` with browser fallbacks.
- Run `npm run check`, `npm test`, and `npm run build` when dependencies are available.

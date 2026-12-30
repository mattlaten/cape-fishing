# cape-fishing
A browser-based fishing game set in Table Bay, hosted on GitHub Pages at https://mattlaten.github.io/cape-fishing/.

## Build & Test Verification

Run both build integrity and headless runtime checks:

```bash
npm test
```

Individual commands:

- **Build integrity & JS syntax** (Node.js 18+, zero dependencies):
  ```bash
  npm run build:verify
  ```
  Verifies `index.html` loader structure, base64/gzip decompression, required DOM elements, JS syntax for all inline scripts (`node:vm`), and embedded base64 textures.

- **Headless runtime smoke test** (Python 3 + `playwright` + Chromium/Chrome):
  ```bash
  npm run test:runtime
  ```
  Serves the game locally, loads it in headless Chromium with WebGL (SwiftShader), stubs weather API requests for determinism, verifies Three.js and `#game-canvas` render, clicks `#btn-start` and `#btn-menu`, and asserts zero uncaught page or console errors.

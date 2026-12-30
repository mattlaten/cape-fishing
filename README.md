# cape-fishing
A browser-based fishing game set in Table Bay, hosted on GitHub Pages at https://mattlaten.github.io/cape-fishing/.

## Project Structure

- `src/index.template.html` — HTML layout and HUD/modal markup
- `src/styles.css` — Game UI styles
- `src/helpers.js` — Reusable pure helpers (versioned `localStorage` migration, `escapeHtml`, adaptive DPR controller, recursive Three.js disposal)
- `src/game.js` — Core 3D game logic
- `src/vendor/three.min.js` — Bundled Three.js library
- `assets/textures/` — Extracted WebP textures (browser-cacheable static files)
- `index.html`, `assets/css/`, `assets/js/`, `assets/vendor/` — Built output served directly by GitHub Pages

## Build & Test Verification

Run the full build + verification suite (requires **Node.js 20.11+** for build/unit/integrity checks and **Python 3 + `playwright`** for the headless runtime test):

```bash
npm test
```

Individual commands:

- **Build** (`src/` → `index.html` + `assets/`):
  ```bash
  npm run build
  ```

- **Build integrity & JS syntax** (Node.js 20.11+, zero dependencies):
  ```bash
  npm run build:verify
  ```
  Verifies `index.html`, required DOM elements, linked stylesheets, JS syntax for all scripts (`node:vm`), and all referenced textures in `assets/textures/`.

- **Unit tests** (Node.js built-in `node:test`, zero dependencies):
  ```bash
  npm run test:unit
  ```
  Tests save schema migration/fallback, `escapeHtml`, adaptive DPR quality controller, and recursive Three.js disposal.

- **Headless runtime smoke test** (Python 3 + `playwright` + Chromium/Chrome):
  ```bash
  npm run test:runtime
  ```
  Serves the repo locally, runs headless Chromium with WebGL (SwiftShader), stubs weather API requests for determinism, verifies Three.js and `#game-canvas` render, clicks `#btn-start` and asserts `#hud-menu` opens via `#btn-menu`, and asserts zero uncaught page errors, console errors, or failed local HTTP requests.

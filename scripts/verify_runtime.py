#!/usr/bin/env python3
"""Headless runtime smoke test for Cape Fishing (index.html)."""

from __future__ import annotations

import functools
import http.server
import os
import shutil
import sys
import threading
from pathlib import Path

from playwright.sync_api import sync_playwright

REPO_ROOT = Path(__file__).resolve().parent.parent


class QuietHandler(http.server.SimpleHTTPRequestHandler):
    def log_message(self, format: str, *args) -> None:  # noqa: A002
        pass


def start_server() -> tuple[http.server.ThreadingHTTPServer, threading.Thread, str]:
    handler = functools.partial(QuietHandler, directory=str(REPO_ROOT))
    server = http.server.ThreadingHTTPServer(("127.0.0.1", 0), handler)
    port = server.server_address[1]
    thread = threading.Thread(target=server.serve_forever, daemon=True)
    thread.start()
    return server, thread, f"http://127.0.0.1:{port}/"


def find_browser_executable() -> str | None:
    for candidate in ("chromium", "chromium-browser", "google-chrome"):
        path = shutil.which(candidate)
        if path:
            return path
    return None


def main() -> int:
    print("Running headless runtime smoke test...")
    server, _thread, url = start_server()
    page_errors: list[str] = []
    console_errors: list[str] = []

    try:
        with sync_playwright() as p:
            launch_args = [
                "--no-sandbox",
                "--disable-dev-shm-usage",
                "--use-gl=angle",
                "--use-angle=swiftshader",
                "--enable-unsafe-swiftshader",
                "--ignore-gpu-blocklist",
            ]
            launch_kwargs: dict = {"headless": True, "args": launch_args}
            exe = os.environ.get("CHROME_PATH") or find_browser_executable()
            if exe:
                try:
                    browser = p.chromium.launch(**launch_kwargs)
                except Exception:
                    browser = p.chromium.launch(executable_path=exe, **launch_kwargs)
            else:
                browser = p.chromium.launch(**launch_kwargs)

            context = browser.new_context(viewport={"width": 1280, "height": 720})
            page = context.new_page()

            # Keep test deterministic and offline-safe
            page.route(
                "**/*open-meteo.com/**",
                lambda route: route.fulfill(
                    status=200,
                    content_type="application/json",
                    body=(
                        '{"current":{"temperature_2m":19,"relative_humidity_2m":68,'
                        '"precipitation":0,"cloud_cover":25,"wind_speed_10m":14,'
                        '"wind_direction_10m":180,"weather_code":1}}'
                    ),
                ),
            )

            page.on("pageerror", lambda err: page_errors.append(str(err)))
            page.on(
                "console",
                lambda msg: console_errors.append(msg.text) if msg.type == "error" else None,
            )
            page.on(
                "response",
                lambda resp: console_errors.append(f"HTTP {resp.status}: {resp.url}")
                if resp.url.startswith(url) and resp.status >= 400
                else None,
            )

            page.goto(url, wait_until="domcontentloaded", timeout=30000)

            # Wait for game scripts and textures to initialize
            page.wait_for_selector("#game-canvas", state="attached", timeout=20000)
            page.wait_for_selector("#btn-start", state="visible", timeout=20000)
            print("  OK: game loaded and rendered start screen")

            has_three = page.evaluate("() => Boolean(window.THREE && window.THREE.WebGLRenderer)")
            assert has_three, "window.THREE.WebGLRenderer is not available"
            print("  OK: Three.js loaded")

            canvas_box = page.locator("#game-canvas").bounding_box()
            assert canvas_box and canvas_box["width"] > 0 and canvas_box["height"] > 0, (
                f"Invalid #game-canvas dimensions: {canvas_box}"
            )
            print(f"  OK: #game-canvas rendered ({int(canvas_box['width'])}x{int(canvas_box['height'])})")

            # Start the game
            page.click("#btn-start")
            try:
                page.wait_for_function(
                    """() => {
                        const el = document.getElementById('start-screen');
                        return !el || el.classList.contains('hidden');
                    }""",
                    timeout=10000,
                )
            except Exception as exc:
                details = []
                if page_errors:
                    details.append(f"page_errors={page_errors}")
                if console_errors:
                    details.append(f"console_errors={console_errors}")
                extra = f" ({'; '.join(details)})" if details else ""
                raise AssertionError(
                    f"#start-screen did not gain .hidden after clicking #btn-start{extra}"
                ) from exc
            page.wait_for_timeout(1000)
            print("  OK: clicking #btn-start launched the game loop")

            # Verify HUD menu actually opens when toggled
            assert page.locator("#btn-menu").is_visible(), "#btn-menu is not visible after starting"
            page.click("#btn-menu")
            page.wait_for_function(
                """() => {
                    const menu = document.getElementById('hud-menu');
                    if (!menu) return false;
                    const cs = getComputedStyle(menu);
                    return menu.classList.contains('open') || (cs.display !== 'none' && cs.visibility !== 'hidden' && parseFloat(cs.opacity) > 0);
                }""",
                timeout=5000,
            )
            print("  OK: #btn-menu opened #hud-menu")

            # Verify graphics controls respond cleanly
            assert page.locator("#gfx-presets .menu-preset-btn[data-gfx='high'].active").is_visible(), (
                "Expected High graphics preset to be active by default"
            )
            page.click("#gfx-presets .menu-preset-btn[data-gfx='low']")
            page.wait_for_selector("#gfx-presets .menu-preset-btn[data-gfx='low'].active", timeout=3000)
            page.click("#btn-gfx-shadows")
            page.click("#btn-gfx-bloom")
            page.click("#gfx-presets .menu-preset-btn[data-gfx='high']")
            page.wait_for_selector("#gfx-presets .menu-preset-btn[data-gfx='high'].active", timeout=3000)
            print("  OK: graphics presets and Shadows/Bloom toggles updated cleanly")

            browser.close()
    finally:
        server.shutdown()
        server.server_close()

    if page_errors:
        print("FAILED: Uncaught page errors detected:", file=sys.stderr)
        for err in page_errors:
            print(f"  - {err}", file=sys.stderr)
        return 1

    if console_errors:
        print("FAILED: Console errors detected:", file=sys.stderr)
        for err in console_errors:
            print(f"  - {err}", file=sys.stderr)
        return 1

    print("Runtime smoke test passed with 0 errors.")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())

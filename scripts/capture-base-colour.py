"""Render base/lit pairs or check tile shadows. Offline only, requires playwright."""
import argparse
import base64
import json
import http.server
import shutil
import threading
from pathlib import Path
import re
import subprocess
from urllib.parse import urlsplit

from playwright.sync_api import sync_playwright

HERE = Path(__file__).resolve().parent
ROOT = HERE.parent
SRC = ROOT / "src"
CAMERAS = json.loads((HERE / "base-colour-cameras.json").read_text())


def bundle(tile_test=False):
    # Use the site's real lighting, textures and geometry. Swap only startup.
    source, entry, _ = (SRC / "catalog.js").read_text().partition("async function start()")
    if not entry:
        raise RuntimeError("Viewer startup changed. Check QA entry point.")
    code = source.replace("\ninject()\n", "\n") + "\n" + (HERE / "base-colour-pass.mjs").read_text()
    if tile_test:
        code += "\n" + (HERE / "tile-shadow-pass.mjs").read_text()
    return subprocess.check_output(
        [ROOT / "node_modules/.bin/esbuild", "--bundle", "--loader=js", "--target=es2022", "--minify"],
        input=code.encode(), cwd=SRC,
    )


def capture(args):
    js = bundle("shade" in (args.mode or ()))
    html = re.sub(r'<link[^>]*>|<img[^>]*>', '', (SRC / "catalog.html").read_text())

    # Stream the large GLB directly over loopback. Sending it through
    # Playwright's JSON transport would require several full-size copies.
    class Handler(http.server.BaseHTTPRequestHandler):
        def do_GET(self):
            path = urlsplit(self.path).path
            if path in ("/", "/catalog.js"):
                blob = html.encode() if path == "/" else js
                self.send_response(200)
                self.send_header("Content-Type", "text/html" if path == "/" else "text/javascript")
                self.send_header("Content-Length", str(len(blob)))
                self.end_headers()
                self.wfile.write(blob)
                return
            file = (ROOT / path.lstrip("/")).resolve()
            if not file.is_relative_to(ROOT / "assets") or not file.is_file():
                self.send_error(404)
                return
            with file.open("rb") as data:
                self.send_response(200)
                self.send_header("Content-Length", str(file.stat().st_size))
                self.end_headers()
                shutil.copyfileobj(data, self.wfile)

        def log_message(self, fmt, *args):
            pass

    with http.server.ThreadingHTTPServer(("127.0.0.1", 0), Handler) as server, sync_playwright() as pw:
        threading.Thread(target=server.serve_forever, daemon=True).start()
        browser = pw.chromium.launch(executable_path=args.chromium, args=[
            "--use-gl=angle", "--use-angle=gl-egl", "--ignore-gpu-blocklist", "--enable-webgl",
            "--ozone-platform=headless", "--disable-gpu-shader-disk-cache",
        ])
        for mode in args.mode or ("base", "lit"):
            dest = args.directory / mode
            dest.mkdir(parents=True, exist_ok=True)
            page = browser.new_page(viewport={"width": 1890, "height": 1650}, reduced_motion="reduce")
            errors = []
            page.on("pageerror", lambda exc: errors.append(str(exc)))
            page.on("console", lambda msg: errors.append(msg.text) if "Shader Error" in msg.text else None)
            page.goto(f"http://127.0.0.1:{server.server_port}/?{mode}", wait_until="domcontentloaded")
            if not page.evaluate("window.loaded"):
                raise RuntimeError(errors or "Capture entry did not start")
            if mode == "shade":
                results = page.evaluate("window.checkCast()")
                if errors:
                    raise RuntimeError(errors)
                report = json.dumps(results, indent=2)
                (dest / "comparison.json").write_text(report + "\n")
                print(report, flush=True)
                page.close()
                continue
            for key in args.view or CAMERAS:
                for side, azimuth in (("west", -75), ("east", 105)):
                    data = page.evaluate("args => window.capture(args)", dict(view=CAMERAS[key], bearing=azimuth))
                    if errors:
                        raise RuntimeError(errors)
                    path = dest / f"{key}{side}-model.png"
                    path.write_bytes(base64.b64decode(data, validate=True))
                    print(path, flush=True)
            page.close()
        browser.close()
        server.shutdown()


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("directory", type=Path)
    parser.add_argument("--chromium", help="system Chromium executable")
    parser.add_argument("--mode", choices=("base", "lit", "shade"), action="append")
    parser.add_argument("--view", choices=CAMERAS, action="append")
    capture(parser.parse_args())

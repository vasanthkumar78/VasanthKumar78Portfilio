"""
Vasanth Kumar G — Portfolio backend (pure Python, zero dependencies).

Run:    python app.py
Open:   http://localhost:8000

Serves the static site (HTML/CSS/JS) and accepts contact-form messages
at POST /api/contact, saving them to messages.json next to this file.
Deploy anywhere Python runs, or host the static files alone on
GitHub Pages / Netlify / Vercel (the form then falls back to email).
"""

import json
import mimetypes
import os
from datetime import datetime, timezone
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path

ROOT = Path(__file__).resolve().parent
MESSAGES = ROOT / "messages.json"
PORT = int(os.environ.get("PORT", "8000"))


class PortfolioHandler(BaseHTTPRequestHandler):
    def do_GET(self):  # noqa: N802 (http.server API)
        path = self.path.split("?", 1)[0]
        if path == "/":
            path = "/index.html"
        file_path = (ROOT / path.lstrip("/")).resolve()
        if ROOT not in file_path.parents and file_path != ROOT:
            return self._send(403, b"Forbidden")
        if not file_path.is_file():
            return self._send(404, b"Not found")
        content_type = mimetypes.guess_type(file_path.name)[0] or "application/octet-stream"
        self._send(200, file_path.read_bytes(), content_type)

    def do_POST(self):  # noqa: N802
        if self.path != "/api/contact":
            return self._send(404, b"Not found")
        try:
            length = int(self.headers.get("Content-Length", 0))
            data = json.loads(self.rfile.read(length) or b"{}")
            name = str(data.get("name", "")).strip()
            email = str(data.get("email", "")).strip()
            message = str(data.get("message", "")).strip()
            if not (name and "@" in email and message):
                return self._json(400, {"ok": False, "error": "Name, a valid email and a message are required."})

            messages = []
            if MESSAGES.exists():
                messages = json.loads(MESSAGES.read_text(encoding="utf-8"))
            messages.append({
                "name": name,
                "email": email,
                "message": message,
                "received_at": datetime.now(timezone.utc).isoformat(),
            })
            MESSAGES.write_text(json.dumps(messages, indent=2), encoding="utf-8")
            return self._json(200, {"ok": True})
        except (ValueError, json.JSONDecodeError):
            return self._json(400, {"ok": False, "error": "Invalid request."})

    def _send(self, status, body, content_type="text/plain"):
        self.send_response(status)
        self.send_header("Content-Type", content_type)
        self.send_header("Content-Length", str(len(body)))
        self.end_headers()
        self.wfile.write(body)

    def _json(self, status, payload):
        self._send(status, json.dumps(payload).encode(), "application/json")

    def log_message(self, fmt, *args):  # keep the console clean
        print(f"{self.address_string()} - {fmt % args}")


if __name__ == "__main__":
    server = ThreadingHTTPServer(("", PORT), PortfolioHandler)
    print(f"Portfolio running at http://localhost:{PORT}  (Ctrl+C to stop)")
    try:
        server.serve_forever()
    except KeyboardInterrupt:
        print("\nStopped.")

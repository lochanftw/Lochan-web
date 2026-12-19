"""Preview the portfolio gateway and both destination sites on one origin."""

import argparse
import gzip
import posixpath
from functools import lru_cache
from http import HTTPStatus
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from io import BytesIO
from pathlib import Path
from urllib.parse import unquote, urlsplit


ROOT = Path(__file__).resolve().parent
NICHE = ROOT / "nicheone"
PROFESSIONAL = ROOT / "professional portfolio" / "dist"
MOUNTS = {
    "Home": ROOT / "Home",
    "nicheone": NICHE,
    "professional portfolio": PROFESSIONAL,
}
TEXT_TYPES = {
    ".css": "text/css", ".html": "text/html", ".js": "text/javascript",
    ".json": "application/json", ".md": "text/plain", ".svg": "image/svg+xml",
}


@lru_cache(maxsize=64)
def compressed_file(path, modified_ns, size):
    # The stat fields invalidate cached bytes on local edits.
    return gzip.compress(path.read_bytes(), compresslevel=5, mtime=0)


class PortfolioServer(ThreadingHTTPServer):
    # A second preview must not share the same port with an older build.
    allow_reuse_address = False
    request_queue_size = 128


class PortfolioHandler(SimpleHTTPRequestHandler):
    protocol_version = "HTTP/1.1"
    extensions_map = {**SimpleHTTPRequestHandler.extensions_map, **TEXT_TYPES,
                      ".webp": "image/webp", ".woff2": "font/woff2"}

    def log_request(self, code="-", size="-"):
        if isinstance(code, int) and code >= 400:
            super().log_request(code, size)

    def end_headers(self):
        self.send_header("Referrer-Policy", "no-referrer")
        self.send_header("X-Content-Type-Options", "nosniff")
        self.send_header("Permissions-Policy", "camera=(), microphone=(), geolocation=()")
        self.send_header("Content-Security-Policy",
                         "base-uri 'self'; object-src 'none'; frame-ancestors 'self'")
        self.send_header("Cache-Control", "private, no-cache")
        self.send_header("Vary", "Accept-Encoding")
        super().end_headers()

    def translate_path(self, path):
        url_path = posixpath.normpath("/" + unquote(urlsplit(path).path).lstrip("/"))
        first, _, rest = url_path.lstrip("/").partition("/")
        # Niche also uses root-relative URLs for its assets and internal pages.
        directory = MOUNTS.get(first, NICHE).resolve()
        relative_path = rest if first in MOUNTS else url_path.lstrip("/")
        if any(":" in part or "\\" in part for part in relative_path.split("/")):
            return None
        candidate = (directory / relative_path).resolve()
        return str(candidate) if candidate.is_relative_to(directory) else None

    def send_head(self):
        if urlsplit(self.path).path in ("/", "/index.html"):
            self.send_response(HTTPStatus.FOUND)
            self.send_header("Location", "/Home/")
            self.send_header("Content-Length", "0")
            self.end_headers()
            return None
        translated = self.translate_path(self.path)
        if translated is None:
            self.send_error(HTTPStatus.NOT_FOUND)
            return None
        path = Path(translated)
        if urlsplit(self.path).path.endswith("/"):
            path = path / "index.html"
        if path.suffix in TEXT_TYPES and path.is_file():
            encodings = self.headers.get("Accept-Encoding", "").lower().split(",")
            if "gzip" in (value.strip() for value in encodings):
                stat = path.stat()
                tag = f'"{stat.st_mtime_ns:x}-{stat.st_size:x}-gz"'
                if self.headers.get("If-None-Match") == tag:
                    self.send_response(HTTPStatus.NOT_MODIFIED)
                    self.send_header("ETag", tag)
                    self.end_headers()
                    return None
                data = compressed_file(path, stat.st_mtime_ns, stat.st_size)
                self.send_response(HTTPStatus.OK)
                self.send_header("Content-Type", TEXT_TYPES[path.suffix] + "; charset=utf-8")
                self.send_header("Content-Encoding", "gzip")
                self.send_header("Content-Length", str(len(data)))
                self.send_header("ETag", tag)
                self.end_headers()
                return BytesIO(data)
        return super().send_head()

    def list_directory(self, path):
        self.send_error(HTTPStatus.NOT_FOUND)
        return None


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--port", type=int, default=4176)
    args = parser.parse_args()
    if not (PROFESSIONAL / "index.html").is_file():
        parser.exit(1, "Build the professional portfolio with vite build --base ./ first.\n")
    with PortfolioServer(("127.0.0.1", args.port), PortfolioHandler) as server:
        print(f"Portfolio preview at http://127.0.0.1:{args.port}/", flush=True)
        server.serve_forever()

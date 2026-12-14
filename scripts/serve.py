"""Serve the static portfolio locally with a browser-compatible ES module MIME type."""

from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
import mimetypes


HOST = "127.0.0.1"
PORT = 8000

mimetypes.add_type("text/javascript", ".js")

if __name__ == "__main__":
    print(f"Portfolio available at http://localhost:{PORT}")
    ThreadingHTTPServer((HOST, PORT), SimpleHTTPRequestHandler).serve_forever()

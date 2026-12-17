from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path


class PreviewHandler(SimpleHTTPRequestHandler):
    def list_directory(self, path):
        self.send_error(404)

    def send_error(self, code, message=None, explain=None):
        if code != 404:
            return super().send_error(code, message, explain)

        page = (EXPORT / "404.html").read_bytes()
        self.send_response(404)
        self.send_header("Content-Type", "text/html; charset=utf-8")
        self.send_header("Content-Length", str(len(page)))
        self.end_headers()
        if self.command != "HEAD":
            self.wfile.write(page)


EXPORT = Path(__file__).resolve().with_name("out")

if __name__ == "__main__":
    if not (EXPORT / "404.html").is_file():
        raise SystemExit("Build @ocasio/marketing before starting the preview.")

    def handler(*args, **kwargs):
        return PreviewHandler(*args, directory=str(EXPORT), **kwargs)

    with ThreadingHTTPServer(("127.0.0.1", 4173), handler) as server:
        print("Ocasio preview at http://127.0.0.1:4173", flush=True)
        server.serve_forever()

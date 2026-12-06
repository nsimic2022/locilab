# A tiny web API used in several Loci Lab tasks. Standard library only.
import json, os, socket
from http.server import BaseHTTPRequestHandler, HTTPServer

GREETING = os.environ.get("GREETING", "hello")
PORT = int(os.environ.get("PORT", "8000"))

class H(BaseHTTPRequestHandler):
    def do_GET(self):
        if self.path == "/health":
            body = {"status": "ok"}
        else:
            body = {"greeting": GREETING, "host": socket.gethostname()}
        data = json.dumps(body).encode()
        self.send_response(200)
        self.send_header("Content-Type", "application/json")
        self.end_headers()
        self.wfile.write(data)

    def log_message(self, *a):
        print(self.address_string(), self.requestline, flush=True)

print(f"listening on :{PORT}", flush=True)
HTTPServer(("0.0.0.0", PORT), H).serve_forever()

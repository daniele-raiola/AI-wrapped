from datetime import datetime, timezone
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
import json
import math
from pathlib import Path
from urllib.error import HTTPError, URLError
from urllib.parse import urlencode, urlsplit
from urllib.request import Request, urlopen


HOST = "127.0.0.1"
PORT = 8000
PROJECT_DIR = Path(__file__).resolve().parent
NGRAM_ENDPOINT = "https://books.google.com/ngrams/json"
NGRAM_PARAMS = {
    "content": "AI",
    "year_start": "1980",
    "year_end": "2022",
    "corpus": "en",
    "smoothing": "3",
}
NGRAM_START_YEAR = int(NGRAM_PARAMS["year_start"])
NGRAM_END_YEAR = int(NGRAM_PARAMS["year_end"])
MAX_NGRAM_RESPONSE_BYTES = 1_000_000


def fetch_ngram_data():
    query = urlencode(NGRAM_PARAMS)
    request = Request(
        f"{NGRAM_ENDPOINT}?{query}",
        headers={
            "Accept": "application/json",
            "User-Agent": "AI-Wrapped/1.0",
        },
    )
    with urlopen(request, timeout=20) as response:
        body = response.read(MAX_NGRAM_RESPONSE_BYTES + 1)
    if len(body) > MAX_NGRAM_RESPONSE_BYTES:
        raise ValueError("Google Books Ngram response is unexpectedly large.")

    series = json.loads(body)
    expected_length = NGRAM_END_YEAR - NGRAM_START_YEAR + 1
    if (
        not isinstance(series, list)
        or not series
        or not isinstance(series[0], dict)
        or series[0].get("ngram") != NGRAM_PARAMS["content"]
    ):
        raise ValueError("Google Books Ngram response has an unexpected format.")
    values = series[0].get("timeseries")
    if (
        not isinstance(values, list)
        or len(values) != expected_length
        or any(
            isinstance(value, bool)
            or not isinstance(value, (int, float))
            or not math.isfinite(value)
            or value < 0
            or value > 1
            for value in values
        )
    ):
        raise ValueError("Google Books Ngram series is incomplete or invalid.")

    return {
        "fetchedAt": datetime.now(timezone.utc).isoformat(),
        "series": series,
    }


class AppHandler(SimpleHTTPRequestHandler):
    def do_GET(self):
        path = urlsplit(self.path).path
        if path == "/ngram-data.json":
            self.proxy_ngram()
        elif path.startswith("/api/"):
            self.send_error(404, "Endpoint API non trovato.")
        else:
            super().do_GET()

    def proxy_ngram(self):
        try:
            body = json.dumps(fetch_ngram_data()).encode("utf-8")
        except HTTPError as error:
            self.send_error(
                502,
                f"Google Books Ngram ha risposto con HTTP {error.code}.",
            )
            return
        except (TimeoutError, URLError, ValueError) as error:
            self.send_error(
                502,
                f"Google Books Ngram non è raggiungibile: {error}.",
            )
            return

        self.send_response(200)
        self.send_header("Content-Type", "application/json; charset=utf-8")
        self.send_header("Cache-Control", "public, max-age=3600")
        self.send_header("Content-Length", str(len(body)))
        self.end_headers()
        self.wfile.write(body)


if __name__ == "__main__":
    handler = partial(AppHandler, directory=str(PROJECT_DIR))
    server = ThreadingHTTPServer((HOST, PORT), handler)
    print(f"AI Wrapped disponibile su http://{HOST}:{PORT}")
    server.serve_forever()

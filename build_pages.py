import argparse
import json
import shutil
import sys
from pathlib import Path
from urllib.error import HTTPError, URLError

from server import fetch_ngram_data


PROJECT_DIR = Path(__file__).resolve().parent
SITE_FILES = ("index.html", "app.js", "styles.css")


def main():
    parser = argparse.ArgumentParser(description="Build the static GitHub Pages site.")
    parser.add_argument(
        "output",
        nargs="?",
        type=Path,
        default=PROJECT_DIR / "dist",
        help="directory to write the static site into (default: dist)",
    )
    output = parser.parse_args().output.resolve()
    output.mkdir(parents=True, exist_ok=True)

    for filename in SITE_FILES:
        shutil.copy2(PROJECT_DIR / filename, output / filename)

    try:
        ngram_data = fetch_ngram_data()
    except HTTPError as error:
        print(
            f"Warning: Google Books Ngram returned HTTP {error.code}; "
            "the deployed app will show this source as unavailable.",
            file=sys.stderr,
        )
        ngram_data = {"error": "upstream-unavailable"}
    except (TimeoutError, URLError, ValueError) as error:
        print(
            f"Warning: Google Books Ngram data could not be fetched ({error}); "
            "the deployed app will show this source as unavailable.",
            file=sys.stderr,
        )
        ngram_data = {"error": "upstream-unavailable"}

    (output / "ngram-data.json").write_text(
        json.dumps(ngram_data, separators=(",", ":")),
        encoding="utf-8",
    )
    print(f"Static site built in {output}")


if __name__ == "__main__":
    main()

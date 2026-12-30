# AI Wrapped

AI Wrapped v2 is an English-first, bilingual (English/Italian) web prototype exploring public traces of how people talk about artificial intelligence. Its immersive slide story uses directional transitions, animated highlights, and metric count-ups, with swipe support on touch screens and reduced-motion support that reveals every step without staging. Phones and short desktop viewports keep slide content scrollable. It is a satirical story, not a universal census: the metrics have different units and coverage, and are never added together. Its meta slide describes the project's origin as human-directed and AI-assisted; that creator-provided context is separate from the public-data metrics.

Each slide reveals its story in timed stages (or all at once when reduced motion is enabled). Click or tap the story, or press the next arrow, to reveal the next part immediately; once everything is revealed, the next arrow advances. Slide dots and horizontal swipes jump directly between slides; the left arrow returns to the previous slide. The arrow keys work on desktop. Select **Sources & method** for data details.

## Run

Python 3 runs the app and its small local proxy for Google Books Ngram. From the project folder:

```powershell
py -3 server.py
```

Open <http://localhost:8000>. No dependencies or API keys are needed. The server listens only on `127.0.0.1`; live sources require an internet connection and errors appear beside their metrics. OpenAlex requests without a key use the network's shared anonymous budget. Use the EN/IT control in the top bar to switch language; English is the default.

## Deploy to GitHub Pages

The workflow in `.github/workflows/deploy-pages.yml` builds and deploys the site when `main` or `master` changes, or when run manually. Before its first run, an owner or administrator must enable Pages in the repository settings and set **Pages → Build and deployment → Source** to **GitHub Actions**. The workflow's default `GITHUB_TOKEN` cannot enable Pages on its own; once Pages is configured, rerun the workflow or push a new commit.

The build creates a static Ngram data file because GitHub Pages cannot run the local Python proxy. Its retrieval date is shown in the app; it is refreshed on each deployment. OpenAlex and Wikimedia are still queried live in the browser. If Google Books is unavailable during a build, the rest of the site still deploys and the Ngram metric explains that it could not be loaded.

## Sources in the prototype

- **OpenAlex** — works returned by its broad `artificial intelligence` search across titles and alternate titles, abstracts, available full text, and keywords. Some matches can be keyword-based; it is not an exact-phrase search. Results are grouped by publication year. This is a count of works, not word occurrences.
- **Google Books Ngram** — relative, case-sensitive frequency of `AI` in the English corpus (`en`), from 1980 to 2022; the prototype converts it to occurrences per million words. Local runs query the source on request; GitHub Pages uses a snapshot refreshed at deployment, and the source may revise past values.
- **Wikimedia Pageviews** — daily user views of the English `Artificial intelligence` page over the 365 UTC calendar days ending on the previous UTC date. This measures page attention, not mentions; the API response is checked for a complete daily series.

Institutional sources (European Parliament and GovInfo/US Congress) and GDELT news coverage are shown as future connectors. This prototype has not identified one complete, queryable public corpus spanning video, podcasts, and lyrics, so it avoids presenting an unverifiable pop-culture total.

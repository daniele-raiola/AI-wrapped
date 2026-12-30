const slides = Array.from(document.querySelectorAll("[data-slide]"));
const dotsContainer = document.querySelector("#slide-dots");
const progressFill = document.querySelector("#progress-fill");
const previousButton = document.querySelector("#previous-button");
const nextButton = document.querySelector("#next-button");
const sourcesDialog = document.querySelector("#sources-dialog");
const languageButtons = {
  en: document.querySelector("#language-en"),
  it: document.querySelector("#language-it")
};

const copy = {
  en: {
    home: "AI Wrapped, home",
    language: "Language",
    "live-data": "V2 · PUBLIC <span>DATA</span>",
    "sources-button": "Sources &amp; method <span aria-hidden=\"true\">↗</span>",
    progress: "Wrapped progress",
    story: "AI Wrapped story",
    "intro-eyebrow": "THREE SOURCES. THREE DIFFERENT COUNTERS. NO UNIVERSAL LEADERBOARD.",
    "intro-title": "Your Wrapped?<br><em>No. Ours.</em>",
    "intro-lede": "For once, you’re not the main character. Humanity is — and it really wants to talk about AI.",
    "start-button": "Show me what we said <span aria-hidden=\"true\">→</span>",
    "intro-microcopy": "Public data. Incompatible counters. No universal leaderboard.",
    "intro-sticker": "PLOT TWIST:<br>WE’RE<br>THE CASE STUDY",
    "research-kicker": "01 / THE RESEARCH PAPERS",
    "research-pretitle": "Apparently, “publish” was the group activity.",
    "research-title": "In <span data-year></span>, AI was already <em>in the papers.</em>",
    "research-copy": "Works returned by OpenAlex’s broad “artificial intelligence” search across titles (including alternate titles), abstracts, available full text, and keywords. Some matches can come from keywords; this is not an exact-phrase search or a count of “AI” mentions.",
    "research-source": "Search method: OpenAlex <span aria-hidden=\"true\">↗</span>",
    "papers-label": "INDEXED WORKS ·",
    "papers-caption": "Research works. Not word mentions.",
    "loading-openalex": "Asking the public catalogue nicely…",
    "research-footnote": "The catalogue grows and the search includes text and keywords: this count can change and is not a census of every publication.",
    "books-kicker": "02 / THE BOOKS WE PRINTED",
    "books-pretitle": "The acronym got its own paperback era.",
    "books-title": "In books, “AI” found <em>its voice. Repeatedly.</em>",
    "books-copy": "Google Books Ngram measures the share of “AI” in its English corpus (<code>en</code>): a normalized frequency, not the number of books or every time someone said it. GitHub Pages snapshots the series when the site is published; it ends in 2022 and Google may revise past values.",
    "books-source": "Source &amp; method: Google Books Ngram <span aria-hidden=\"true\">↗</span>",
    "books-chart-label": "“AI” IN ENGLISH-LANGUAGE BOOKS",
    "per-million": "occurrences per million words",
    "books-chart-alt": "Frequency of AI in English-language books",
    "loading-ngram": "Reading the public time series…",
    "books-footnote": "Ngram reports relative frequencies in its digitized corpus. “AI” is case-sensitive; abbreviations and unrelated uses can affect the result.",
    "wiki-kicker": "03 / THE ENCYCLOPEDIA WE OPENED",
    "wiki-stamp": "CLICK<br>CLICK<br>CLICK",
    "wiki-label": "LAST 365 DAYS · WIKIPEDIA EN",
    "wiki-caption": "views of the “Artificial intelligence” page",
    "loading-wiki": "Counting public visits…",
    "wiki-pretitle": "A search is curiosity. Not a mention. Not even close.",
    "wiki-title": "We didn’t just talk about it. <em>We opened the tab.</em>",
    "wiki-copy": "This counts visits to Wikipedia’s English page. It does not count how often “AI” appears in text: an attention thermometer, not a word counter.",
    "wiki-source": "Source: Wikimedia Pageviews API <span aria-hidden=\"true\">↗</span>",
    "wiki-chart-alt": "Monthly Wikipedia page views",
    "wiki-footnote": "Daily user views across platforms. The 365-day period ends on the previous UTC date; bot and crawler traffic is excluded by the API’s user-agent filter. The chart may include partial months.",
    "next-kicker": "04 / THE PLAYLIST ISN’T COMPLETE",
    "next-pretitle": "The question is global. The datasets, regrettably, have borders.",
    "next-title": "What’s missing <em>is part of the story.</em>",
    "institutions-category": "INSTITUTIONS",
    "institutions-title": "The words in power",
    "institutions-copy": "Parliamentary records and government documents: public sources to index, separating debates, laws, and transcripts.",
    "institutions-status": "CONNECTORS TO BUILD",
    "news-category": "NEWS",
    "news-title": "The news cycle",
    "news-copy": "GDELT explores global news coverage; indexed volume is not the same thing as every article published.",
    "news-status": "SOURCE TO VALIDATE",
    "culture-category": "POP CULTURE",
    "culture-title": "The world’s catchphrase",
    "culture-copy": "We have not identified one complete, queryable public corpus spanning video, podcasts, and lyrics. A grand total here would be fiction with a nice font.",
    "culture-status": "NO VERIFIED GLOBAL TOTAL",
    "integrity-note": "Three honest measures beat one impossible number. Even if the impossible one fits better on a slide.",
    "origin-kicker": "05 / THE MOST META DATA POINT",
    "origin-pretitle": "A human set the brief. An AI helped build the story.",
    "origin-title": "The project’s stated origin is <em>human-directed, AI-assisted.</em>",
    "origin-copy": "The project describes a human setting the brief and reviewing the result, with AI assistance for drafts and implementation. This is project context, not a fact established by the public metrics.",
    "origin-loop": "Human prompt, AI response, human review",
    "human-label": "HUMAN",
    "human-prompt": "Prompts &amp; direction",
    "ai-label": "AI",
    "ai-response": "Drafts &amp; implementation",
    "human-review": "Review &amp; fact-checking",
    "origin-note": "A collaboration, not an autobiography. And absolutely not proof that the AI asked for this.",
    "final-kicker": "HUMANITY’S VERDICT",
    "final-label": "NOT A WRAPPED ABOUT A TECHNOLOGY.",
    "final-title": "A Wrapped about <em>how much we love talking about it.</em>",
    "final-copy": "Papers count works. Books count relative frequency. Wikipedia counts visits. No single measure captures every way people talk about AI — but we’ve left traces everywhere we looked.",
    "final-papers": "indexed works",
    "final-books": "occurrences per million",
    "final-views": "page views",
    "replay-button": "Run it back <span aria-hidden=\"true\">↺</span>",
    "final-microcopy": "AI Wrapped — a prototype for transparency, not omniscience.",
    navigation: "Wrapped navigation",
    previous: "Previous slide",
    next: "Next slide",
    "keyboard-hint": "CLICK / TAP OR → TO REVEAL · → AGAIN TO CONTINUE",
    "reveal-next": "Reveal next part",
    "dialog-kicker": "THE FINE PRINT",
    "dialog-title": "Sources &amp; <em>method.</em>",
    "dialog-intro": "Every source measures something different. This prototype doesn’t add incompatible units or pass a sample off as all of humanity.",
    "source-openalex-note": "Works matching OpenAlex’s broad “artificial intelligence” search, grouped by publication year. Searchable fields include keywords as well as text.",
    "source-ngram-note": "Relative frequency of the case-sensitive string “AI” in the English corpus, 1980–2022, normalized per million words.",
    "source-wiki-note": "Visits to the English “Artificial intelligence” page over the 365 UTC calendar days ending on the previous UTC date. Page attention, not text mentions.",
    "source-eu": "European Parliament",
    "source-eu-note": "Open data API for documents and debates. Connector identified; text counts are not included in this prototype.",
    "source-gov-note": "US government APIs and collections. A defined corpus and API key are needed for a connector.",
    "source-gdelt-note": "Global news coverage index. Counts depend on coverage and indexing rules.",
    "dialog-footnote": "Live data may be unavailable if a source limits requests or changes its API. Errors appear beside the metric; no made-up numbers will fill in.",
    close: "Close",
    "go-to-slide": "Go to slide {number}",
    "papers-loaded": "Updated from source · publication year {year}",
    "ngram-takeaway": "From 1980 to 2022, frequency changed by {change}% in the corpus.",
    "ngram-status": "Source data fetched {date} · historical series · smoothing 3",
    "ngram-unavailable-at-build": "Google Books Ngram could not be fetched when this site was built. Redeploy to retry.",
    "ngram-invalid-timestamp": "Google Books Ngram data has an invalid retrieval date.",
    "wiki-period": "{start} – {end}",
    "wiki-views": "{month}: {count} views",
    "wiki-chart-label-full": "Monthly Wikipedia page views. {months}",
    "source-error": "{source} unavailable: {error}",
    "network-error": "Could not reach the source. Check the connection and try again later.",
    "source-openalex": "OpenAlex",
    "source-ngram": "Google Books Ngram",
    "source-wiki": "Wikimedia",
    "http-error": "Source returned HTTP {status}.",
    "unknown-error": "Unknown error.",
    "openalex-invalid-response": "OpenAlex response did not include yearly counts.",
    "openalex-invalid-count": "OpenAlex returned an invalid yearly count.",
    "openalex-missing-year": "OpenAlex has no count for {year} yet.",
    "ngram-invalid-series": "Google Books Ngram series is incomplete or has an unexpected format.",
    "ngram-nonnumeric": "Google Books Ngram series contains non-numeric values.",
    "ngram-invalid-value": "Google Books Ngram series contains a value outside the valid frequency range.",
    "ngram-invalid-change": "Google Books Ngram series cannot be used to calculate a change.",
    "wiki-no-views": "Wikimedia returned no page views for the requested period.",
    "wiki-invalid-count": "Wikimedia response contains an invalid or unsafe view count.",
    "wiki-invalid-date": "Wikimedia response contains an invalid, duplicate, or out-of-range date.",
    "wiki-incomplete-period": "Wikimedia did not return one valid entry for every requested day."
  },
  it: {
    home: "AI Wrapped, inizio",
    language: "Lingua",
    "live-data": "V2 · DATI <span>PUBBLICI</span>",
    "sources-button": "Fonti &amp; metodo <span aria-hidden=\"true\">↗</span>",
    progress: "Avanzamento del Wrapped",
    story: "Storia di AI Wrapped",
    "intro-eyebrow": "TRE FONTI. TRE CONTATORI DIVERSI. NESSUNA CLASSIFICA UNIVERSALE.",
    "intro-title": "Il tuo Wrapped?<br><em>No. Il nostro.</em>",
    "intro-lede": "Per una volta non sei tu il protagonista. Lo è l’umanità — che a quanto pare ha parecchio da dire sull’AI.",
    "start-button": "Vediamo cosa abbiamo detto <span aria-hidden=\"true\">→</span>",
    "intro-microcopy": "Dati pubblici. Contatori incompatibili. Nessuna classifica universale.",
    "intro-sticker": "COLPO DI SCENA:<br>IL CASO<br>STUDIO SIAMO NOI",
    "research-kicker": "01 / GLI ARTICOLI SCIENTIFICI",
    "research-pretitle": "A quanto pare, pubblicare era l’attività di gruppo.",
    "research-title": "Nel <span data-year></span>, l’AI era già <em>nei paper.</em>",
    "research-copy": "Opere restituite dalla ricerca ampia di OpenAlex per «artificial intelligence» tra titoli (anche alternativi), abstract, testo integrale disponibile e parole chiave. Alcuni risultati possono dipendere dalle parole chiave: non è una ricerca della frase esatta né un conteggio delle menzioni di «AI».",
    "research-source": "Metodo di ricerca: OpenAlex <span aria-hidden=\"true\">↗</span>",
    "papers-label": "OPERE INDICIZZATE ·",
    "papers-caption": "Lavori scientifici, non menzioni della parola.",
    "loading-openalex": "Interrogo con garbo il catalogo pubblico…",
    "research-footnote": "Il catalogo cresce e la ricerca include testi e parole chiave: il conteggio può cambiare e non è un censimento di tutte le pubblicazioni.",
    "books-kicker": "02 / I LIBRI CHE ABBIAMO STAMPATO",
    "books-pretitle": "La sigla ha avuto la sua stagione in formato tascabile.",
    "books-title": "Nei libri, «AI» ha trovato <em>voce. E non smette.</em>",
    "books-copy": "Google Books Ngram misura la quota di «AI» nel corpus inglese (<code>en</code>): una frequenza normalizzata, non il numero di libri né tutte le volte che qualcuno l’ha detta. GitHub Pages acquisisce la serie storica a ogni pubblicazione; termina nel 2022 e Google può aggiornare i valori passati.",
    "books-source": "Fonte e metodo: Google Books Ngram <span aria-hidden=\"true\">↗</span>",
    "books-chart-label": "«AI» NEI LIBRI IN INGLESE",
    "per-million": "occorrenze per milione di parole",
    "books-chart-alt": "Frequenza di AI nei libri in inglese",
    "loading-ngram": "Leggo la serie storica pubblica…",
    "books-footnote": "Ngram riporta frequenze relative al corpus digitalizzato. «AI» distingue maiuscole e minuscole: abbreviazioni e usi omografi possono influire sul dato.",
    "wiki-kicker": "03 / L’ENCICLOPEDIA CHE ABBIAMO APERTO",
    "wiki-stamp": "CLIC<br>CLIC<br>CLIC",
    "wiki-label": "ULTIMI 365 GIORNI · WIKIPEDIA EN",
    "wiki-caption": "visite alla pagina «Artificial intelligence»",
    "loading-wiki": "Conto le visite pubbliche…",
    "wiki-pretitle": "Una ricerca è curiosità. Non una menzione. Neanche lontanamente.",
    "wiki-title": "Non ci siamo limitati a parlarne. <em>Abbiamo aperto la scheda.</em>",
    "wiki-copy": "Conta le visite alla pagina inglese di Wikipedia. Non quante volte «AI» compare nei testi: è un termometro dell’attenzione, non un contatore di parole.",
    "wiki-source": "Fonte: Wikimedia Pageviews API <span aria-hidden=\"true\">↗</span>",
    "wiki-chart-alt": "Visualizzazioni mensili della pagina Wikipedia",
    "wiki-footnote": "Visite giornaliere di utenti su tutte le piattaforme. Il periodo di 365 giorni termina alla data UTC precedente; l’API filtra bot e crawler con il tipo di agente user. Il grafico può includere mesi parziali.",
    "next-kicker": "04 / LA PLAYLIST NON È COMPLETA",
    "next-pretitle": "La domanda è globale. I dataset, purtroppo, hanno i confini.",
    "next-title": "Quello che manca <em>fa parte della storia.</em>",
    "institutions-category": "ISTITUZIONI",
    "institutions-title": "Le parole del potere",
    "institutions-copy": "Atti parlamentari e documenti governativi: fonti pubbliche da indicizzare distinguendo dibattiti, leggi e trascrizioni.",
    "institutions-status": "CONNETTORI DA SVILUPPARE",
    "news-category": "NOTIZIE",
    "news-title": "Il ciclo delle news",
    "news-copy": "GDELT esplora la copertura giornalistica globale; il volume indicizzato non equivale a tutti gli articoli pubblicati.",
    "news-status": "FONTE DA VALIDARE",
    "culture-category": "CULTURA POP",
    "culture-title": "Il ritornello del pianeta",
    "culture-copy": "Non abbiamo identificato un corpus pubblico completo e interrogabile che comprenda video, podcast e testi musicali. Un totale qui sarebbe fantasia, ma con un bel font.",
    "culture-status": "NESSUN TOTALE GLOBALE VERIFICATO",
    "integrity-note": "Tre misure oneste battono un numero impossibile. Anche se quello impossibile starebbe meglio in una slide.",
    "origin-kicker": "05 / IL DATO PIÙ META DI TUTTI",
    "origin-pretitle": "Una persona ha dato l’incarico. Un’AI ha aiutato a costruire la storia.",
    "origin-title": "L’origine dichiarata del progetto è <em>direzione umana, supporto AI.</em>",
    "origin-copy": "Il progetto racconta che una persona ha definito l’incarico e revisionato il risultato, con l’aiuto dell’AI per bozze e implementazione. È un’informazione sul progetto, non un fatto dimostrato dalle metriche pubbliche.",
    "origin-loop": "Prompt umano, risposta dell’AI, revisione umana",
    "human-label": "UMANO",
    "human-prompt": "Prompt e direzione",
    "ai-label": "AI",
    "ai-response": "Bozze e implementazione",
    "human-review": "Revisione e verifica dei fatti",
    "origin-note": "Una collaborazione, non un’autobiografia. E non è una prova che l’AI l’avesse chiesto.",
    "final-kicker": "IL VERDETTO DELL’UMANITÀ",
    "final-label": "NON È UN WRAPPED SU UNA TECNOLOGIA.",
    "final-title": "È un Wrapped su <em>quanto ci piace parlarne.</em>",
    "final-copy": "I paper contano le opere. I libri, la frequenza relativa. Wikipedia, le visite. Nessuna misura cattura ogni modo in cui le persone parlano di AI — ma abbiamo lasciato tracce ovunque abbiamo guardato.",
    "final-papers": "opere indicizzate",
    "final-books": "occorrenze per milione",
    "final-views": "visite alla pagina",
    "replay-button": "Rifacciamoci un giro <span aria-hidden=\"true\">↺</span>",
    "final-microcopy": "AI Wrapped — un prototipo di trasparenza, non di onniscienza.",
    navigation: "Navigazione Wrapped",
    previous: "Slide precedente",
    next: "Slide successiva",
    "keyboard-hint": "CLICCA / TOCCA O PREMI → PER SCOPRIRE · → DI NUOVO PER CONTINUARE",
    "reveal-next": "Mostra la parte successiva",
    "dialog-kicker": "LE NOTE A MARGINE",
    "dialog-title": "Fonti &amp; <em>metodo.</em>",
    "dialog-intro": "Ogni fonte misura qualcosa di diverso. Questo prototipo non somma unità incompatibili né spaccia un campione per tutta l’umanità.",
    "source-openalex-note": "Opere che corrispondono alla ricerca ampia «artificial intelligence» di OpenAlex, raggruppate per anno di pubblicazione. I campi ricercabili includono anche le parole chiave.",
    "source-ngram-note": "Frequenza relativa e case-sensitive della stringa «AI» nel corpus inglese, 1980–2022, normalizzata per milione di parole.",
    "source-wiki-note": "Visite alla pagina inglese «Artificial intelligence» nei 365 giorni di calendario UTC che terminano alla data UTC precedente. Attenzione alla pagina, non menzioni testuali.",
    "source-eu": "Parlamento europeo",
    "source-eu-note": "API open data per documenti e dibattiti. Connettore identificato; conteggio del testo non incluso nel prototipo.",
    "source-gov-note": "API e collezioni governative statunitensi. Per un connettore servono una chiave API e un corpus definito.",
    "source-gdelt-note": "Indice globale della copertura giornalistica. I conteggi dipendono dalla copertura e dalle regole di indicizzazione.",
    "dialog-footnote": "I dati live possono mancare se una fonte limita le richieste o cambia API. Gli errori appaiono accanto alla metrica: niente numeri inventati.",
    close: "Chiudi",
    "go-to-slide": "Vai alla slide {number}",
    "papers-loaded": "Aggiornato dalla fonte · anno di pubblicazione {year}",
    "ngram-takeaway": "Dal 1980 al 2022 la frequenza nel corpus è cambiata del {change}%.",
    "ngram-status": "Dati acquisiti il {date} · serie storica · smoothing 3",
    "ngram-unavailable-at-build": "Google Books Ngram non era raggiungibile durante la build. Ripubblica il sito per riprovare.",
    "ngram-invalid-timestamp": "I dati Google Books Ngram hanno una data di acquisizione non valida.",
    "wiki-period": "{start} – {end}",
    "wiki-views": "{month}: {count} visualizzazioni",
    "wiki-chart-label-full": "Visualizzazioni mensili della pagina Wikipedia. {months}",
    "source-error": "{source} non disponibile: {error}",
    "network-error": "Impossibile raggiungere la fonte. Controlla la connessione e riprova più tardi.",
    "source-openalex": "OpenAlex",
    "source-ngram": "Google Books Ngram",
    "source-wiki": "Wikimedia",
    "http-error": "La fonte ha risposto con HTTP {status}.",
    "unknown-error": "Errore sconosciuto.",
    "openalex-invalid-response": "La risposta OpenAlex non contiene conteggi annuali.",
    "openalex-invalid-count": "OpenAlex ha restituito un conteggio annuale non valido.",
    "openalex-missing-year": "OpenAlex non ha ancora un conteggio per {year}.",
    "ngram-invalid-series": "La serie Google Books Ngram è incompleta o ha un formato inatteso.",
    "ngram-nonnumeric": "La serie Google Books Ngram contiene valori non numerici.",
    "ngram-invalid-value": "La serie Google Books Ngram contiene un valore fuori dall’intervallo valido.",
    "ngram-invalid-change": "La serie Google Books Ngram non consente di calcolare la variazione.",
    "wiki-no-views": "Wikimedia non ha restituito visualizzazioni per il periodo richiesto.",
    "wiki-invalid-count": "La risposta Wikimedia contiene un conteggio non valido o non sicuro.",
    "wiki-invalid-date": "La risposta Wikimedia contiene una data non valida, duplicata o fuori intervallo.",
    "wiki-incomplete-period": "Wikimedia non ha restituito una voce valida per ogni giorno richiesto."
  }
};

let language = "en";
const metricValues = {};
let wikiMonths = [];
let wikiPeriod;

function translate(key, values = {}) {
  const template = copy[language][key];
  if (template === undefined) {
    throw new Error(`Missing ${language} translation: ${key}`);
  }
  return template.replace(/\{(\w+)\}/g, (_, name) => String(values[name] ?? ""));
}

function applyLanguage(nextLanguage) {
  language = nextLanguage;
  document.documentElement.lang = language;
  document.title = language === "en"
    ? "AI Wrapped v2 — Humanity’s group chat"
    : "AI Wrapped v2 — La chat di gruppo dell’umanità";
  document.querySelector('meta[name="description"]').content = language === "en"
    ? "AI Wrapped v2: humanity talked about AI. A lot. A satirical, source-backed story told through public data."
    : "AI Wrapped v2: l’umanità ha parlato di AI. Parecchio. Una storia satirica e documentata attraverso dati pubblici.";

  document.querySelectorAll("[data-i18n]").forEach((element) => {
    element.innerHTML = translate(element.dataset.i18n);
  });
  document.querySelectorAll("[data-i18n-aria]").forEach((element) => {
    element.setAttribute("aria-label", translate(element.dataset.i18nAria));
  });
  document.querySelectorAll("[data-dynamic-i18n]").forEach((element) => {
    const values = JSON.parse(element.dataset.dynamicParams || "{}");
    if (element.dataset.sourceKey) {
      values.source = translate(element.dataset.sourceKey);
    }
    if (element.dataset.errorKey) {
      values.error = translate(
        element.dataset.errorKey,
        JSON.parse(element.dataset.errorParams || "{}")
      );
    }
    element.textContent = translate(
      element.dataset.dynamicI18n,
      values
    );
  });
  document.querySelectorAll("[data-year]").forEach((element) => {
    element.textContent = String(completedYear);
  });
  languageButtons.en.classList.toggle("is-active", language === "en");
  languageButtons.it.classList.toggle("is-active", language === "it");
  languageButtons.en.setAttribute("aria-pressed", String(language === "en"));
  languageButtons.it.setAttribute("aria-pressed", String(language === "it"));
  dots.forEach((dot, index) => {
    dot.setAttribute("aria-label", translate("go-to-slide", { number: index + 1 }));
  });
  updateMetricFormats();
  updateRevealControls();
}

function setLocalizedText(element, key, values = {}) {
  element.dataset.dynamicI18n = key;
  element.dataset.dynamicParams = JSON.stringify(values);
  element.textContent = translate(key, values);
}

const ngramStartYear = 1980;
const ngramEndYear = 2022;
const completedYear = new Date().getUTCFullYear() - 1;
let activeSlide = 0;
let slideExitTimer;
let revealTimer;
let revealState = { slideIndex: 0, steps: [], shown: 0 };
const countAnimations = new WeakMap();

slides.forEach((slide, index) => {
  const dot = document.createElement("button");
  dot.className = "slide-dot";
  dot.type = "button";
  dot.setAttribute("aria-label", translate("go-to-slide", { number: index + 1 }));
  dot.addEventListener("click", () => showSlide(index));
  dotsContainer.append(dot);
});

const dots = Array.from(dotsContainer.querySelectorAll(".slide-dot"));
progressFill.parentElement.setAttribute("aria-valuemax", String(slides.length));

function formatNumber(value) {
  return new Intl.NumberFormat(language).format(value);
}

function formatCompact(value) {
  return new Intl.NumberFormat(language, {
    notation: "compact",
    maximumFractionDigits: 1
  }).format(value);
}

function animateMetric(element, value, formatter) {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    element.textContent = formatter(value);
    return;
  }
  const previousAnimation = countAnimations.get(element);
  if (previousAnimation) {
    cancelAnimationFrame(previousAnimation);
  }
  const startedAt = performance.now();
  const duration = 1050;
  const update = (now) => {
    const progress = Math.min(1, (now - startedAt) / duration);
    const eased = 1 - ((1 - progress) ** 4);
    const currentValue = Number.isInteger(value)
      ? Math.floor(value * eased)
      : value * eased;
    element.textContent = formatter(currentValue);
    if (progress < 1) {
      countAnimations.set(element, requestAnimationFrame(update));
    } else {
      countAnimations.delete(element);
      element.textContent = formatter(value);
    }
  };
  countAnimations.set(element, requestAnimationFrame(update));
}

function updateMetricFormats() {
  if (metricValues.papers !== undefined) {
    document.querySelector("#openalex-count").textContent = formatNumber(metricValues.papers);
    document.querySelector("#final-papers").textContent = formatCompact(metricValues.papers);
  }
  if (metricValues.books !== undefined) {
    document.querySelector("#ngram-latest").textContent =
      metricValues.books.toLocaleString(language, { maximumFractionDigits: 1 });
    document.querySelector("#final-books").textContent =
      metricValues.books.toLocaleString(language, { maximumFractionDigits: 1 });
    const changeLabel = `${metricValues.change >= 0 ? "+" : ""}${metricValues.change.toLocaleString(language, {
      maximumFractionDigits: 0
    })}`;
    setLocalizedText(document.querySelector("#ngram-takeaway"), "ngram-takeaway", {
      change: changeLabel
    });
  }
  if (metricValues.ngramFetchedAt !== undefined) {
    setLocalizedText(document.querySelector("#ngram-status"), "ngram-status", {
      date: metricValues.ngramFetchedAt.toLocaleDateString(language, {
        dateStyle: "medium",
        timeZone: "UTC"
      })
    });
  }
  if (metricValues.views !== undefined) {
    document.querySelector("#wiki-count").textContent = formatNumber(metricValues.views);
    document.querySelector("#final-views").textContent = formatCompact(metricValues.views);
  }
  if (wikiPeriod) {
    const options = { month: "short", year: "numeric", timeZone: "UTC" };
    setLocalizedText(document.querySelector("#wiki-status"), "wiki-period", {
      start: wikiPeriod.start.toLocaleDateString(language, options),
      end: wikiPeriod.end.toLocaleDateString(language, options)
    });
  }
  if (wikiMonths.length) {
    const labels = wikiMonths.map(([month, views]) => {
      const date = new Date(Date.UTC(Number(month.slice(0, 4)), Number(month.slice(4, 6)) - 1, 1));
      return translate("wiki-views", {
        month: date.toLocaleDateString(language, {
          month: "long",
          year: "numeric",
          timeZone: "UTC"
        }),
        count: formatNumber(views)
      });
    });
    document.querySelectorAll(".wiki-bar").forEach((bar, index) => {
      bar.title = labels[index];
    });
    document.querySelector("#wiki-chart").setAttribute(
      "aria-label",
      translate("wiki-chart-label-full", { months: labels.join("; ") })
    );
  }
}

async function fetchJson(url) {
  const response = await fetch(url, { headers: { Accept: "application/json" } });
  if (!response.ok) {
    throw new Error(`Source returned HTTP ${response.status}.`);
  }
  return response.json();
}

async function loadOpenAlex() {
  const endpoint = new URL("https://api.openalex.org/works");
  endpoint.searchParams.set("search", "artificial intelligence");
  endpoint.searchParams.set(
    "filter",
    `from_publication_date:2015-01-01,to_publication_date:${completedYear}-12-31`
  );
  endpoint.searchParams.set("group_by", "publication_year");

  const data = await fetchJson(endpoint);
  if (!data || !Array.isArray(data.group_by)) {
    throw new Error("OpenAlex response did not include yearly counts.");
  }
  const latestYear = data.group_by.find((entry) => entry && Number(entry.key) === completedYear);
  if (!latestYear) {
    throw new Error(`OpenAlex has no count for ${completedYear} yet.`);
  }
  if (!Number.isSafeInteger(latestYear.count) || latestYear.count < 0) {
    throw new Error("OpenAlex returned an invalid yearly count.");
  }

  metricValues.papers = latestYear.count;
  document.querySelector("#openalex-count").textContent = formatNumber(latestYear.count);
  setLocalizedText(document.querySelector("#openalex-status"), "papers-loaded", {
    year: completedYear
  });
  document.querySelector("#final-papers").textContent = formatCompact(latestYear.count);
}

function drawNgramChart(values) {
  const chart = document.querySelector("#ngram-chart");
  const width = 600;
  const height = 190;
  const padding = 8;
  const min = Math.min(...values);
  const max = Math.max(...values);
  const range = max - min || 1;
  const points = values.map((value, index) => ({
    x: padding + (index / (values.length - 1)) * (width - padding * 2),
    y: height - padding - ((value - min) / range) * (height - padding * 2)
  }));
  const linePath = points
    .map((point, index) => `${index === 0 ? "M" : "L"} ${point.x.toFixed(2)} ${point.y.toFixed(2)}`)
    .join(" ");
  const areaPath = `${linePath} L ${points.at(-1).x} ${height} L ${points[0].x} ${height} Z`;
  chart.innerHTML = `
    <defs>
      <linearGradient id="chart-fill" x1="0" x2="0" y1="0" y2="1">
        <stop offset="0%" stop-color="#57dcff" stop-opacity=".25"></stop>
        <stop offset="100%" stop-color="#57dcff" stop-opacity="0"></stop>
      </linearGradient>
    </defs>
    <path class="chart-area" d="${areaPath}"></path>
    <path class="chart-line" d="${linePath}"></path>
    <circle cx="${points.at(-1).x}" cy="${points.at(-1).y}" r="5" fill="#57dcff"></circle>`;
}

async function loadNgram() {
  const data = await fetchJson("ngram-data.json");
  if (!data || typeof data !== "object" || Array.isArray(data)) {
    throw new Error("Google Books Ngram series is incomplete or has an unexpected format.");
  }
  if (data.error === "upstream-unavailable") {
    throw new Error("Google Books Ngram could not be fetched when this site was built.");
  }
  if (typeof data.fetchedAt !== "string") {
    throw new Error("Google Books Ngram data has an invalid retrieval date.");
  }
  const fetchedAt = new Date(data.fetchedAt);
  if (!Number.isFinite(fetchedAt.getTime())) {
    throw new Error("Google Books Ngram data has an invalid retrieval date.");
  }
  const ngram = data.series?.[0];
  const values = ngram?.timeseries;
  if (ngram?.ngram !== "AI") {
    throw new Error("Google Books Ngram series is incomplete or has an unexpected format.");
  }
  if (!Array.isArray(values) || values.length !== ngramEndYear - ngramStartYear + 1) {
    throw new Error("Google Books Ngram series is incomplete or has an unexpected format.");
  }
  if (!values.every(Number.isFinite)) {
    throw new Error("Google Books Ngram series contains non-numeric values.");
  }
  if (values.some((value) => value < 0 || value > 1)) {
    throw new Error("Google Books Ngram series contains a value outside the valid frequency range.");
  }
  const first = values[0];
  const latest = values.at(-1);
  if (first <= 0) {
    throw new Error("Google Books Ngram series cannot be used to calculate a change.");
  }

  const perMillion = latest * 1_000_000;
  metricValues.books = perMillion;
  metricValues.ngramFetchedAt = fetchedAt;
  document.querySelector("#ngram-latest").textContent =
    perMillion.toLocaleString(language, { maximumFractionDigits: 1 });
  const change = ((latest / first) - 1) * 100;
  metricValues.change = change;
  const changeLabel = `${change >= 0 ? "+" : ""}${change.toLocaleString(language, {
    maximumFractionDigits: 0
  })}%`;
  setLocalizedText(document.querySelector("#ngram-takeaway"), "ngram-takeaway", {
    change: changeLabel
  });
  document.querySelector("#final-books").textContent =
    perMillion.toLocaleString(language, { maximumFractionDigits: 1 });
  drawNgramChart(values);
}

function toCompactDate(date) {
  return date.toISOString().slice(0, 10).replaceAll("-", "");
}

async function loadWikiViews() {
  const endDate = new Date();
  endDate.setUTCHours(0, 0, 0, 0);
  endDate.setUTCDate(endDate.getUTCDate() - 1);
  const startDate = new Date(endDate);
  startDate.setUTCDate(startDate.getUTCDate() - 364);
  const start = toCompactDate(startDate);
  const end = toCompactDate(endDate);
  const article = encodeURIComponent("Artificial_intelligence");
  const endpoint =
    `https://wikimedia.org/api/rest_v1/metrics/pageviews/per-article/` +
    `en.wikipedia.org/all-access/user/${article}/daily/${start}/${end}`;

  const data = await fetchJson(endpoint);
  if (!data || !Array.isArray(data.items) || data.items.length === 0) {
    throw new Error("Wikimedia returned no page views for the requested period.");
  }
  const seenDates = new Set();
  let total = 0;
  data.items.forEach((item) => {
    if (!item || typeof item !== "object") {
      throw new Error("Wikimedia response contains an invalid view count.");
    }
    if (!Number.isSafeInteger(item.views) || item.views < 0) {
      throw new Error("Wikimedia response contains an invalid view count.");
    }
    if (typeof item.timestamp !== "string" || !/^\d{10}$/.test(item.timestamp)) {
      throw new Error("Wikimedia response contains an invalid date.");
    }
    const compactDate = item.timestamp.slice(0, 8);
    const year = Number(compactDate.slice(0, 4));
    const month = Number(compactDate.slice(4, 6));
    const day = Number(compactDate.slice(6, 8));
    const itemDate = new Date(Date.UTC(year, month - 1, day));
    const timestamp = itemDate.getTime();
    if (
      item.timestamp.slice(8) !== "00"
      || toCompactDate(itemDate) !== compactDate
      || timestamp < startDate.getTime()
      || timestamp > endDate.getTime()
      || seenDates.has(compactDate)
    ) {
      throw new Error("Wikimedia response contains an invalid date.");
    }
    seenDates.add(compactDate);
    total += item.views;
    if (!Number.isSafeInteger(total)) {
      throw new Error("Wikimedia response contains an invalid view count.");
    }
  });
  if (seenDates.size !== 365) {
    throw new Error("Wikimedia did not return one valid entry for every requested day.");
  }
  const monthly = new Map();
  data.items.forEach((item) => {
    const month = item.timestamp.slice(0, 6);
    monthly.set(month, (monthly.get(month) || 0) + item.views);
  });
  const months = Array.from(monthly.entries()).sort(([left], [right]) => left.localeCompare(right));
  wikiMonths = months;
  wikiPeriod = { start: startDate, end: endDate };

  document.querySelector("#wiki-count").textContent = formatNumber(total);
  const dateOptions = { month: "short", year: "numeric", timeZone: "UTC" };
  setLocalizedText(document.querySelector("#wiki-status"), "wiki-period", {
    start: startDate.toLocaleDateString(language, dateOptions),
    end: endDate.toLocaleDateString(language, dateOptions)
  });
  metricValues.views = total;
  document.querySelector("#final-views").textContent = formatCompact(total);

  const chart = document.querySelector("#wiki-chart");
  const max = Math.max(1, ...months.map(([, views]) => views));
  chart.replaceChildren();
  months.forEach(([month, views]) => {
    const bar = document.createElement("span");
    bar.className = "wiki-bar";
    bar.style.height = `${Math.max(4, (views / max) * 100)}%`;
    const parsedMonth = new Date(
      Date.UTC(Number(month.slice(0, 4)), Number(month.slice(4, 6)) - 1, 1)
    );
    const monthLabel = parsedMonth.toLocaleDateString(language, {
      month: "long",
      year: "numeric",
      timeZone: "UTC"
    });
    bar.title = translate("wiki-views", { month: monthLabel, count: formatNumber(views) });
    chart.append(bar);
  });
  updateMetricFormats();
  const labels = document.createElement("div");
  labels.className = "wiki-bars-label";
  labels.dataset.revealStep = "2";
  if (chart.classList.contains("is-revealed")) {
    labels.classList.add("is-revealed");
  }
  const firstYear = document.createElement("span");
  firstYear.textContent = months[0][0].slice(0, 4);
  const lastYear = document.createElement("span");
  lastYear.textContent = months.at(-1)[0].slice(0, 4);
  labels.append(firstYear, lastYear);
  chart.after(labels);
}

function setMetricFailure(statusSelector, metricSelector, sourceName, error) {
  document.querySelector(metricSelector).textContent = "—";
  const errorTranslation = getErrorTranslation(error);
  const element = document.querySelector(statusSelector);
  const sourceKey = sourceName === "OpenAlex"
    ? "source-openalex"
    : sourceName === "Google Books Ngram" ? "source-ngram" : "source-wiki";
  setLocalizedText(element, "source-error", {
    source: translate(sourceKey),
    error: errorTranslation.key
      ? translate(errorTranslation.key, errorTranslation.values)
      : errorTranslation.message
  });
  element.dataset.sourceKey = sourceKey;
  if (errorTranslation.key) {
    element.dataset.errorKey = errorTranslation.key;
    element.dataset.errorParams = JSON.stringify(errorTranslation.values);
  }
  element.classList.add("is-error");
}

async function loadMetric(loader, statusSelector, metricSelector, sourceName) {
  try {
    await loader();
  } catch (error) {
    setMetricFailure(statusSelector, metricSelector, sourceName, error);
  }
}

function getErrorTranslation(error) {
  const message = error instanceof Error ? error.message : "";
  const httpStatus = message.match(/HTTP (\d+)/i);
  if (httpStatus) {
    return { key: "http-error", values: { status: httpStatus[1] } };
  }
  if (error instanceof TypeError) {
    return { key: "network-error", values: {} };
  }
  if (message.includes("OpenAlex response did not include yearly counts")) {
    return { key: "openalex-invalid-response", values: {} };
  }
  if (message.includes("OpenAlex returned an invalid yearly count")) {
    return { key: "openalex-invalid-count", values: {} };
  }
  if (message.includes("OpenAlex has no count for")) {
    return { key: "openalex-missing-year", values: { year: completedYear } };
  }
  if (message.includes("series is incomplete")) {
    return { key: "ngram-invalid-series", values: {} };
  }
  if (message.includes("could not be fetched when this site was built")) {
    return { key: "ngram-unavailable-at-build", values: {} };
  }
  if (message.includes("invalid retrieval date")) {
    return { key: "ngram-invalid-timestamp", values: {} };
  }
  if (message.includes("series contains non-numeric")) {
    return { key: "ngram-nonnumeric", values: {} };
  }
  if (message.includes("series contains a value outside the valid frequency range")) {
    return { key: "ngram-invalid-value", values: {} };
  }
  if (message.includes("cannot be used to calculate a change")) {
    return { key: "ngram-invalid-change", values: {} };
  }
  if (message.includes("returned no page views")) {
    return { key: "wiki-no-views", values: {} };
  }
  if (message.includes("invalid view count")) {
    return { key: "wiki-invalid-count", values: {} };
  }
  if (message.includes("invalid date")) {
    return { key: "wiki-invalid-date", values: {} };
  }
  if (message.includes("one valid entry for every requested day")) {
    return { key: "wiki-incomplete-period", values: {} };
  }
  return { message: error instanceof Error ? message : translate("unknown-error") };
}

function showSlide(index) {
  const nextSlide = Math.max(0, Math.min(index, slides.length - 1));
  if (slideExitTimer) {
    clearTimeout(slideExitTimer);
    slides.forEach((slide) => {
      if (slide.classList.contains("is-exiting")) {
        slide.classList.remove("is-exiting", "direction-forward", "direction-backward");
        slide.hidden = true;
      }
    });
  }
  if (nextSlide !== activeSlide) {
    const current = slides[activeSlide];
    const next = slides[nextSlide];
    const direction = nextSlide > activeSlide ? "forward" : "backward";
    current.classList.remove("is-active", "direction-forward", "direction-backward");
    current.classList.add("is-exiting", `direction-${direction}`);
    current.setAttribute("aria-hidden", "true");
    current.inert = true;
    next.hidden = false;
    next.classList.remove("direction-forward", "direction-backward");
    next.classList.add("is-active", `direction-${direction}`);
    next.setAttribute("aria-hidden", "false");
    next.inert = false;
    activeSlide = nextSlide;
    slideExitTimer = setTimeout(() => {
      current.classList.remove("is-exiting", "direction-forward", "direction-backward");
      current.hidden = true;
    }, 460);
    startSlideReveal(nextSlide);
    animateSlideMetrics(nextSlide);
  }
  dots.forEach((dot, dotIndex) => {
    dot.classList.toggle("is-active", dotIndex === activeSlide);
    if (dotIndex === activeSlide) {
      dot.setAttribute("aria-current", "step");
    } else {
      dot.removeAttribute("aria-current");
    }
  });
  previousButton.disabled = activeSlide === 0;
  progressFill.style.width = `${((activeSlide + 1) / slides.length) * 100}%`;
  progressFill.parentElement.setAttribute("aria-valuenow", String(activeSlide + 1));
  updateRevealControls();
}

function startSlideReveal(index) {
  clearTimeout(revealTimer);
  const slide = slides[index];
  const stages = Array.from(new Set(
    Array.from(slide.querySelectorAll("[data-reveal-step]"))
      .map((element) => Number(element.dataset.revealStep))
  )).sort((left, right) => left - right);
  slide.dataset.revealRunning = "true";
  slide.querySelectorAll("[data-reveal-step]").forEach((element) => {
    element.classList.remove("is-revealed");
  });
  revealState = { slideIndex: index, steps: stages, shown: 0 };

  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    slide.querySelectorAll("[data-reveal-step]").forEach((element) => {
      element.classList.add("is-revealed");
    });
    revealState.shown = stages.length;
    updateRevealControls();
    return;
  }

  revealNextStage();
}

function revealNextStage() {
  if (revealState.slideIndex !== activeSlide || revealState.shown >= revealState.steps.length) {
    updateRevealControls();
    return;
  }
  const slide = slides[activeSlide];
  const step = revealState.steps[revealState.shown];
  slide.querySelectorAll(`[data-reveal-step="${step}"]`).forEach((element) => {
    element.classList.add("is-revealed");
  });
  revealState.shown += 1;
  updateRevealControls();
  if (
    revealState.shown < revealState.steps.length
    && !window.matchMedia("(prefers-reduced-motion: reduce)").matches
  ) {
    revealTimer = setTimeout(revealNextStage, 820);
  }
}

function updateRevealControls() {
  const pending = revealState.slideIndex === activeSlide
    && revealState.shown < revealState.steps.length;
  document.querySelector("#story").dataset.revealPending = String(pending);
  nextButton.setAttribute("aria-label", translate(pending ? "reveal-next" : "next"));
  nextButton.disabled = activeSlide === slides.length - 1 && !pending;
  dots.forEach((dot, index) => {
    if (index === activeSlide && revealState.slideIndex === activeSlide) {
      const progress = revealState.steps.length
        ? (revealState.shown / revealState.steps.length) * 100
        : 100;
      dot.style.background = `linear-gradient(to right, var(--lime) ${progress}%, #ffffff45 ${progress}%)`;
    } else {
      dot.style.removeProperty("background");
    }
  });
}

function advanceStory() {
  if (revealState.slideIndex === activeSlide && revealState.shown < revealState.steps.length) {
    clearTimeout(revealTimer);
    revealNextStage();
  } else {
    showSlide(activeSlide + 1);
  }
}

function animateSlideMetrics(index) {
  const metrics = {
    1: [["#openalex-count", metricValues.papers, formatNumber]],
    2: [["#ngram-latest", metricValues.books, (value) =>
      value.toLocaleString(language, { maximumFractionDigits: 1 })]],
    3: [["#wiki-count", metricValues.views, formatNumber]],
    6: [
      ["#final-papers", metricValues.papers, formatCompact],
      ["#final-books", metricValues.books, (value) =>
        value.toLocaleString(language, { maximumFractionDigits: 1 })],
      ["#final-views", metricValues.views, formatCompact]
    ]
  };
  (metrics[index] || []).forEach(([selector, value, formatter]) => {
    if (value !== undefined) {
      animateMetric(document.querySelector(selector), value, formatter);
    }
  });
}

document.querySelector("#story").addEventListener("click", (event) => {
  if (suppressStoryClick) {
    clearTimeout(suppressStoryClickTimer);
    suppressStoryClick = false;
    return;
  }
  if (
    event.target.closest("a, button")
    || revealState.slideIndex !== activeSlide
    || revealState.shown >= revealState.steps.length
  ) {
    return;
  }
  clearTimeout(revealTimer);
  revealNextStage();
});

document.querySelector("#start-button").addEventListener("click", () => showSlide(1));
document.querySelector("#replay-button").addEventListener("click", () => showSlide(0));
document.querySelector(".wordmark").addEventListener("click", (event) => {
  event.preventDefault();
  showSlide(0);
});
previousButton.addEventListener("click", () => showSlide(activeSlide - 1));
nextButton.addEventListener("click", advanceStory);
document.querySelector("#sources-open").addEventListener("click", () => sourcesDialog.showModal());
document.querySelector("#sources-close").addEventListener("click", () => sourcesDialog.close());
languageButtons.en.addEventListener("click", () => applyLanguage("en"));
languageButtons.it.addEventListener("click", () => applyLanguage("it"));

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && sourcesDialog.open) {
    sourcesDialog.close();
    return;
  }
  if (sourcesDialog.open || event.altKey || event.ctrlKey || event.metaKey) {
    return;
  }
  if (event.key === "ArrowRight") {
    event.preventDefault();
    advanceStory();
  } else if (event.key === "ArrowLeft") {
    event.preventDefault();
    showSlide(activeSlide - 1);
  }
});

let touchStart;
let suppressStoryClick = false;
let suppressStoryClickTimer;
document.querySelector("#story").addEventListener("pointerdown", (event) => {
  if (
    event.pointerType === "touch"
    && event.target instanceof Element
    && !event.target.closest("a, button")
  ) {
    touchStart = { x: event.clientX, y: event.clientY };
  }
});
document.querySelector("#story").addEventListener("pointerup", (event) => {
  if (!touchStart || event.pointerType !== "touch") {
    return;
  }
  const deltaX = event.clientX - touchStart.x;
  const deltaY = event.clientY - touchStart.y;
  touchStart = undefined;
  if (Math.abs(deltaX) > 65 && Math.abs(deltaX) > Math.abs(deltaY) * 1.25) {
    suppressStoryClick = true;
    clearTimeout(suppressStoryClickTimer);
    suppressStoryClickTimer = setTimeout(() => {
      suppressStoryClick = false;
    }, 500);
    showSlide(activeSlide + (deltaX < 0 ? 1 : -1));
  }
});
document.querySelector("#story").addEventListener("pointercancel", () => {
  touchStart = undefined;
});

applyLanguage("en");
showSlide(0);
startSlideReveal(0);
Promise.all([
  loadMetric(loadOpenAlex, "#openalex-status", "#openalex-count", "OpenAlex"),
  loadMetric(loadNgram, "#ngram-status", "#ngram-latest", "Google Books Ngram"),
  loadMetric(loadWikiViews, "#wiki-status", "#wiki-count", "Wikimedia")
]);

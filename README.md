# Tempio del Calcio

Guida web editoriale dedicata a 10 grandi stadi europei, che unisce archivio consultabile, storia dell'architettura sportiva, dati statistici e curiosità.

- **Sito pubblicato (GitHub Pages):** https://giuse211005.github.io/stadidicalcio/
- **Repository pubblica:** https://github.com/giuse211005/stadidicalcio

## Tema, destinatari e cosa si può fare

**Tempio del Calcio** si rivolge ad appassionati di calcio, tifosi in viaggio e curiosi di architettura e storia urbana.

Chi visita il sito può:
- esplorare il catalogo dei 10 stadi europei, filtrando e cercando in tempo reale per nome, città, nazione o altri criteri disponibili;
- aprire la scheda di approfondimento di ogni stadio con un estratto caricato dinamicamente da Wikipedia;
- approfondire l'evoluzione dello spazio sportivo attraverso tre prospettive interattive (**La città**, **La struttura**, **Le persone**) con riferimenti verificati per ciascuno dei 10 impianti;
- consultare statistiche aggregate calcolate automaticamente dall'archivio e leggere 10 curiosità editoriali con collegamento alle fonti.

## Elenco delle pagine

Tutte le pagine condividono lo stesso menu di navigazione, l'identità visiva definita in `css/style.css`, il footer e la favicon (`img/favicon.png`).

1. **`index.html` — Home / Atlante:** sezione introduttiva con collegamenti rapidi (`Stadi · Storia · Curiosità`), catalogo dinamico dei 10 stadi (`#catalogo-stadi`) con filtri e ricerca, e finestra modale di approfondimento alimentata da Wikipedia.
2. **`architettura.html` — Storia e Architettura del calcio:** percorso editoriale sull'evoluzione degli stadi e sezione interattiva **«Tre prospettive — Leggere uno stadio»** con tre tab accessibili (`01 La città`, `02 La struttura`, `03 Le persone`) dedicati a tutti i 10 impianti, ciascuno con link alla fonte.
3. **`info.html` — Dati e Curiosità:** sezione **«Numeri dall'archivio»** (`#archive-statistics`) con statistiche calcolate dinamicamente dal foglio dati e 10 schede editoriali di curiosità con collegamenti alle fonti.

### Gli stadi inclusi
Anfield (Liverpool) · Camp Nou (Barcellona) · Estadio Santiago Bernabéu (Madrid) · Johan Cruijff ArenA (Amsterdam) · Old Trafford (Manchester) · Signal Iduna Park / Westfalenstadion (Dortmund) · Stadio Giuseppe Meazza / San Siro (Milano) · Stadio Luigi Ferraris (Genova) · Stadio Olimpico (Roma) · Wembley Stadium (Londra).

## Sorgente dei dati e come si aggiornano

- **Sorgente:** Google Fogli pubblico pubblicato come CSV in HTTPS:
  `https://docs.google.com/spreadsheets/d/e/2PACX-1vTZ0HO8lEDpfmdqMlings7JPRyO6T_V0eUzH0ANO2WmTvXdeRgqFTlyCAKyEE2jxkvx673qq7BbVe4A/pub?gid=0&single=true&output=csv`
- **Struttura:** 10 record e 11 colonne (`id`, `nome`, `citta`, `nazione`, `anno_costruzione`, `capienza`, `architetto`, `descrizione`, `immagine_url`, `licenza_immagine`, `wikipedia_slug`). La scheda tecnica completa e il diagramma Mermaid si trovano in [`dati/SCHEMA.md`](dati/SCHEMA.md).
- **Aggiornamento:** i dati sono curati e aggiornati da `giuse211005` (autore e manutentore del progetto) direttamente sul foglio Google. Salvando le modifiche, il CSV pubblico si aggiorna automaticamente e il sito le riflette in `index.html` e `info.html` senza modificare il codice.
- **Gestione degli stati:** sia il catalogo (`js/catalogo.js`) sia le statistiche (`js/dati.js`) gestiscono i quattro stati richiesti — **caricamento**, **dati presenti**, **nessun dato** (archivio vuoto, distinto dai filtri senza risultati) ed **errore** con pulsante **Riprova**, confinati alla propria sezione.

## API esterna usata

- **Servizio:** **API REST di Wikipedia** (chiamata via HTTPS da `js/catalogo.js`, senza chiave API né credenziali, leggibile direttamente dal browser su GitHub Pages via CORS).
- **Funzione:** quando si apre l'approfondimento di uno stadio nella finestra modale in `index.html`, il sito recupera il riepilogo della voce tramite la colonna `wikipedia_slug`.
- **Gestione errori:** in caso di errore di rete o risposta non valida (es. 404), compare un messaggio dedicato soltanto nella modale senza bloccare il resto della pagina.
- **Sicurezza e attribuzione:** i dati vengono inseriti nel DOM in modo sicuro; fonte (Wikipedia) e licenza (**CC BY-SA 4.0**) sono indicate direttamente vicino ai dati nella modale.

## Librerie da CDN

- **Papa Parse 5.4.1** (caricata via HTTPS su `index.html` e `info.html`): effettua il parsing affidabile del CSV pubblico di Google Fogli in oggetti JavaScript, gestendo correttamente virgolette, accenti ed errori senza dover scrivere un parser manuale.
- **Google Fonts** (caricato via HTTPS in `css/style.css`): fornisce i caratteri tipografici web condivisi tra tutte le pagine (`Playfair Display` per i titoli e `Inter` per i testi, licenza SIL Open Font License 1.1).

## Strumenti e modelli AI usati

- **GitHub Copilot in VS Code (modalità Agent)** — scrittura e revisione di HTML, CSS e JavaScript, creazione di `img/favicon.png`, audit tecnico in sola lettura e verifiche browser.
- **Gemini (Google)** — preparazione prompt, revisione degli screenshot, supporto alla documentazione (`resoconto-ai.md`, `README.md`) e generazione delle illustrazioni isometriche PNG (logo e immagini hero).

Il registro completo delle sessioni si trova in [`progettazione/resoconto-ai.md`](progettazione/resoconto-ai.md).

## Fonti e licenze dei contenuti di altri

- **Archivio stadi (`index.html` e `info.html`):** dati editoriali raccolti da fonti ufficiali dei club/stadi e da Wikipedia (contenuti Wikipedia con licenza **CC BY-SA 4.0**), organizzati nel foglio Google pubblico.
- **Fotografie del catalogo (`index.html`):** immagini caricate tramite URL da **Wikimedia Commons**; autore, fonte e licenza specifica di ciascuna fotografia sono indicati nella colonna `licenza_immagine` del foglio dati e mostrati sotto la relativa immagine nella scheda.
- **Estratti informativi in modale (`index.html`):** API REST di **Wikipedia**, licenza **CC BY-SA 4.0** (citata direttamente nella modale).
- **Schede curiosità (`info.html`):** sintesi originali basate sulle fonti esterne linkate in ciascuna delle 10 schede (con rimando «Fonte: ...»).
- **Caratteri web e libreria JS:** **Google Fonts** (`Playfair Display` e `Inter`, licenza **SIL Open Font License 1.1**) e **Papa Parse 5.4.1** (licenza **MIT**).
- **Logo e illustrazioni hero (`img/`):** grafica originale generata con AI appositamente per questo progetto (`img/logo.png`, da cui è stata ricavata `img/favicon.png`, `img/stadio-hero.png`, `img/stadio-architettura.png`, `img/stadio-dati.png`).
- **Fonti delle tre prospettive (`architettura.html`):** sintesi originali a scopo informativo basate sulle seguenti fonti ufficiali, editoriali ed enciclopediche (marchi e testi originali appartengono ai rispettivi titolari; contenuti tratti da Wikipedia con licenza **CC BY-SA 4.0**):
  - **Anfield:** [Liverpool FC — Getting to Anfield](https://www.liverpoolfc.com/anfield/getting-anfield), [Wikipedia (IT)](https://it.wikipedia.org/wiki/Anfield), [Wikipedia (EN)](https://en.wikipedia.org/wiki/Anfield)
  - **Camp Nou:** [FC Barcelona — Metro](https://www.fcbarcelona.com/en/news/4541386/metro), [Espai Barça — Future Spotify Camp Nou](https://espaibarca.fcbarcelona.com/en/spaces/future-spotify-camp-nou), [Wikipedia (IT)](https://it.wikipedia.org/wiki/Camp_Nou)
  - **Estadio Santiago Bernabéu:** [Real Madrid — Terreno de juego](https://bernabeu.realmadrid.com/en-US/corporate-events/terreno-de-juego), [Wikipedia (EN)](https://en.wikipedia.org/wiki/Bernab%C3%A9u_(stadium))
  - **Johan Cruijff ArenA:** [AFC Ajax — Your trip and transport](https://english.ajax.nl/fans/your-trip-and-transport), [Wikipedia (EN)](https://en.wikipedia.org/wiki/Johan_Cruyff_Arena)
  - **Old Trafford:** [Wikipedia (EN) — Old Trafford](https://en.wikipedia.org/wiki/Old_Trafford), [Wikipedia (EN) — Stretford End](https://en.wikipedia.org/wiki/Stretford_End)
  - **Signal Iduna Park (Westfalenstadion):** [BVB — Anreise](https://www.bvb.de/de/de/signal-iduna-park/stadionbesuch/anreise.html), [BVB — Expansion of the stadium](https://www.bvb.de/de/en/news/news-overview/news.html/eng/News/Overview/Higher-wider-further-the-expansion-of-the-stadium-in-pictures.html), [BVB — Südtribüne](https://www.bvb.de/de/de/signal-iduna-park/suedtribuene.html), [Wikipedia (EN)](https://en.wikipedia.org/wiki/Westfalenstadion)
  - **Stadio Giuseppe Meazza (San Siro):** [Inter.it — Stadio Giuseppe Meazza](https://www.inter.it/it/club/stadio-giuseppe-meazza), [AC Milan — San Siro](https://www.acmilan.com/it/club/le-sedi/san-siro), [San Siro Milano](https://sansiromilano.com/calcio-stadio-san-siro), [Wikipedia (IT)](https://it.wikipedia.org/wiki/Stadio_Giuseppe_Meazza)
  - **Stadio Luigi Ferraris:** [Artribune — Storia e futuro dello Stadio Luigi Ferraris](https://www.artribune.com/progettazione/architettura/2025/06/storia-futuro-stadio-luigi-ferraris-genova/), [Wikipedia (IT)](https://it.wikipedia.org/wiki/Stadio_Luigi_Ferraris)
  - **Stadio Olimpico:** [Studio Majowiecki — Copertura Stadio Olimpico](https://www.majowiecki.com/s5e79d6ff), [The Roman Empire — Come arrivare allo Stadio Olimpico](https://www.theromanempire.it/2026/09/08/come-arrivare-stadio-olimpico-roma/), [Wikipedia (IT)](https://it.wikipedia.org/wiki/Stadio_Olimpico_(Roma)), [Wikipedia (EN)](https://en.wikipedia.org/wiki/Stadio_Olimpico)
  - **Wembley Stadium:** [Wembley Stadium — Getting to Wembley](https://www.wembleystadium.com/plan-your-visit/getting-to-wembley), [Wikipedia (EN)](https://en.wikipedia.org/wiki/Wembley_Stadium)

Nessun dato personale reale di terze parti e nessuna chiave segreta sono presenti nella repository.

## Documentazione di progetto

- [`dati/SCHEMA.md`](dati/SCHEMA.md) — struttura dei dati, chiavi, relazioni, modalità di aggiornamento e diagramma Mermaid.
- [`progettazione/moodboard.pdf`](progettazione/moodboard.pdf) — moodboard e motivazione delle scelte visive (palette, tipografia, stile delle illustrazioni).
- [`progettazione/resoconto-ai.md`](progettazione/resoconto-ai.md) — resoconto cronologico delle sessioni di lavoro con l'AI.
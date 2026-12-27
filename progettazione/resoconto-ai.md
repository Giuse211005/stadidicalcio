## Sessione 1

**Che cosa è stato chiesto:**
Ho chiesto supporto all'AI per impostare la struttura del progetto "Tempio del Calcio – Guida agli Stadi Europei" in conformità ai requisiti d'esame (solo HTML, CSS e JavaScript puro, senza framework), definire le colonne del database su Google Fogli per 10 stadi storici europei e individuare le diciture corrette per autori e licenze delle fotografie su Wikimedia Commons.

**Che cosa è stato usato, modificato o scartato:**
- **Usato:** La struttura delle 11 colonne del database (`id`, `nome`, `citta`, `nazione`, `anno_costruzione`, `capienza`, `architetto`, `descrizione`, `immagine_url`, `licenza_immagine`, `wikipedia_slug`), i testi descrittivi dei 10 impianti e le stringhe di attribuzione delle licenze Creative Commons / Pubblico Dominio.
- **Modificato:** Ho adattato i nomi delle cartelle locali creando la cartella principale `stadidicalcio` con le sottocartelle `dati` e `progettazione`.
- **Scartato:** Ho scartato l'uso di immagini provenienti da Pinterest o generiche ricerche web perché prive di licenze chiare, preferendo esclusivamente file verificati su Wikimedia Commons.

**Come è stato verificato:**
Ho controllato manualmente ogni immagine su Wikimedia Commons aprendo la scheda dettagliata (*More Details*) per verificare il nome esatto dell'autore e la versione della licenza. Dopo aver incollato gli URL diretti (`upload.wikimedia.org`) nel Foglio Google, ho verificato che apparisse l'anteprima fotografica al passaggio del mouse su ogni riga.

**Problemi risolti:**
- Distinzione tra l'indirizzo della pagina web di Wikimedia e l'indirizzo diretto del file immagine (risolto usando "Copia collegamento immagine").
- Formattazione numerica di `anno_costruzione` e `capienza` come numeri interi senza punti delle migliaia per permettere il futuro filtraggio in JavaScript.

## Sessione 2

**Che cosa è stato chiesto:**
Ho chiesto a GitHub Copilot di creare le 3 pagine HTML del sito (`index.html`, `architettura.html`, `info.html`), il foglio di stile condiviso (`css/style.css`) e lo script `js/catalogo.js` per scaricare e leggere i dati dal Foglio Google CSV pubblico tramite Papa Parse, implementare i filtri di ricerca e ordinamento, gestire i 4 stati dell'interfaccia e integrare l'API pubblica di Wikipedia tramite finestra modale `<dialog>`.

**Che cosa è stato usato, modificato o scartato:**
- **Usato:** L'intera struttura HTML5, le variabili CSS `:root` con i font Google (*Playfair Display* e *Inter*), la logica di filtraggio in JavaScript puro e la chiamata all'endpoint REST di Wikipedia.
- **Modificato:** Ho collegato l'URL CSV pubblico del database e sincronizzato i file tramite Git da VS Code sul ramo `main`. Ho rivisto e riscritto i testi editoriali (titoli, sottotitoli e paragrafi descrittivi) nelle pagine index.html, architettura.html e info.html generati inizialmente da Copilot, per renderli più coerenti con il taglio narrativo che volevo dare al sito.
- **Scartato:** Ho scartato l'esecuzione degli script di verifica automatica da terminale basati su Python e Node.js proposti da Copilot, poiché non richiesti dallo stack del progetto e non installati sul computer.


**Come è stato verificato:**
Dopo aver attivato GitHub Pages sulla repository pubblica (`https://giuse211005.github.io/stadidicalcio/`), ho verificato dal vivo nel browser il caricamento di tutte e 10 le schede degli stadi, la visualizzazione delle fotografie con relativa licenza, il funzionamento dei filtri e l'apertura dei riassunti storici da Wikipedia.

**Problemi risolti:**
- Installazione di Git su Windows e configurazione dell'identità locale (`git config --global user.name` e `user.email`) necessaria per eseguire il primo commit.
- Collegamento manuale al repository remoto già presente su GitHub tramite `git remote add origin` e `git push -u origin main`.
- Verifica del sito tramite protocollo HTTPS su GitHub Pages dopo aver riscontrato che l'apertura diretta del file locale (`file://`) causava il blocco CORS del browser verso il CSV esterno.

## Sessione 3

**Che cosa è stato chiesto:**
Inserimento di logo e illustrazione nella sezione hero e per generare due immagini coerenti con la palette del sito: un logo monocromatico stilizzato senza testo e un'illustrazione isometrica dello stadio che unisse architettura classica e moderna. Ho poi chiesto a GitHub Copilot su VS Code di rimuovere i cerchi decorativi intorno allo stadio, ingrandire l'illustrazione e riequilibrare il layout della hero su tutte le dimensioni dello schermo.

**Che cosa è stato usato, modificato o scartato:**
- **Usato:** La versione semplificata del logo monocromatico e l'illustrazione isometrica dello stadio senza cornice né linee esterne, inserite nella cartella `img/` e integrate in HTML/CSS con percorsi relativi; le modifiche di Copilot alla griglia della sezione hero in `index.html` e `css/style.css`.
- **Modificato:** Ho personalizzato manualmente i testi editoriali della home (occhiello, titolo, sottotitolo e riga inferiore) e le voci del menu di navigazione (`Home / Atlante`, `Storia e Architettura del calcio`, `Dati e Curiosità`).
- **Scartato:** Ho scartato la prima proposta di logo troppo dettagliata e la prima illustrazione dello stadio in prospettiva dentro una cornice circolare con linee decorative, perché troppo complesse e poco coerenti con il layout che volevo ottenere. Ho inoltre corretto la prima interpretazione dell'assistente, che aveva generato un'immagine di esempio anziché spiegare come inserire i file nel codice.

**Come è stato verificato:**
Ho controllato l'anteprima in VS Code a 375, 768 e 1280 px verificando che logo e illustrazione si caricassero correttamente senza scorrimento orizzontale, e ho verificato lo stesso risultato online su GitHub Pages dopo la sincronizzazione.

**Problemi risolti:**
- Eliminati i due cerchi decorativi sovrapposti e lo spazio vuoto eccessivo attorno all'illustrazione nella sezione hero, ottenendo proporzioni equilibrate tra titolo e immagine.
- Sostituito il segnaposto circolare `TC` nell'header con il logo grafico in tutte e tre le pagine mantenendo l'identità visiva coerente.

## Sessione 4

**Che cosa è stato chiesto:**
Ho verificato i requisiti tecnici della traccia (libreria da CDN, responsive e accessibilità) e ho chiesto a GitHub Copilot su VS Code di controllare `index.html`, `architettura.html`, `info.html`, `css/style.css` e `js/catalogo.js` sui 5 punti di accessibilità, per poi applicare le correzioni emerse in `css/style.css`. Ho inoltre chiesto come risolvere l'errore di caricamento del catalogo CSV in anteprima locale.

**Che cosa è stato usato, modificato o scartato:**
- **Usato:** La procedura per avviare il sito in locale con l'estensione Live Server (`http://127.0.0.1:5500/`), la verifica della presenza di Papa Parse in `index.html` e il report di accessibilità generato da Copilot.
- **Modificato:** In `css/style.css` ho sostituito il colore `#B08968` nei testi numerici (`.card-number` e numeri della lista delle fonti) con una tonalità ottone più scura definita in `:root` ([inserisci nome variabile e codice colore usati da Copilot, es. `#7D5A3E`]), mantenendo `#B08968` per gli elementi decorativi. Nella regola `:focus-visible` ho cambiato il colore dell'outline da `#B08968` a `#1B4332` mantenendo uno spessore di 3 px ben staccato.
- **Scartato:** Non ho modificato la struttura HTML né i grigi secondari già conformi (`#5D5B55` e `#686660`), e ho evitato di testare il caricamento del CSV dall'anteprima interna `file:///`.

**Come è stato verificato:**
- Ho verificato tramite Copilot i rapporti di contrasto prima della modifica (`#B08968` su `#F5F2EB`: 2,84:1; `#5D5B55`: 6,07:1; `#686660`: 5,13:1) e ho controllato i nuovi valori dopo la correzione ([inserisci i rapporti confermati da Copilot]).
- [Controlli pratici nel browser: test di navigazione con tasto Tab su menu, filtri e schede; verifica responsive a 375, 768 e 1280 px; caricamento dei 10 stadi su Live Server / GitHub Pages.]

**Problemi risolti:**
- Risolto il blocco nel caricamento del catalogo CSV in locale (dovuto all'apertura come `file:///` e alle restrizioni CORS) passando a Live Server.
- Portati a contrasto adeguato i numeri di `.card-number` e della lista delle fonti e reso più visibile l'indicatore di focus da tastiera (`:focus-visible`).

## Sessione 5

**Che cosa è stato chiesto:**
Ho chiesto a GitHub Copilot su VS Code di verificare il progetto rispetto ai requisiti sui dati (sorgente CSV esterna, `dati/SCHEMA.md`, gestione dei quattro stati, citazioni di fonti e licenze nell'interfaccia e assenza di chiavi segrete). Dopo il report, gli ho chiesto di creare `dati/SCHEMA.md`, aggiungere le attribuzioni esplicite in pagina e aggiornare `info.html` mantenendo il contrasto accessibile.

**Che cosa è stato usato, modificato o scartato:**
- **Usato:** Il report di verifica su catalogo CSV, stati di errore e scansione di sicurezza dei 6 file testuali della repository; il nuovo file `dati/SCHEMA.md` con gli 11 campi, 10 record confermati dal CSV pubblico, chiave primaria, modalità di aggiornamento, contenuti mostrati e diagramma Mermaid.
- **Modificato:** In `index.html` è stata aggiunta la citazione esplicita di Google Fogli e Wikimedia Commons sotto `#catalogo-stadi`; in `js/catalogo.js` è stata inserita nella finestra modale la nota sulla licenza CC BY-SA 4.0 per i testi di Wikipedia; `info.html` è stato aggiornato sostituendo i riferimenti generici alle "fonti future" con le fonti e gli strumenti effettivamente utilizzati; in `css/style.css` le nuove note riutilizzano esclusivamente le variabili `--muted` e `--field`.
- **Scartato:** Non sono stati toccati il funzionamento dei filtri, gli stati di errore già gestiti né le correzioni di contrasto e focus effettuate in precedenza.

**Come è stato verificato:**
- Confermato che `#catalogo-stadi` in `index.html` è vuoto e popolato dinamicamente da Google Fogli tramite Papa Parse e `js/catalogo.js`, e che sono gestiti caricamento, dati, nessun risultato ed errori (sia nel catalogo sia nella modale Wikipedia).
- Confermata l'assenza di chiavi API, token o credenziali nei 6 file testuali della repository.
- Verificato il contrasto delle nuove note in `css/style.css`: `--muted` (6,07:1) e `--field` (9,91:1) sullo sfondo.
- [Controllo visivo dopo aver aperto `dati/SCHEMA.md` e testato le note in Live Server o su GitHub Pages.]

**Problemi risolti:**
- Colmata l'assenza di `dati/SCHEMA.md` nella cartella `dati/`.
- Rese esplicite e leggibili nell'interfaccia le fonti e le licenze dei dati esterni (Google Fogli, Wikimedia Commons e Wikipedia CC BY-SA 4.0), eliminando i riferimenti generici alle "fonti future" in `info.html`.

## Sessione 6

**Che cosa è stato chiesto:**
Ho chiesto di eliminare la piccola linea orizzontale decorativa davanti alla scritta `STADI · STORIA · CURIOSITÀ` nella sezione hero,e poi di allineare verticalmente i testi e i pulsanti verdi `Scheda storica Wikipedia` su tutte le schede del catalogo degli stadi.

**Che cosa è stato usato, modificato o scartato:**
- **Usato:** Prompt per Copilot in VS Code dedicato all'allineamento verticale delle schede dentro `#catalogo-stadi`.
- **Modificato:**
  - In `index.html` (e, se presente, nella relativa regola in `css/style.css`) è stata rimossa la linea decorativa prima di `STADI · STORIA · CURIOSITÀ`, mantenendo la scritta allineata a sinistra senza rientri.
  - In `css/style.css` è stato sistemato il layout della griglia delle schede, così che immagine, didascalia, titolo/località, anno di costruzione/capienza, architetto, descrizione e pulsante `Scheda storica Wikipedia` risultino allineati sulla stessa riga orizzontale in ogni riga della griglia.
- **Scartato:** Non sono stati modificati i colori in `:root`, i contrasti corretti in precedenza (incluso `.card-number`), le regole `:focus-visible`, i testi né gli attributi di accessibilità.

**Come è stato verificato:**
- [Controllo nel browser: controllata la sezione hero senza la linea decorativa e tutte e 10 le schede del catalogo su Live Server / GitHub Pages.]
- [Conferma la verifica responsive a 375, 768 e 1280 px, controllando che su smartphone non ci siano spazi vuoti eccessivi né scorrimento orizzontale.]

**Problemi risolti:**
- Ripulita la parte inferiore della sezione hero eliminando il tratto decorativo prima di `STADI · STORIA · CURIOSITÀ`.
- Eliminato il disallineamento verticale tra le schede affiancate causato dalla diversa lunghezza di titoli (es. *Estadio Santiago Bernabéu*) e nomi degli architetti (es. *Camp Nou*), portando tutti i blocchi informativi e i pulsanti verdi alla stessa altezza.

## Sessione 7

**Che cosa è stato chiesto:**
Sostituire i contenuti della terza pagina (`info.html`, voce di menu "Dati e Curiosità") mantenendo i requisiti di attribuzione, e evitare che GitHub Copilot inventasse date, capienze o link non reali. Ho poi raccolto fonti ufficiali ed enciclopediche per tutti i 10 stadi del catalogo e preparato un prompt per far aggiornare `info.html` a Copilot in VS Code con un blocco di statistiche dinamiche dal CSV e 10 schede di curiosità verificate.

**Che cosa è stato usato, modificato o scartato:**
- **Usato:** Link ufficiali ed enciclopedici forniti direttamente nel prompt per ciascuno dei 10 stadi (siti ufficiali di Liverpool FC, FC Barcelona, Real Madrid, Johan Cruijff ArenA, Borussia Dortmund, AC Milan e Wembley Stadium, insieme alle voci Wikipedia di riferimento), la libreria Papa Parse da CDN e lo stesso URL pubblico del CSV di Google Fogli usato nel catalogo.
- **Modificato:**
  - In `info.html` sono stati aggiornati il `<title>` (`Dati e Curiosità | Tempio del Calcio`) e il contenuto di `<main>` con le sezioni "Numeri dall'archivio", "Curiosità dagli stadi" (10 schede con link cliccabili alle fonti) e il riquadro compatto "Fonti e licenze" in fondo alla pagina.
  - Creato `js/dati.js` per calcolare in tempo reale dal CSV totale stadi, capienza complessiva, capienza media, stadio più capiente, stadio più antico e distribuzione per nazione, gestendo i 4 stati (caricamento, dati, nessun dato, errore con pulsante "Riprova").
  - Aggiornato `css/style.css` con le regole per la griglia responsive e l'allineamento verticale delle schede e dei link alle fonti, riutilizzando esclusivamente le variabili colore in `:root`.
- **Scartato:** Non ho lasciato che l'AI generasse curiosità, numeri o URL a memoria, per evitare errori e link inesistenti; ho escluso dalle schede editoriali i riferimenti alla capienza attuale per non entrare in conflitto con i dati dinamici del CSV. Sono rimasti invariati il nome del file `info.html`, l'header, il footer, `index.html`, `architettura.html` e `js/catalogo.js`.

**Come è stato verificato:**
- [Controllo effettuato nel browser su Live Server o su GitHub Pages dopo `Ctrl + F5`: es. verifica che i numeri calcolati in `info.html` corrispondano ai dati del Foglio Google (10 stadi), controllo degli stati del CSV e apertura dei link esterni alle fonti per accertarne il funzionamento e la coerenza dei fatti.]
- [Verifica grafica e di accessibilità: layout a 375, 768 e 1280 px senza scorrimento orizzontale, contrasto leggibile e navigazione con tasto Tab.]

**Problemi risolti:**
- Trasformata la terza pagina in un contenuto realmente pertinente ("Dati e Curiosità") senza rompere i link del menu né perdere il riquadro di fonti e licenze richiesto dalla traccia.
- Ridotto il rischio di informazioni inventate o obsolete separando le metriche (calcolate automaticamente dal CSV) dalle curiosità storiche (basate su fonti e URL reali inseriti nel prompt).

## Sessione 8

**Che cosa è stato chiesto:**
Prompt per GitHub Copilot su VS Code per rimuovere il riquadro riassuntivo in `info.html` e semplificare le frasi tecniche ridondanti sotto il catalogo in `index.html` e sotto le statistiche in `info.html`, lasciando intatte le attribuzioni richieste vicino ai dati.

**Che cosa è stato usato, modificato o scartato:**
- **Usato:** I requisiti della consegna d'esame per distinguere le attribuzioni obbligatorie in pagina da quelle documentabili nel `README.md`, e GitHub Copilot in VS Code (modalità Agent) per applicare la pulizia in modo mirato.
- **Modificato** (3 file, `+3 -60`):
  - In `index.html` la nota sotto `#catalogo-stadi` è stata snellita in «Fonte dei dati: Google Fogli.» (mantenendo il link solo sul testo "Google Fogli"), eliminando i riferimenti al CSV, a Wikimedia Commons e al nome del campo `licenza_immagine`.
  - In `info.html` è stato rimosso l'intero riquadro finale «Trasparenza / Fonti e licenze» e la nota sotto le statistiche è stata semplificata in «Dati: archivio su Google Fogli.».
  - In `css/style.css` sono state eliminate le regole diventate inutilizzate per `.credits-section`, `.credits-list` e i relativi adattamenti responsive.
- **Scartato / mantenuto invariato:** Non sono state toccate le didascalie con autore, licenza e Wikimedia Commons sotto le foto, la nota su API REST di Wikipedia e licenza CC BY-SA 4.0 nella finestra modale, i link «Fonte:» delle 10 curiosità, gli attributi di accessibilità né la gestione di caricamento ed errori. Nessuna modifica a `js/catalogo.js`, `js/dati.js` e `architettura.html`.

**Come è stato verificato:**
- Controllato il riepilogo delle modifiche di Copilot (`3 files changed, +3 -60`) e la pulizia del diff (`git diff --check`), verificando che gli elementi vincolati non fossero stati alterati.
- [Controllo visivo nel browser su Live Server o GitHub Pages dopo `Ctrl + F5`: es. verifica degli spazi sopra il footer in `index.html` e `info.html` e della leggibilità/funzionamento del link «Google Fogli».]

**Problemi risolti:**
- Eliminati dall'interfaccia pubblica il riquadro ridondante in `info.html` e i tecnicismi superflui (CSV e nome colonna `licenza_immagine`), mantenendo pagine più pulite ma pienamente conformi alla richiesta di citare fonte e licenza vicino ai dati esterni.

## Sessione 9

**Che cosa è stato chiesto:**
Ho chiesto di generare due nuove illustrazioni PNG nello stesso stile isometrico di `stadio-hero.png` — una di uno stadio in fase di costruzione per `architettura.html` e una a tema dati e curiosità per `info.html` — e di preparare un prompt per GitHub Copilot in VS Code (modalità Agent) per inserirle nelle sezioni hero delle due pagine con le stesse dimensioni e proporzioni della home.

**Che cosa è stato usato, modificato o scartato:**
- **Usato:** Immagini generate con AI partendo dallo stile di riferimento di `stadio-hero.png` e prompt per GitHub Copilot in VS Code (modalità Agent) per aggiornare il layout delle due sezioni hero.
- **Modificato:**
  - Aggiunti due nuovi file PNG nella stessa cartella di `stadio-hero.png`: `stadio-architettura.png` (stadio in costruzione con gru e ponteggi) e `stadio-dati.png` (stadio con etichette, grafici, strumenti di misura e linea temporale).
  - In `architettura.html` (sezione hero "La forma della passione.") è stato rimosso l'elemento grafico con i due cerchi concentrici e sostituito con `stadio-architettura.png`, dotato di attributo `alt` descrittivo e delle stesse dimensioni e proporzioni di `stadio-hero.png`.
  - In `info.html` (sezione hero "Dati e Curiosità") il layout è stato portato a due colonne come in `index.html` e `architettura.html`, inserendo `stadio-dati.png` a destra del titolo con attributo `alt` descrittivo.
  - In `css/style.css` sono state riutilizzate le classi dell'hero di `index.html`, rimosse le regole CSS dei due cerchi diventate inutilizzate e gestita l'integrazione dello sfondo chiaro delle immagini.
- **Scartato / mantenuto invariato:** Non sono stati modificati `index.html`, `js/catalogo.js`, `js/dati.js`, l'header, il footer, i colori in `:root`, le regole `:focus-visible` né la gerarchia dei titoli (un solo `<h1>` per pagina).

**Come è stato verificato:**
- [Conferma del controllo in Live Server / GitHub Pages dopo `Ctrl + F5`: verifica che le tre illustrazioni hero abbiano dimensioni coerenti, che non compaia alcun rettangolo bianco attorno alle immagini e che non siano rimasti residui dei due cerchi in `architettura.html`.]
- [Conferma della verifica responsive a 375, 768 e 1280 px su entrambe le pagine, controllando che su smartphone le immagini vadano sotto il titolo senza tagli né scorrimento orizzontale.]

**Problemi risolti:**
- Uniformata l'identità visiva delle tre pagine principali sostituendo il segnaposto geometrico in `architettura.html` e bilanciando la parte iniziale di `info.html` con illustrazioni isometriche coerenti con la home.

## Sessione 10

**Che cosa è stato chiesto:**
Prompt per GitHub Copilot in VS Code (modalità Agent) per rendere cliccabili le tre voci in basso a sinistra nella hero di `index.html` (`Stadi · Storia · Curiosità`), collegandole alla sezione catalogo e alle altre due pagine senza alterare lo stile grafico esistente. Ho poi verificato lo screenshot del diff proposto in VS Code prima di confermare le modifiche.

**Che cosa è stato usato, modificato o scartato:**
- **Usato:** GitHub Copilot in VS Code (modalità Agent) con vincoli su accessibilità, stile tipografico e layout responsive.
- **Modificato** (2 file, `+13 -1`):
  - In `index.html` le tre parole sono state trasformate in link `<a>` distinti: `Stadi` → `#catalog-title` (titolo del catalogo nella home), `Storia` → `architettura.html` e `Curiosità` → `info.html`. I puntini separatori `·` sono rimasti fuori dai link dentro `<span aria-hidden="true"> · </span>`.
  - In `css/style.css` sono state aggiunte le regole `.hero-note a` (colore ereditato dal testo e cursore `pointer`) e `.hero-note a:hover` (sottile sottolineatura).
- **Scartato / mantenuto invariato:** Non è stata reintrodotta la linea decorativa prima di `Stadi`; sono rimasti invariati il focus visibile (`:focus-visible`), lo scorrimento morbido già presente con `prefers-reduced-motion`, header, footer, logo, illustrazione hero, titoli principali, `architettura.html`, `info.html`, `js/catalogo.js`, `js/dati.js` e le variabili in `:root`.

**Come è stato verificato:**
- Controllato in VS Code il riepilogo delle modifiche (`2 files changed, +13 -1`, `git diff --check` pulito) e verificata la corrispondenza tra `href="#catalog-title"` e `<h2 id="catalog-title">`.
- [Presenza del contenitore con classe `hero-note` affinché le regole CSS vengano applicate e chiusura corretta dei tag `<a>` e `<span>` su tutta la riga.]
- [Prove in Live Server / GitHub Pages dopo `Ctrl + F5`: clic sui tre link (`Stadi`, `Storia`, `Curiosità`), resa dell'hover, visibilità del contorno di focus con tasto `Tab` e verifica responsive a 375, 768 e 1280 px senza scorrimento orizzontale.]

**Problemi risolti:**
- Rese interattive le tre parole chiave nella hero di `index.html` come collegamenti rapidi a catalogo, storia e curiosità, preservando coerenza visiva e accessibilità (separatori nascosti agli screen reader e focus da tastiera).

## Sessione 11

**Che cosa è stato chiesto:**
Comparire il logo del sito nella scheda del browser (favicon) su tutte e tre le pagine e ho usato un prompt per GitHub Copilot in VS Code (modalità Agent) per aggiungere i tag necessari nel `<head>` utilizzando il percorso relativo corretto per GitHub Pages.

**Che cosa è stato usato, modificato o scartato:**
- **Usato:** Il file del logo già presente nella cartella immagini (`img/logo.png`) e GitHub Copilot in VS Code (modalità Agent).
- **Modificato** (3 file, `+6 -0`):
  - Aggiunti nel `<head>` di `index.html`, `architettura.html` e `info.html` i due tag con percorso relativo: `<link rel="icon" type="image/png" href="img/logo.png">` e `<link rel="apple-touch-icon" href="img/logo.png">`.
- **Scartato / mantenuto invariato:** Non sono stati modificati CSS, JavaScript né i contenuti di `header` e `body`.

**Come è stato verificato:**
- Controllato il riepilogo di Copilot (`3 files changed, +6 -0`, percorsi relativi e `git diff --check` pulito) e verificati i tag completi nei tre file HTML.
- [Controllo nel browser in Live Server / GitHub Pages in finestra InPrivate o dopo `Ctrl + F5`: conferma che il logo compare nella scheda al posto del mappamondo e indica se risulta ben leggibile anche sulla barra scura.]

**Problemi risolti:**
- Sostituita l'icona generica del browser con il logo del sito in tutte le pagine HTML mantenendo percorsi relativi compatibili con la pubblicazione su GitHub Pages.

## Sessione 12

**Che cosa è stato chiesto:**
Ho chiesto di popolare i tre riquadri della sezione «Tre prospettive — Leggere uno stadio» in `architettura.html` (`01 La città`, `02 La struttura`, `03 Le persone`) con informazioni reali e verificate per tutti e 10 gli stadi del catalogo, evitando dati inventati o conflitti con le capienze del CSV. Dopo aver controllato la prima resa grafica, ho utilizzato un secondo prompt per GitHub Copilot per rendere visivamente evidente la differenza tra i 3 riquadri cliccabili in alto e le 10 schede informative sottostanti.

**Che cosa è stato usato, modificato o scartato:**
- **Usato:** Link ufficiali ed enciclopedici inseriti direttamente nel prompt (siti ufficiali di Liverpool FC, FC Barcelona / Espai Barça, Real Madrid, AFC Ajax, Borussia Dortmund, Inter, AC Milan e Wembley Stadium; approfondimenti di San Siro Milano, Artribune, Studio Majowiecki e The Roman Empire; voci Wikipedia IT/EN).
- **Modificato:**
  - In `architettura.html` i tre riquadri (`01 La città`, `02 La struttura`, `03 Le persone`) sono stati trasformati in tab accessibili (`role="tablist"`, `role="tab"`, `aria-selected`, `aria-controls`) collegati a pannelli (`role="tabpanel"`), ciascuno con una griglia di 10 schede e link cliccabili «Fonte: ...» con `target="_blank" rel="noopener noreferrer"`.
  - Creato `js/prospettive.js` per gestire il cambio tra le tre prospettive e la navigazione da tastiera.
  - In `css/style.css` impostato il layout responsive della griglia con i link alle fonti allineati in basso (`margin-top: auto`) e applicata la separazione visiva tra controlli cliccabili e contenuto: [superficie chiara con bordo/ombra/effetto sollevamento ed etichetta d'azione sui 3 tab, indicatore sul tab attivo, intestazione del pannello selezionato e schede degli stadi piatte con solo `border-top`].
- **Scartato / mantenuto invariato:** Non ho fatto generare fatti, indirizzi, date o URL a memoria e ho escluso le cifre sulle capienze attuali per evitare discrepanze con il CSV dinamico. Sono rimasti invariati `index.html`, `info.html`, `js/catalogo.js`, `js/dati.js`, header, footer, logo, illustrazione hero, variabili colore in `:root` e gerarchia `h1 -> h2 -> h3`.

**Come è stato verificato:**
- [Controllo in Live Server / GitHub Pages dopo `Ctrl + F5`: verifica che per ciascuna delle tre prospettive compaiano 10 schede, che i 3 tab cliccabili si distinguano subito dalle schede informative sottostanti e che i link «Fonte: ...» siano allineati anche sulle schede con due fonti, come Camp Nou.]
- [Verifica di accessibilità e dei link: cambio tab con mouse, `Tab`, `Invio`/`Spazio` e frecce direzionali, contorno `:focus-visible` leggibile e apertura a campione dei link esterni.]
- [Verifica responsive a 375, 768 e 1280 px senza scorrimento orizzontale.]

**Problemi risolti:**
- Arricchita `architettura.html` con dati verificati per i 10 stadi senza rendere i tre riquadri originali troppo stretti o lunghi, adottando la struttura a tab con pannello a tutta larghezza.
- Risolta l'ambiguità visiva della prima implementazione, in cui i due tab inattivi risultavano graficamente uguali alle schede degli stadi sottostanti.
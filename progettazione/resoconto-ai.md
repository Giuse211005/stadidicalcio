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

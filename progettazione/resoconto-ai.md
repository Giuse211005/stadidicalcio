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
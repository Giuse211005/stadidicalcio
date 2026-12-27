# Schema del catalogo degli stadi

## Fonte e quantità

Il catalogo è l'entità **Stadio**, alimentata dall'archivio curato su Google Fogli e pubblicato come CSV. Il CSV pubblico è letto da `js/catalogo.js` con Papa Parse. Alla verifica del 27 dicembre 2026 il CSV contiene **10 record**; tutti hanno `nome`, `citta` e `nazione`, i campi obbligatori per essere mostrati dal catalogo.

## Campi

I tipi nella tabella descrivono il significato dei valori CSV. Papa Parse e `js/catalogo.js` leggono e normalizzano tutte le colonne come stringhe; anno e capienza vengono interpretati numericamente quando servono per ordinamento e filtri.

| Campo (nome esatto) | Tipo | Esempio reale dal CSV |
| --- | --- | --- |
| `id` | Testo numerico, identificativo | `1` |
| `nome` | Testo | `Stadio Giuseppe Meazza (San Siro)` |
| `citta` | Testo | `Milano` |
| `nazione` | Testo | `Italia` |
| `anno_costruzione` | Intero (letto dal codice come testo) | `1926` |
| `capienza` | Intero (letto dal codice come testo) | `75817` |
| `architetto` | Testo | `Ulisse Stacchini e Alberto Cugini` |
| `descrizione` | Testo descrittivo | `Iconico impianto milanese celebre per le rampe elicoidali esterne in cemento armato e le grandi travi reticolari rosse della copertura.` |
| `immagine_url` | URL HTTPS | `https://thumb.wikimedia.org/wikipedia/commons/thumb/0/08/Milan_san_siro_stadium.jpg/960px-Milan_san_siro_stadium.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail` |
| `licenza_immagine` | Testo di attribuzione e licenza | `Foto di Arne Müseler (arne-mueseler.com), CC BY-SA 3.0, via Wikimedia Commons` |
| `wikipedia_slug` | Testo, slug della pagina Wikipedia | `Stadio_Giuseppe_Meazza` |

Gli esempi sono tratti dalla riga con `id` `1` del CSV pubblico. I dieci URL `immagine_url` presenti al momento della verifica puntano a miniature ospitate su `thumb.wikimedia.org` per immagini di Wikimedia Commons; il campo `licenza_immagine` contiene la relativa attribuzione e licenza.

## Chiavi e relazioni

- **Chiave primaria prevista:** `id`, identificativo del record. Lo script richiede la colonna ma non verifica che i valori siano univoci.
- **Relazioni:** il modello documentato contiene una sola entità (`Stadio`), quindi non ha relazioni con altre entità.

## Aggiornamento e visualizzazione

I dati vengono aggiornati dal curatore del progetto direttamente nel foglio Google Fogli; il repository non indica il nome di una persona specifica. Il foglio è pubblicato come CSV e il sito lo scarica a runtime: un aggiornamento dei valori non richiede modifiche al codice, purché restino invariati i nomi delle colonne richieste.

La pagina `index.html` mostra le schede generate per gli stadi e consente di cercare per nome, città o architetto, filtrare per nazione e capienza minima e ordinare per nome, capienza o anno. Le schede presentano immagine e licenza, nome, città, nazione, anno di costruzione, capienza, architetto e descrizione; il pulsante di approfondimento recupera un estratto da Wikipedia tramite la sua API REST pubblica.

## Diagramma

```mermaid
erDiagram
    STADIO {
        string id PK
        string nome
        string citta
        string nazione
        int anno_costruzione
        int capienza
        string architetto
        string descrizione
        string immagine_url
        string licenza_immagine
        string wikipedia_slug
    }
```

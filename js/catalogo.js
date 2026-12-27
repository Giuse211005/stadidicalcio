(function () {
  "use strict";

  var csvUrl = "https://docs.google.com/spreadsheets/d/e/2PACX-1vTZ0HO8lEDpfmdqMlings7JPRyO6T_V0eUzH0ANO2WmTvXdeRgqFTlyCAKyEE2jxkvx673qq7BbVe4A/pub?gid=0&single=true&output=csv";
  var wikipediaApi = "https://it.wikipedia.org/api/rest_v1/page/summary/";
  var catalog = document.getElementById("catalogo-stadi");
  var filterForm = document.querySelector(".filter-panel");
  var searchInput = document.getElementById("stadium-search");
  var countryFilter = document.getElementById("country-filter");
  var capacityFilter = document.getElementById("capacity-filter");
  var sortFilter = document.getElementById("sort-filter");
  var stadiums = [];
  var loaded = false;
  var wikipediaRequestId = 0;
  var numberFormatter = new Intl.NumberFormat("it-IT");
  var requiredColumns = [
    "id",
    "nome",
    "citta",
    "nazione",
    "anno_costruzione",
    "capienza",
    "architetto",
    "descrizione",
    "immagine_url",
    "licenza_immagine",
    "wikipedia_slug"
  ];

  function makeElement(tagName, className, text) {
    var element = document.createElement(tagName);
    if (className) {
      element.className = className;
    }
    if (text !== undefined) {
      element.textContent = text;
    }
    return element;
  }

  function showState(message, actionLabel, action) {
    var state = makeElement("div", "catalog-state");
    state.setAttribute("role", actionLabel === "Riprova" ? "alert" : "status");
    state.appendChild(makeElement("p", "", message));
    catalog.setAttribute("aria-busy", message === "Caricamento degli stadi in corso..." ? "true" : "false");

    if (actionLabel) {
      var button = makeElement("button", "catalog-action", actionLabel);
      button.type = "button";
      button.addEventListener("click", action);
      state.appendChild(button);
    }

    catalog.replaceChildren(state);
  }

  function getCapacity(stadium) {
    var parsed = Number(String(stadium.capienza || "").replace(/[^\d-]/g, ""));
    return Number.isFinite(parsed) ? parsed : 0;
  }

  function getYear(stadium) {
    var parsed = Number(String(stadium.anno_costruzione || "").replace(/[^\d-]/g, ""));
    return Number.isFinite(parsed) ? parsed : 0;
  }

  function populateCountries() {
    var selectedCountry = countryFilter.value;
    var countries = Array.from(new Map(stadiums.map(function (stadium) {
      return [stadium.nazione.toLocaleLowerCase("it"), stadium.nazione];
    })).values());
    countries.sort(function (a, b) {
      return a.localeCompare(b, "it", { sensitivity: "base" });
    });

    countryFilter.replaceChildren(new Option("Tutte le nazioni", ""));
    countries.forEach(function (country) {
      countryFilter.add(new Option(country, country.toLocaleLowerCase("it")));
    });
    countryFilter.value = selectedCountry;
  }

  function appendFact(list, label, value) {
    var item = makeElement("div");
    item.appendChild(makeElement("dt", "", label));
    item.appendChild(makeElement("dd", "", value));
    list.appendChild(item);
  }

  function safeImageUrl(value) {
    try {
      var url = new URL(value);
      return url.protocol === "https:" ? url.href : "";
    } catch (error) {
      return "";
    }
  }

  function createStadiumCard(stadium) {
    var article = makeElement("article", "stadium-card");
    var figure = makeElement("figure");
    var imageUrl = safeImageUrl(stadium.immagine_url);
    var image = makeElement("img", "stadium-image");
    var imageUnavailable = makeElement("div", "stadium-image-unavailable", "Immagine non disponibile");
    image.alt = "Vista dello stadio " + stadium.nome + " a " + stadium.citta + ", " + stadium.nazione;
    image.loading = "lazy";
    if (imageUrl) {
      image.src = imageUrl;
      imageUnavailable.hidden = true;
    } else {
      image.hidden = true;
    }
    image.addEventListener("error", function () {
      image.hidden = true;
      imageUnavailable.hidden = false;
    });
    figure.appendChild(image);
    figure.appendChild(imageUnavailable);
    figure.appendChild(makeElement("figcaption", "", stadium.licenza_immagine || "Licenza immagine non indicata"));
    article.appendChild(figure);

    var content = makeElement("div", "stadium-card-content");
    content.appendChild(makeElement("h3", "", stadium.nome));
    content.appendChild(makeElement("p", "stadium-location", stadium.citta + ", " + stadium.nazione));

    var facts = makeElement("dl", "stadium-facts");
    appendFact(facts, "Anno di costruzione", stadium.anno_costruzione || "Non indicato");
    appendFact(facts, "Capienza", getCapacity(stadium) ? numberFormatter.format(getCapacity(stadium)) + " posti" : "Non indicata");
    appendFact(facts, "Architetto", stadium.architetto || "Non indicato");
    content.appendChild(facts);
    content.appendChild(makeElement("p", "stadium-description", stadium.descrizione || "Descrizione non disponibile."));

    var wikipediaButton = makeElement("button", "wikipedia-button", "Scheda storica Wikipedia");
    wikipediaButton.type = "button";
    wikipediaButton.addEventListener("click", function () {
      openWikipediaDialog(stadium, wikipediaButton);
    });
    content.appendChild(wikipediaButton);
    article.appendChild(content);
    return article;
  }

  function createWikipediaDialog() {
    var dialog = makeElement("dialog", "wikipedia-dialog");
    dialog.setAttribute("aria-labelledby", "wikipedia-dialog-title");
    var content = makeElement("div", "wikipedia-dialog-content");
    var title = makeElement("h2", "", "Scheda storica Wikipedia");
    title.id = "wikipedia-dialog-title";
    var body = makeElement("div", "wikipedia-dialog-body");
    var attribution = makeElement("p", "wikipedia-attribution");
    attribution.appendChild(document.createTextNode("I testi sono forniti tramite l'API REST pubblica di Wikipedia e sono distribuiti con licenza "));
    var licenseLink = makeElement("a", "", "Creative Commons Attribuzione-Condividi allo stesso modo 4.0 (CC BY-SA 4.0)");
    licenseLink.href = "https://creativecommons.org/licenses/by-sa/4.0/deed.it";
    licenseLink.rel = "license";
    attribution.appendChild(licenseLink);
    attribution.appendChild(document.createTextNode("."));
    var closeButton = makeElement("button", "wikipedia-close", "Chiudi");
    closeButton.type = "button";
    closeButton.addEventListener("click", function () {
      dialog.close();
    });
    dialog.addEventListener("click", function (event) {
      if (event.target === dialog) {
        dialog.close();
      }
    });
    content.appendChild(title);
    content.appendChild(body);
    content.appendChild(attribution);
    content.appendChild(closeButton);
    dialog.appendChild(content);
    return { element: dialog, body: body, title: title };
  }

  var wikipediaDialog = createWikipediaDialog();

  function openWikipediaDialog(stadium, opener) {
    var slug = String(stadium.wikipedia_slug || "").trim();
    var requestId = ++wikipediaRequestId;
    wikipediaDialog.title.textContent = stadium.nome + " — scheda storica";
    wikipediaDialog.body.replaceChildren(makeElement("p", "", "Caricamento della scheda Wikipedia in corso..."));
    catalog.appendChild(wikipediaDialog.element);
    wikipediaDialog.element.showModal();
    wikipediaDialog.element.querySelector(".wikipedia-close").focus();
    wikipediaDialog.element.addEventListener("close", function restoreFocus() {
      wikipediaDialog.element.removeEventListener("close", restoreFocus);
      wikipediaRequestId += 1;
      opener.focus();
    });

    if (!slug) {
      wikipediaDialog.body.replaceChildren(makeElement("p", "", "La pagina Wikipedia non è disponibile."));
      return;
    }

    fetch(wikipediaApi + encodeURIComponent(slug), {
      headers: { Accept: "application/json" }
    }).then(function (response) {
      if (response.status === 404) {
        return null;
      }
      if (!response.ok) {
        throw new Error("Risposta HTTP " + response.status);
      }
      return response.json();
    }).then(function (page) {
      if (requestId !== wikipediaRequestId) {
        return;
      }
      wikipediaDialog.body.replaceChildren();
      if (!page || !page.extract) {
        wikipediaDialog.body.appendChild(makeElement("p", "", "La pagina Wikipedia non è disponibile."));
        return;
      }

      if (page.thumbnail && safeImageUrl(page.thumbnail.source)) {
        var thumbnail = makeElement("img", "wikipedia-thumbnail");
        thumbnail.src = safeImageUrl(page.thumbnail.source);
        thumbnail.alt = "Immagine di " + (page.title || stadium.nome);
        wikipediaDialog.body.appendChild(thumbnail);
      }
      wikipediaDialog.body.appendChild(makeElement("p", "", page.extract));

      var articleUrl = page.content_urls && page.content_urls.desktop && page.content_urls.desktop.page;
      if (articleUrl && safeImageUrl(articleUrl)) {
        var link = makeElement("a", "wikipedia-article-link", "Leggi l'articolo completo su Wikipedia");
        link.href = articleUrl;
        link.target = "_blank";
        link.rel = "noopener noreferrer";
        wikipediaDialog.body.appendChild(link);
      }
    }).catch(function () {
      if (requestId !== wikipediaRequestId) {
        return;
      }
      wikipediaDialog.body.replaceChildren(makeElement("p", "", "Impossibile caricare la scheda Wikipedia. Verifica la connessione e riprova."));
    });
  }

  function getFilteredStadiums() {
    var query = searchInput.value.trim().toLocaleLowerCase("it");
    var selectedCountry = countryFilter.value;
    var minCapacity = capacityFilter.value ? Number(capacityFilter.value) : 0;
    var filtered = stadiums.filter(function (stadium) {
      var searchable = [stadium.nome, stadium.citta, stadium.architetto]
        .join(" ")
        .toLocaleLowerCase("it");
      return searchable.includes(query)
        && (!selectedCountry || stadium.nazione.toLocaleLowerCase("it") === selectedCountry)
        && getCapacity(stadium) >= minCapacity;
    });

    filtered.sort(function (a, b) {
      if (sortFilter.value === "capienza-desc") {
        return getCapacity(b) - getCapacity(a);
      }
      if (sortFilter.value === "capienza-asc") {
        return getCapacity(a) - getCapacity(b);
      }
      if (sortFilter.value === "anno") {
        return getYear(a) - getYear(b);
      }
      return a.nome.localeCompare(b.nome, "it", { sensitivity: "base" });
    });
    return filtered;
  }

  function renderCatalog() {
    if (stadiums.length === 0) {
      showState("Nessuno stadio è attualmente disponibile nell'archivio.", "Riprova", loadStadiums);
      return;
    }

    var results = getFilteredStadiums();
    if (results.length === 0) {
      showState("Nessuno stadio corrisponde ai criteri selezionati", "Azzera i filtri", function () {
        filterForm.reset();
        renderCatalog();
      });
      return;
    }

    var grid = makeElement("div", "stadium-grid");
    results.forEach(function (stadium) {
      grid.appendChild(createStadiumCard(stadium));
    });
    catalog.setAttribute("aria-busy", "false");
    catalog.replaceChildren(grid);
  }

  function loadStadiums() {
    showState("Caricamento degli stadi in corso...");

    if (!window.Papa) {
      showState("Non è stato possibile caricare la libreria necessaria al catalogo.", "Riprova", loadStadiums);
      return;
    }

    window.Papa.parse(csvUrl, {
      download: true,
      header: true,
      skipEmptyLines: true,
      complete: function (results) {
        var headers = results.meta && results.meta.fields ? results.meta.fields : [];
        var hasRequiredColumns = requiredColumns.every(function (column) {
          return headers.indexOf(column) !== -1;
        });

        if (results.errors.length > 0 || !hasRequiredColumns) {
          showState("Non è stato possibile leggere correttamente il catalogo degli stadi.", "Riprova", loadStadiums);
          return;
        }

        stadiums = results.data.filter(function (row) {
          return row.nome && row.citta && row.nazione;
        }).map(function (row) {
          requiredColumns.forEach(function (column) {
            row[column] = String(row[column] || "").trim();
          });
          return row;
        });
        loaded = true;
        populateCountries();
        renderCatalog();
      },
      error: function () {
        showState("Impossibile scaricare il catalogo degli stadi. Controlla la connessione e riprova.", "Riprova", loadStadiums);
      }
    });
  }

  filterForm.addEventListener("submit", function (event) {
    event.preventDefault();
  });
  function renderIfLoaded() {
    if (loaded) {
      renderCatalog();
    }
  }
  searchInput.addEventListener("input", renderIfLoaded);
  countryFilter.addEventListener("change", renderIfLoaded);
  capacityFilter.addEventListener("change", renderIfLoaded);
  sortFilter.addEventListener("change", renderIfLoaded);

  loadStadiums();
}());

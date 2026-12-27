(function () {
  "use strict";

  var csvUrl = "https://docs.google.com/spreadsheets/d/e/2PACX-1vTZ0HO8lEDpfmdqMlings7JPRyO6T_V0eUzH0ANO2WmTvXdeRgqFTlyCAKyEE2jxkvx673qq7BbVe4A/pub?gid=0&single=true&output=csv";
  var statistics = document.getElementById("archive-statistics");
  var numberFormatter = new Intl.NumberFormat("it-IT");
  var averageFormatter = new Intl.NumberFormat("it-IT", { maximumFractionDigits: 2 });
  var requiredColumns = ["nome", "nazione", "anno_costruzione", "capienza"];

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

  function showState(message, isError, action) {
    var state = makeElement("div", "statistics-state");
    state.setAttribute("role", isError ? "alert" : "status");
    state.appendChild(makeElement("p", "", message));
    statistics.setAttribute("aria-busy", message === "Caricamento delle statistiche in corso..." ? "true" : "false");

    if (isError) {
      var retryButton = makeElement("button", "catalog-action", "Riprova");
      retryButton.type = "button";
      retryButton.addEventListener("click", action);
      state.appendChild(retryButton);
    }

    statistics.replaceChildren(state);
  }

  function showError(message) {
    showState(message, true, loadStatistics);
  }

  function parseInteger(value) {
    var text = String(value || "").trim();
    if (!/^\d+$/.test(text)) {
      return null;
    }
    var number = Number(text);
    return Number.isSafeInteger(number) ? number : null;
  }

  function appendStatistic(grid, title, value, detail) {
    var statistic = makeElement("article", "archive-stat");
    statistic.appendChild(makeElement("h3", "", title));
    statistic.appendChild(makeElement("p", "archive-stat-value", value));
    if (detail) {
      statistic.appendChild(makeElement("p", "archive-stat-detail", detail));
    }
    grid.appendChild(statistic);
  }

  function renderStatistics(stadiums) {
    var totalCapacity = stadiums.reduce(function (total, stadium) {
      return total + stadium.capacity;
    }, 0);
    var mostCapacious = stadiums.reduce(function (current, stadium) {
      return stadium.capacity > current.capacity ? stadium : current;
    });
    var oldest = stadiums.reduce(function (current, stadium) {
      return stadium.year < current.year ? stadium : current;
    });
    var countries = new Map();

    stadiums.forEach(function (stadium) {
      countries.set(stadium.country, (countries.get(stadium.country) || 0) + 1);
    });

    var grid = makeElement("div", "archive-stats-grid");
    appendStatistic(grid, "Totale stadi", numberFormatter.format(stadiums.length));
    appendStatistic(grid, "Capienza complessiva", numberFormatter.format(totalCapacity), "posti");
    appendStatistic(grid, "Capienza media", averageFormatter.format(totalCapacity / stadiums.length), "posti");
    appendStatistic(grid, "Stadio più capiente", mostCapacious.name, numberFormatter.format(mostCapacious.capacity) + " posti");
    appendStatistic(grid, "Stadio più antico", oldest.name, numberFormatter.format(oldest.year));

    var distribution = makeElement("article", "archive-stat archive-stat-distribution");
    distribution.appendChild(makeElement("h3", "", "Distribuzione per nazione"));
    var countryList = makeElement("ul", "country-distribution");
    Array.from(countries.entries()).sort(function (a, b) {
      return a[0].localeCompare(b[0], "it", { sensitivity: "base" });
    }).forEach(function (entry) {
      countryList.appendChild(makeElement("li", "", entry[0] + ": " + numberFormatter.format(entry[1])));
    });
    distribution.appendChild(countryList);
    grid.appendChild(distribution);

    statistics.setAttribute("aria-busy", "false");
    statistics.replaceChildren(grid);
  }

  function loadStatistics() {
    showState("Caricamento delle statistiche in corso...", false);

    if (!window.Papa) {
      showError("Non è stato possibile caricare la libreria necessaria alle statistiche.");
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
          showError("Non è stato possibile leggere correttamente il CSV dell'archivio.");
          return;
        }

        var rows = results.data.filter(function (row) {
          return Object.keys(row).some(function (key) {
            return String(row[key] || "").trim() !== "";
          });
        });

        if (rows.length === 0) {
          showState("Nessun dato disponibile nell'archivio.", false);
          return;
        }

        var stadiums = [];
        for (var i = 0; i < rows.length; i += 1) {
          var row = rows[i];
          var name = String(row.nome || "").trim();
          var country = String(row.nazione || "").trim();
          var capacity = parseInteger(row.capienza);
          var year = parseInteger(row.anno_costruzione);

          if (!name || !country || capacity === null || year === null) {
            showError("Non è stato possibile leggere correttamente il CSV dell'archivio.");
            return;
          }

          stadiums.push({
            name: name,
            country: country,
            capacity: capacity,
            year: year
          });
        }

        renderStatistics(stadiums);
      },
      error: function () {
        showError("Impossibile scaricare il CSV dell'archivio. Controlla la connessione e riprova.");
      }
    });
  }

  loadStatistics();
}());

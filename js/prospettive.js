(function () {
  "use strict";

  var tablist = document.querySelector('[role="tablist"]');
  var tabs = Array.prototype.slice.call(tablist.querySelectorAll('[role="tab"]'));

  function activateTab(activeTab, moveFocus) {
    tabs.forEach(function (tab) {
      var selected = tab === activeTab;
      var panel = document.getElementById(tab.getAttribute("aria-controls"));
      var actionLabel = tab.querySelector(".principle-action-label");

      if (!panel || !actionLabel) {
        throw new Error("Pannello o indicatore della prospettiva non trovato.");
      }

      tab.setAttribute("aria-selected", String(selected));
      tab.tabIndex = selected ? 0 : -1;
      panel.hidden = !selected;
      actionLabel.textContent = selected ? "Visualizzata" : "Esplora";
    });

    if (moveFocus) {
      activeTab.focus();
    }
  }

  tablist.addEventListener("click", function (event) {
    var clickedTab = event.target.closest('[role="tab"]');
    if (clickedTab && tabs.indexOf(clickedTab) !== -1) {
      activateTab(clickedTab, false);
    }
  });

  tablist.addEventListener("keydown", function (event) {
    var currentIndex = tabs.indexOf(document.activeElement);
    if (currentIndex === -1) {
      return;
    }

    var nextIndex = currentIndex;
    if (event.key === "ArrowRight") {
      nextIndex = (currentIndex + 1) % tabs.length;
    } else if (event.key === "ArrowLeft") {
      nextIndex = (currentIndex - 1 + tabs.length) % tabs.length;
    } else if (event.key === "Home") {
      nextIndex = 0;
    } else if (event.key === "End") {
      nextIndex = tabs.length - 1;
    } else {
      return;
    }

    event.preventDefault();
    activateTab(tabs[nextIndex], true);
  });

  activateTab(tabs.find(function (tab) {
    return tab.getAttribute("aria-selected") === "true";
  }) || tabs[0], false);
})();

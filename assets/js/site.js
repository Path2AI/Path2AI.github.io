/* BuildYourFolio academic_v1: navigation toggle, publication tabs, search and Bib/Abs toggles. */
(function () {
  "use strict";
  var toggle = document.querySelector("[data-nav-toggle]");
  if (toggle) {
    toggle.addEventListener("click", function () {
      var links = document.getElementById("nav-links");
      var open = links.classList.toggle("open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
    });
  }

  document.addEventListener("click", function (e) {
    var btn = e.target.closest("[data-toggle]");
    if (!btn) return;
    var target = document.getElementById(btn.getAttribute("data-toggle"));
    if (target) target.hidden = !target.hidden;
  });

  var root = document.querySelector("[data-publications]");
  if (!root) return;
  var activeTab = "all";
  var search = root.querySelector("[data-pub-search]");
  var empty = root.querySelector("[data-pub-empty]");

  function apply() {
    var term = (search && search.value || "").trim().toLowerCase();
    var shown = 0;
    root.querySelectorAll("[data-pub-year]").forEach(function (group) {
      var groupShown = 0;
      group.querySelectorAll(".pub-item").forEach(function (item) {
        var okTab = activeTab === "all" || item.getAttribute("data-category") === activeTab;
        var okText = !term || item.getAttribute("data-search").indexOf(term) !== -1;
        item.hidden = !(okTab && okText);
        if (!item.hidden) groupShown++;
      });
      group.hidden = groupShown === 0;
      shown += groupShown;
    });
    if (empty) empty.hidden = shown !== 0;
  }

  root.querySelectorAll("[data-pub-tab]").forEach(function (tab) {
    tab.addEventListener("click", function () {
      activeTab = tab.getAttribute("data-pub-tab");
      root.querySelectorAll("[data-pub-tab]").forEach(function (t) {
        var on = t === tab;
        t.classList.toggle("is-active", on);
        t.setAttribute("aria-selected", on ? "true" : "false");
      });
      apply();
    });
  });
  if (search) search.addEventListener("input", apply);
})();

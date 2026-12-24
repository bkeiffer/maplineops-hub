// Mapline Ops hub — category filters (progressive enhancement; all tools show without JS)
(function () {
  "use strict";
  var group = document.querySelector("[data-filters]");
  if (!group) return;
  var buttons = Array.prototype.slice.call(group.querySelectorAll("[data-filter]"));
  var tools = Array.prototype.slice.call(document.querySelectorAll(".tool"));
  var status = document.querySelector("[data-status]");
  var labels = {};
  buttons.forEach(function (b) { labels[b.getAttribute("data-filter")] = b.childNodes[0].textContent.trim(); });

  function apply(key, announce) {
    var shown = 0;
    tools.forEach(function (t) {
      var on = key === "all" || t.getAttribute("data-cat") === key;
      t.hidden = !on;
      if (on) shown++;
    });
    buttons.forEach(function (b) { b.setAttribute("aria-pressed", String(b.getAttribute("data-filter") === key)); });
    if (status) status.textContent = announce === false ? "" : ("Showing " + shown + (shown === 1 ? " tool" : " tools") + (key === "all" ? "" : " in " + labels[key]) + ".");
    try {
      var url = new URL(window.location.href);
      if (key === "all") url.searchParams.delete("category"); else url.searchParams.set("category", key);
      history.replaceState(null, "", url.pathname + url.search + url.hash);
    } catch (e) {}
  }

  buttons.forEach(function (b, idx) {
    b.addEventListener("click", function () { apply(b.getAttribute("data-filter")); });
    b.addEventListener("keydown", function (e) {
      var d = e.key === "ArrowRight" || e.key === "ArrowDown" ? 1 : e.key === "ArrowLeft" || e.key === "ArrowUp" ? -1 : 0;
      if (!d && e.key !== "Home" && e.key !== "End") return;
      e.preventDefault();
      var n = e.key === "Home" ? 0 : e.key === "End" ? buttons.length - 1 : (idx + d + buttons.length) % buttons.length;
      buttons[n].focus();
    });
  });

  group.hidden = false;
  var initial = "all";
  try {
    var q = new URL(window.location.href).searchParams.get("category");
    if (q && labels[q]) initial = q;
  } catch (e) {}
  apply(initial, false);
})();

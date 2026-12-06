/* Progressive enhancement only: the site is fully readable and navigable without this file. */
(function () {
  "use strict";

  var doc = document;
  var root = doc.body.getAttribute("data-root") || ""; // "" on the home page, "../" on pages in /projects
  var cfg = window.PORTFOLIO_CONFIG || {};

  /* ---------- Apply configuration ---------- */
  function setHref(selector, url) {
    if (!url) return;
    [].forEach.call(doc.querySelectorAll(selector), function (a) { a.setAttribute("href", url); });
  }

  if (cfg.name) {
    [].forEach.call(doc.querySelectorAll("[data-name]"), function (el) { el.textContent = cfg.name; });
    if (doc.title.indexOf("[Your Name]") > -1) doc.title = doc.title.replace("[Your Name]", cfg.name);
  }
  setHref("[data-link='linkedin']", cfg.linkedin);


  if (cfg.email) {
    [].forEach.call(doc.querySelectorAll("[data-email]"), function (el) {
      var a = doc.createElement("a");
      a.href = "mailto:" + cfg.email;
      a.textContent = cfg.email;
      el.replaceChildren(a);
    });
  }

  /* ---------- Mobile navigation ---------- */
  var toggle = doc.querySelector(".nav-toggle");
  var nav = doc.getElementById("site-nav");
  if (toggle && nav) {
    var mq = window.matchMedia("(min-width: 60rem)");

    var setOpen = function (open) {
      toggle.setAttribute("aria-expanded", String(open));
      nav.hidden = !open;
    };
    var sync = function () { setOpen(mq.matches); };
    sync();
    if (mq.addEventListener) mq.addEventListener("change", sync);

    toggle.addEventListener("click", function () {
      setOpen(toggle.getAttribute("aria-expanded") !== "true");
    });

    doc.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && !mq.matches && toggle.getAttribute("aria-expanded") === "true") {
        setOpen(false);
        toggle.focus();
      }
    });

    nav.addEventListener("click", function (e) {
      if (!mq.matches && e.target.closest("a")) setOpen(false);
    });
  }

  /* ---------- Tabs (WAI-ARIA Authoring Practices pattern, automatic activation) ---------- */
  [].forEach.call(doc.querySelectorAll("[data-tabs]"), function (container, idx) {
    var panels = [].slice.call(container.querySelectorAll("[data-tab-panel]"));
    if (!panels.length) return;

    var list = doc.createElement("div");
    list.className = "tablist";
    list.setAttribute("role", "tablist");
    list.setAttribute("aria-label", container.getAttribute("data-tabs-label") || "Tabs");

    var tabs = panels.map(function (panel, i) {
      var id = "tab-" + idx + "-" + i;
      var tab = doc.createElement("button");
      tab.type = "button";
      tab.id = id;
      tab.setAttribute("role", "tab");
      tab.setAttribute("aria-controls", panel.id);
      tab.textContent = panel.getAttribute("data-tab-label");
      panel.setAttribute("role", "tabpanel");
      panel.setAttribute("aria-labelledby", id);
      panel.tabIndex = 0;
      list.appendChild(tab);
      return tab;
    });

    container.insertBefore(list, panels[0]);

    function select(i, focus) {
      tabs.forEach(function (t, j) {
        var on = i === j;
        t.setAttribute("aria-selected", String(on));
        t.tabIndex = on ? 0 : -1;
        panels[j].hidden = !on;
      });
      if (focus) tabs[i].focus();
    }

    tabs.forEach(function (tab, i) {
      tab.addEventListener("click", function () { select(i, false); });
      tab.addEventListener("keydown", function (e) {
        var n = tabs.length, next = null;
        if (e.key === "ArrowRight" || e.key === "ArrowDown") next = (i + 1) % n;
        else if (e.key === "ArrowLeft" || e.key === "ArrowUp") next = (i - 1 + n) % n;
        else if (e.key === "Home") next = 0;
        else if (e.key === "End") next = n - 1;
        if (next !== null) { e.preventDefault(); select(next, true); }
      });
    });

    select(0, false);
  });

  /* ---------- Subtle reveal on scroll (skipped for reduced motion) ---------- */
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var items = doc.querySelectorAll(".reveal");
  if (!("IntersectionObserver" in window) || reduce) {
    [].forEach.call(items, function (el) { el.classList.add("is-visible"); });
  } else {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add("is-visible"); io.unobserve(en.target); }
      });
    }, { rootMargin: "0px 0px -8% 0px" });
    [].forEach.call(items, function (el) { io.observe(el); });
  }

  /* ---------- Current year in footer ---------- */
  [].forEach.call(doc.querySelectorAll("[data-year]"), function (el) { el.textContent = new Date().getFullYear(); });
})();

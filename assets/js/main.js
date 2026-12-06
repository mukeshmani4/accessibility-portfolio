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

/* ---------- Lifecycle doodle: play, pause and stop (progressive enhancement) ---------- */
(function () {
  "use strict";
  var box = document.querySelector("[data-doodle]");
  if (!box) return;
  var NS = "http://www.w3.org/2000/svg";
  var road = box.querySelector(".doodle-trail");
  var hero = box.querySelector(".doodle-hero");
  var stationsG = box.querySelector(".doodle-stations");
  var items = [].slice.call(box.querySelectorAll(".doodle-list li"));
  var btn = box.querySelector("[data-doodle-toggle]");
  var status = box.querySelector("[data-doodle-status]");
  var total = road.getTotalLength();
  var DURATION = 15000;
  var fractions = [0.06, 0.28, 0.5, 0.72, 0.94];
  var icons = [
    "M-9,9 L-9,-1 L5,-15 L9,-11 L-5,3 Z M-9,9 L-3,7",          // pencil
    "M-6,-8 L-14,0 L-6,8 M6,-8 L14,0 L6,8 M2,-10 L-2,10",       // code brackets
    "M-10,0 L-3,8 L11,-8",                                      // check
    "M0,12 L0,-10 M-8,-2 L0,-11 L8,-2",                         // up arrow
    "M0,-12 L11,-7 L11,3 Q11,10 0,14 Q-11,10 -11,3 L-11,-7 Z M-5,1 L-1,5 L6,-3" // shield
  ];
  var stations = fractions.map(function (f, i) {
    var p = road.getPointAtLength(total * f);
    var g = document.createElementNS(NS, "g");
    g.setAttribute("class", "station");
    g.setAttribute("transform", "translate(" + p.x + "," + p.y + ")");
    var c = document.createElementNS(NS, "circle");
    c.setAttribute("r", "27");
    var ic = document.createElementNS(NS, "path");
    ic.setAttribute("d", icons[i]);
    g.appendChild(c); g.appendChild(ic);
    var bd = document.createElementNS(NS, "g");
    bd.setAttribute("class", "badge"); bd.setAttribute("transform", "translate(22,-22)");
    var bc = document.createElementNS(NS, "circle"); bc.setAttribute("r", "12");
    var bp = document.createElementNS(NS, "path"); bp.setAttribute("d", "M0,-6 L0,2 M0,6 L0,6.5");
    bd.appendChild(bc); bd.appendChild(bp); g.appendChild(bd);
    stationsG.appendChild(g);
    return g;
  });

  var progress = 0, playing = false, last = 0, raf = 0, started = false;
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function say(t) { status.textContent = t; }

  function draw() {
    var p = road.getPointAtLength(total * progress);
    var bob = playing && !reduce ? Math.sin(progress * 120) * 3 : 0;
    hero.setAttribute("transform", "translate(" + p.x + "," + (p.y - 30 + bob) + ")");
    road.style.strokeDasharray = total;
    road.style.strokeDashoffset = total * (1 - progress);
    var active = -1;
    fractions.forEach(function (f, i) { if (progress >= f - 0.001 && progress > 0) active = i; });
    stations.forEach(function (g, i) {
      g.classList.toggle("is-done", i < active || (i === active && progress >= 0.999));
      g.classList.toggle("is-active", i === active && progress < 0.999);
    });
    items.forEach(function (li, i) {
      if (i === active && progress > 0) li.setAttribute("aria-current", "step"); else li.removeAttribute("aria-current");
      li.classList.toggle("is-done", i < active);
    });
    btn.textContent = playing ? "Pause" : (progress >= 1 ? "Play again" : "Play");
  }

  function frame(t) {
    if (!playing) return;
    progress = Math.min(1, progress + (t - last) / DURATION);
    last = t;
    draw();
    if (progress >= 1) { playing = false; draw(); say("Finished. Press Play to watch again."); return; }
    raf = requestAnimationFrame(frame);
  }
  function play() {
    if (playing) return;
    if (progress >= 1) progress = 0;
    playing = true; started = true; last = performance.now();
    say("Playing");
    raf = requestAnimationFrame(frame);
    draw();
  }
  function pause() {
    if (!playing) return;
    playing = false; cancelAnimationFrame(raf); draw(); say("Paused");
  }
  btn.addEventListener("click", function () { if (playing) pause(); else play(); });

  var riskBtn = box.querySelector("[data-doodle-risk]");
  riskBtn.addEventListener("click", function () {
    var on = riskBtn.getAttribute("aria-pressed") !== "true";
    riskBtn.setAttribute("aria-pressed", on ? "true" : "false");
    box.classList.toggle("is-risk", on);
  });

  box.classList.add("is-ready");
  progress = reduce ? 1 : 0;      // reduced motion: show the finished journey, no movement unless asked
  draw();
  say(reduce ? "Finished journey shown. Press Play to watch it." : "Ready");
  if (!reduce && "IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        if (e.isIntersecting && !started) { play(); io.disconnect(); }
      });
    }, { threshold: 0.6 });
    io.observe(box);
  }
})();

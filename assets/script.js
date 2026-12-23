(function () {
  "use strict";

  /* ---------- marquee pause (WCAG 2.2.2) ---------- */
  var track = document.getElementById("marqueeTrack");
  var btn = document.getElementById("marqueeBtn");
  if (track && btn) {
    btn.addEventListener("click", function () {
      var paused = track.classList.toggle("is-paused");
      btn.textContent = paused ? "Putar" : "Jeda";
    });
  }

  /* ---------- countdown to first seminar ---------- */
  var ids = { d: "cd-days", h: "cd-hours", m: "cd-mins", s: "cd-secs" };
  var els = {};
  Object.keys(ids).forEach(function (k) { els[k] = document.getElementById(ids[k]); });
  if (els.d) {
    var target = { y: 2027, mo: 1, d: 24, hh: 9, mm: 0 };
    var pad = function (n) { return String(n).padStart(2, "0"); };

    var render = function (days, hours, mins, secs) {
      els.d.textContent = pad(Math.max(0, days));
      els.h.textContent = pad(Math.max(0, hours));
      els.m.textContent = pad(Math.max(0, mins));
      els.s.textContent = pad(Math.max(0, secs));
    };

    var tickWithTemporal = function (Temporal) {
      var tz = "Asia/Jakarta";
      var end = Temporal.PlainDate.from(target.y + "-" + pad(target.mo) + "-" + pad(target.d))
        .toPlainDateTime(pad(target.hh) + ":" + pad(target.mm) + ":00")
        .toZonedDateTime(tz);
      var step = function () {
        var now = Temporal.Now.zonedDateTimeISO(tz);
        var diff = now.until(end, { largestUnit: "day", smallestUnit: "second" });
        if (diff.sign < 0) { render(0, 0, 0, 0); return; }
        render(diff.days, diff.hours, diff.minutes, diff.seconds);
        setTimeout(step, 1000);
      };
      step();
    };

    var tickWithDate = function () {
      var endMs = new Date("2027-01-24T09:00:00+07:00").getTime();
      var step = function () {
        var diffMs = Math.max(0, endMs - Date.now());
        var s = Math.floor(diffMs / 1000);
        render(Math.floor(s / 86400), Math.floor(s / 3600) % 24, Math.floor(s / 60) % 60, s % 60);
        if (diffMs > 0) setTimeout(step, 1000);
      };
      step();
    };

    if (typeof Temporal !== "undefined") {
      tickWithTemporal(Temporal);
    } else {
      import("https://esm.sh/temporal-polyfill")
        .then(function (m) {
          globalThis.Temporal = m.Temporal;
          tickWithTemporal(m.Temporal);
        })
        .catch(tickWithDate);
    }
  }

  /* ---------- reveal fallback for browsers without scroll-driven animations ---------- */
  var supportsScrollDriven = CSS.supports("(animation-timeline: view()) and (animation-range: entry)");
  var reduced = window.matchMedia("(prefers-reduced-motion: no-preference)").matches;
  if (!supportsScrollDriven && reduced && "IntersectionObserver" in window) {
    document.documentElement.classList.add("js-fallback");
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add("is-visible"); io.unobserve(e.target); }
      });
    }, { threshold: 0.12 });
    document.querySelectorAll(".reveal").forEach(function (el) { io.observe(el); });
  }

  /* ---------- poster carousel ---------- */
  var car = document.getElementById("seminarCarousel");
  if (car) {
    var slides = Array.prototype.slice.call(car.querySelectorAll(".carousel-slide"));
    var dots = Array.prototype.slice.call(document.querySelectorAll(".car-dot"));
    var prevBtn = car.querySelector(".carousel-btn.prev");
    var nextBtn = car.querySelector(".carousel-btn.next");
    var pauseBtn = document.getElementById("carPause");
    var titleEl = document.getElementById("carTitle");
    var subEl = document.getElementById("carSub");
    var idx = 0;
    var timer = null;
    var userPaused = false;

    function show(n) {
      idx = (n + slides.length) % slides.length;
      slides.forEach(function (s, i) { s.classList.toggle("is-active", i === idx); });
      dots.forEach(function (d, i) {
        if (i === idx) { d.setAttribute("aria-current", "true"); }
        else { d.removeAttribute("aria-current"); }
      });
      if (titleEl) { titleEl.textContent = slides[idx].getAttribute("data-title") || ""; }
      if (subEl) { subEl.textContent = slides[idx].getAttribute("data-sub") || ""; }
    }
    function stop() {
      if (timer) { clearInterval(timer); timer = null; }
    }
    function start() {
      stop();
      if (userPaused || document.hidden) { return; }
      timer = setInterval(function () { show(idx + 1); }, 4500);
    }

    if (prevBtn) { prevBtn.addEventListener("click", function () { show(idx - 1); start(); }); }
    if (nextBtn) { nextBtn.addEventListener("click", function () { show(idx + 1); start(); }); }
    dots.forEach(function (d, i) {
      d.addEventListener("click", function () { show(i); start(); });
    });
    if (pauseBtn) {
      pauseBtn.addEventListener("click", function () {
        userPaused = !userPaused;
        pauseBtn.textContent = userPaused ? "Putar" : "Jeda";
        start();
      });
    }
    document.addEventListener("visibilitychange", function () {
      if (document.hidden) { stop(); } else { start(); }
    });

    show(0);
    start();
  }
})();

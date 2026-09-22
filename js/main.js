/* ==========================================================================
   GVT Home Invest — site behaviour
   ========================================================================== */

(function () {
  "use strict";

  var STORAGE_KEY = "gvt-lang";
  var htmlEl = document.documentElement;

  /* ---------------- Language switching ---------------- */

  function detectDefaultLang() {
    var saved = null;
    try { saved = localStorage.getItem(STORAGE_KEY); } catch (e) {}
    if (saved === "en" || saved === "sr") return saved;
    return navigator.language && navigator.language.toLowerCase().indexOf("sr") === 0 ? "sr" : "en";
  }

  function applyLang(lang) {
    var dict = translations[lang] || translations.en;

    document.querySelectorAll("[data-i18n]").forEach(function (el) {
      var key = el.getAttribute("data-i18n");
      if (dict[key] !== undefined) el.textContent = dict[key];
    });

    document.querySelectorAll("[data-i18n-placeholder]").forEach(function (el) {
      var key = el.getAttribute("data-i18n-placeholder");
      if (dict[key] !== undefined) el.setAttribute("placeholder", dict[key]);
    });

    htmlEl.setAttribute("lang", lang === "sr" ? "sr" : "en");

    document.querySelectorAll(".lang-switch button").forEach(function (btn) {
      btn.classList.toggle("is-active", btn.getAttribute("data-lang") === lang);
    });

    try { localStorage.setItem(STORAGE_KEY, lang); } catch (e) {}
  }

  document.querySelectorAll(".lang-switch button").forEach(function (btn) {
    btn.addEventListener("click", function () {
      applyLang(btn.getAttribute("data-lang"));
    });
  });

  applyLang(detectDefaultLang());

  /* ---------------- Header scroll state ---------------- */

  var header = document.querySelector(".site-header");
  function onScroll() {
    if (window.scrollY > 40) header.classList.add("is-scrolled");
    else header.classList.remove("is-scrolled");
  }
  window.addEventListener("scroll", onScroll);
  onScroll();

  /* ---------------- Mobile nav toggle ---------------- */

  var navToggle = document.querySelector(".nav-toggle");
  var mainNav = document.querySelector(".main-nav");
  if (navToggle && mainNav) {
    navToggle.addEventListener("click", function () {
      mainNav.classList.toggle("is-open");
    });
    mainNav.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () { mainNav.classList.remove("is-open"); });
    });
  }

  /* ---------------- Hero slideshow ---------------- */

  var heroSlides = document.querySelectorAll(".hero-slide");
  if (heroSlides.length > 1) {
    var heroIndex = 0;
    setInterval(function () {
      heroSlides[heroIndex].classList.remove("is-active");
      heroIndex = (heroIndex + 1) % heroSlides.length;
      heroSlides[heroIndex].classList.add("is-active");
    }, 5000);
  }

  /* ---------------- News slider ---------------- */

  var track = document.querySelector(".news-track");
  var prevBtn = document.querySelector(".news-prev");
  var nextBtn = document.querySelector(".news-next");
  if (track && prevBtn && nextBtn) {
    var cards = track.children.length;
    var index = 0;

    function visibleCount() {
      return window.innerWidth <= 900 ? 1 : 3;
    }

    function update() {
      var max = Math.max(0, cards - visibleCount());
      if (index > max) index = max;
      if (index < 0) index = 0;
      var cardWidth = track.children[0].getBoundingClientRect().width;
      var gap = 30;
      track.style.transform = "translateX(-" + index * (cardWidth + gap) + "px)";
    }

    nextBtn.addEventListener("click", function () {
      var max = Math.max(0, cards - visibleCount());
      index = index < max ? index + 1 : 0;
      update();
    });

    prevBtn.addEventListener("click", function () {
      var max = Math.max(0, cards - visibleCount());
      index = index > 0 ? index - 1 : max;
      update();
    });

    window.addEventListener("resize", update);
    update();
  }

  /* ---------------- Contact form (front-end only) ---------------- */

  var form = document.querySelector(".contact-form");
  if (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var note = form.querySelector(".form-note");
      if (note) note.classList.add("is-visible");
      form.reset();
    });
  }

  /* ---------------- Scroll reveal ---------------- */

  var revealEls = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && revealEls.length) {
    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15 }
    );
    revealEls.forEach(function (el) { observer.observe(el); });
  } else {
    revealEls.forEach(function (el) { el.classList.add("is-visible"); });
  }

  /* ---------------- Footer year ---------------- */

  var yearEl = document.querySelector("#footer-year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();
})();

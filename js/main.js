/* ==========================================================================
   GVT Home Invest — site behaviour
   ========================================================================== */

(function () {
  "use strict";

  var STORAGE_KEY = "gvt-lang";
  var htmlEl = document.documentElement;

  /* ---------------- Location map pin overlay ---------------- */
  /* Positions custom pins over the Google Maps embed using the same
     Web Mercator projection Google uses, so pins line up with the map's
     initial center/zoom (positions will drift if the visitor pans/zooms). */

  (function () {
    var wrap = document.getElementById("gmapWrap");
    if (!wrap) return;

    var zoom = parseFloat(wrap.getAttribute("data-zoom")) || 15;
    var centerLat = parseFloat(wrap.getAttribute("data-center-lat"));
    var centerLon = parseFloat(wrap.getAttribute("data-center-lon"));

    function project(lat, lon) {
      var siny = Math.min(Math.max(Math.sin(lat * Math.PI / 180), -0.9999), 0.9999);
      var worldSize = 256 * Math.pow(2, zoom);
      var x = worldSize * (0.5 + lon / 360);
      var y = worldSize * (0.5 - Math.log((1 + siny) / (1 - siny)) / (4 * Math.PI));
      return { x: x, y: y };
    }

    var center = project(centerLat, centerLon);

    wrap.querySelectorAll(".gmap-pin").forEach(function (pin) {
      var lat = parseFloat(pin.getAttribute("data-lat"));
      var lon = parseFloat(pin.getAttribute("data-lon"));
      var p = project(lat, lon);
      pin.style.left = "calc(50% + " + (p.x - center.x) + "px)";
      pin.style.top = "calc(50% + " + (p.y - center.y) + "px)";
    });
  })();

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

  /* ---------------- Project media toggle ---------------- */

  document.querySelectorAll(".project-media").forEach(function (media) {
    var slides = media.querySelectorAll(".project-slide");
    var next = media.querySelector(".project-media-next");
    var index = 0;
    if (next && slides.length > 1) {
      next.addEventListener("click", function () {
        slides[index].classList.remove("is-active");
        index = (index + 1) % slides.length;
        slides[index].classList.add("is-active");
      });
    }
  });

  /* ---------------- Gallery scroll arrows ---------------- */

  var gallery = document.querySelector(".photo-gallery");
  var galleryPrev = document.querySelector(".gallery-prev");
  var galleryNext = document.querySelector(".gallery-next");
  if (gallery && galleryPrev && galleryNext) {
    var scrollByAmount = function () {
      var item = gallery.querySelector(".img-frame");
      var gap = 16;
      return item ? item.getBoundingClientRect().width + gap : 300;
    };
    galleryNext.addEventListener("click", function () {
      gallery.scrollBy({ left: scrollByAmount(), behavior: "smooth" });
    });
    galleryPrev.addEventListener("click", function () {
      gallery.scrollBy({ left: -scrollByAmount(), behavior: "smooth" });
    });
  }

  /* ---------------- Gallery lightbox ---------------- */

  if (gallery) {
    var galleryImgs = Array.prototype.slice.call(gallery.querySelectorAll(".img-frame img"));
    var lightbox = document.getElementById("lightbox");
    var lightboxImg = lightbox ? lightbox.querySelector(".lightbox-img") : null;
    var lightboxClose = lightbox ? lightbox.querySelector(".lightbox-close") : null;
    var lightboxPrev = lightbox ? lightbox.querySelector(".lightbox-prev") : null;
    var lightboxNext = lightbox ? lightbox.querySelector(".lightbox-next") : null;
    var lightboxIndex = 0;

    function showLightbox(i) {
      lightboxIndex = (i + galleryImgs.length) % galleryImgs.length;
      lightboxImg.src = galleryImgs[lightboxIndex].currentSrc || galleryImgs[lightboxIndex].src;
      lightboxImg.alt = galleryImgs[lightboxIndex].alt || "";
    }

    function openLightbox(i) {
      if (!lightbox || !galleryImgs.length) return;
      showLightbox(i);
      lightbox.classList.add("is-open");
      document.body.style.overflow = "hidden";
    }

    function closeLightbox() {
      lightbox.classList.remove("is-open");
      document.body.style.overflow = "";
    }

    galleryImgs.forEach(function (img, i) {
      img.addEventListener("click", function () { openLightbox(i); });
    });

    if (lightboxClose) lightboxClose.addEventListener("click", closeLightbox);
    if (lightboxPrev) lightboxPrev.addEventListener("click", function () { showLightbox(lightboxIndex - 1); });
    if (lightboxNext) lightboxNext.addEventListener("click", function () { showLightbox(lightboxIndex + 1); });

    if (lightbox) {
      lightbox.addEventListener("click", function (e) {
        if (e.target === lightbox) closeLightbox();
      });
    }

    document.addEventListener("keydown", function (e) {
      if (!lightbox || !lightbox.classList.contains("is-open")) return;
      if (e.key === "Escape") closeLightbox();
      if (e.key === "ArrowLeft") showLightbox(lightboxIndex - 1);
      if (e.key === "ArrowRight") showLightbox(lightboxIndex + 1);
    });
  }

  /* ---------------- Contact form (front-end only) ---------------- */

  var form = document.querySelector(".contact-form");
  if (form) {
    form.addEventListener("submit", function () {
      var note = form.querySelector(".form-note");
      if (note) note.classList.add("is-visible");
      /* Delay reset so the browser has already read the field values
         into the mailto: submission before we clear them. */
      setTimeout(function () { form.reset(); }, 300);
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

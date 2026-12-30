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
    /* Serbian unless the visitor picked English (remembered above). Not keyed to
       the browser language on purpose: search engines crawl with an English
       browser, and the site has to be indexed in Serbian. */
    return "sr";
  }

  function applyLang(lang) {
    var dict = translations[lang] || translations.en;
    if (dict["meta.title"]) document.title = dict["meta.title"];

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

  /* ---------------- Ground / upper floor switch ---------------- */

  document.querySelectorAll(".floor-switch").forEach(function (sw) {
    var buttons = sw.querySelectorAll("[data-floor-btn]");
    buttons.forEach(function (btn) {
      btn.addEventListener("click", function () {
        sw.setAttribute("data-floor", btn.getAttribute("data-floor-btn"));
        buttons.forEach(function (b) {
          b.setAttribute("aria-selected", b === btn ? "true" : "false");
        });
      });
    });
  });

  /* ---------------- Gallery: load all photos once it comes near ---------------- */
  /* Gallery images are lazy so they don't slow the first screen, but browsers
     only fetch lazy images in a sideways scroller when they become visible, which
     would flash empty frames while swiping. So when the gallery is about to come
     into view, switch them all to eager loading. */

  var galleryEl = document.querySelector(".photo-gallery");
  if (galleryEl && "IntersectionObserver" in window) {
    var galleryLoader = new IntersectionObserver(function (entries) {
      if (!entries[0].isIntersecting) return;
      galleryEl.querySelectorAll('img[loading="lazy"]').forEach(function (img) { img.loading = "eager"; });
      galleryLoader.disconnect();
    }, { rootMargin: "800px 0px" });
    galleryLoader.observe(galleryEl);
  }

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

  /* ---------------- Lightbox (gallery + floor images) ---------------- */

  var lightbox = document.getElementById("lightbox");

  if (lightbox) {
    var lightboxImg = lightbox.querySelector(".lightbox-img");
    var lightboxClose = lightbox.querySelector(".lightbox-close");
    var lightboxPrev = lightbox.querySelector(".lightbox-prev");
    var lightboxNext = lightbox.querySelector(".lightbox-next");
    var lightboxSet = [];
    var lightboxIndex = 0;

    function showLightbox(i) {
      lightboxIndex = (i + lightboxSet.length) % lightboxSet.length;
      lightboxImg.src = lightboxSet[lightboxIndex].currentSrc || lightboxSet[lightboxIndex].src;
      lightboxImg.alt = lightboxSet[lightboxIndex].alt || "";
    }

    function openLightbox(set, i) {
      if (!set.length) return;
      lightboxSet = set;
      showLightbox(i);
      lightbox.classList.add("is-open");
      document.body.style.overflow = "hidden";
    }

    function closeLightbox() {
      lightbox.classList.remove("is-open");
      document.body.style.overflow = "";
    }

    if (gallery) {
      var galleryImgs = Array.prototype.slice.call(gallery.querySelectorAll(".img-frame img"));
      galleryImgs.forEach(function (img, i) {
        img.addEventListener("click", function () { openLightbox(galleryImgs, i); });
      });
    }

    // Floor switch: open the floor currently shown; arrows flip between floors
    document.querySelectorAll(".floor-switch").forEach(function (sw) {
      var floorImgs = [sw.querySelector(".floor-img--ground"), sw.querySelector(".floor-img--upper")];
      sw.querySelector(".floor-stage").addEventListener("click", function () {
        openLightbox(floorImgs, sw.getAttribute("data-floor") === "upper" ? 1 : 0);
      });
    });

    if (lightboxClose) lightboxClose.addEventListener("click", closeLightbox);
    if (lightboxPrev) lightboxPrev.addEventListener("click", function () { showLightbox(lightboxIndex - 1); });
    if (lightboxNext) lightboxNext.addEventListener("click", function () { showLightbox(lightboxIndex + 1); });

    lightbox.addEventListener("click", function (e) {
      if (e.target === lightbox) closeLightbox();
    });

    document.addEventListener("keydown", function (e) {
      if (!lightbox.classList.contains("is-open")) return;
      if (e.key === "Escape") closeLightbox();
      if (e.key === "ArrowLeft") showLightbox(lightboxIndex - 1);
      if (e.key === "ArrowRight") showLightbox(lightboxIndex + 1);
    });
  }

  /* ---------------- Contact form (Web3Forms) ---------------- */

  var form = document.querySelector(".contact-form");
  if (form && window.fetch) {
    var submitBtn = form.querySelector('button[type="submit"]');
    var sentNote = form.querySelector(".form-note--sent");
    var errorNote = form.querySelector(".form-note--error");

    function t(key) {
      var dict = translations[htmlEl.getAttribute("lang") === "sr" ? "sr" : "en"];
      return dict[key];
    }

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      sentNote.classList.remove("is-visible");
      errorNote.classList.remove("is-visible");
      submitBtn.disabled = true;
      submitBtn.textContent = t("contact.form.sending");

      var data = {};
      new FormData(form).forEach(function (value, key) { data[key] = value; });

      fetch(form.action, {
        method: "POST",
        headers: { "Content-Type": "application/json", "Accept": "application/json" },
        body: JSON.stringify(data)
      })
        .then(function (res) { return res.json(); })
        .then(function (json) {
          if (!json.success) throw new Error(json.message || "Send failed");
          form.reset();
          sentNote.classList.add("is-visible");
        })
        .catch(function () {
          errorNote.classList.add("is-visible");
        })
        .then(function () {
          submitBtn.disabled = false;
          submitBtn.textContent = t("contact.form.submit");
        });
    });
  }

  /* ---------------- Animated satellite view ---------------- */

  // Plays once, when most of the view is on screen (timeline lives in CSS)
  var satView = document.getElementById("satView");
  if (satView) {
    if ("IntersectionObserver" in window) {
      var satObserver = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            satView.classList.add("is-live");
            satObserver.disconnect();
          }
        });
      }, { threshold: 0.55 });
      satObserver.observe(satView);
    } else {
      satView.classList.add("is-live");
    }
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

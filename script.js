/* ============================================================
   Antonio F. Tepace — Portfolio
   script.js
   ============================================================ */
(function () {
  "use strict";

  var header    = document.getElementById("siteHeader");
  var navToggle = document.getElementById("navToggle");
  var nav       = document.getElementById("primaryNav");
  var yearEl    = document.getElementById("year");

  /* ---------- Footer year ---------- */
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  /* ---------- Sticky header state ---------- */
  function onScroll() {
    if (!header) return;
    header.classList.toggle("is-scrolled", window.scrollY > 8);
  }
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });

  /* ---------- Mobile navigation ---------- */
  if (navToggle && nav) {
    navToggle.addEventListener("click", function () {
      var open = nav.classList.toggle("is-open");
      navToggle.setAttribute("aria-expanded", String(open));
    });

    nav.addEventListener("click", function (e) {
      if (e.target && e.target.tagName === "A") {
        nav.classList.remove("is-open");
        navToggle.setAttribute("aria-expanded", "false");
      }
    });

    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && nav.classList.contains("is-open")) {
        nav.classList.remove("is-open");
        navToggle.setAttribute("aria-expanded", "false");
      }
    });
  }

  /* ---------- Reveal on scroll ---------- */
  var reveals = document.querySelectorAll(".reveal");

  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -8% 0px" }
    );

    reveals.forEach(function (el) { io.observe(el); });
  } else {
    reveals.forEach(function (el) { el.classList.add("is-visible"); });
  }

  /* ---------- Active nav link ---------- */
  var sections = Array.prototype.slice.call(
    document.querySelectorAll("section[id]")
  );
  var links = Array.prototype.slice.call(
    document.querySelectorAll(".nav a")
  );

  function spy() {
    var y = window.scrollY + 140;
    var current = "";

    sections.forEach(function (s) {
      if (s.offsetTop <= y) current = s.id;
    });

    links.forEach(function (l) {
      l.classList.toggle("is-active", l.getAttribute("href") === "#" + current);
    });
  }

  if (sections.length && links.length) {
    spy();
    window.addEventListener("scroll", spy, { passive: true });
  }

  /* ---------- Avatar fallback ---------- */
  var avatar   = document.getElementById("avatar");
  var fallback = document.getElementById("avatarFallback");

  if (avatar && fallback) {
    var showFallback = function () {
      avatar.style.display = "none";
      fallback.hidden = false;
    };

    avatar.addEventListener("error", showFallback);

    if (avatar.complete && avatar.naturalWidth === 0) {
      showFallback();
    }
  }
})();
/**
 * Inline vanilla JS for theme toggle, mobile menu, hero tabs,
 * reveal-on-scroll, and active nav highlighting.
 */
export const scriptJs = `
(function () {
  var root = document.documentElement;
  var themeBtn = document.getElementById("themeToggle");
  var sunIcon = document.getElementById("iconSun");
  var moonIcon = document.getElementById("iconMoon");

  function applyTheme(theme) {
    if (theme === "light") {
      root.setAttribute("data-theme", "light");
      if (sunIcon) sunIcon.style.display = "none";
      if (moonIcon) moonIcon.style.display = "inline";
    } else {
      root.removeAttribute("data-theme");
      if (sunIcon) sunIcon.style.display = "inline";
      if (moonIcon) moonIcon.style.display = "none";
    }
  }

  try {
    var saved = localStorage.getItem("portfolio-theme");
    if (saved === "light" || saved === "dark") applyTheme(saved);
  } catch (e) {}

  if (themeBtn) {
    themeBtn.addEventListener("click", function () {
      var isLight = root.getAttribute("data-theme") === "light";
      var next = isLight ? "dark" : "light";
      applyTheme(next);
      try { localStorage.setItem("portfolio-theme", next); } catch (e) {}
    });
  }

  // Mobile menu
  var menuBtn = document.getElementById("menuBtn");
  var navLinks = document.getElementById("navLinks");
  if (menuBtn && navLinks) {
    menuBtn.addEventListener("click", function () {
      var open = navLinks.classList.toggle("open");
      menuBtn.setAttribute("aria-expanded", String(open));
    });
    navLinks.querySelectorAll("a").forEach(function (a) {
      a.addEventListener("click", function () {
        navLinks.classList.remove("open");
        menuBtn.setAttribute("aria-expanded", "false");
      });
    });
  }

  // Hero tab widget (keyboard accessible)
  var tabs = Array.prototype.slice.call(document.querySelectorAll("[role='tab']"));
  var panels = Array.prototype.slice.call(document.querySelectorAll("[role='tabpanel']"));
  function activateTab(idx) {
    tabs.forEach(function (t, i) {
      var active = i === idx;
      t.setAttribute("aria-selected", String(active));
      t.setAttribute("tabindex", active ? "0" : "-1");
      if (panels[i]) panels[i].hidden = !active;
    });
  }
  tabs.forEach(function (tab, idx) {
    tab.addEventListener("click", function () { activateTab(idx); });
    tab.addEventListener("keydown", function (e) {
      if (e.key === "ArrowRight") {
        e.preventDefault();
        var next = (idx + 1) % tabs.length;
        activateTab(next);
        tabs[next].focus();
      } else if (e.key === "ArrowLeft") {
        e.preventDefault();
        var prev = (idx - 1 + tabs.length) % tabs.length;
        activateTab(prev);
        tabs[prev].focus();
      }
    });
  });

  // Reveal on scroll
  var reveals = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1 });
    reveals.forEach(function (el) { io.observe(el); });
  } else {
    reveals.forEach(function (el) { el.classList.add("visible"); });
  }

  // Active nav highlighting
  var navItems = Array.prototype.slice.call(document.querySelectorAll(".nav-link"));
  var sections = navItems.map(function (a) {
    var id = a.getAttribute("href").slice(1);
    return document.getElementById(id);
  });
  function updateActiveNav() {
    var scrollY = window.scrollY + 120;
    var activeIdx = 0;
    sections.forEach(function (sec, i) {
      if (sec && sec.offsetTop <= scrollY) activeIdx = i;
    });
    navItems.forEach(function (a, i) {
      var isAct = i === activeIdx;
      a.classList.toggle("active", isAct);
      if (isAct) a.setAttribute("aria-current", "page");
      else a.removeAttribute("aria-current");
    });
  }
  window.addEventListener("scroll", updateActiveNav, { passive: true });
  updateActiveNav();
})();
`;

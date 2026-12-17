/* ============================================================
   Yousef Ammar — Portfolio
   Theme switching, navigation, scroll state, and footer year.
   ============================================================ */

(function () {
  'use strict';

  var root = document.documentElement;
  var themeKey = 'ya-portfolio-theme';
  var themeToggle = document.querySelector('[data-theme-toggle]');
  var themeColor = document.getElementById('theme-color');
  var themeStatus = document.getElementById('theme-status');
  var themeTransitionTimer = null;

  function getTheme() {
    return root.getAttribute('data-theme') === 'dark' ? 'dark' : 'light';
  }

  function storeTheme(theme) {
    try {
      localStorage.setItem(themeKey, theme);
    } catch (error) {
      /* The site still works when storage is unavailable. */
    }
  }

  function applyTheme(theme, options) {
    var settings = options || {};
    var isDark = theme === 'dark';

    root.setAttribute('data-theme', isDark ? 'dark' : 'light');

    if (settings.persist) {
      storeTheme(isDark ? 'dark' : 'light');
    }

    if (themeToggle) {
      themeToggle.setAttribute('aria-checked', isDark ? 'true' : 'false');
      themeToggle.setAttribute('title', isDark ? 'Switch to light theme' : 'Switch to dark theme');
    }

    if (themeColor) {
      themeColor.setAttribute('content', isDark ? '#151917' : '#F7F4EE');
    }

    if (themeStatus && settings.announce) {
      themeStatus.textContent = isDark ? 'Dark theme enabled.' : 'Light theme enabled.';
    }
  }

  function switchTheme() {
    var nextTheme = getTheme() === 'dark' ? 'light' : 'dark';

    /* Animate colors only for the duration of the switch. */
    root.classList.add('theme-transition');
    window.clearTimeout(themeTransitionTimer);
    themeTransitionTimer = window.setTimeout(function () {
      root.classList.remove('theme-transition');
    }, 320);

    applyTheme(nextTheme, { persist: true, announce: true });
  }

  if (themeToggle) {
    applyTheme(getTheme(), { persist: false, announce: false });
    themeToggle.addEventListener('click', switchTheme);
  }

  /* Keep multiple open tabs in sync. */
  window.addEventListener('storage', function (event) {
    if (event.key !== themeKey) {
      return;
    }

    if (event.newValue === 'dark' || event.newValue === 'light') {
      applyTheme(event.newValue, { persist: false, announce: false });
    }
  });

  /* ---------- Header scroll state ---------- */
  var header = document.querySelector('[data-header]');
  var scrollTicking = false;

  function updateHeader() {
    if (header) {
      header.classList.toggle('is-scrolled', window.scrollY > 8);
    }
  }

  /* ---------- Active section navigation ---------- */
  var navLinks = Array.prototype.slice.call(document.querySelectorAll('[data-nav-link]'));
  var navSections = navLinks
    .map(function (link) {
      var href = link.getAttribute('href');
      return href && href.charAt(0) === '#' ? document.querySelector(href) : null;
    })
    .filter(Boolean);

  function setActiveSection(sectionId) {
    navLinks.forEach(function (link) {
      var isActive = link.getAttribute('href') === '#' + sectionId;
      link.classList.toggle('is-active', isActive);

      if (isActive) {
        link.setAttribute('aria-current', 'location');
      } else {
        link.removeAttribute('aria-current');
      }
    });
  }

  function updateActiveSection() {
    if (!navSections.length) {
      return;
    }

    var headerHeight = header ? header.offsetHeight : 0;
    var probeLine = headerHeight + Math.min(window.innerHeight * 0.28, 180);
    var currentSection = navSections[0].id;

    navSections.forEach(function (section) {
      if (section.getBoundingClientRect().top <= probeLine) {
        currentSection = section.id;
      }
    });

    var documentHeight = Math.max(
      document.body.scrollHeight,
      document.documentElement.scrollHeight
    );

    if (window.innerHeight + window.scrollY >= documentHeight - 4) {
      currentSection = navSections[navSections.length - 1].id;
    }

    setActiveSection(currentSection);
  }

  function handleScroll() {
    if (scrollTicking) {
      return;
    }

    scrollTicking = true;
    window.requestAnimationFrame(function () {
      updateHeader();
      updateActiveSection();
      scrollTicking = false;
    });
  }

  window.addEventListener('scroll', handleScroll, { passive: true });
  window.addEventListener('resize', handleScroll);

  /* ---------- Mobile navigation ---------- */
  var nav = document.querySelector('[data-nav]');
  var navToggle = document.querySelector('[data-nav-toggle]');
  var main = document.getElementById('main');
  var footer = document.querySelector('.site-footer');
  var desktopQuery = window.matchMedia('(min-width: 901px)');

  function isNavOpen() {
    return Boolean(nav && nav.classList.contains('is-open'));
  }

  function setPageInert(isInert) {
    if (main) {
      main.inert = isInert;
    }
    if (footer) {
      footer.inert = isInert;
    }
  }

  function openNav() {
    if (!nav || !navToggle) {
      return;
    }

    nav.classList.add('is-open');
    navToggle.setAttribute('aria-expanded', 'true');
    navToggle.setAttribute('aria-label', 'Close menu');
    document.body.classList.add('nav-open');
    setPageInert(true);
  }

  function closeNav(options) {
    var settings = options || {};

    if (!nav || !navToggle) {
      return;
    }

    nav.classList.remove('is-open');
    navToggle.setAttribute('aria-expanded', 'false');
    navToggle.setAttribute('aria-label', 'Open menu');
    document.body.classList.remove('nav-open');
    setPageInert(false);

    if (settings.returnFocus) {
      navToggle.focus();
    }
  }

  if (nav && navToggle) {
    navToggle.addEventListener('click', function (event) {
      if (isNavOpen()) {
        closeNav();
        return;
      }

      openNav();

      /* Move keyboard focus into the opened menu. */
      if (event.detail === 0) {
        var firstLink = nav.querySelector('a');
        if (firstLink) {
          window.requestAnimationFrame(function () {
            firstLink.focus();
          });
        }
      }
    });

    nav.addEventListener('click', function (event) {
      var link = event.target.closest('a[href^="#"]');

      if (!link) {
        return;
      }

      var targetId = link.getAttribute('href');
      var target = targetId ? document.querySelector(targetId) : null;
      var activatedWithKeyboard = event.detail === 0;

      closeNav();

      if (activatedWithKeyboard && target) {
        target.setAttribute('tabindex', '-1');
        target.focus({ preventScroll: true });
      }
    });

    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape' && isNavOpen()) {
        closeNav({ returnFocus: true });
      }
    });

    document.addEventListener('click', function (event) {
      if (isNavOpen() && !event.target.closest('.site-header')) {
        closeNav();
      }
    });

    var handleDesktopChange = function (event) {
      if (event.matches) {
        closeNav();
      }
    };

    if (typeof desktopQuery.addEventListener === 'function') {
      desktopQuery.addEventListener('change', handleDesktopChange);
    } else if (typeof desktopQuery.addListener === 'function') {
      desktopQuery.addListener(handleDesktopChange);
    }
  }

  /* ---------- Footer year ---------- */
  var year = new Date().getFullYear();
  Array.prototype.forEach.call(document.querySelectorAll('[data-year]'), function (element) {
    element.textContent = String(year);
  });

  /* ---------- Initial state ---------- */
  updateHeader();
  updateActiveSection();
})();

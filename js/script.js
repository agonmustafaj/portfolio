/* ============================================
   AGON MUSTAFAJ, Portfolio Scripts
   ============================================ */

(function () {
  'use strict';

  /* Pages that already load script.js pick up GA4 event tracking here.
     The homepage loads analytics-events.js directly, because it does not use script.js. */
  if (document.head && !window.__agonGaEvents && !document.querySelector('script[src*="analytics-events.js"]')) {
    var gaEvents = document.createElement('script');
    gaEvents.src = location.hostname === 'agodev.agonmustafaj.com'
      ? 'https://agonmustafaj.com/js/analytics-events.js?v=20261217ga'
      : '/js/analytics-events.js?v=20261217ga';
    gaEvents.defer = true;
    document.head.appendChild(gaEvents);
  }

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const isTouchDevice = 'ontouchstart' in window || navigator.maxTouchPoints > 0;
  const isMobile = window.innerWidth <= 1024;

  /* --- SVG Icons --- */
  const icons = {
    linkedin: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 114.126 0 2.063 2.063 0 01-2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>',
    facebook: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/></svg>',
    github: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297z"/></svg>',
    instagram: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z"/></svg>',
    youtube: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M23.498 6.186a3.016 3.016 0 00-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 00.502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 002.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 002.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/></svg>',
    email: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>',
    sun: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="5"/><line x1="12" y1="1" x2="12" y2="3"/><line x1="12" y1="21" x2="12" y2="23"/><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/><line x1="1" y1="12" x2="3" y2="12"/><line x1="21" y1="12" x2="23" y2="12"/><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/></svg>',
    moon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 12.79A9 9 0 1111.21 3 7 7 0 0021 12.79z"/></svg>',
    build: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M2 20h20M5 20V8l7-5 7 5v12"/></svg>',
    optimize: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>',
    analyze: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="18" y1="20" x2="18" y2="10"/><line x1="12" y1="20" x2="12" y2="4"/><line x1="6" y1="20" x2="6" y2="14"/></svg>',
    explore: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76"/></svg>',
    design: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 19l7-7 3 3-7 7-3-3z"/><path d="M18 13l-1.5-7.5L2 2l3.5 14.5L13 18l5-5z"/></svg>'
  };

  function tx(key, fallback) {
    if (typeof t === 'function') {
      var val = t(key);
      if (val) return val;
    }
    return fallback || '';
  }

  /* --- Theme --- */
  const systemLight = window.matchMedia('(prefers-color-scheme: light)');

  function savedTheme() {
    try { return localStorage.getItem('theme'); } catch (e) { return null; }
  }

  function applyTheme(theme) {
    document.documentElement.setAttribute('data-theme', theme);
    updateThemeIcon(theme);
  }

  function initTheme() {
    if (document.body.classList.contains('site-redesign') || document.body.classList.contains('home-redesign')) {
      applyTheme('dark');
      return;
    }
    applyTheme(savedTheme() || (systemLight.matches ? 'light' : 'dark'));
    systemLight.addEventListener('change', function (e) {
      if (!savedTheme()) applyTheme(e.matches ? 'light' : 'dark');
    });
  }

  function updateThemeIcon(theme) {
    const btn = document.querySelector('.theme-toggle');
    if (!btn) return;
    btn.innerHTML = theme === 'dark' ? icons.sun : icons.moon;
    btn.setAttribute('aria-pressed', theme === 'light' ? 'true' : 'false');
  }

  function toggleTheme() {
    const current = document.documentElement.getAttribute('data-theme') || 'dark';
    const next = current === 'dark' ? 'light' : 'dark';
    try { localStorage.setItem('theme', next); } catch (e) {}
    applyTheme(next);
  }

  var PROFILE_ORIGIN = 'https://agonmustafaj.com';
  var AGODEV_ORIGIN = 'https://agodev.agonmustafaj.com';

  function onAgodevHost() {
    return location.hostname === 'agodev.agonmustafaj.com' || location.hostname === 'agodev.pages.dev';
  }

  function profileHref(path) {
    if (!path || path.indexOf('http') === 0) return path;
    return onAgodevHost() ? PROFILE_ORIGIN + path : path;
  }

  function assetHref(path) {
    return onAgodevHost() ? PROFILE_ORIGIN + path : path;
  }

  function agodevHref(path) {
    if (!path || path.indexOf('http') === 0) return path;
    return AGODEV_ORIGIN + path;
  }

  function contactHref() {
    /* Absolute on AgoDev so the portfolio-path rewriter cannot send Contact to the personal site. */
    return onAgodevHost() ? agodevHref('/contact/') : '/contact/';
  }

  function homeHref() {
    return onAgodevHost() ? agodevHref('/') : profileHref('/');
  }

  /* Redesign chrome. Profile pages stay on the profile host; work stays on AgoDev. */
  var redesignNavLinks = [
    { label: 'Home', href: '/', page: 'home' },
    { label: 'About', href: '/about/', page: 'about' },
    { label: 'Expertise', href: '/skills/', page: 'skills' },
    { label: 'Experience', href: '/experience/', page: 'experience' },
    { label: 'Education', href: '/education/', page: 'education' },
    { label: 'Certifications', href: '/certifications/', page: 'certifications' },
    { label: 'AgoDev', href: 'https://agodev.agonmustafaj.com/', page: 'agodev' },
    { label: 'Blog', href: '/blog/', page: 'blog' }
  ];

  /* Absolute AgoDev URLs: root-relative "/" is rewritten to agonmustafaj.com by AgoDev pages. */
  var agodevNavLinks = [
    { label: 'Home', href: AGODEV_ORIGIN + '/', page: 'home' },
    { label: 'Projects', href: AGODEV_ORIGIN + '/projects/', page: 'projects' },
    { label: 'Case Studies', href: AGODEV_ORIGIN + '/case-studies/', page: 'case-studies' },
    { label: 'Services', href: AGODEV_ORIGIN + '/service/', page: 'services' },
    { label: 'Agon Mustafaj', href: PROFILE_ORIGIN + '/', page: 'profile-home' }
  ];

  function isRedesignPage() {
    return document.body.classList.contains('site-redesign') || document.body.classList.contains('home-redesign');
  }

  function isAgencyServicePage(activePage) {
    return activePage === 'agodev-service' ||
      activePage === 'services' ||
      activePage === 'improve' ||
      activePage === 'seo-kosovo' ||
      activePage === 'technicalSeoConsultant' ||
      activePage === 'aiSearchOptimization' ||
      activePage === 'schemaMarkupService' ||
      activePage === 'coreWebVitals' ||
      activePage === 'freelancer';
  }

  function navPageActive(linkPage, activePage) {
    if (onAgodevHost()) {
      if (linkPage === 'home' && (activePage === 'home' || activePage === 'agodev')) return true;
      if (linkPage === 'projects' && activePage === 'projects') return true;
      if (linkPage === 'case-studies' && activePage === 'case-studies') return true;
      if (linkPage === 'services' && isAgencyServicePage(activePage)) return true;
      return linkPage === activePage;
    }
    if (linkPage === activePage) return true;
    if (activePage === 'services' && linkPage === 'skills') return true;
    if ((activePage === 'improve' || activePage === 'seo-kosovo') && linkPage === 'skills') return true;
    return false;
  }

  /* --- Navbar --- */
  function renderNavbar(activePage) {
    const header = document.getElementById('site-header');
    if (!header) return;

    if (isRedesignPage()) {
      var navSource = onAgodevHost() ? agodevNavLinks : redesignNavLinks;
      const links = navSource.map(function (link) {
        var active = navPageActive(link.page, activePage);
        var href = onAgodevHost()
          ? link.href
          : (link.page === 'agodev' ? link.href : profileHref(link.href));
        return '<a href="' + href + '"' + (active ? ' class="is-active" aria-current="page"' : '') + '>' + link.label + '</a>';
      }).join('');
      var langSwitch = typeof I18N !== 'undefined' ? I18N.langSwitcherMarkup() : '';
      var logoHref = homeHref();
      var logoAria = onAgodevHost() ? 'AgoDev Home' : 'Agon Mustafaj Home';
      /* AgoDev shows the AM mark only; profile chrome keeps the full wordmark. */
      var logoImg = onAgodevHost()
        ? (
          '<img src="' + assetHref('/assets/images/logo-nav-mark-168.png') + '" srcset="' +
            assetHref('/assets/images/logo-nav-mark-168.png') + ' 82w, ' +
            assetHref('/assets/images/logo-nav-mark-336.png') + ' 164w, ' +
            assetHref('/assets/images/logo-nav-mark-536.png') + ' 263w" sizes="82px" alt="AgoDev" width="82" height="36" decoding="async">'
        )
        : (
          '<img src="' + assetHref('/assets/images/logo-nav-dark-168.png') + '" srcset="' +
            assetHref('/assets/images/logo-nav-dark-168.png') + ' 166w, ' +
            assetHref('/assets/images/logo-nav-dark-336.png') + ' 333w, ' +
            assetHref('/assets/images/logo-nav-dark-536.png') + ' 536w" sizes="(max-width: 1099px) min(168px, 46vw), 168px" alt="Agon Mustafaj" width="168" height="36" decoding="async">'
        );

      header.innerHTML =
        '<div id="hr-progress" class="hr-progress" aria-hidden="true"></div>' +
        '<header id="hr-nav" class="hr-nav">' +
          '<div class="hr-container hr-nav-inner">' +
            '<a href="' + logoHref + '" class="hr-nav-logo" aria-label="' + logoAria + '">' +
              logoImg +
            '</a>' +
            '<nav class="hr-nav-links" aria-label="Main navigation">' + links + '</nav>' +
            '<div class="hr-nav-actions">' +
              langSwitch +
              '<a href="' + contactHref() + '" class="hr-btn hr-btn-primary hr-btn-sm"' + (activePage === 'contact' ? ' aria-current="page"' : '') + '>Contact</a>' +
              '<button type="button" class="hr-hamburger" id="hr-hamburger" aria-label="Open menu" aria-expanded="false" aria-controls="hr-mobile-menu">' +
                '<span></span><span></span><span></span>' +
              '</button>' +
            '</div>' +
          '</div>' +
        '</header>' +
        '<div class="hr-mobile-menu" id="hr-mobile-menu" role="navigation" aria-label="Mobile navigation">' +
          links +
          '<a href="' + contactHref() + '"' + (activePage === 'contact' ? ' class="is-active"' : '') + '>Contact</a>' +
          langSwitch +
        '</div>';

      initRedesignNav();
      if (typeof I18N !== 'undefined') I18N.bindLangSwitcher(header);
      return;
    }

    const links = navLinks.map(function (link) {
      return '<a href="' + link.href + '"' + (link.page === activePage ? ' class="active" aria-current="page"' : '') + '>' + tx('nav.' + link.page, link.label) + '</a>';
    }).join('');

    const mobileLinks = navLinks.map(function (link) {
      return '<a href="' + link.href + '"' + (link.page === activePage ? ' class="active"' : '') + '>' + tx('nav.' + link.page, link.label) + '</a>';
    }).join('');

    var langSwitch = typeof I18N !== 'undefined' ? I18N.langSwitcherMarkup() : '';

    header.innerHTML =
      '<nav class="navbar" role="navigation" aria-label="' + tx('nav.aria', 'Main navigation') + '">' +
        '<div class="container navbar-inner">' +
          '<a href="/" class="nav-logo" aria-label="' + tx('nav.homeAria', 'Agon Mustafaj Home') + '">' +
            '<img class="logo-dark" src="/assets/images/logo-nav-dark.png" alt="Agon Mustafaj logo" width="277" height="60">' +
            '<img class="logo-light" src="/assets/images/logo-nav-light.webp" alt="Agon Mustafaj logo" width="277" height="60">' +
          '</a>' +
          '<div class="nav-links">' + links + '</div>' +
          '<div class="nav-actions">' +
            langSwitch +
            '<button class="theme-toggle" aria-label="' + tx('nav.toggleTheme', 'Toggle theme') + '" title="' + tx('nav.toggleTheme', 'Toggle theme') + '"></button>' +
            '<a href="/cv/" class="btn btn-secondary btn-sm">' + tx('ui.downloadCv', 'Resume') + '</a>' +
            '<button class="nav-hamburger" aria-label="' + tx('nav.openMenu', 'Open menu') + '" aria-expanded="false">' +
              '<span></span><span></span><span></span>' +
            '</button>' +
          '</div>' +
        '</div>' +
      '</nav>' +
      '<div class="mobile-menu" role="navigation" aria-label="' + tx('nav.mobileAria', 'Mobile navigation') + '">' +
        mobileLinks +
        langSwitch +
        '<a href="/cv/" class="btn btn-primary" style="margin-top:1rem">' + tx('ui.downloadCv', 'Resume') + '</a>' +
      '</div>';

    const themeBtn = header.querySelector('.theme-toggle');
    if (themeBtn) themeBtn.addEventListener('click', toggleTheme);

    const hamburger = header.querySelector('.nav-hamburger');
    const mobileMenu = header.querySelector('.mobile-menu');
    if (hamburger && mobileMenu) {
      hamburger.addEventListener('click', function () {
        const isOpen = mobileMenu.classList.toggle('open');
        hamburger.classList.toggle('active', isOpen);
        hamburger.setAttribute('aria-expanded', isOpen);
        document.body.style.overflow = isOpen ? 'hidden' : '';
      });
      mobileMenu.querySelectorAll('a').forEach(function (a) {
        a.addEventListener('click', function () {
          mobileMenu.classList.remove('open');
          hamburger.classList.remove('active');
          hamburger.setAttribute('aria-expanded', 'false');
          document.body.style.overflow = '';
        });
      });
    }

    initNavbarScroll();
    if (typeof I18N !== 'undefined') I18N.bindLangSwitcher(header);
  }

  function initRedesignNav() {
    var nav = document.getElementById('hr-nav');
    var hamburger = document.getElementById('hr-hamburger');
    var mobile = document.getElementById('hr-mobile-menu');
    var bar = document.getElementById('hr-progress');
    if (typeof window.addEventListener !== 'function') return;

    function onScroll() {
      if (nav) nav.classList.toggle('is-scrolled', window.scrollY > 40);
      if (bar) {
        var doc = document.documentElement;
        var max = doc.scrollHeight - window.innerHeight;
        bar.style.width = (max > 0 ? (window.scrollY / max) * 100 : 0) + '%';
      }
    }
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    if (hamburger && mobile) {
      function setMenuOpen(open) {
        mobile.classList.toggle('is-open', open);
        hamburger.classList.toggle('is-open', open);
        hamburger.setAttribute('aria-expanded', open ? 'true' : 'false');
        document.body.classList.toggle('hr-menu-open', open);
        document.body.style.overflow = open ? 'hidden' : '';
      }
      hamburger.addEventListener('click', function () {
        setMenuOpen(!mobile.classList.contains('is-open'));
      });
      mobile.querySelectorAll('a').forEach(function (a) {
        a.addEventListener('click', function () {
          setMenuOpen(false);
        });
      });
    }
  }

  function initNavbarScroll() {
    const navbar = document.querySelector('.navbar');
    if (!navbar) return;

    function onScroll() {
      navbar.classList.toggle('scrolled', window.scrollY > 50);
    }
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  function initBackToTop() {
    var btn = document.getElementById('hr-back-top');
    if (!btn || btn.getAttribute('data-hr-back-bound') === '1') return;
    btn.setAttribute('data-hr-back-bound', '1');
    btn.addEventListener('click', function () {
      window.scrollTo({ top: 0, behavior: prefersReducedMotion ? 'auto' : 'smooth' });
      if (location.hash && history.replaceState) {
        history.replaceState(null, '', location.pathname + location.search);
      }
    });
    function onScroll() {
      var show = window.scrollY > 480;
      btn.classList.toggle('is-visible', show);
      btn.style.bottom = '';
      if (!show) return;
      /* Only lift when the fixed control would cover LinkedIn / Facebook */
      var socials = document.querySelector('.hr-footer-socials');
      if (!socials) return;
      var b = btn.getBoundingClientRect();
      var s = socials.getBoundingClientRect();
      var overlaps = !(b.right < s.left || b.left > s.right || b.bottom < s.top || b.top > s.bottom);
      if (!overlaps) return;
      btn.style.bottom = Math.max(20, window.innerHeight - s.top + 12) + 'px';
    }
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    onScroll();
  }

  /* --- Footer --- */
  /* The SEO case study page keeps its footer exactly as published, so the hub link is left off there. */
  function caseStudiesFooterLink() {
    var path = typeof location !== 'undefined' && location.pathname ? location.pathname : '';
    if (path.replace(/index\.html$/, '') === '/case-studies/on-page-technical-seo-ai-search/') return '';
    return '<a href="https://agodev.agonmustafaj.com/case-studies/">' + tx('ui.caseStudies', 'Case Studies') + '</a>';
  }

  function renderFooter() {
    const footer = document.getElementById('site-footer');
    if (!footer) return;

    if (isRedesignPage()) {
      var footerNav = onAgodevHost()
        ? (
          '<a href="' + agodevHref('/') + '">Home</a>' +
          '<a href="' + agodevHref('/projects/') + '">Projects</a>' +
          '<a href="' + agodevHref('/case-studies/') + '">Case Studies</a>' +
          '<a href="' + agodevHref('/service/') + '">Services</a>' +
          '<a href="' + PROFILE_ORIGIN + '/">Agon Mustafaj</a>' +
          '<a href="' + agodevHref('/contact/') + '">Contact</a>'
        )
        : (
          '<a href="' + profileHref('/about/') + '">About</a>' +
          '<a href="' + profileHref('/skills/') + '">Expertise</a>' +
          '<a href="https://agodev.agonmustafaj.com/projects/">Projects</a>' +
          '<a href="' + profileHref('/experience/') + '">Experience</a>' +
          '<a href="' + profileHref('/education/') + '">Education</a>' +
          '<a href="' + profileHref('/certifications/') + '">Certifications</a>' +
          '<a href="https://agodev.agonmustafaj.com/">AgoDev</a>' +
          '<a href="https://agodev.agonmustafaj.com/service/">Services</a>' +
          '<a href="' + profileHref('/blog/') + '">Blog</a>' +
          '<a href="https://agodev.agonmustafaj.com/case-studies/on-page-technical-seo-ai-search/">SEO Case Study</a>' +
          caseStudiesFooterLink() +
          '<a href="' + contactHref() + '">Contact</a>' +
          '<a href="' + profileHref('/cv/') + '">Resume</a>' +
          '<a href="' + profileHref('/privacy/') + '">Privacy</a>' +
          '<a href="' + profileHref('/license/') + '">License</a>'
        );

      footer.innerHTML =
        '<footer class="hr-footer">' +
          '<div class="hr-container">' +
            '<div class="hr-footer-top">' +
              '<div class="hr-footer-brand">' +
                '<a href="' + homeHref() + '" class="hr-wordmark">AGON<span>.</span></a>' +
                '<p>SEO Expert and Web Developer. Search visibility and websites through AgoDev.</p>' +
              '</div>' +
              '<nav class="hr-footer-nav" aria-label="Footer">' +
                footerNav +
              '</nav>' +
            '</div>' +
            '<div class="hr-footer-bottom">' +
              '<span>&copy; 2026 Agon Mustafaj</span>' +
              '<div class="hr-footer-socials">' +
                '<a href="https://www.linkedin.com/in/agon-mustafaj/" target="_blank" rel="noopener noreferrer me" aria-label="LinkedIn">' + icons.linkedin + '</a>' +
                '<a href="https://www.facebook.com/agon.mustafaj.03/" target="_blank" rel="noopener noreferrer me" aria-label="Facebook">' + icons.facebook + '</a>' +
              '</div>' +
            '</div>' +
          '</div>' +
        '</footer>' +
        '<button type="button" class="hr-back-top" id="hr-back-top" aria-label="Back to top">↑</button>';

      initBackToTop();
      return;
    }

    const socials = socialLinks.filter(function (s) { return s.active && s.url; }).map(function (s) {
      return '<a href="' + s.url + '" target="_blank" rel="noopener noreferrer me" aria-label="' + s.name + '">' + icons[s.icon] + '</a>';
    }).join('');

    footer.innerHTML =
      '<footer class="footer">' +
        '<div class="container">' +
          '<div class="footer-grid">' +
            '<div class="footer-brand">' +
              '<h3>' + profile.name + '</h3>' +
              '<p>' + tx('profile.headline', profile.headline) + '</p>' +
              '<p style="margin-top:0.75rem;font-style:italic">' + tx('footer.tagline', 'SEO and web development for businesses, through AgoDev.') + '</p>' +
            '</div>' +
            '<div class="footer-links">' +
              '<h3>' + tx('footer.navigation', 'Navigation') + '</h3>' +
              '<a href="https://agodev.agonmustafaj.com/">' + tx('nav.agodev', 'AgoDev') + '</a>' +
              '<a href="https://agodev.agonmustafaj.com/service/">' + tx('nav.services', 'Services') + '</a>' +
              '<a href="https://agodev.agonmustafaj.com/improve-seo/">' + tx('footer.improveSeo', 'SEO audit & fixes') + '</a>' +
              '<a href="https://agodev.agonmustafaj.com/seo-freelancer-kosovo/">' + tx('footer.seoKosovo', 'SEO freelancer Kosovo') + '</a>' +
              '<a href="/about/">' + tx('nav.about', 'About') + '</a>' +
              '<a href="https://agodev.agonmustafaj.com/">' + tx('nav.projects', 'Projects') + '</a>' +
              '<a href="/skills/">' + tx('nav.skills', 'Skills') + '</a>' +
              '<a href="/contact/">' + tx('nav.contact', 'Contact') + '</a>' +
            '</div>' +
            '<div class="footer-links">' +
              '<h3>' + tx('footer.more', 'More') + '</h3>' +
              '<a href="/experience/">' + tx('nav.experience', 'Experience') + '</a>' +
              '<a href="/education/">' + tx('nav.education', 'Education') + '</a>' +
              '<a href="/certifications/">' + tx('nav.certifications', 'Certifications') + '</a>' +
              '<a href="/blog/">' + tx('nav.blog', 'Blog') + '</a>' +
              '<a href="https://agodev.agonmustafaj.com/case-studies/on-page-technical-seo-ai-search/">SEO Case Study</a>' +
              caseStudiesFooterLink() +
              '<a href="/cv/">' + tx('footer.resume', 'Resume') + '</a>' +
              '<a href="https://agodev.agonmustafaj.com/freelancer-kosove/">' + tx('footer.freelancer', 'Freelancer in Kosovo') + '</a>' +
              '<a href="/privacy/">' + tx('footer.privacy', 'Privacy') + '</a>' +
              '<a href="/license/">' + tx('footer.license', 'Image license') + '</a>' +
            '</div>' +
          '</div>' +
          '<div class="footer-bottom">' +
            '<span>&copy; 2026 ' + profile.name + '</span>' +
            '<div class="footer-socials">' + socials + '</div>' +
          '</div>' +
        '</div>' +
      '</footer>';
  }

  /* --- Custom Cursor --- */
  function initCustomCursor() {
    return;
    if (prefersReducedMotion || isTouchDevice || isMobile) return;

    document.body.classList.add('custom-cursor');

    const dot = document.createElement('div');
    dot.className = 'cursor-dot';
    const ring = document.createElement('div');
    ring.className = 'cursor-ring';
    document.body.appendChild(dot);
    document.body.appendChild(ring);

    let mouseX = 0, mouseY = 0, ringX = 0, ringY = 0;

    document.addEventListener('mousemove', function (e) {
      mouseX = e.clientX;
      mouseY = e.clientY;
      dot.style.left = mouseX + 'px';
      dot.style.top = mouseY + 'px';
    });

    function animateRing() {
      ringX += (mouseX - ringX) * 0.15;
      ringY += (mouseY - ringY) * 0.15;
      ring.style.left = ringX + 'px';
      ring.style.top = ringY + 'px';
      requestAnimationFrame(animateRing);
    }
    animateRing();

    document.querySelectorAll('a, button, .btn, .skill-node, .browser-mockup, .what-i-do-card').forEach(function (el) {
      el.addEventListener('mouseenter', function () { ring.classList.add('hover'); });
      el.addEventListener('mouseleave', function () { ring.classList.remove('hover'); });
    });
  }

  /* --- Wallet 3D Interaction --- */
  function initWallet() {
    const wallet = document.querySelector('.wallet-card');
    if (!wallet || isMobile || prefersReducedMotion) return;

    wallet.addEventListener('mousemove', function (e) {
      const rect = wallet.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const centerX = rect.width / 2;
      const centerY = rect.height / 2;
      const rotateX = ((y - centerY) / centerY) * -8;
      const rotateY = ((x - centerX) / centerX) * 8;

      wallet.style.setProperty('--mouse-x', (x / rect.width * 100) + '%');
      wallet.style.setProperty('--mouse-y', (y / rect.height * 100) + '%');
      wallet.style.transform = 'rotateX(' + rotateX + 'deg) rotateY(' + rotateY + 'deg)';
    });

    wallet.addEventListener('mouseleave', function () {
      wallet.style.transform = 'rotateX(0) rotateY(0)';
    });
  }

  /* --- Share Modal --- */
  function initShareModal() {
    const shareBtns = document.querySelectorAll('[data-share]');
    if (!shareBtns.length) return;

    let overlay = document.getElementById('share-modal');
    if (!overlay) {
      overlay = document.createElement('div');
      overlay.id = 'share-modal';
      overlay.className = 'modal-overlay';
      overlay.setAttribute('role', 'dialog');
      overlay.setAttribute('aria-label', tx('share.aria', 'Share profile'));
      overlay.innerHTML =
        '<div class="modal">' +
          '<button class="modal-close" aria-label="' + tx('share.close', 'Close') + '">&times;</button>' +
          '<h3>' + tx('share.title', 'Share Profile') + '</h3>' +
          '<div class="modal-actions">' +
            '<button class="btn btn-secondary" data-copy-url>' + tx('share.copy', 'Copy Website URL') + '</button>' +
            '<a href="' + profile.linkedin + '" target="_blank" rel="noopener noreferrer" class="btn btn-secondary">' + tx('share.linkedin', 'Share on LinkedIn') + '</a>' +
            '<a href="' + profile.facebook + '" target="_blank" rel="noopener noreferrer" class="btn btn-secondary">' + tx('share.facebook', 'Share on Facebook') + '</a>' +
            '<a href="mailto:?subject=' + encodeURIComponent(tx('share.mailSubject', profile.name + ' Portfolio')) + '&body=' + encodeURIComponent(SITE_URL) + '" class="btn btn-secondary">' + tx('share.email', 'Share via Email') + '</a>' +
          '</div>' +
        '</div>';
      document.body.appendChild(overlay);
    }

    const closeBtn = overlay.querySelector('.modal-close');
    const copyBtn = overlay.querySelector('[data-copy-url]');

    shareBtns.forEach(function (btn) {
      btn.addEventListener('click', function () {
        overlay.classList.add('open');
      });
    });

    function closeModal() {
      overlay.classList.remove('open');
    }

    closeBtn.addEventListener('click', closeModal);
    overlay.addEventListener('click', function (e) {
      if (e.target === overlay) closeModal();
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && overlay.classList.contains('open')) closeModal();
    });

    if (copyBtn) {
      copyBtn.addEventListener('click', function () {
        navigator.clipboard.writeText(SITE_URL).then(function () {
          showToast(tx('share.copied', 'Link copied!'));
        });
      });
    }
  }

  /* --- Toast --- */
  function showToast(message) {
    let toast = document.querySelector('.toast');
    if (!toast) {
      toast = document.createElement('div');
      toast.className = 'toast';
      document.body.appendChild(toast);
    }
    toast.textContent = message;
    toast.classList.add('show');
    setTimeout(function () { toast.classList.remove('show'); }, 2500);
  }

  /* --- Scroll Reveal --- */
  function initScrollReveal() {
    if (prefersReducedMotion) {
      document.querySelectorAll('.reveal, .timeline-item').forEach(function (el) {
        el.classList.add('visible');
      });
      return;
    }

    const observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0, rootMargin: '0px 0px -40px 0px' });

    document.querySelectorAll('.reveal, .timeline-item').forEach(function (el) {
      observer.observe(el);
    });
  }

  /* --- Magnetic Buttons --- */
  function initMagneticButtons() {
    if (isMobile || prefersReducedMotion) return;

    document.querySelectorAll('.btn-primary, .btn-secondary').forEach(function (btn) {
      btn.addEventListener('mousemove', function (e) {
        const rect = btn.getBoundingClientRect();
        const x = e.clientX - rect.left - rect.width / 2;
        const y = e.clientY - rect.top - rect.height / 2;
        btn.style.transform = 'translate(' + (x * 0.15) + 'px, ' + (y * 0.15) + 'px)';
      });
      btn.addEventListener('mouseleave', function () {
        btn.style.transform = '';
      });
    });
  }

  /* --- Card Tilt --- */
  function initCardTilt() {
    if (isMobile || prefersReducedMotion) return;

    document.querySelectorAll('.card-tilt').forEach(function (card) {
      card.addEventListener('mousemove', function (e) {
        const rect = card.getBoundingClientRect();
        const x = (e.clientX - rect.left) / rect.width - 0.5;
        const y = (e.clientY - rect.top) / rect.height - 0.5;
        card.style.transform = 'perspective(800px) rotateY(' + (x * 6) + 'deg) rotateX(' + (-y * 6) + 'deg)';
      });
      card.addEventListener('mouseleave', function () {
        card.style.transform = '';
      });
    });
  }

  /* --- Terminal Typing --- */
  function initTerminal() {
    const terminal = document.getElementById('terminal-output');
    if (!terminal || prefersReducedMotion) {
      if (terminal) terminal.innerHTML = getTerminalContent();
      return;
    }

    const lines = [
      { prompt: true, text: ' whoami' },
      { output: true, text: profile.name },
      { prompt: true, text: ' focus' },
      { output: true, text: tx('terminal.focus', 'SEO and web development\nWebsites for businesses\nSEO\nAgoDev') },
      { prompt: true, text: ' status' },
      { output: true, text: tx('terminal.status', 'Taking projects...\nBuilding sites...\nShipping...') }
    ];

    let lineIndex = 0;
    let charIndex = 0;
    let currentHTML = '';

    function type() {
      if (lineIndex >= lines.length) return;

      const line = lines[lineIndex];

      if (charIndex === 0) {
        if (line.prompt) {
          currentHTML += '<div class="terminal-line"><span class="terminal-prompt">$</span>';
        } else {
          currentHTML += '<div class="terminal-line terminal-output">';
        }
      }

      const text = line.text;
      if (charIndex < text.length) {
        const ch = text[charIndex];
        if (line.prompt) {
          terminal.innerHTML = currentHTML + text.substring(0, charIndex + 1) + '<span class="terminal-cursor"></span></div>';
        } else {
          terminal.innerHTML = currentHTML + text.substring(0, charIndex + 1).replace(/\n/g, '<br>') + '<span class="terminal-cursor"></span></div>';
        }
        charIndex++;
        setTimeout(type, 40 + Math.random() * 30);
      } else {
        if (line.prompt) {
          currentHTML += text + '</div>';
        } else {
          currentHTML += text.replace(/\n/g, '<br>') + '</div>';
        }
        terminal.innerHTML = currentHTML;
        lineIndex++;
        charIndex = 0;
        setTimeout(type, 400);
      }
    }

    type();
  }

  function getTerminalContent() {
    return '<div class="terminal-line"><span class="terminal-prompt">$</span> whoami</div>' +
      '<div class="terminal-line terminal-output">' + profile.name + '</div>' +
      '<div class="terminal-line"><span class="terminal-prompt">$</span> focus</div>' +
      '<div class="terminal-line terminal-output">' + tx('terminal.focus', 'SEO and web development\nWebsites for businesses\nSEO\nAgoDev').replace(/\n/g, '<br>') + '</div>' +
      '<div class="terminal-line"><span class="terminal-prompt">$</span> status</div>' +
      '<div class="terminal-line terminal-output">' + tx('terminal.status', 'Taking projects...\nBuilding sites...\nShipping...').replace(/\n/g, '<br>') + '</div>';
  }

  /* --- Skills Interaction --- */
  function initSkills() {
    const panel = document.getElementById('skill-detail');
    if (!panel) return;

    const nodes = document.querySelectorAll('.skill-node');
    nodes.forEach(function (node) {
      function showSkill() {
        nodes.forEach(function (n) { n.classList.remove('active'); });
        node.classList.add('active');
        const skillName = node.dataset.skill;
        const skill = skills.find(function (s) { return s.name === skillName; });
        if (!skill) return;

        let projectHTML = '';
        if (skill.project) {
          const proj = projects.find(function (p) { return p.title === skill.project; });
          if (proj) {
            projectHTML = '<div class="skill-project">' + tx('ui.relatedProject', 'Related project:') + ' <a href="' + agodevHref('/projects/' + proj.slug + '/') + '">' + skill.project + '</a></div>';
          }
        }

        panel.innerHTML =
          '<div class="skill-name">' + skill.name + '</div>' +
          '<div class="skill-cat">' + (tx('skillcat.' + skill.category, skill.category) || skill.category) + '</div>' +
          '<div class="skill-desc">' + (tx('skill.' + skill.name, skill.description) || skill.description) + '</div>' +
          projectHTML;
      }

      node.addEventListener('mouseenter', showSkill);
      node.addEventListener('click', showSkill);
      node.addEventListener('focus', showSkill);
    });

    if (nodes.length) {
      nodes[0].dispatchEvent(new Event('mouseenter'));
    }
  }

  function renderSkillList(container) {
    if (!container) return;
    const esc = function (s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;'); };
    const groups = [];
    skills.forEach(function (skill) {
      let group = groups.find(function (g) { return g.category === skill.category; });
      if (!group) {
        group = { category: skill.category, items: [] };
        groups.push(group);
      }
      group.items.push(skill);
    });

    container.innerHTML = groups.map(function (group, index) {
      var headingId = 'skill-dir-' + index;
      return '<section class="skills-directory-group" aria-labelledby="' + headingId + '">' +
        '<h3 id="' + headingId + '" data-i18n="skillcat.' + esc(group.category) + '">' + esc(tx('skillcat.' + group.category, group.category)) + '</h3>' +
        '<ul>' + group.items.map(function (skill) {
          return '<li><strong>' + esc(skill.name) + '</strong>: <span data-i18n="skill.' + esc(skill.name) + '">' + esc(tx('skill.' + skill.name, skill.description)) + '</span></li>';
        }).join('') + '</ul></section>';
    }).join('');
  }

  /* --- SEO Flow --- */
  function initSeoFlow() {
    const steps = document.querySelectorAll('.seo-flow-step');
    steps.forEach(function (step) {
      step.addEventListener('click', function () {
        steps.forEach(function (s) { s.classList.remove('active'); });
        step.classList.add('active');
      });
    });
    if (steps.length) steps[0].classList.add('active');
  }

  /* --- Dev Pipeline --- */
  function initDevPipeline() {
    const steps = document.querySelectorAll('.pipeline-step');
    const desc = document.getElementById('pipeline-description');
    if (!steps.length || !desc) return;

    steps.forEach(function (step) {
      step.addEventListener('mouseenter', function () {
        steps.forEach(function (s) { s.classList.remove('active'); });
        step.classList.add('active');
        const stepName = step.dataset.step;
        const pipeline = devPipeline.find(function (p) { return p.step === stepName; });
        if (pipeline) desc.textContent = pipeline.description;
      });
    });

    if (steps.length) steps[0].dispatchEvent(new Event('mouseenter'));
  }

  /* --- Certification Filter --- */
  function initCertFilter() {
    const filterBtns = document.querySelectorAll('.cert-filter-btn');
    const cards = document.querySelectorAll('.cert-card');
    if (!filterBtns.length) return;

    filterBtns.forEach(function (btn) {
      btn.addEventListener('click', function () {
        filterBtns.forEach(function (b) { b.classList.remove('active'); });
        btn.classList.add('active');
        const filter = btn.dataset.filter;

        cards.forEach(function (card) {
          if (filter === 'all' || card.dataset.platform === filter) {
            card.style.display = '';
          } else {
            card.style.display = 'none';
          }
        });
      });
    });
  }

  /* --- Contact Form --- */
  function initContactForm() {
    const form = document.getElementById('contact-form');
    if (!form) return;

    function setFieldError(field, show, message) {
      if (!field) return;
      var error = field.parentElement && field.parentElement.querySelector('.form-error');
      if (!field.value || !String(field.value).trim()) {
        if (show !== false) {
          if (error) {
            if (message) error.textContent = message;
            error.classList.add('visible');
          }
          field.setAttribute('aria-invalid', 'true');
          return false;
        }
      }
      if (error) error.classList.remove('visible');
      field.removeAttribute('aria-invalid');
      return true;
    }

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var valid = true;

      var name = form.querySelector('#name');
      var email = form.querySelector('#email');
      var phone = form.querySelector('#phone');
      var projectType = form.querySelector('#projectType');
      var budget = form.querySelector('#budget');
      var timeline = form.querySelector('#timeline');
      var message = form.querySelector('#message');

      [projectType, name, email, phone, message].forEach(function (field) {
        if (!field) return;
        if (!setFieldError(field, true)) valid = false;
      });

      if (email && email.value && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value.trim())) {
        valid = false;
        var emailError = email.parentElement.querySelector('.form-error');
        if (emailError) {
          emailError.textContent = tx('contact.invalidEmail', 'Please enter a valid email address.');
          emailError.classList.add('visible');
        }
        email.setAttribute('aria-invalid', 'true');
      }

      if (!valid) return;

      var honey = form.querySelector('[name="botcheck"]');
      var submitBtn = form.querySelector('[type="submit"]');
      var success = form.querySelector('.form-success');
      var fail = form.querySelector('.form-status');
      if (success) success.classList.remove('visible');
      if (fail) fail.classList.remove('visible');

      if (honey && honey.checked) {
        if (success) success.classList.add('visible');
        form.reset();
        return;
      }

      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.textContent = tx('agodev.formSending', 'Sending...');
      }

      var endpoint = form.getAttribute('data-endpoint') || CONTACT_ENDPOINT;
      var payload = {
        name: name.value.trim(),
        email: email.value.trim(),
        phone: phone ? phone.value.trim() : '',
        projectType: projectType ? projectType.value.trim() : '',
        budget: budget ? budget.value.trim() : '',
        timeline: timeline ? timeline.value.trim() : '',
        message: message.value.trim(),
        botcheck: false
      };

      fetch(endpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        body: JSON.stringify(payload)
      }).then(function (res) {
        return res.json().then(function (data) {
          if (!res.ok || !data || String(data.success) !== 'true') throw new Error('send failed');
        });
      }).then(function () {
        if (success) success.classList.add('visible');
        form.reset();
        document.dispatchEvent(new CustomEvent('agon:contact-success'));
      }).catch(function () {
        if (fail) fail.classList.add('visible');
      }).finally(function () {
        if (submitBtn) {
          submitBtn.disabled = false;
          submitBtn.textContent = tx('agodev.formSend', 'Send message');
        }
      });
    });
  }

  /* --- Browser Mockup Click --- */
  function initBrowserMockups() {
    document.querySelectorAll('.browser-mockup[data-url]').forEach(function (mockup) {
      mockup.addEventListener('click', function () {
        const url = mockup.dataset.url;
        if (url) window.open(url, '_blank', 'noopener,noreferrer');
      });

      mockup.addEventListener('mousemove', function (e) {
        const cursor = mockup.querySelector('.browser-cursor');
        if (!cursor) return;
        const rect = mockup.getBoundingClientRect();
        cursor.style.left = (e.clientX - rect.left - 10) + 'px';
        cursor.style.top = (e.clientY - rect.top - 10) + 'px';
      });
    });
  }

  /* --- Render Wallet Card --- */
  function renderWalletCard(container) {
    if (!container || container.querySelector('.wallet-card')) return;

    const emailLink = profile.email
      ? '<a href="mailto:' + profile.email + '" aria-label="Email">' + icons.email + '</a>'
      : '';

    container.innerHTML =
      '<div class="wallet-container">' +
        '<div class="wallet-card" role="img" aria-label="' + tx('wallet.aria', 'Digital identity card for ' + profile.name) + '">' +
          '<div class="wallet-card-inner">' +
            '<div class="wallet-top">' +
              '<div class="wallet-avatar" id="wallet-avatar">' +
                '<span>' + profile.initials + '</span>' +
              '</div>' +
            '</div>' +
            '<div class="wallet-info">' +
              '<p class="wallet-name">' + profile.name + '</p>' +
              '<p>' + tx('wallet.role', 'SEO Expert and Web Developer') + '<br><a class="company-link" href="https://agodev.agonmustafaj.com/">AgoDev</a><br>' + tx('profile.location', profile.location) + '</p>' +
              '<div class="wallet-socials">' +
                '<a href="' + profile.linkedin + '" target="_blank" rel="noopener noreferrer me" aria-label="LinkedIn">' + icons.linkedin + '</a>' +
                '<a href="' + profile.facebook + '" target="_blank" rel="noopener noreferrer me" aria-label="Facebook">' + icons.facebook + '</a>' +
                emailLink +
              '</div>' +
            '</div>' +
            '<div class="wallet-actions">' +
              '<button class="btn btn-secondary btn-sm" data-share>' + tx('wallet.share', 'Share Profile') + '</button>' +
              '<a href="/cv/" class="btn btn-secondary btn-sm">' + tx('ui.downloadCv', 'Resume') + '</a>' +
              '<a href="/contact/" class="btn btn-primary btn-sm">' + tx('ui.contact', 'Contact') + '</a>' +
            '</div>' +
          '</div>' +
        '</div>' +
      '</div>';

    const avatar = document.getElementById('wallet-avatar');
    if (avatar) {
      const img = new Image();
      img.src = '/assets/images/agon-mustafaj-160.webp';
      img.srcset = '/assets/images/agon-mustafaj-160.webp 160w, /assets/images/agon-mustafaj-240.webp 240w, /assets/images/agon-mustafaj-420.webp 420w, /assets/images/agon-mustafaj-840.webp 840w, /assets/images/agon-mustafaj.jpg 940w';
      img.sizes = '56px';
      img.alt = 'Agon Mustafaj, SEO expert and web developer in Prishtina';
      img.width = 160;
      img.height = 160;
      img.decoding = 'async';
      img.onload = function () {
        avatar.innerHTML = '';
        avatar.appendChild(img);
      };
    }
  }

  /* --- Render Cert Cards --- */
  function certBrand(cert) {
    const issuer = cert.issuer || cert.platform || '';
    const logos = {
      'IBM': '/assets/icons/platforms/ibm.svg',
      'Microsoft': '/assets/icons/platforms/microsoft.svg',
      'Palo Alto Networks': '/assets/icons/platforms/paloaltonetworks.svg',
      'Ahrefs': '/assets/icons/platforms/ahrefs.png',
      'Semrush': '/assets/icons/platforms/semrush.svg',
      'Semrush Academy': '/assets/icons/platforms/semrush.svg',
      'Logical Operations': '/assets/icons/platforms/logicaloperations.svg',
      'KodeKloud': '/assets/icons/platforms/kodekloud.svg',
      'KREN': '/assets/icons/platforms/kren.png?v=20260827e',
      'Coursera': '/assets/icons/platforms/coursera.svg',
      'HubSpot Academy': '/assets/icons/platforms/hubspot.svg',
      'BrightLocal': '/assets/icons/platforms/brightlocal.svg',
      'Science of Apps': '/assets/icons/platforms/scienceofapps.png',
      'KWT Digital': '/assets/icons/platforms/kwtdigital.png',
      'Surfer': '/assets/icons/platforms/surfer.svg'
    };
    const slugs = {
      'IBM': 'ibm',
      'Microsoft': 'microsoft',
      'Palo Alto Networks': 'palo-alto',
      'Ahrefs': 'ahrefs',
      'Semrush': 'semrush',
      'Semrush Academy': 'semrush',
      'Logical Operations': 'logical-operations',
      'KodeKloud': 'kodekloud',
      'KREN': 'kren',
      'Coursera': 'coursera',
      'HubSpot Academy': 'hubspot',
      'BrightLocal': 'brightlocal',
      'Science of Apps': 'scienceofapps',
      'KWT Digital': 'kwtdigital',
      'Surfer': 'surfer'
    };
    return {
      label: issuer,
      logo: logos[issuer] || '',
      slug: slugs[issuer] || issuer.toLowerCase().replace(/\s+/g, '-')
    };
  }

  function renderCertCards(container, limit) {
    if (!container) return;
    const certs = limit ? certifications.slice(0, limit) : certifications;

    container.innerHTML = certs.map(function (cert) {
      const titleDisplay = cert.title || 'Certificate';
      const brand = certBrand(cert);
      const metaParts = [];
      if (cert.platform && cert.platform !== brand.label) metaParts.push(cert.platform);
      if (cert.date) metaParts.push(cert.date);
      if (cert.score) metaParts.push(cert.score);
      if (cert.validUntil) metaParts.push('Valid until ' + cert.validUntil);
      if (cert.credentialId) metaParts.push('ID: ' + cert.credentialId);

      // Prefer official verification URLs over local PDF mirrors when available.
      const certViewUrl = cert.verificationUrl || cert.pdf || '';
      const previewLink = certViewUrl || cert.image || '#';
      // Prefer official verification URLs; local PDF mirrors stay dofollow so
      // auditors do not flag nofollow + robots Disallow on certificate assets.
      const previewRel = 'noopener noreferrer';
      const previewClass = 'cert-preview' + (cert.imageFit === 'contain' ? ' cert-preview-contain' : '');
      const preview = cert.image
        ? '<a class="' + previewClass + '" href="' + previewLink + '" target="_blank" rel="' + previewRel + '" aria-label="Open ' + titleDisplay + '">' +
            '<img src="' + cert.image + '" alt="' + titleDisplay + ' certificate issued by ' + (cert.issuer || cert.platform) + '" loading="lazy" decoding="async" width="900" height="650">' +
          '</a>'
        : (certViewUrl
          ? '<a class="cert-preview cert-platform-' + (cert.platform || 'default').toLowerCase().replace(/\s+/g, '-') + '" href="' + certViewUrl + '" target="_blank" rel="' + previewRel + '" aria-label="Open ' + titleDisplay + '">' +
              '<div class="cert-preview-inner">' +
                '<span class="cert-preview-badge">' + cert.platform + '</span>' +
                '<span class="cert-preview-title">' + titleDisplay + '</span>' +
                '<span class="cert-preview-cta">' + tx('ui.openPdf', 'Open PDF') + '</span>' +
              '</div>' +
            '</a>'
          : '');

      const buttons = [];
      if (certViewUrl) {
        const viewRel = 'noopener noreferrer';
        const viewLabel = cert.verificationUrl
          ? tx('ui.viewVerification', 'View Verification')
          : tx('ui.viewCertificate', 'View Certificate');
        buttons.push('<a href="' + certViewUrl + '" target="_blank" rel="' + viewRel + '" class="btn btn-secondary btn-sm">' + viewLabel + '</a>');
      }

      const lockup = brand.slug === 'kren';
      const icon = brand.logo
        ? '<div class="cert-platform-icon cert-logo-' + brand.slug + '">' +
            '<img src="' + brand.logo + '" alt="' + brand.label + ' logo" width="80" height="40">' +
          '</div>'
        : '<div class="cert-platform-icon">' + (cert.platform || '').substring(0, 2).toUpperCase() + '</div>';

      return '<article class="cert-card reveal" data-platform="' + cert.platform + '">' +
        preview +
        '<div class="cert-card-body">' +
          '<div class="cert-platform">' +
            icon +
            (lockup ? '' : '<span class="cert-platform-name">' + brand.label + '</span>') +
          '</div>' +
          '<h2>' + titleDisplay + '</h2>' +
          (metaParts.length ? '<p class="cert-meta">' + metaParts.join(' · ') + '</p>' : '') +
          '<div class="cert-actions">' + buttons.join('') + '</div>' +
        '</div>' +
      '</article>';
    }).join('');
  }

  function renderVerificationLinks(container) {
    if (!container || typeof verificationLinks === 'undefined') return;
    container.innerHTML = verificationLinks.map(function (link, i) {
      return '<a class="btn btn-secondary btn-sm" href="' + link.url + '" target="_blank" rel="noopener noreferrer">' +
        tx('certs.verification', 'Coursera Verification') + ' ' + (i + 1) +
      '</a>';
    }).join('');
  }

  /* --- Render Project Showcase --- */
  function renderProjectShowcase(container) {
    if (!container) return;

    var featured = projects.filter(function (proj) { return proj.featured; });

    container.innerHTML = featured.map(function (proj, i) {
      const reverse = i % 2 === 1 ? ' reverse' : '';
      const tags = proj.technologies.map(function (t) {
        return '<span class="tag">' + t + '</span>';
      }).join('');

      const liveBtn = proj.url
        ? '<a href="' + proj.url + '" target="_blank" rel="noopener noreferrer" class="btn btn-primary btn-sm">' + tx('ui.liveDemo', 'Live Demo') + '<span class="visually-hidden">, ' + proj.title + '</span></a>'
        : '';

      const previewContent = proj.image
        ? '<img src="' + assetHref(proj.image) + '" alt="Homepage preview of the ' + proj.title + ' website" loading="lazy" decoding="async" width="1000" height="625">'
        : (proj.url
          ? '<div class="preview-placeholder">' + proj.title + '</div>'
          : '<div class="preview-placeholder">' + tx('ui.dataAnalysis', 'Data Analysis') + '</div>');

      return '<div class="project-showcase' + reverse + ' reveal">' +
        '<div class="browser-mockup" data-url="' + (proj.url || '') + '" tabindex="0" role="link" aria-label="View ' + proj.title + ' ' + (proj.url || '') + '">' +
          '<div class="browser-toolbar" aria-hidden="true">' +
            '<div class="browser-dots"><span></span><span></span><span></span></div>' +
            '<div class="browser-url">' + (proj.url || tx('ui.localProject', 'Local Project')) + '</div>' +
          '</div>' +
          '<div class="browser-preview">' + previewContent +
            '<svg class="browser-cursor" viewBox="0 0 24 24" fill="white"><path d="M5.5 3.21l10.8 4.9c.48.22.48.94 0 1.16L5.5 14.16V3.21z"/></svg>' +
          '</div>' +
        '</div>' +
        '<div>' +
          '<div class="project-number">' + tx('ui.project', 'PROJECT') + ' ' + proj.number + '</div>' +
          '<h3>' + proj.title + '</h3>' +
          '<p class="text-secondary" style="margin-top:0.75rem">' + (tx('projects.' + proj.slug, proj.description) || proj.description) + '</p>' +
          '<div class="project-tags">' + tags + '</div>' +
          '<div class="project-links">' +
            liveBtn +
            '<a href="https://agodev.agonmustafaj.com/projects/' + proj.slug + '/" class="btn btn-secondary btn-sm">' + tx('ui.caseStudy', 'Case Study') + '</a>' +
          '</div>' +
        '</div>' +
      '</div>';
    }).join('');
  }

  /* --- JSON-LD Helper --- */
  window.generatePersonSchema = function () {
    const person = {
      '@type': 'Person',
      '@id': PERSON_ID,
      name: profile.name,
      alternateName: (profile.alternateName || []).slice(),
      givenName: profile.givenName,
      familyName: profile.familyName,
      url: SITE_URL + '/',
      image: { '@id': profile.imageId || (SITE_URL + '/#agon-mustafaj-image') },
      description: profile.description,
      jobTitle: profile.role,
      alumniOf: {
        '@type': 'CollegeOrUniversity',
        name: profile.university
      },
      knowsAbout: profile.knowsAbout.slice(),
      sameAs: getProfileSameAs(),
      address: {
        '@type': 'PostalAddress',
        addressLocality: 'Prishtinë',
        addressCountry: 'XK'
      },
      homeLocation: {
        '@type': 'Place',
        name: 'Prishtinë, Kosovo',
        alternateName: ['Pristina, Kosovo', 'Prishtina, Kosovo', 'Prishtinë, Kosovë'],
        geo: {
          '@type': 'GeoCoordinates',
          latitude: 42.6629,
          longitude: 21.1655
        }
      },
      areaServed: {
        '@type': 'Country',
        name: 'Kosovo',
        alternateName: 'Kosovë'
      },
      email: profile.email,
      telephone: profile.telephone,
      mainEntityOfPage: { '@type': 'ProfilePage', '@id': SITE_URL + '/about/' }
    };

    if (profile.company) {
      person.worksFor = {
        '@type': 'Organization',
        name: profile.company
      };
      if (profile.companyUrl) person.worksFor.url = profile.companyUrl;
    }

    return person;
  };

  window.generateWebsiteSchema = function () {
    return {
      '@type': 'WebSite',
      '@id': WEBSITE_ID,
      url: SITE_URL + '/',
      name: profile.name,
      inLanguage: 'en',
      publisher: { '@id': PERSON_ID }
    };
  };

  window.generateBreadcrumbSchema = function (items) {
    return {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: items.map(function (item, i) {
        return {
          '@type': 'ListItem',
          position: i + 1,
          name: item.name,
          item: SITE_URL + item.path
        };
      })
    };
  };

  /* --- Init --- */
  document.addEventListener('DOMContentLoaded', function () {
    if (typeof I18N !== 'undefined') I18N.applyI18n();

    const page = document.body.dataset.page;
    const isHomeRedesign = document.body.classList.contains('home-redesign');

    if (!isHomeRedesign) {
      renderNavbar(page);
      renderFooter();
    }
    initTheme();

    if (!isHomeRedesign) {
      renderWalletCard(document.getElementById('wallet-card'));
      renderCertCards(document.getElementById('cert-featured'), 3);
      renderCertCards(document.getElementById('cert-grid'));
      renderVerificationLinks(document.getElementById('verification-links'));
      renderProjectShowcase(document.getElementById('project-showcase'));
      renderSkillList(document.getElementById('skill-list'));

      initCustomCursor();
      initWallet();
      initShareModal();
      initScrollReveal();
      initMagneticButtons();
      initCardTilt();
      initTerminal();
      initSkills();
      initSeoFlow();
      initDevPipeline();
      initCertFilter();
      initContactForm();
      initBrowserMockups();
    }
  });
})();

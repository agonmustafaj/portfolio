/* GA4 events for agonmustafaj.com and agodev.agonmustafaj.com.
   Page views still come from the existing gtag config. This file records
   contact clicks, outbound clicks, a successful contact form, and 90% scroll.
   No consent banner exists, so events follow the same load path as page views.
   After GA consumes cross-domain linker params (_gl and related), strip them
   from the address bar with history.replaceState so measurement still works. */
(function () {
  'use strict';

  if (window.__agonGaEvents) return;
  window.__agonGaEvents = true;

  var MEASUREMENT_ID = 'G-M50ZWX5KMQ';
  var LINKER_PARAMS = ['_gl', '_ga', '_gac', '_gid'];
  var OWN_HOSTS = {
    'agonmustafaj.com': true,
    'www.agonmustafaj.com': true,
    'agodev.agonmustafaj.com': true
  };

  function ensureGtag() {
    window.dataLayer = window.dataLayer || [];
    if (typeof window.gtag !== 'function') {
      window.gtag = function () { window.dataLayer.push(arguments); };
    }
    if (typeof window.loadGtag === 'function') window.loadGtag();
  }

  function hasLinkerParams() {
    try {
      var params = new URLSearchParams(location.search);
      for (var i = 0; i < LINKER_PARAMS.length; i++) {
        if (params.has(LINKER_PARAMS[i])) return true;
      }
    } catch (err) {}
    return false;
  }

  function stripLinkerParams() {
    if (!hasLinkerParams()) return;
    try {
      var url = new URL(location.href);
      var changed = false;
      for (var i = 0; i < LINKER_PARAMS.length; i++) {
        if (url.searchParams.has(LINKER_PARAMS[i])) {
          url.searchParams.delete(LINKER_PARAMS[i]);
          changed = true;
        }
      }
      if (!changed) return;
      history.replaceState(history.state, '', url.pathname + url.search + url.hash);
    } catch (err) {}
  }

  /* Wait until gtag has had a chance to read _gl, then clean the visible URL.
     On the portfolio homepage loadGtag is deferred; do not force it early.
     Prefer gtag onload + get(); fall back quickly so the address bar does not
     linger with linker junk. */
  function cleanLinkerUrlAfterGtag() {
    if (!hasLinkerParams()) return;

    var done = false;
    function finish() {
      if (done) return;
      done = true;
      stripLinkerParams();
    }

    function scheduleAfterReady() {
      if (typeof window.gtag === 'function') {
        try {
          window.gtag('get', MEASUREMENT_ID, 'client_id', finish);
        } catch (err) {}
      }
      /* Short retries: by deferred-script time, head gtag has usually consumed _gl. */
      setTimeout(finish, 250);
      setTimeout(finish, 800);
    }

    function watchGtagScriptThenClean() {
      var nodes = document.querySelectorAll('script[src*="googletagmanager.com/gtag/js"]');
      var script = nodes.length ? nodes[nodes.length - 1] : null;
      if (!script) {
        scheduleAfterReady();
        return;
      }
      if (script.getAttribute('data-agon-gl-clean') === '1') {
        scheduleAfterReady();
        return;
      }
      script.setAttribute('data-agon-gl-clean', '1');
      var armed = false;
      function arm() {
        if (armed) return;
        armed = true;
        setTimeout(scheduleAfterReady, 50);
      }
      script.addEventListener('load', arm);
      script.addEventListener('error', finish);
      if (script.getAttribute('data-loaded') === 'true' || !script.async) arm();
      /* If the tag was already cached/complete, load may have fired. */
      if (script.readyState === 'complete' || script.readyState === 'loaded') arm();
      setTimeout(arm, 100);
    }

    if (typeof window.loadGtag === 'function' && !window.__gtagLoaded) {
      var originalLoadGtag = window.loadGtag;
      window.loadGtag = function () {
        originalLoadGtag.apply(this, arguments);
        setTimeout(watchGtagScriptThenClean, 0);
      };
      return;
    }

    watchGtagScriptThenClean();
  }

  cleanLinkerUrlAfterGtag();

  function send(name, params) {
    ensureGtag();
    if (typeof window.gtag !== 'function') return;
    var payload = params || {};
    payload.send_to = MEASUREMENT_ID;
    payload.transport_type = 'beacon';
    window.gtag('event', name, payload);
  }

  function closestLink(node) {
    while (node && node !== document) {
      if (node.tagName === 'A' && node.getAttribute('href')) return node;
      node = node.parentNode;
    }
    return null;
  }

  function isWhatsApp(hostname) {
    var host = String(hostname || '').replace(/^www\./, '');
    return host === 'wa.me' || host === 'whatsapp.com' || host.slice(-13) === '.whatsapp.com';
  }

  document.addEventListener('click', function (event) {
    var link = closestLink(event.target);
    if (!link) return;
    var href = link.getAttribute('href') || '';
    if (!href || href.charAt(0) === '#') return;

    if (href.indexOf('mailto:') === 0) {
      send('email_click', {
        link_url: href.split('?')[0],
        page_location: location.href
      });
      return;
    }

    if (href.indexOf('tel:') === 0) {
      send('phone_click', {
        link_url: href,
        page_location: location.href
      });
      return;
    }

    var url;
    try {
      url = new URL(href, location.href);
    } catch (err) {
      return;
    }
    if (url.protocol !== 'http:' && url.protocol !== 'https:') return;

    if (isWhatsApp(url.hostname)) {
      send('whatsapp_click', {
        link_url: url.origin + url.pathname,
        page_location: location.href
      });
      return;
    }

    if (!OWN_HOSTS[url.hostname] && url.hostname !== location.hostname) {
      send('outbound_click', {
        link_url: url.href,
        link_domain: url.hostname,
        page_location: location.href
      });
    }
  }, true);

  document.addEventListener('agon:contact-success', function () {
    send('generate_lead', {
      form_id: 'contact-form',
      page_location: location.href
    });
  });

  var scrolled = false;
  function onScroll() {
    if (scrolled) return;
    var doc = document.documentElement;
    var body = document.body;
    var scrollHeight = Math.max(doc.scrollHeight, body ? body.scrollHeight : 0);
    var height = scrollHeight - window.innerHeight;
    if (height <= 0) return;
    var top = window.scrollY || doc.scrollTop || 0;
    if (top / height < 0.9) return;
    scrolled = true;
    send('scroll_depth', {
      percent_scrolled: 90,
      page_location: location.href
    });
    window.removeEventListener('scroll', onScroll);
  }
  window.addEventListener('scroll', onScroll, { passive: true });
})();

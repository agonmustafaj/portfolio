/* GA4 events for agonmustafaj.com and agodev.agonmustafaj.com.
   Page views still come from the existing gtag config. This file records
   contact clicks, outbound clicks, a successful contact form, and 90% scroll.
   No consent banner exists, so events follow the same load path as page views. */
(function () {
  'use strict';

  if (window.__agonGaEvents) return;
  window.__agonGaEvents = true;

  var MEASUREMENT_ID = 'G-M50ZWX5KMQ';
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

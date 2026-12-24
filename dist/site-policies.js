(() => {
  'use strict';
  // A new tracking configuration must request a fresh choice before loading Meta.
  const preferenceKey = 'longsBorneo.preferences.v5';
  const gaId = 'G-KCYH30X0QG';
  const promotion = /^\/special-promotion(?:\/index\.html|\/)?$/.test(location.pathname)
    ? document.getElementById('promotion-form') : null;
  const group = promotion ? 'Special promotion' : 'Regular website';

  // Never copy arbitrary query values, click IDs or form fields into reports.
  function campaignDetails() {
    const params = new URLSearchParams(location.search);
    const read = name => (params.get('utm_' + name) || '').toLowerCase();
    const platforms = new Map([['fb','facebook'],['facebook','facebook'],['ig','instagram'],
      ['instagram','instagram'],['th','threads'],['threads','threads']]);
    const source = platforms.get(read('source'));
    if (!source || read('medium') !== 'paid_social' || read('campaign') !== 'christmas_2026') return null;
    const poster = {family:'FAM', friends:'FRI', wildlife:'WIL'};
    const creative = read('content'), audience = read('term');
    const content = Object.hasOwn(poster, creative) ? creative : '';
    const term = /^(london|set0[1-5])$/.test(audience) ? audience : '';
    const code = {facebook:'FB', instagram:'IG', threads:'TH'}[source];
    const ref = [code, content ? poster[content] : 'UNK',
      term === 'london' ? 'LON' : term.toUpperCase() || 'UNK'].join('-');
    const tags = {utm_source:source, utm_medium:'paid_social', utm_campaign:'christmas_2026'};
    if (content) tags.utm_content = content;
    if (term) tags.utm_term = term;
    return {ref, query:new URLSearchParams(tags).toString()};
  }
  const campaign = promotion && campaignDetails();
  if (promotion) window.promoReference = () =>
    gaActive && campaign && Date.now() < gaUntil ? campaign.ref : 'LB04-XMAS';
  let gaUntil = 0;
  let gaActive = false, gaLoaded = false, gaExpiry;
  function analytics(allowed, expires) {
    if (!['www.longsborneotour.com','longsborneotour.com'].includes(location.hostname)) return;
    gaUntil = allowed ? expires : 0;
    clearTimeout(gaExpiry);
    if (!allowed || !(expires > Date.now())) {
      gaActive = false;
      window['ga-disable-' + gaId] = true;
      for (const entry of document.cookie.split(';')) {
        const name = entry.trim().split('=')[0];
        if (!['_ga','_ga_KCYH30X0QG'].includes(name)) continue;
        for (const suffix of ['', ';domain=' + location.hostname, ';domain=longsborneotour.com'])
          document.cookie = name + '=;max-age=0;path=/' + suffix;
      }
      return;
    }
    gaExpiry = setTimeout(() => analytics(true, expires), Math.min(expires - Date.now(), 2147483647));
    if (gaActive) return;
    gaActive = true;
    window['ga-disable-' + gaId] = false;
    if (gaLoaded) return;
    gaLoaded = true;
    // GA enhanced measurement can flush a queued scroll after opt-out.
    // Gate only GA collection at send time, without resetting the booking form.
    const blocked = input => {
      if (gaActive && Date.now() < gaUntil) return false;
      try {
        const url = new URL(input?.url || input, location.href);
        return /(^|\.)(google-analytics\.com|analytics\.google\.com)$/.test(url.hostname)
          && /\/collect\/?$/.test(url.pathname);
      } catch { return false; }
    };
    const nav = window.navigator;
    const beacon = nav?.sendBeacon;
    if (beacon) nav.sendBeacon = function(url, data) {
      return blocked(url) || beacon.call(this, url, data);
    };
    const request = window.fetch;
    if (request) window.fetch = function(input, options) {
      if (blocked(input)) return Promise.resolve(new Response(null, {status: 204}));
      return request.call(this, input, options);
    };
    window.dataLayer = window.dataLayer || [];
    function tag() { window.dataLayer.push(arguments); }
    // Disable automatic page views before initialisation so each visit gets one labelled event.
    tag('set', {send_page_view:false, content_group:group});
    tag('js', new Date());
    // Only the approved campaign tags may appear in the reported page URL.
    const source = document.referrer ? new URL(document.referrer).origin : '';
    const page = {
      content_group: group,
      page_location: location.origin + location.pathname + (campaign ? '?' + campaign.query : ''),
      page_referrer: source
    };
    tag('config', gaId, {
      ...page, send_page_view:false,
      allow_google_signals: false, allow_ad_personalization_signals: false,
      cookie_expires: 15552000, cookie_update: false
    });
    event('page_view');
    const script = document.createElement('script');
    script.async = true;
    script.src = 'https://www.googletagmanager.com/gtag/js?id=' + gaId;
    document.head.append(script);
    function event(name) {
      if (gaActive && Date.now() < gaUntil) tag('event', name, {send_to: gaId, ...page});
    }
    document.addEventListener('click', e => {
      if (!promotion && e.target.closest('[data-enquire]')) event('enquiry_open');
      const button = promotion && e.target.closest('[data-book-now]')?.dataset.bookNow;
      if (button === 'hero') event('book_now_hero');
      if (button === 'encounters') event('book_now_encounters');
      if (button === 'pricing') event('book_now_pricing');
      if (e.target.closest('#send-whatsapp,a[href^="https://wa.me/"]')) event('whatsapp_handoff');
    }, true);
    promotion?.addEventListener('whatsapp-handoff', () => event('generate_lead'));
  }
  const choices = document.querySelectorAll('[data-choice]');
  const pixelId = '1544504827546468';

  let allowedUntil = 0;
  let started = false;
  let expiryTimer;

  function track(name) {
    if (!promotion || !started || Date.now() >= allowedUntil) return;
    try {
      window.fbq(['PageView', 'ViewContent'].includes(name) ? 'track' : 'trackCustom', name);
    } catch { /* Ad blockers must never interrupt a booking. */ }
  }

  // Only observe engagement on the promotion page while advertising consent is active.
  const milestones = new Set();
  let stopEngagement;
  function startEngagement() {
    if (!promotion || stopEngagement) return;
    const controller = new AbortController();
    const options = {signal: controller.signal, passive: true};
    function once(name) {
      if (controller.signal.aborted || Date.now() >= allowedUntil || milestones.has(name)) return;
      milestones.add(name);
      track(name);
    }
    function position() {
      if (document.hidden) return;
      const rate = document.querySelector('.promo-rate-grid');
      const rect = rate?.getBoundingClientRect();
      if (rect && rect.top < window.innerHeight && rect.bottom > 0) once('ViewPricing');
      const distance = document.documentElement.scrollHeight - window.innerHeight;
      if (distance > 0 && window.scrollY >= distance * 0.75) once('Scroll75');
    }
    window.addEventListener('scroll', position, options);
    window.addEventListener('resize', position, options);
    promotion.addEventListener('input', event => {
      if (event.target.matches('input, textarea')) once('StartBookingForm');
    }, options);
    document.querySelectorAll('.promo-confidence details').forEach(item =>
      item.addEventListener('toggle', () => { if (item.open) once('viewFAQ'); }, options));
    document.querySelectorAll('.currency-switch select').forEach(select =>
      select.addEventListener('change', () => once('currencyChange'), options));

    let remaining = 60000, since, timer;
    function visibility() {
      clearTimeout(timer);
      const now = performance.now();
      if (since !== undefined) remaining -= now - since;
      since = undefined;
      if (document.hidden) return;
      position();
      if (milestones.has('TimeOnPage60')) return;
      since = now;
      timer = setTimeout(() => {
        if (!document.hidden) once('TimeOnPage60');
      }, Math.max(0, remaining));
    }
    document.addEventListener('visibilitychange', visibility, options);
    stopEngagement = () => {
      controller.abort();
      clearTimeout(timer);
      stopEngagement = undefined;
    };
    visibility();
  }

  function consent(value, expires) {
    clearTimeout(expiryTimer);
    allowedUntil = value === 'accept' ? expires : 0;
    if (allowedUntil <= Date.now()) {
      stopEngagement?.();
      if (started) window.fbq('consent', 'revoke');
      const domains = ['', '; Domain=' + location.hostname];
      if (/^(www\.)?longsborneotour\.com$/.test(location.hostname))
        domains.push('; Domain=longsborneotour.com');
      // Meta also writes a parent-domain cookie on the Sites preview.
      if (location.hostname === 'orangutan-journey.josiahsoh.chatgpt.site' && (started || prefs))
        domains.push('; Domain=josiahsoh.chatgpt.site');
      for (const name of ['_fbp', '_fbc']) {
        for (const domain of domains) {
          document.cookie = name + '=; Max-Age=0; Path=/' + domain;
        }
      }
      return;
    }
    if (!promotion) return;
    expiryTimer = setTimeout(() => {
      if (Date.now() >= expires) consent('reject', 0);
      else consent('accept', expires);
    }, Math.min(expires - Date.now(), 2147483647));
    if (started) {
      window.fbq('consent', 'grant');
      startEngagement();
      return;
    }
    const q = window.fbq = window._fbq = function() {
      if (q.callMethod) q.callMethod.apply(q, arguments);
      else q.queue.push(arguments);
    };
    Object.assign(q, { push:q, loaded:true, version:'2.0', queue:[] });
    q('set', 'autoConfig', false, pixelId);
    q('init', pixelId);
    started = true;
    track('PageView');
    if (promotion) track('ViewContent');
    const script = document.createElement('script');
    script.async = true;
    script.src = 'https://connect.facebook.net/en_US/fbevents.js';
    document.head.append(script);
    startEngagement();
  }
  if (promotion) {
    for (const [placement, name] of [['hero','BookNowHero'], ['encounters','BookNowEncounters'], ['pricing','BookNowPricing']]) {
      document.querySelectorAll('[data-book-now="' + placement + '"]').forEach(link =>
        link.addEventListener('click', () => track(name)));
    }
    promotion.addEventListener('whatsapp-handoff', () => track('BookNowWhatsApp'));
  }
  const banner = document.getElementById('cookie-choice');
  const dialog = document.getElementById('policies');
  const functional = document.getElementById('functional');
  const targeting = document.getElementById('targeting');
  const body = dialog.querySelector('.policy-body');
  const hashes = ['#policies','#privacy-policy','#booking-terms','#cookie-settings'];
  let prefs;
  window.allowFunctional = () => prefs?.functional === true && prefs.expires > Date.now();

  function reserveSpace() {
    document.documentElement.style.setProperty('--notice-space', banner.hidden ? '0px' : banner.offsetHeight + 'px');
  }
  if ('ResizeObserver' in window) new ResizeObserver(reserveSpace).observe(banner);
  window.addEventListener('resize', reserveSpace);
  function restoreControls() {
    document.getElementById("analytics").checked = prefs?.analytics === true && prefs.expires > Date.now();
    functional.checked = window.allowFunctional();
    targeting.checked = prefs?.targeting === true && prefs.expires > Date.now();
  }
  function apply(saved) {
    prefs = saved?.expires > Date.now() && typeof saved.functional === 'boolean' &&
      typeof saved.targeting === 'boolean' ? saved : null;
    restoreControls();
    analytics(document.getElementById("analytics").checked, prefs?.expires);
    banner.hidden = !!prefs;
    reserveSpace();
    if (!functional.checked) {
      try {
        localStorage.removeItem('nbj-language');
        localStorage.removeItem('nbj-currency');
      } catch {}
    }
    window.dispatchEvent(new CustomEvent('functional-preferences', {detail:functional.checked}));
    consent(targeting.checked ? 'accept' : 'reject', prefs?.expires || 0);
  }
  function readPreferences() {
    let saved;
    try { saved = JSON.parse(localStorage.getItem(preferenceKey)); } catch {}
    apply(saved);
  }
  readPreferences();
  window.addEventListener('pageshow', event => { if (event.persisted) readPreferences(); });
  window.addEventListener('storage', event => {
    if (event.key === preferenceKey || event.key === null) readPreferences();
  });
  for (const button of choices) {
    button.addEventListener('click', () => {
      const action = button.dataset.choice;
      const expiry = new Date();
      expiry.setMonth(expiry.getMonth()+6);
      const next = {
        expires: expiry.getTime(),
        analytics: action === "confirm" ? document.getElementById("analytics").checked : action === "accept",
        functional: action === 'confirm' ? functional.checked : action === 'accept',
        targeting: action === 'confirm' ? targeting.checked : action === 'accept'
      };
      try { localStorage.setItem(preferenceKey, JSON.stringify(next)); } catch {}
      if (dialog.open) dialog.close();
      apply(next);
    });
  }
  function openPolicy(hash) {
    if (!hashes.includes(hash)) return;
    if (!dialog.open) {
      restoreControls();
      for (const section of dialog.querySelectorAll('details')) section.open = false;
      dialog.showModal();
    }
    const section = document.getElementById(hash.slice(1));
    if (section?.matches('details')) {
      section.open = true;
      section.querySelector('summary').focus({preventScroll:true});
      section.scrollIntoView({block:'start'});
    } else body.scrollTop = 0;
  }
  dialog.addEventListener('close', () => {
    if (hashes.includes(location.hash)) history.replaceState(null, '', location.pathname + location.search);
  });
  document.getElementById('show-purposes').addEventListener('click', () => openPolicy('#cookie-settings'));
  document.addEventListener('click', event => {
    const link = event.target.closest('a[href^="#"]');
    if (!link || !hashes.includes(link.hash)) return;
    event.preventDefault();
    openPolicy(link.hash);
  });
  window.addEventListener('hashchange', () => openPolicy(location.hash));
  openPolicy(location.hash);
})();

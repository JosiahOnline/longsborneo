(() => {
  'use strict';
  // A new tracking configuration must request a fresh choice before loading Meta.
  const preferenceKey = 'longsBorneo.promo.preferences.v1';
  const preferenceStatus = document.getElementById('cookie-status');
  const choices = document.querySelectorAll('[data-choice]');
  function showChoice(value) {
    for (const button of choices) {
      button.setAttribute('aria-pressed', String(button.dataset.choice === value));
    }
    preferenceStatus.textContent = value === 'accept' ? 'Optional cookies accepted.' : 'Optional cookies rejected.';
  }

  const panel = document.getElementById('cookie-settings');
  const banner = panel.closest('section');
  const dialog = document.getElementById('policies');
  const options = document.getElementById('cookie-options');
  let decided = false;
  try {
    const saved = JSON.parse(localStorage.getItem(preferenceKey));
    if (saved?.expires > Date.now() && ['accept', 'reject'].includes(saved.value)) {
      decided = true;
      showChoice(saved.value);
    }
  } catch {
    // Visitors can still choose for this page when browser storage is unavailable.
  }
  function positionBanner() {
    const footer = document.querySelector('footer');
    if (footer) footer.before(banner);
  }
  positionBanner();
  document.addEventListener('footer-rendered', positionBanner);
  banner.hidden = decided;
  panel.hidden = decided;
  for (const button of choices) {
    button.addEventListener('click', () => {
      const value = button.dataset.choice;
      showChoice(value);
      const expiry = new Date();
      expiry.setMonth(expiry.getMonth() + 6);
      try {
        localStorage.setItem(preferenceKey, JSON.stringify({value, expires:expiry.getTime()}));
      } catch {
        // Keep the choice in memory for this visit.
      }
      decided = true;
      panel.hidden = true;
      banner.hidden = true;
      if (dialog.open) dialog.close();
    });
  }

  dialog.addEventListener('close', () => {
    if (!decided) {
      banner.querySelector('.policy-shell').append(panel);
      banner.hidden = false;
    }
    if (['#policies','#privacy-policy','#booking-terms','#cookie-settings'].includes(location.hash)) {
      history.replaceState(null, '', location.pathname + location.search);
    }
  });

  function openPolicy(hash) {
    if (!['#policies','#privacy-policy','#booking-terms','#cookie-settings'].includes(hash)) return;
    for (const section of dialog.querySelectorAll('details')) section.open = hash === '#' + section.id;
    options.append(panel);
    banner.hidden = true;
    panel.hidden = false;
    if (!dialog.open) dialog.showModal();
    dialog.scrollTop = 0;
  }

  document.addEventListener('click', event => {
    const link = event.target.closest('a[href="#privacy-policy"], a[href="#policies"]');
    if (!link) return;
    event.preventDefault();
    openPolicy(link.hash);
  });
  window.addEventListener('hashchange', () => openPolicy(location.hash));
  openPolicy(location.hash);
})();

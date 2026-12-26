'use strict';

const form = document.getElementById('promotion-form');
const date = form.elements.travelDate;
const adults = form.elements.adults;
const children = form.elements.children;
const status = document.getElementById('enquiry-status');
// The final bookable minute is 23:59 GMT on 8 January, inclusive.
const clocks = [...document.querySelectorAll('.offer-clock')];
const cutoff = Date.parse(clocks[0].querySelector('time').dateTime) + 60000;
const reduced = matchMedia('(prefers-reduced-motion: reduce)');
let clockTimer;
function refreshOffer() {
  clearTimeout(clockTimer);
  const ms = cutoff - Date.now();
  if (!(ms > 0)) {
    document.documentElement.classList.add('offer-expired');
    for (const link of document.querySelectorAll('[data-book-now]')) {
      link.removeAttribute('href');
      link.setAttribute('aria-disabled', 'true');
    }
    for (const field of form.elements) field.disabled = true;
    return false;
  }
  const remaining = Math.ceil(ms / 1000);
  const parts = [Math.floor(remaining/86400), Math.floor(remaining/3600)%24,
    Math.floor(remaining/60)%60, remaining%60];
  const urgent = ms <= 86400000 ? 'Last chance! Offer ends today!' :
    ms <= 172800000 ? 'Final 48 hours to book!' :
    ms <= 604800000 ? 'Final week to secure your festive discount!' : '';
  for (const clock of clocks) {
    const message = clock.querySelector('.clock-message');
    const label = urgent || (clock.classList.contains('clock-form') ? 'Don’t miss your festive discount!' : 'Limited-time festive offer');
    if (message.textContent !== label) message.textContent = label;
    clock.querySelector('.clock-units').hidden = false;
    clock.querySelectorAll('.clock-digit').forEach((digit,i) => {
      const value = String(parts[i]).padStart(2,'0');
      if (digit.textContent === value) return;
      if (digit.textContent && !reduced.matches && digit.animate)
        digit.animate([{transform:'translateY(-2px)',opacity:.7},{transform:'none',opacity:1}],180);
      digit.textContent = value;
    });
  }
  clockTimer = setTimeout(refreshOffer, ms % 1000 || 1000);
  return true;
}
window.addEventListener('pageshow', refreshOffer);
document.addEventListener('visibilitychange', refreshOffer);
refreshOffer();
// Focus and scroll without a hash navigation triggering another Meta PageView.
const bookingSection = document.getElementById('enquiry');
for (const link of document.querySelectorAll('a[href="#enquiry"]')) {
  link.addEventListener('click', event => {
    if (link.hasAttribute('data-book-now') && !refreshOffer()) {
      event.preventDefault();
      event.stopImmediatePropagation();
      return;
    }
    if (event.defaultPrevented || event.button || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    bookingSection.focus({preventScroll:true});
    bookingSection.scrollIntoView({block:'start', behavior:matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth'});
  });
}
const groupTotal = document.getElementById('group-total');
const groupBreakdown = document.getElementById('group-breakdown');
const prices = JSON.parse(form.dataset.prices);
const rates = prices.groupRates.reverse();
const selectors = document.querySelectorAll('.currency-switch select');
let currency = 'GBP';
function money(amount) {
  return (currency === 'MYR' ? 'RM' : '£') + amount.toLocaleString('en-GB');
}

function updateCurrency(value) {
  currency = value;
  for (const selector of selectors) selector.value = currency;
  for (const price of document.querySelectorAll('[data-gbp]')) {
    price.textContent = price.dataset[currency.toLowerCase()];
  }
  status.textContent = '';
  updateSummary();
}
for (const selector of selectors) {
  const wrapper = selector.closest('.currency-switch');
  selector.addEventListener('change', () => updateCurrency(wrapper.dataset.visibility === 'show' ? selector.value : 'GBP'));
  new MutationObserver(() => {
    if (wrapper.dataset.visibility !== 'show') updateCurrency('GBP');
  }).observe(wrapper, {attributes:true, attributeFilter:['data-visibility']});
}

function calculatePrice(adultCount, childCount) {
  if (!Number.isInteger(adultCount) || adultCount < 1 || adultCount > 99 ||
      !Number.isInteger(childCount) || childCount < 0 || childCount > 99) {
    return null;
  }
  // Keep the real guest counts separate from the fare categories.
  const firstChildAtAdultRate = adultCount === 1 && childCount > 0;
  const adultFares = firstChildAtAdultRate ? 2 : adultCount;
  const childFares = firstChildAtAdultRate ? childCount - 1 : childCount;
  const rate = adultFares === 1 ? prices.soloRate : rates.find(tier => adultFares >= tier.minimum).amount;
  const total = rate[currency] * adultFares + prices.childRate[currency] * childFares;
  const deposit = Math.round(total / 5);
  const adultLabel = adultCount === 1 ? '1 adult' : adultCount + ' adults';
  const childrenLabel = childCount === 1 ? '1 child' : childCount + ' children';
  const group = 'Group - Total ' + adultLabel + (childCount ? ' + ' + childrenLabel : '');
  return {total, deposit, balance: total - deposit, group, firstChildAtAdultRate};
}

function updateSummary() {
  const quote = calculatePrice(adults.valueAsNumber, children.valueAsNumber);
  groupTotal.textContent = quote ? money(quote.total) : '—';
  document.getElementById('deposit-total').textContent = quote ? money(quote.deposit) : '—';
  document.getElementById('balance-total').textContent = quote ? money(quote.balance) : '—';
  document.getElementById('family-note').hidden = !quote?.firstChildAtAdultRate;
  if (quote) {
    groupBreakdown.textContent = quote.group;
  } else {
    groupBreakdown.textContent = adults.valueAsNumber < 1
      ? 'At least one adult is required.'
      : 'Enter the number of adults and children to see your group rate.';
  }
}

const today = new Date();
const localDay = new Date(today.getTime() - today.getTimezoneOffset() * 60000).toISOString().slice(0, 10);
if (localDay > date.min) date.min = localDay;
// Restore the advertised starting group if a browser restores blank fields.
function initialiseQuote() {
  for (const field of [adults, children]) {
    if (field.value === '') field.value = field.defaultValue;
  }
  updateCurrency(selectors[0].closest('[data-visibility]').dataset.visibility === 'show' ? selectors[0].value : 'GBP');
}

adults.addEventListener('input', updateSummary);
children.addEventListener('input', updateSummary);
window.addEventListener('pageshow', initialiseQuote);
initialiseQuote();

document.getElementById('policy-link').addEventListener('click', () => {
  document.getElementById('cancellation').open = true;
});

form.addEventListener('submit', event => {
  event.preventDefault();
  if (!refreshOffer() || !form.reportValidity()) return;
  const values = new FormData(form);
  const adultCount = Number(values.get('adults'));
  const childCount = Number(values.get('children'));
  const quote = calculatePrice(adultCount, childCount);
  if (!quote) return;

  const message = [
    'Hi Longs Borneo! I would like to book the Christmas & New Year Special.',
    '',
    'Tour: LB04 — Sepilok, Sun Bears, RDC & Labuk Bay',
    'Name: ' + values.get('guestName').trim(),
    'Preferred travel date: ' + values.get('travelDate'),
    quote.group,
    'Special Promo Total: ' + money(quote.total),
    'Estimated 20% deposit: ' + money(quote.deposit),
    'Remaining balance (est.): ' + money(quote.balance),
    values.get('pickup').trim() ? 'Pickup: ' + values.get('pickup').trim() : '',
    values.get('requests').trim() ? 'Special requirements: ' + values.get('requests').trim() : '',
    'Please confirm availability and the exact payment amounts.',
    'Ref: ' + (window.promoReference?.() || 'LB04-XMAS'),
  ].filter(Boolean).join('\n');

  const url = 'https://wa.me/' + form.dataset.whatsapp + '?text=' + encodeURIComponent(message);
  status.textContent = 'Your booking enquiry is ready. Review and send the message in WhatsApp.';
  form.dispatchEvent(new Event('whatsapp-handoff'));
  window.open(url, '_blank', 'noopener,noreferrer');
});

// Native scrolling throughout. Short screens and reduced motion use a static album.
function setupAlbum(album) {
  const stage = album.querySelector('.album-stage');
  const cards = [...album.querySelectorAll('.memory')];
  const dots = [...album.querySelectorAll('.album-nav button')];
  const motion = matchMedia('(prefers-reduced-motion: no-preference) and (min-height: 590px) and (min-width: 320px)');
  let index = -1, frame = 0;
  function reveal(n, animate) {
    if (index === n) return;
    index = n;
    cards.forEach((card, k) => {
      card.hidden = k !== n;
      card.classList.remove('playing');
      dots[k].setAttribute('aria-current', String(n === k));
    });
    const card = cards[n];
    if (animate) {
      const images = [...card.querySelectorAll('img')];
      images.forEach(img => { img.loading = 'eager'; });
      Promise.all(images.map(img => img.decode())).then(() => {
        if (index === n && motion.matches) card.classList.add('playing');
      }).catch(() => {}); // Keep the finished photograph if a preview is unavailable.
    }
  }
  function update() {
    frame = 0;
    if (!motion.matches) return;
    const box = album.getBoundingClientRect();
    const height = stage.offsetHeight;
    const step = (box.height - height) / cards.length;
    if (box.top > height * .7 || box.bottom < 0) {
      index = -1;
      return;
    }
    const n = Math.max(0, Math.min(cards.length - 1, Math.floor(-box.top / step)));
    reveal(n, true);
  }
  function schedule() {
    if (!frame) frame = requestAnimationFrame(update);
  }
  function reset() {
    index = -1;
    album.classList.toggle('is-moving', motion.matches);
    cards.forEach((card,k) => {
      card.hidden = motion.matches && k !== 0;
      card.classList.remove('playing');
    });
    update();
  }
  dots.forEach((dot,k) => dot.addEventListener('click', () => {
    const box = album.getBoundingClientRect();
    const step = (box.height - stage.offsetHeight) / cards.length;
    window.scrollBy({top:box.top + (k + .5) * step,behavior:'instant'});
    reveal(k,true);
  }));
  motion.addEventListener('change', reset);
  window.addEventListener('scroll', schedule, {passive:true});
  window.addEventListener('resize', schedule);
  reset();
}
setupAlbum(document.querySelector('.album'));

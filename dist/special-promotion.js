'use strict';

const form = document.getElementById('promotion-form');
const date = form.elements.travelDate;
const adults = form.elements.adults;
const children = form.elements.children;
const status = document.getElementById('enquiry-status');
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
  selector.addEventListener('change', () => updateCurrency(selector.value));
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
  updateCurrency(selectors[0].value);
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
  if (!form.reportValidity()) return;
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
  ].filter(Boolean).join('\n');

  const url = 'https://wa.me/' + form.dataset.whatsapp + '?text=' + encodeURIComponent(message);
  status.textContent = 'Your booking enquiry is ready. Review and send the message in WhatsApp.';
  window.open(url, '_blank', 'noopener,noreferrer');
});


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
    banner.querySelector('.promo-shell').append(panel);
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

for (const link of document.querySelectorAll('a[href="#privacy-policy"], a[href="#policies"]')) {
  link.addEventListener('click', event => {
    event.preventDefault();
    openPolicy(link.hash);
  });
}
window.addEventListener('hashchange', () => openPolicy(location.hash));
openPolicy(location.hash);

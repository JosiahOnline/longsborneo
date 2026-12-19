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
const selector = document.getElementById('promo-currency');
let currency = 'GBP';
function money(amount) {
  return (currency === 'MYR' ? 'RM' : '£') + amount.toLocaleString('en-GB');
}

function updateCurrency() {
  currency = selector.value;
  for (const price of document.querySelectorAll('[data-gbp]')) {
    price.textContent = price.dataset[currency.toLowerCase()];
  }
  status.textContent = '';
  updateSummary();
}
selector.addEventListener('change', updateCurrency);

function calculatePrice(adultCount, childCount) {
  if (!Number.isInteger(adultCount) || adultCount < 2 || adultCount > 99 ||
      !Number.isInteger(childCount) || childCount < 0 || childCount > 99) {
    return null;
  }
  const selected = rates.find(tier => adultCount >= tier.minimum);
  const total = selected.amount[currency] * adultCount + prices.childRate[currency] * childCount;
  const childrenLabel = childCount === 1 ? '1 child' : childCount + ' children';
  const group = 'Group - Total ' + adultCount + ' adults' + (childCount ? ' + ' + childrenLabel : '');
  return {total, group};
}

function updateSummary() {
  const quote = calculatePrice(adults.valueAsNumber, children.valueAsNumber);
  groupTotal.textContent = quote ? money(quote.total) : '—';
  if (quote) {
    groupBreakdown.textContent = quote.group;
  } else {
    groupBreakdown.textContent = adults.valueAsNumber < 2
      ? 'Minimum 2 adults per booking.'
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
  updateCurrency();
}

adults.addEventListener('input', updateSummary);
children.addEventListener('input', updateSummary);
window.addEventListener('pageshow', initialiseQuote);
initialiseQuote();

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
    values.get('pickup').trim() ? 'Pickup: ' + values.get('pickup').trim() : '',
    values.get('requests').trim() ? 'Special requirements: ' + values.get('requests').trim() : '',
    'Please confirm availability and the total price for my group.',
  ].filter(Boolean).join('\n');

  const url = 'https://wa.me/' + form.dataset.whatsapp + '?text=' + encodeURIComponent(message);
  status.textContent = 'Your booking enquiry is ready. Review and send the message in WhatsApp.';
  window.open(url, '_blank', 'noopener,noreferrer');
});

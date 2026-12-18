'use strict';

const form = document.getElementById('promotion-form');
const date = form.elements.travelDate;
const adults = form.elements.adults;
const status = document.getElementById('enquiry-status');
const groupTotal = document.getElementById('group-total');
const groupBreakdown = document.getElementById('group-breakdown');
const groupSaving = document.getElementById('group-saving');
const rates = form.dataset.rates.split(',').map(tier => {
  const [minimum, amount] = tier.split(':').map(Number);
  return { minimum, amount };
});
const money = amount => 'RM' + amount.toLocaleString('en-MY');

function calculatePrice(count) {
  const selected = rates.findLast(tier => count >= tier.minimum);
  if (!selected) return null;
  return {
    rate: selected.amount,
    total: selected.amount * count,
    savings: (rates[0].amount - selected.amount) * count
  };
}

function updateSummary() {
  const count = Number(adults.value);
  const quote = Number.isInteger(count) && count >= 1 && count <= 99 && calculatePrice(count);
  groupSaving.hidden = true;
  if (!quote) {
    groupTotal.textContent = 'To be confirmed';
    groupBreakdown.textContent = count === 1
      ? 'Solo traveller · ask our team for a personalised quote.'
      : 'Enter the number of adults to see your group rate.';
    groupSaving.textContent = '';
    return;
  }
  groupTotal.textContent = money(quote.total);
  groupBreakdown.textContent = count + ' adults × ' + money(quote.rate) + ' per adult';
  groupSaving.hidden = quote.savings === 0;
  groupSaving.textContent = quote.savings ? 'Your group saves ' + money(quote.savings) + ' compared with the 2-adult rate.' : '';
}

const today = new Date();
const localDay = new Date(today.getTime() - today.getTimezoneOffset() * 60000).toISOString().slice(0, 10);
if (localDay > date.min) date.min = localDay;
adults.addEventListener('input', updateSummary);
updateSummary();

form.addEventListener('submit', event => {
  event.preventDefault();
  if (!form.reportValidity()) return;
  const values = new FormData(form);
  const count = Number(values.get('adults'));
  const quote = calculatePrice(count);
  const pricing = quote ? [
    'Festive group rate: ' + money(quote.rate) + ' per adult',
    'Estimated group total: ' + money(quote.total),
    quote.savings ? 'Estimated group savings vs 2-adult rate: ' + money(quote.savings) : ''
  ] : ['Solo traveller: please advise the applicable supplement and total price.'];

  const message = [
    'Hi Longs Borneo! I would like to book the Christmas & New Year Special.',
    '',
    'Tour: LB04 — Sepilok, Sun Bears, RDC & Labuk Bay',
    'Name: ' + values.get('guestName').trim(),
    'Preferred travel date: ' + values.get('travelDate'),
    'Adults: ' + count,
    ...pricing,
    values.get('pickup').trim() ? 'Pickup: ' + values.get('pickup').trim() : '',
    values.get('requests').trim() ? 'Questions: ' + values.get('requests').trim() : '',
    'Please confirm availability and the total price for my group.',
    new URL('/special-promotion/', location.origin).href
  ].filter(Boolean).join('\n');

  const url = 'https://wa.me/' + form.dataset.whatsapp + '?text=' + encodeURIComponent(message);
  status.textContent = 'Your booking enquiry is ready. Review and send the message in WhatsApp.';
  window.open(url, '_blank', 'noopener,noreferrer');
});

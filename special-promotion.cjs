module.exports = ({head,stylesheet,script,rate,whatsapp,telephone,replyHours}) => {
  const groupRates = [
    {minimum:2,amount:rate,label:'2 adults'},
    {minimum:3,amount:715,label:'3 adults'},
    {minimum:4,amount:699,label:'4 adults'},
    {minimum:5,amount:650,label:'5+ adults'},
  ];
  const money = amount => 'RM' + amount.toLocaleString('en-MY');
  const highlights = [
    {title:'Sepilok orangutans',image:'ai-sepilok.webp',alt:'A Bornean orangutan',description:'Watch for orangutans among the rainforest trees and learn how rescued young animals prepare for life in the wild.'},
    {title:'Bornean sun bears',image:'ai-lb10-sun-bear.webp',alt:'A sun bear in a forest',description:'Meet the world’s smallest bear and discover the work of the Bornean Sun Bear Conservation Centre.'},
    {title:'Labuk Bay',image:'ai-lb03-labuk-bay.webp',alt:'A proboscis monkey',description:'Look for Borneo’s remarkable long-nosed proboscis monkeys in the mangroves of Labuk Bay.'},
    {title:'Rainforest Discovery Centre',image:'ai-lb04-rdc-canopy.webp',alt:'A canopy walkway',description:'Explore the rainforest from a new perspective on the canopy walkway at the Rainforest Discovery Centre.'},
  ];
  const ornaments = `<div class="promo-festive-decor" aria-hidden="true"><span class="promo-ornament promo-ornament-gold"></span><span class="promo-ornament promo-ornament-red"></span><span class="promo-ornament promo-ornament-star"></span><span class="promo-ornament promo-ornament-green"></span><span class="promo-sparkle"></span></div>`;
  return `<!doctype html>
<html lang="en-GB"><head>${head}
<link rel="stylesheet" href="${stylesheet}">
<script src="${script}" defer></script>
</head><body class="promotion">
<a class="promo-skip" href="#enquiry">Skip to booking form</a>
<header class="promo-header"><div class="promo-shell promo-nav">
  <a class="promo-brand" href="/" aria-label="Longs Borneo home"><img src="/assets/longs-borneo-logo.jpeg" alt="" width="56" height="56"><span>LONGS BORNEO<small>TRAVEL &amp; TOUR SDN. BHD.</small></span></a>
  <span class="promo-greeting">Happy Holidays <span aria-hidden="true">✦</span></span>
</div></header>
<main>
<section class="promo-hero promo-shell" aria-labelledby="promotion-title">
  <div class="promo-hero-main">
    <div class="promo-hero-copy">
      <p class="promo-eyebrow promo-festive-label">Christmas &amp; New Year Special</p>
      <h1 id="promotion-title">Discover Borneo’s wildlife in one unforgettable day.</h1>
      <p>Make this holiday season one to remember. Share a day of orangutans, sun bears, proboscis monkeys and rainforest discoveries with the people you love.</p>
      <div class="promo-hero-divider" aria-hidden="true"><span></span>✦<span></span></div>
      <p class="promo-hero-detail">A full-day wildlife adventure from Sandakan, Sabah.</p>
    </div>
    <div class="promo-hero-photo">
      <img src="/assets/ai-lb11-sepilok-orangutan.webp" alt="A Bornean orangutan mother and infant in the rainforest" width="1280" height="853" fetchpriority="high">
      ${ornaments}
    </div>
  </div>
</section>
<section class="promo-shell promo-highlights" aria-labelledby="highlights-title">
  <div class="promo-section-head"><p class="promo-eyebrow">One day, four stops</p><h2 id="highlights-title">Four extraordinary encounters.</h2><p>Experience Sandakan’s iconic wildlife and rainforest in a single day.</p></div>
  <div class="promo-cards">${highlights.map(item=>`<article><img src="/assets/${item.image}" alt="${item.alt}" width="1280" height="853" loading="lazy" decoding="async"><div><h3>${item.title}</h3><p>${item.description}</p></div></article>`).join('')}</div>
</section>
<section class="promo-details" aria-labelledby="itinerary-title"><div class="promo-shell promo-details-grid">
  <div><p class="promo-eyebrow">Your day in Sandakan</p><h2 id="itinerary-title">From the first encounter to the treetops.</h2><ol class="promo-timeline">
    <li><strong>8:00–8:30 am · Hotel pickup</strong><p>Start with a convenient pickup from your Sandakan hotel.</p></li>
    <li><strong>9:00 am · Orangutans and sun bears</strong><p>Visit Sepilok for the juvenile orangutan outdoor activity, then explore the sun bear conservation centre.</p></li>
    <li><strong>Afternoon · Labuk Bay and rainforest</strong><p>Visit the proboscis monkeys and explore the Rainforest Discovery Centre. Lunch is included during the tour.</p></li>
    <li><strong>End of the day · Return to Sandakan</strong><p>Return to your hotel or Sandakan Airport. Check your flight time with our team.</p></li>
  </ol></div>
  <div class="promo-inclusions"><div class="promo-inclusions-photo"><img src="/assets/ai-lb04-rdc-canopy.webp" alt="Rainforest canopy walkway" width="1280" height="853" loading="lazy"></div><h3>Everything you need for the day.</h3><ul><li>All four wildlife attractions</li><li>Entrance fees</li><li>Lunch</li><li>Return transport from Sandakan</li></ul></div>
</div></section>
<section class="promo-offer" aria-labelledby="offer-title"><div class="promo-shell">
  <div class="promo-offer-inner">
    <div class="promo-offer-garnish" aria-hidden="true">✧ <span>✦</span> ✧</div>
    <div class="promo-offer-heading"><p class="promo-eyebrow">Christmas &amp; New Year Group Special</p><h2 id="offer-title">The more, the merrier!</h2><p>Bring your family and friends along for the adventure. When you book together, everyone enjoys a lower rate as your group grows.</p></div>
    <div class="promo-rate-grid" aria-label="Festive group rates per adult">
      ${groupRates.map((tier,index)=>`<article class="promo-rate-card${index===groupRates.length-1?' promo-rate-best':''}">
        ${index===groupRates.length-1?'<div class="promo-best-value">Best value</div>':''}
        <h3>${tier.label}</h3><p class="promo-rate-amount">${money(tier.amount)}</p><p class="promo-rate-unit">per adult</p>
        <p class="promo-rate-saving">${tier.amount===rate?'2-adult rate':'Save '+money(rate-tier.amount)+' each'}</p>
      </article>`).join('')}
    </div>
    <div class="promo-offer-example"><span class="promo-gift" aria-hidden="true"><i></i></span><p><strong>Five adults save ${money((rate-groupRates[3].amount)*5)} together.</strong><br>Make the most of the holidays with a group adventure.</p></div>
    <p class="promo-rate-basis">Savings are calculated against the ${money(rate)} per-adult rate for two adults. Group offer is based on paying adults travelling together.</p>
    <div class="promo-travel"><p><strong>Book by 4 Jan 2027</strong><br>Travel 20 Dec 2026 – 30 Jun 2027</p><p><strong>Full-day tour from Sandakan</strong><br>Minimum 2 adults · solo supplement applies</p></div>
  </div>
</div></section>
<section class="promo-shell promo-confidence" aria-labelledby="confidence-title">
  <div class="promo-confidence-intro"><p class="promo-eyebrow">Travel with confidence</p><h2 id="confidence-title">Explore with a local Sandakan operator.</h2><p>Book directly with Longs Borneo Travel &amp; Tour Sdn. Bhd. Our team is based in Sandakan and will personally confirm your dates, pickup and final booking details.</p><p class="promo-business-id">Company registration 1700755-P · Sandakan, Sabah</p><a class="promo-review-link" href="https://www.tripadvisor.co.uk/AttractionProductReview-g303997-d34864806-Full_Day_Tour_Sepilok_Orangutan_Sun_Bear_Proboscis_Monkey_and_RDC-Sandakan_Sandaka.html" target="_blank" rel="noopener">Read our tour operator reviews on Tripadvisor</a></div>
  <div class="promo-faq"><h3>Before you book</h3>
    <details><summary>Where does the tour start and end?</summary><p>We can arrange pickup from your Sandakan hotel and return to your hotel or Sandakan Airport. Confirm airport timing before booking.</p></details>
    <details><summary>How does the group price work?</summary><p>All paying adults travelling together on the same booking qualify for the applicable group price. If you're travelling alone, ask for a personalised quote.</p></details>
    <details><summary>How do I confirm my booking?</summary><p>Our team confirms availability, group total and payment instructions through WhatsApp. Your booking is secured when full payment is received and confirmed.</p></details>
    <details><summary>When can I travel with the festive offer?</summary><p>Book by 4 January 2027 for travel from 20 December 2026 to 30 June 2027, subject to availability.</p></details>
  </div>
</section>
<section class="promo-booking" id="enquiry" aria-labelledby="enquiry-title"><div class="promo-shell promo-booking-grid">
  <div class="promo-booking-copy">
    <p class="promo-eyebrow promo-festive-label">Your festive adventure awaits</p>
    <h2 id="enquiry-title">Book your Borneo wildlife day.</h2>
    <p>Pick a date, bring your favourite people and enjoy the festive group rate together.</p>
    <div class="promo-booking-image"><img src="/assets/ai-lb03-labuk-bay.webp" alt="A proboscis monkey among the mangroves" width="1280" height="853" loading="lazy"><div class="promo-booking-star" aria-hidden="true">✦</div></div>
  </div>
  <div class="promo-form-panel">
    <form id="promotion-form" data-whatsapp="${whatsapp}" data-rates="${groupRates.map(tier=>tier.minimum+':'+tier.amount).join(',')}">
      <label for="guest-name">Your name</label><input id="guest-name" name="guestName" autocomplete="name" required maxlength="100" placeholder="Full name">
      <label for="travel-date">Preferred travel date</label><input type="date" name="travelDate" id="travel-date" min="2026-12-20" max="2027-06-30" required>
      <label for="adults">Number of adults</label><input type="number" id="adults" name="adults" min="1" max="99" step="1" value="2" required inputmode="numeric">
      <label for="pickup">Sandakan hotel or pickup point (optional)</label><input id="pickup" name="pickup" maxlength="180" placeholder="Hotel name or airport">
      <label for="requests">Anything else? (optional)</label><textarea id="requests" name="requests" rows="2" maxlength="400" placeholder="Questions, flight details or special requests"></textarea>
      <div class="promo-order-summary" id="booking-summary" aria-live="polite"><div><h3>Estimated group total</h3><strong id="group-total">${money(rate*2)}</strong></div><p id="group-breakdown">2 adults × ${money(rate)} per adult</p><p id="group-saving" class="promo-summary-saving" hidden></p></div>
      <button class="promo-button promo-whatsapp" type="submit">Book Now</button>
      <p class="promo-form-note">WhatsApp will open with your booking enquiry ready to send. Our team will confirm availability and final price before payment.</p>
      <p id="enquiry-status" class="promo-status" aria-live="polite"></p>
      <noscript><p><a href="https://wa.me/${whatsapp}">Contact us on WhatsApp</a> with your date and group size.</p></noscript>
    </form>
  </div>
</div></section>
</main>
<footer class="promo-footer"><div class="promo-shell promo-footer-inner"><div><strong>Longs Borneo Travel &amp; Tour Sdn. Bhd.</strong><p>1700755-P · Sandakan, Sabah, Malaysia</p><a href="tel:${telephone}">${telephone}</a><p>${replyHours}</p></div><a href="/">Explore Longs Borneo</a></div></footer>
</body></html>`;
};

module.exports = ({head,stylesheet,script,rate,whatsapp}) => {
  // Google Finance GBP/MYR, 18 December 2026 at 20:53 UTC. Round once per guest.
  const ringgitPerPound = 5.3459;
  const fare = ringgit => ({GBP:Math.round(ringgit / ringgitPerPound), MYR:ringgit});
  const pounds = amount => '£' + amount.toLocaleString('en-GB');
  const money = (price, count=1) => {
    const gbp = pounds(price.GBP * count);
    const myr = 'RM' + (price.MYR * count).toLocaleString('en-GB');
    return `<span data-gbp="${gbp}" data-myr="${myr}">${gbp}</span>`;
  };
  const original = fare(rate);
  const originalChild = fare(584);
  const childRate = fare(543);
  const groupRates = [
    {minimum:2, amount:fare(690), discount:5, label:'2 adults'},
    {minimum:3, amount:fare(679), discount:7, label:'3 adults'},
    {minimum:4, amount:fare(664), discount:9, label:'4 adults'},
    {minimum:5, amount:fare(642), discount:12, label:'5 adults'},
  ];
  const highlights = [
    {title:'Sepilok orangutans',image:'ai-sepilok.webp',alt:'A Bornean orangutan',description:'Watch for orangutans among the rainforest trees and learn how rescued young animals prepare for life in the wild.'},
    {title:'Bornean sun bears',image:'ai-lb10-sun-bear.webp',alt:'A sun bear in a forest',description:'Meet the world’s smallest bear and discover the work of the Bornean Sun Bear Conservation Centre.'},
    {title:'Labuk Bay',image:'ai-lb03-labuk-bay.webp',alt:'A proboscis monkey',description:'Look for Borneo’s remarkable long-nosed proboscis monkeys in the mangroves of Labuk Bay.'},
    {title:'Rainforest Discovery Centre',image:'ai-lb04-rdc-canopy.webp',alt:'A canopy walkway',description:'Explore the rainforest from a new perspective on the canopy walkway at the Rainforest Discovery Centre.'},
  ];
  const ornaments = `<div class="promo-festive-decor" aria-hidden="true"></div>`;
  return `<!doctype html>
<html lang="en-GB"><head>${head}
<link rel="stylesheet" href="${stylesheet}">
<script src="${script}" defer></script>
</head><body class="promotion">
<a class="promo-skip" href="#enquiry">Skip to booking form</a>
<header class="header promo-header">
<div class="promo-header-art" aria-hidden="true">
  <img class="promo-corner promo-corner-top-left" src="/assets/christmas-bells.webp" alt="">
  <img class="promo-corner promo-corner-bottom-left" src="/assets/christmas-presents.webp" alt="">
  <div class="promo-tree"><img src="/assets/christmas-tree.webp" alt=""></div>
</div>
<div class="promo-greeting">
  <svg class="gold-script" viewBox="0 0 473 84" role="img" aria-label="Merry Christmas">
    <defs>
      <linearGradient id="gold-ink" x2="0" y2="1">
        <stop stop-color="#fff8cb"/><stop offset=".65" stop-color="#ffda74"/><stop offset="1" stop-color="#fff1ab"/>
      </linearGradient>
    </defs>
    <path pathLength="100" d="
      M6 43 C-2 23 32 1 37 12 Q40 19 20 57 Q48 8 58 11 Q63 14 45 55 Q72 8 82 10 C95 13 45 79 89 46
      C112 26 85 27 85 50 Q86 66 112 37 Q115 26 108 36 Q106 42 119 35 L111 55 Q125 29 132 36
      Q137 41 142 35 Q145 26 139 36 Q137 42 150 35 L142 55 Q156 28 162 36 Q166 42 174 34
      C153 73 180 52 190 34 C180 65 166 87 155 76 C149 67 184 58 203 43
      M253 25 C276 -3 224 5 210 38 C198 73 240 54 255 36
      C294 -9 275 1 249 55 Q278 18 270 43 Q259 70 296 33 Q298 25 291 34 Q288 41 302 35 L294 55
      Q306 31 313 36 Q319 42 329 34 Q307 71 347 37 Q356 26 350 34 C341 43 360 52 344 56 Q334 57 341 51 Q359 49 382 14
      C365 45 349 79 390 34 L380 55 Q408 16 396 54 Q424 16 413 45 Q406 63 426 45
      C442 23 414 36 420 52 Q425 62 440 34 Q426 70 459 37 Q469 24 462 35 C452 44 472 53 456 56 Q446 57 453 51
      M355 29 Q373 26 392 27 M333 24 L334 22"/>
  </svg>
  <span>and Happy Holidays!</span>
</div></header>
<main>
<section class="promo-hero promo-shell" aria-labelledby="promotion-title">
  <div class="promo-hero-main">
    <div class="promo-hero-copy">
      <p class="promo-eyebrow promo-festive-label">Christmas &amp; New Year Special</p>
      <h1 id="promotion-title">Give your family a Borneo adventure they’ll remember forever.</h1>
      <p>Make this holiday season one to remember. Share a day of orangutans, sun bears, proboscis monkeys and rainforest discoveries with the people you love.</p>
      <div class="promo-hero-divider" aria-hidden="true"><span></span>✦ ✦ ✦ ✦ ✦<span></span></div>
      <p class="promo-hero-detail">A full-day wildlife adventure from Sandakan, Sabah.</p>
    </div>
    <div class="promo-hero-photo">
      <img src="/assets/borneo-family.webp" alt="A family laughs together as a child points into the rainforest canopy" width="1254" height="1254" fetchpriority="high">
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
    <li><strong>8:00–8:30 am · Airport or hotel pick-up</strong><p>We’ll pick you up from Sandakan Airport or your hotel in Sandakan.</p></li>
    <li><strong>9:00 am · Orangutans and sun bears</strong><p>Visit Sepilok for the juvenile orangutan outdoor activity, then explore the sun bear conservation centre.</p></li>
    <li><strong>Afternoon · Labuk Bay and rainforest</strong><p>Visit the proboscis monkeys and explore the Rainforest Discovery Centre. Lunch is included during the tour.</p></li>
    <li><strong>End of the day · Hotel drop-off</strong><p>After the last stop, we’ll take you back to your hotel in Sandakan.</p></li>
  </ol></div>
  <div class="promo-inclusions"><div class="promo-inclusions-photo"><img src="/assets/ai-lb04-rdc-canopy.webp" alt="Rainforest canopy walkway" width="1280" height="853" loading="lazy"></div><h3>What's included in your tour?</h3>
    <ul>
      <li>Entrance fees to all four wildlife attractions</li>
      <li>Lunch</li>
      <li>Full-day transportation included</li></ul></div>
</div></section>
<section class="promo-offer" aria-labelledby="offer-title"><div class="promo-shell">
  <div class="promo-offer-inner">
    <div class="promo-offer-garnish" aria-hidden="true">✧ <span>✦</span> ✧</div>
    <div class="promo-offer-heading"><p class="promo-eyebrow">Christmas &amp; New Year Group Special</p><h2 id="offer-title"><span>Save up to 12%</span>The more, the merrier!</h2><p>Find the total for your group of adults. Everyone aged 12 or over counts as an adult. Add children separately below.</p></div>
    <label class="currency-switch">
      <select id="promo-currency" aria-label="Display currency">
        <option value="GBP">£ – United Kingdom</option>
        <option value="MYR">RM – Malaysia</option>
      </select>
    </label>
    <div class="promo-rate-grid" aria-label="Adult group totals">
      ${groupRates.map(tier=>`<article class="promo-rate-card${tier.minimum===5?' promo-rate-best':''}">
        ${tier.minimum===5?'<div class="promo-best-value">Best value</div>':''}
        <h3>${tier.label}</h3>
        <div class="promo-discount">${tier.discount}% off</div>
        <del>${money(original,tier.minimum)}</del>
        <p class="promo-rate-amount">${money(tier.amount,tier.minimum)}</p>
        <p class="promo-rate-unit">Group total</p>
      </article>`).join('')}
    </div>
    <div class="promo-extra">
      <strong>6 or more adults?</strong>
      <span>Add ${money(groupRates[3].amount)} for each adult after the fifth.</span>
    </div>
    <div class="promo-child-rate">
      <div>
        <span class="promo-discount">7% off</span>
        <h3>Children aged 11 and under</h3>
        <p>One fixed price per child for every group size.</p>
      </div>
      <div class="promo-child-price"><del>${money(originalChild)}</del><strong>${money(childRate)}</strong><span>per child</span></div>
    </div>
    <div class="promo-travel"><p><strong>Book by 4 Jan 2027</strong><br>Travel 20 Dec 2026 – 30 Jun 2027</p><p><strong>Full-day tour from Sandakan</strong><br>Minimum 2 adults per booking</p></div>
    <a href="#enquiry" class="promo-button promo-offer-button">Book Now</a>
  </div>
</div></section>
<section class="promo-shell promo-confidence" aria-labelledby="confidence-title">
  <div class="promo-confidence-intro"><p class="promo-eyebrow">Travel with confidence</p><h2 id="confidence-title">Explore with a local Sandakan operator.</h2><p>Book directly with Longs Borneo Travel &amp; Tour Sdn. Bhd. Our team is based in Sandakan and will personally confirm your dates, pickup and final booking details.</p><p class="promo-business-id">Company registration 1700755-P · Sandakan, Sabah</p></div>
  <div class="promo-faq"><h3>Before you book</h3>
    <details><summary>Where does the tour start and end?</summary><p>We’ll pick you up from Sandakan Airport or your hotel in Sandakan, take you to all four attractions and drop you off at your hotel at the end of the tour. For airport pick-up, please confirm your arrival time with us before booking.</p></details>
    <details><summary>How does the group price work?</summary><p>Only travellers aged 12 and over count towards the adult group rate. Children aged 11 and under are ${money(childRate)} each, regardless of group size. A minimum of 2 adults is required per booking.</p></details>
    <details><summary>How do I confirm my booking?</summary><p>Our team confirms availability, group total and payment instructions through WhatsApp. Your booking is secured when full payment is received and confirmed.</p></details>
    <details><summary>When can I travel with the festive offer?</summary><p>Book by 4 January 2027 for travel from 20 December 2026 to 30 June 2027, subject to availability.</p></details>
  </div>
</section>
<section class="promo-booking" id="enquiry" aria-labelledby="enquiry-title"><div class="promo-shell promo-booking-grid">
  <div class="promo-booking-copy">
    <p class="promo-eyebrow promo-festive-label">Your festive adventure awaits</p>
    <h2 id="enquiry-title">Great adventures are even better together.</h2>
    <p>Pick a date, bring your favourite people and enjoy the festive group rate together.</p>
    <div class="promo-booking-image"><img src="/assets/borneo-friends.webp" alt="Four friends taking a selfie on a sunlit canopy walkway" width="1254" height="1254" loading="lazy"><div class="promo-booking-star" aria-hidden="true">✦</div></div>
  </div>
  <div class="promo-form-panel">
    <form id="promotion-form" data-whatsapp="${whatsapp}" data-prices='${JSON.stringify({childRate,groupRates})}'>
      <label for="guest-name">Your name</label><input id="guest-name" name="guestName" autocomplete="name" required maxlength="100" placeholder="Full name">
      <label for="travel-date">Preferred travel date</label><input type="date" name="travelDate" id="travel-date" min="2026-12-20" max="2027-06-30" required>
      <div class="promo-guest-fields">
        <div><label for="adults">Adults (12 and over)</label><input type="number" id="adults" name="adults" min="2" max="99" step="1" value="2" required inputmode="numeric"></div>
        <div><label for="children">Children (11 and under)</label><input type="number" id="children" name="children" min="0" max="99" step="1" value="0" required inputmode="numeric"></div>
      </div>
      <label for="pickup">Pick-up point (optional)</label><input id="pickup" name="pickup" maxlength="180" placeholder="Sandakan Airport or your hotel name">
      <label for="requests">Special requirements (optional)</label>
      <textarea id="requests" name="requests" rows="4" maxlength="400" aria-describedby="requirements-note" placeholder="Please let us know about any food allergies, dietary requirements, medical conditions, mobility needs or special requests so we can make your trip more comfortable."></textarea>
      <p class="promo-form-note" id="requirements-note">Please share only what you're comfortable disclosing and what is relevant to your trip.</p>
      <div class="promo-order-summary" id="booking-summary" aria-live="polite">
        <div><h3>Special Promo Total</h3><strong id="group-total">${pounds(groupRates[0].amount.GBP*2)}</strong></div>
        <p id="group-breakdown">Group - Total 2 adults</p>
      </div>
      <button class="promo-button promo-whatsapp" type="submit">Book Now</button>
      <p class="promo-form-note">WhatsApp will open with your booking enquiry ready to send. Our team will confirm availability and final price before payment.</p>
      <p id="enquiry-status" class="promo-status" aria-live="polite"></p>
      <noscript><p><a href="https://wa.me/${whatsapp}">Contact us on WhatsApp</a> with your date and group size.</p></noscript>
    </form>
  </div>
</div></section>
</main>
<footer class="promo-footer">
  <div class="footer-sky" aria-hidden="true"><i>✦</i><i>✦</i><i>✦</i><i>✦</i></div>
  <div class="brand">
    <span class="brand-logo"><img src="/assets/longs-borneo-logo.jpeg" alt="" width="1080" height="1080" loading="lazy"></span>
    <span>LONGS BORNEO<small>T R A V E L &amp; T O U R</small><span class="brand-registration">(1700755-P) L/N/ 13475</span></span>
  </div>
  <div class="promo-tagline">Explore Nature. Experience Borneo</div>
</footer>
</body></html>`;
};

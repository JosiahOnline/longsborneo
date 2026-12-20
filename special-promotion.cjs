module.exports = ({head,stylesheet,script,rate,whatsapp,terms,esc}) => {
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
  const originalSolo = fare(1216);
  const soloRate = fare(Math.round(originalSolo.MYR * 0.95));
  const familyRule = 'When one adult travels with children, the first child pays the promotional adult rate for two adults. Each additional child pays the child rate.';
  const groupRates = [
    {minimum:2, amount:fare(690), discount:5, label:'2 adults'},
    {minimum:3, amount:fare(679), discount:7, label:'3 adults'},
    {minimum:4, amount:fare(664), discount:9, label:'4 adults'},
    {minimum:5, amount:fare(642), discount:12, label:'5 adults'},
  ];
  const currencySwitch = (id,label) => `<label class="currency-switch">
      <select id="${id}" aria-label="${label}">
        <option value="GBP">£ – United Kingdom</option>
        <option value="MYR">RM – Malaysia</option>
      </select>
    </label>`;
  const highlights = [
    {title:'Sepilok orangutans',image:'sepilok-orangutan.webp',alt:'Bornean orangutan at Sepilok Orangutan Rehabilitation Centre',description:'Watch for orangutans among the rainforest trees and learn how rescued young animals prepare for life in the wild.'},
    {title:'Bornean sun bears',image:'sepilok-sun-bear.webp',alt:'Sun bear at the Bornean Sun Bear Conservation Centre in Sepilok',description:'Meet the world’s smallest bear and discover the work of the Bornean Sun Bear Conservation Centre.'},
    {title:'Labuk Bay',image:'labuk-bay-proboscis-monkey.webp',alt:'Proboscis monkey at Labuk Bay',description:'Look for Borneo’s remarkable long-nosed proboscis monkeys in the mangroves of Labuk Bay.'},
    {title:'Rainforest Discovery Centre',image:'sepilok-rdc-canopy.webp',alt:'Canopy walkway at the Rainforest Discovery Centre in Sepilok',description:'Explore the rainforest from a new perspective on the canopy walkway at the Rainforest Discovery Centre.'},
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
      <div class="hero-booking">
        <div>From <strong>${money(groupRates[3].amount)}</strong> per adult<small>For groups of 5 or more adults</small></div>
        <a class="promo-button" href="#enquiry">Book Now</a>
      </div>
      <p>Make this holiday season one to remember. Share a day of orangutans, sun bears, proboscis monkeys and rainforest discoveries with the people you love.</p>
      <div class="promo-hero-divider" aria-hidden="true"><span></span>✦ ✦ ✦ ✦ ✦<span></span></div>
      <p class="promo-hero-detail">A full-day wildlife adventure from Sandakan, Sabah.</p>
    </div>
    <div class="promo-hero-photo">
      <img src="/assets/borneo-family.webp" alt="Illustration of a family exploring the rainforest at Sepilok, Sandakan" width="1254" height="1254" fetchpriority="high">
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
  <div class="promo-inclusions"><div class="promo-inclusions-photo"><img src="/assets/sepilok-rdc-canopy.webp" alt="Rainforest canopy walkway at Sepilok RDC" width="1280" height="853" loading="lazy"></div><h3>What's included in your tour?</h3>
    <ul>
      <li>Entrance fees to all four wildlife attractions</li>
      <li>Local Sabahan lunch</li>
      <li>English-speaking guide</li>
      <li>Full-day transportation included</li></ul></div>
</div></section>
<section class="promo-offer" aria-labelledby="offer-title"><div class="promo-shell">
  <div class="promo-offer-inner">
    <div class="promo-offer-garnish" aria-hidden="true">✧ <span>✦</span> ✧</div>
    <div class="promo-offer-heading"><p class="promo-eyebrow">Christmas &amp; New Year Group Special</p><h2 id="offer-title"><span>Save up to 12%</span>The more, the merrier!</h2><p>Everyone aged 12 or over counts as an adult. See below for children’s and solo rates.</p></div>
    ${currencySwitch('promo-currency','Offer currency')}
    <div class="promo-rate-grid" aria-label="Adult group totals">
      ${groupRates.map(tier=>`<article class="promo-rate-card${tier.minimum===5?' promo-rate-best':''}">
        ${tier.minimum===5?'<div class="promo-best-value">Best value</div>':''}
        <h3>${tier.label}</h3>
        <div class="promo-discount">${tier.discount}% off</div>
        <del>${money(original,tier.minimum)}</del>
        <p class="promo-rate-amount">${money(tier.amount,tier.minimum)}</p>
        <p class="promo-rate-unit">Group total</p>
        <div class="adult-unit">${money(tier.amount)} per adult</div>
      </article>`).join('')}
    </div>
    <div class="promo-extra">
      <strong>6 or more adults?</strong>
      <span>Add ${money(groupRates[3].amount)} for each adult after the fifth.</span>
    </div>
    <div class="promo-specials">
      <article class="promo-child-rate">
        <div><span class="promo-discount">7% off</span>
          <h3>Children's Special Promo</h3>
          <p>Aged 11 and under</p>
        </div>
        <div class="promo-child-price"><del>${money(originalChild)}</del><strong>${money(childRate)}</strong><span>per child</span></div>
      </article>
      <article class="promo-child-rate">
        <div><span class="promo-discount">5% off</span>
          <h3>Travelling solo?</h3>
          <p>Enjoy the full day’s itinerary.</p>
        </div>
        <div class="promo-child-price"><del>${money(originalSolo)}</del><strong>${money(soloRate)}</strong><span>per solo traveller</span></div>
      </article>
    </div>
    <p class="promo-family-rule">${familyRule}</p>
    <div class="promo-travel"><p><strong>Book by 4 Jan 2027</strong><br>Travel 20 Dec 2026 – 30 Jun 2027</p><p><strong>Full-day tour from Sandakan</strong><br>Solo travellers welcome</p></div>
    <div class="promo-deposit">
      <div><strong>Secure your adventure with just a 20% deposit.</strong>
      <span>Pay the remaining 80% upon arrival or before the tour starts, as agreed.</span></div>
      <a href="#enquiry" class="promo-button promo-whatsapp promo-offer-button">Book Now</a>
    </div>
  </div>
</div></section>
<section class="promo-shell promo-confidence" aria-labelledby="confidence-title">
  <div class="promo-confidence-intro"><p class="promo-eyebrow">Travel with confidence</p><h2 id="confidence-title">Explore with a local Sandakan operator.</h2><p>Book directly with Longs Borneo Travel &amp; Tour Sdn. Bhd. Our team is based in Sandakan and will personally confirm your dates, pickup and final booking details.</p><p class="promo-business-id">Company registration 1700755-P · Sandakan, Sabah</p></div>
  <div class="promo-faq"><h3>Before you book</h3>
    <details><summary>Where does the tour start and end?</summary><p>We’ll pick you up from Sandakan Airport or your hotel in Sandakan, take you to all four attractions and drop you off at your hotel at the end of the tour. For airport pick-up, please confirm your arrival time with us before booking.</p></details>
    <details><summary>How does the group price work?</summary><p>Solo travellers pay ${money(soloRate)}. For groups of two or more adults, the adult price depends on how many travellers are aged 12 or over. Children aged 11 and under pay ${money(childRate)} each. ${familyRule}</p></details>
    <details><summary>How do I confirm my booking?</summary><p>Once we confirm availability, we’ll send payment instructions. Your booking is confirmed when we receive your 20% deposit. The remaining 80% is due upon arrival or before the tour starts, as agreed.</p></details>
    <details><summary>What payment methods do you accept?</summary><p>We accept online bank transfers. We’ll provide our bank details once we confirm availability.</p></details>
    <details id="cancellation"><summary>What is your cancellation and refund policy?</summary><p>Payments are generally non-refundable. We may offer a full or partial refund at our discretion, depending on the circumstances. Late cancellations may incur additional charges. Please contact us as soon as possible if your plans change.</p></details>
    <details><summary>What happens if it rains?</summary><p>Tours generally continue in light rain. Heavy rain can affect wildlife sightings and activities, so your guide may adjust the itinerary for safety and comfort. Bring a lightweight raincoat or poncho.</p></details>
    <details><summary>Are wildlife sightings guaranteed?</summary><p>Wildlife sightings aren’t guaranteed. The animals move freely and may be harder to spot in some weather conditions.</p></details>
    <details><summary>When can I travel with the festive offer?</summary><p>Book by 4 January 2027 for travel from 20 December 2026 to 30 June 2027, subject to availability.</p></details>
  </div>
</section>
<section class="promo-booking" id="enquiry" aria-labelledby="enquiry-title"><div class="promo-shell promo-booking-grid">
  <div class="promo-booking-copy">
    <p class="promo-eyebrow promo-festive-label">Your festive adventure awaits</p>
    <h2 id="enquiry-title">Great adventures are even better together.</h2>
    <p>Pick a date for your solo trip or a day out with family and friends.</p>
    <div class="promo-booking-image"><img src="/assets/borneo-friends.webp" alt="Illustration of friends taking a selfie on the canopy walkway at Sepilok, Sandakan" width="1254" height="1254" loading="lazy"><div class="promo-booking-star" aria-hidden="true">✦</div></div>
  </div>
  <div class="promo-form-panel">
    <form id="promotion-form" data-whatsapp="${whatsapp}" data-prices='${JSON.stringify({childRate,soloRate,groupRates})}'>
      <label for="guest-name">Your name</label><input id="guest-name" name="guestName" autocomplete="name" required maxlength="100" placeholder="Full name">
      <label for="travel-date">Preferred travel date</label><input type="date" name="travelDate" id="travel-date" min="2026-12-20" max="2027-06-30" required>
      <div class="promo-guest-fields">
        <div><label for="adults">Adults (12 and over)</label><input type="number" id="adults" name="adults" min="1" max="99" step="1" value="2" required inputmode="numeric"></div>
        <div><label for="children">Children (11 and under)</label><input type="number" id="children" name="children" min="0" max="99" step="1" value="0" required inputmode="numeric"></div>
      </div>
      <label for="pickup">Pick-up point (optional)</label><input id="pickup" name="pickup" maxlength="180" placeholder="Sandakan Airport or your hotel name">
      <label for="requests">Special requirements (optional)</label>
      <textarea id="requests" name="requests" rows="4" maxlength="400" aria-describedby="requirements-note" placeholder="Tell us about any special requests. For allergies, medical or mobility needs, please ask us to contact you privately."></textarea>
      <p class="promo-form-note" id="requirements-note">Please share only what you're comfortable disclosing and what is relevant to your trip.</p>
      ${currencySwitch('booking-currency','Booking currency')}
      <div class="promo-order-summary" id="booking-summary" aria-live="polite">
        <div><h3>Special Promo Total</h3><strong id="group-total">${pounds(groupRates[0].amount.GBP*2)}</strong></div>
        <div class="promo-payment"><span>20% booking deposit</span><b id="deposit-total"></b></div>
        <div class="promo-payment"><span>Remaining balance</span><b id="balance-total"></b></div>
        <p id="group-breakdown">Group - Total 2 adults</p>
        <p id="family-note" hidden>${familyRule}</p>
      </div>
      <p class="promo-form-note">Book Now opens WhatsApp with your details in a draft message. Review it before sending. <a href="#privacy-policy">Privacy policy</a></p>
      <button class="promo-button promo-whatsapp" type="submit">Book Now</button>
      <p class="promo-form-note">Our team will confirm availability and payment arrangements.</p>
      <p class="promo-form-note"><a href="#cancellation" id="policy-link">Cancellation and refund policy</a></p>
      <p id="enquiry-status" class="promo-status" aria-live="polite"></p>
      <noscript><p><a href="https://wa.me/${whatsapp}">Contact us on WhatsApp</a> with your date and group size.</p></noscript>
    </form>
  </div>
</div></section>
<section class="promo-legal" aria-label="Privacy and booking information">
  <div class="promo-shell">
    <div class="cookie-panel" id="cookie-settings" hidden>
      <div><h2>Cookie preferences</h2>
        <p>Optional advertising cookies would let Meta measure visits from Facebook and Instagram ads. Meta Pixel is currently off. You can book either way and change your choice in the footer.</p>
        <p id="cookie-status" role="status"></p>
      </div>
      <div class="cookie-actions">
        <button type="button" data-choice="reject">Reject optional</button>
        <button type="button" data-choice="accept">Accept optional</button>
      </div>
    </div>
  </div>
</section>
<dialog class="promo-legal" id="policies" aria-labelledby="policies-title">
  <div class="policy-head">
    <h2 id="policies-title">Privacy, terms &amp; cookies</h2>
    <form method="dialog"><button autofocus>Close</button></form>
  </div>
  <div class="policy-body">
    <details id="privacy-policy">
      <summary>Privacy policy</summary>
      <a href="/assets/privacy-policy.pdf" download>Download Privacy policy (PDF)</a>
      <p>Longs Borneo Travel &amp; Tour Sdn. Bhd., Sandakan, Sabah, Malaysia, handles your enquiry. We use your name, date, group size, pick-up point and requests to check availability, quote a price and arrange your tour.</p>
      <p>Prices are calculated in your browser. Selecting Book Now on the form passes your entries to WhatsApp in a link to prepare your message. Our team receives the message when you send it. WhatsApp processes information under its <a href="https://www.whatsapp.com/legal/privacy-policy" target="_blank" rel="noopener noreferrer">privacy policy</a>. The link may appear in your browser history. Leave sensitive details out of the form and ask us to discuss them privately.</p>
      <p>Your enquiry goes to our team in Malaysia. We use booking information to take steps at your request and provide your tour. We may share necessary arrangements with guides and transport providers. Booking records are needed for the enquiry, tour and applicable legal and accounting obligations.</p>
      <p>This page stores your cookie preference in this browser for six months where available. Advertising tracking is off. Following a social link opens the relevant platform, which has its own privacy practices.</p>
      <p>To ask about your information, request access, correction or deletion, object to processing or withdraw consent, email <a href="mailto:enquiry@longsborneotour.com">enquiry@longsborneotour.com</a>. UK visitors may also complain to the <a href="https://ico.org.uk/make-a-complaint/">Information Commissioner’s Office</a>.</p>
    </details>
    <details id="booking-terms">
      <summary>Terms &amp; conditions</summary>
      <a href="/assets/booking-terms.pdf" download>Download Terms &amp; conditions (PDF)</a>
      ${terms.map(term=>`<h3>${esc(term.title)}</h3><ul>${term.clauses.map(clause=>`<li>${esc(clause)}</li>`).join('')}</ul>`).join('')}
    </details>
    <div id="cookie-options"></div>
  </div>
</dialog>
</main>
<footer class="promo-footer">
  <div class="footer-sky" aria-hidden="true"><i>✦</i><i>✦</i><i>✦</i><i>✦</i></div>
  <div class="brand">
    <span class="brand-logo"><img src="/assets/longs-borneo-logo.jpeg" alt="" width="1080" height="1080" loading="lazy"></span>
    <span>LONGS BORNEO<small>T R A V E L &amp; T O U R</small><span class="brand-registration">(1700755-P) L/N/ 13475</span></span>
  </div>
  <div class="footer-centre">
    <div class="promo-tagline">Explore Nature. Experience Borneo</div>
    <a href="#policies" aria-haspopup="dialog">Privacy, terms &amp; cookies</a>
  </div>
  <nav class="promo-social" aria-label="Social media">
    <a href="https://web.facebook.com/longsborneotours" aria-label="Facebook" target="_blank" rel="noopener noreferrer"><svg width="32" height="32" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M13.6 22v-9.1h3.1l.5-3.6h-3.6V7c0-1 .3-1.8 1.8-1.8h1.9V2.1c-.3 0-1.5-.1-2.8-.1-2.8 0-4.7 1.7-4.7 4.9v2.4H6.7v3.6h3.1V22h3.8Z"/></svg></a>
    <a href="https://www.instagram.com/longsborneotour/" aria-label="Instagram" target="_blank" rel="noopener noreferrer"><svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none"/></svg></a>
  </nav>
</footer>
</body></html>`;
};

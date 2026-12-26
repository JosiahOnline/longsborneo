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
  const originalSolo = fare(1216);
  const soloRate = fare(Math.round(originalSolo.MYR * 0.95));
  const familyRule = 'When one adult travels with children, the first child pays the promotional adult rate for two adults. Each additional child pays the child rate.';
  const groupRates = [
    {minimum:2, amount:fare(690), discount:5, label:'2 adults'},
    {minimum:3, amount:fare(679), discount:7, label:'3 adults'},
    {minimum:4, amount:fare(664), discount:9, label:'4 adults'},
    {minimum:5, amount:fare(642), discount:12, label:'5 adults'},
  ];
  const currencySwitch = (id,label) => `<label class="currency-switch" data-visibility="hide">
      <select id="${id}" aria-label="${label}">
        <option value="GBP">£ – United Kingdom</option>
        <option value="MYR">RM – Malaysia</option>
      </select>
    </label>`;
  const countdown = place => `<div class="offer-clock clock-${place}">
    <div class="clock-message">${place === 'form' ? 'Don’t miss your festive discount!' : 'Limited-time festive offer'}</div>
    <div class="clock-units" role="timer" aria-label="Time remaining to book" aria-live="off" hidden>
      ${['Days','Hrs','Mins','Secs'].map(unit=>`<span><span class="clock-digit"></span> <span class="clock-unit">${unit}</span></span>`).join('')}
    </div>
    <div class="clock-date">Offer ends <time datetime="2027-01-08T23:59:00Z">8 January 2027 at 11:59 pm UK time</time></div>
    <div class="clock-ended">This festive offer has ended.<br><a href="https://wa.me/${whatsapp}">Contact us</a> to enquire about our latest packages and availability.</div>
  </div>`;
  const highlights = [
    ['orangutan','sepilok-orangutan','Sepilok Orangutan Rehabilitation Centre','Unforgettable moments','A family watching a young orangutan climbing vines at Sepilok'],
    ['bear','sepilok-sun-bear','Bornean Sun Bear Conservation Centre','Little bear, big smiles','Friends watching a distant sun bear from a raised observation platform'],
    ['monkey','labuk-bay-proboscis-monkey','Labuk Bay Proboscis Monkey Sanctuary','Spot that nose!','A family spotting a proboscis monkey on a branch at Labuk Bay'],
    ['canopy','rdc-giant-tree','Rainforest Discovery Centre','Beneath a giant','Four friends smiling at the foot of a towering rainforest tree at the Rainforest Discovery Centre']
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
        ${countdown('hero')}
        <div>From <strong>${money(groupRates[3].amount)}</strong> per adult<small>For groups of 5 or more adults</small></div>
        <a class="promo-button" data-book-now="hero" href="#enquiry">Book Now</a>
      </div>
      <p><strong>Book now. Travel any time in 2027.</strong> Share a day of orangutans, sun bears, proboscis monkeys and rainforest discoveries with the people you love.</p>
      <div class="promo-hero-divider" aria-hidden="true"><span></span>✦ ✦ ✦ ✦ ✦<span></span></div>
      <p class="promo-hero-detail">A full-day wildlife adventure from Sandakan, Sabah.</p>
    </div>
    <div class="promo-hero-photo">
      <img src="/assets/borneo-family.webp" alt="Illustration of a family exploring the rainforest at Sepilok, Sandakan" width="1254" height="1254" fetchpriority="high">
      ${ornaments}
    </div>
  </div>
</section>
<section class="album" aria-labelledby="highlights-title">
  <div class="album-stage">
    <div class="album-stars" aria-hidden="true"><i>✦</i><i>✧</i><i>✦</i><i>✧</i><i>✦</i><i>✧</i></div>
    <h2 id="highlights-title">Four extraordinary encounters.</h2>
    <div class="album-scenes" aria-live="polite" aria-atomic="true">
      ${highlights.map(([key,photo,place,caption,alt],i)=>`<article class="memory" id="memory-${i}">
        <div class="album-deck">
          <span class="camera-pops" aria-hidden="true">${'<i></i>'.repeat(7)}</span>
          <img class="snapshot destination" src="/assets/${photo}.webp" alt="" loading="lazy" decoding="async">
          <img class="snapshot visitors" src="/assets/${key}-visitors.webp" alt="" loading="lazy" decoding="async">
          <figure><img src="/assets/${key}-memory.webp${['bear','canopy'].includes(key)?'?v=2':''}" alt="${alt}" loading="lazy" decoding="async"><figcaption>${caption}</figcaption></figure>
        </div>
        <h3>${place}</h3>
      </article>`).join('')}
    </div>
    <nav class="album-nav" aria-label="Choose a wildlife encounter">
      ${highlights.map((item,i)=>`<button type="button" aria-label="${i+1} of 4, ${item[2]}" aria-controls="memory-${i}"></button>`).join('')}
    </nav>
    <a class="promo-button album-book" data-book-now="encounters" href="#enquiry">Book Now</a>
  </div>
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
    <p class="promo-eyebrow">Christmas &amp; New Year Group Special</p>
    <h2 id="offer-title"><span>Save up to <b>12%</b></span>The more, the merrier!</h2>
    <p class="fest-intro">Bring family and friends, and your price per person drops.</p>
    <div class="promo-rate-grid fest-price">
      <div>From <del>${money(original)}</del> <strong>${money(groupRates[3].amount)}</strong></div>
      <div>per adult<small>for groups of 5+ adults</small></div>
    </div>
    <div class="fest-perks">
      ${[
        ['M15 21v-2a6 6 0 0 0-12 0v2 M13 7a4 4 0 1 1-8 0 4 4 0 1 1 8 0 M16 4a3 3 0 0 1 0 6 M17 14q5 1 5 7','Discounts grow with group size'],
        ['M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0 M8 14q4 6 8 0 M9 9v.5 M15 9v.5','Children and solo travellers welcome'],
        ['M3 5h18v16H3z M3 10h18 M8 3v4 M16 3v4','Travel 1 Jan – 31 Dec 2027']
      ].map(([path,label])=>`<div><svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="${path}"/></svg>${label}</div>`).join('')}
    </div>
    <div class="fest-pay">
      <div>${countdown('pricing')}
        <strong>Secure your 2027 adventure with just a 20% deposit.</strong>
        <span class="offer-only">Pay the remaining 80% on arrival or before the tour starts, as agreed.</span>
      </div>
      <a href="#enquiry" data-book-now="pricing" class="promo-button promo-whatsapp promo-offer-button">Book Now</a>
    </div>
    <details class="fest-details">
      <summary>Your discount is calculated automatically in the booking form · <b><span>See</span><span>Hide</span> group prices</b></summary>
      <div class="fest-grid">
        ${groupRates.map(tier=>`<article>
          ${tier.minimum===5?'<strong class="fest-best">Best value</strong>':''}
          <header><h3>${tier.label}</h3><b>${tier.discount}% off</b></header>
          <strong>${money(tier.amount)}</strong>per adult
          <footer><del>${money(original,tier.minimum)}</del> <b>${money(tier.amount,tier.minimum)}</b> group total</footer>
        </article>`).join('')}
      </div>
      <p><b>6 or more adults?</b> Add just <b>${money(groupRates[3].amount)}</b> for each adult after the fifth.</p>
      <div class="fest-pair">
        <article><div><h3>Children, 11 &amp; under</h3>Promotional child rate</div><div><b>7% off</b><del>${money(originalChild)}</del> <strong>${money(childRate)}</strong></div></article>
        <article><div><h3>Travelling solo?</h3>Enjoy the full day’s itinerary</div><div><b>5% off</b><del>${money(originalSolo)}</del> <strong>${money(soloRate)}</strong></div></article>
      </div>
      <p>Everyone aged 12 or over counts as an adult. ${familyRule}</p>
    </details>
  </div>
</div></section>
<section class="promo-shell promo-confidence" aria-labelledby="confidence-title">
  <div class="promo-confidence-intro"><p class="promo-eyebrow">Travel with confidence</p><h2 id="confidence-title">Explore with a local Sandakan operator.</h2><p>Book directly with Longs Borneo Travel &amp; Tour Sdn. Bhd. Our team is based in Sandakan and will personally confirm your dates, pickup and final booking details.</p><p class="promo-business-id">Company registration 1700755-P · Sandakan, Sabah</p></div>
  <div class="promo-faq"><h3>Before you book</h3>
    <details><summary>Where does the tour start and end?</summary><p>We’ll pick you up from Sandakan Airport or your hotel in Sandakan, take you to all four attractions and drop you off at your hotel at the end of the tour. For airport pick-up, please confirm your arrival time with us before booking.</p></details>
    <details><summary>How does the group price work?</summary><p>Solo travellers pay ${money(soloRate)}. For groups of two or more adults, the adult price depends on how many travellers are aged 12 or over. Children aged 11 and under pay ${money(childRate)} each. ${familyRule}</p></details>
    <details><summary>How do I confirm my booking?</summary><p>Once we confirm availability, we’ll send payment instructions. Your booking is confirmed when we receive your 20% deposit. The remaining 80% is due upon arrival or before the tour starts, as agreed.</p></details>
    <details><summary>What payment methods do you accept?</summary><p>We accept payment by online bank transfer or PayPal. We’ll send payment instructions once we confirm availability.</p></details>
    <details id="cancellation"><summary>What is your cancellation and refund policy?</summary><p>Payments are generally non-refundable. We may offer a full or partial refund at our discretion, depending on the circumstances. Late cancellations may incur additional charges. Please contact us as soon as possible if your plans change.</p></details>
    <details><summary>What happens if it rains?</summary><p>Tours generally continue in light rain. Heavy rain can affect wildlife sightings and activities, so your guide may adjust the itinerary for safety and comfort. Bring a lightweight raincoat or poncho.</p></details>
    <details><summary>Are wildlife sightings guaranteed?</summary><p>Wildlife sightings aren’t guaranteed. The animals move freely and may be harder to spot in some weather conditions.</p></details>
    <details class="offer-only"><summary>When can I travel with this special offer?</summary><p>Book by 11:59 pm UK time on 8 January 2027 and enjoy your wildlife adventure any time between 1 January and 31 December 2027, subject to availability.</p></details>
    <details class="offer-only"><summary>Can I book now and travel later?</summary><p>Absolutely! Secure your promotional price with a 20% deposit and look forward to your Borneo adventure later in 2027.</p></details>
  </div>
</section>
<section class="promo-booking" id="enquiry" tabindex="-1" aria-labelledby="enquiry-title"><div class="promo-shell promo-booking-grid">
  <div class="promo-booking-copy">
    <p class="promo-eyebrow promo-festive-label">Your festive adventure awaits</p>
    <h2 id="enquiry-title">Great adventures are even better together.</h2>
    <p>Pick a date for your solo trip or a day out with family and friends.</p>
    <div class="promo-booking-image"><img src="/assets/borneo-friends.webp" alt="Illustration of friends taking a selfie on the canopy walkway at Sepilok, Sandakan" width="1254" height="1254" loading="lazy"><div class="promo-booking-star" aria-hidden="true">✦</div></div>
  </div>
  <div class="promo-form-panel">
    ${countdown('form')}
    <form id="promotion-form" data-whatsapp="${whatsapp}" data-prices='${JSON.stringify({childRate,soloRate,groupRates})}'>
      <label for="guest-name">Your name</label><input id="guest-name" name="guestName" autocomplete="name" required maxlength="100" placeholder="Full name">
      <label for="travel-date">Preferred travel date</label><input type="date" name="travelDate" id="travel-date" min="2027-01-01" max="2027-12-31" aria-describedby="travel-date-note" required>
      <p class="promo-form-note" id="travel-date-note">Choose any available date in 2027.</p>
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

</main>
<footer class="promo-footer">
  <div class="footer-sky" aria-hidden="true"><i>✦</i><i>✦</i><i>✦</i><i>✦</i></div>
  <div class="brand">
    <span class="brand-logo"><img src="/assets/longs-borneo-logo.jpeg" alt="" width="1080" height="1080" loading="lazy"></span>
    <span>LONGS BORNEO<small>T R A V E L &amp; T O U R</small><span class="brand-registration">(1700755-P) L/N/ 13475</span></span>
  </div>
  <div class="promo-tagline">Explore Nature. Experience Borneo</div>
  <nav class="promo-social" aria-label="Social media">
    <a href="https://web.facebook.com/longsborneotours" aria-label="Facebook" target="_blank" rel="noopener noreferrer"><svg width="32" height="32" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M13.6 22v-9.1h3.1l.5-3.6h-3.6V7c0-1 .3-1.8 1.8-1.8h1.9V2.1c-.3 0-1.5-.1-2.8-.1-2.8 0-4.7 1.7-4.7 4.9v2.4H6.7v3.6h3.1V22h3.8Z"/></svg></a>
    <a href="https://www.instagram.com/longsborneotour/" aria-label="Instagram" target="_blank" rel="noopener noreferrer"><svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none"/></svg></a>
  </nav>
  <a class="site-policy-link" href="#policies" aria-haspopup="dialog">Privacy, Terms &amp; Cookies</a>
</footer>
</body></html>`;
};

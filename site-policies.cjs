module.exports = (terms, esc) => `<aside class="site-legal" id="cookie-choice" lang="en" aria-labelledby="cookie-heading" hidden>
  <div class="cookie-strip">
    <div><h2 id="cookie-heading">We care about your privacy</h2>
      <p>May we remember your preferences, measure site use with Google Analytics and use Meta Pixel only on our special promotion page for ad measurement and remarketing?</p>
    </div>
    <div class="cookie-buttons">
      <div class="cookie-actions">
        <button type="button" data-choice="accept">I Accept</button>
      </div>
      <button type="button" id="show-purposes" aria-haspopup="dialog" aria-controls="policies">Show Purposes</button>
    </div>
  </div>
</aside>
<dialog class="site-legal" lang="en" id="policies" aria-labelledby="policies-title">
  <div class="policy-head">
    <div class="cookie-brand"><img src="/assets/longs-borneo-logo.jpeg" alt="Longs Borneo"></div>
    <h2 id="policies-title">Your privacy choices</h2>
    <form method="dialog"><button autofocus>Close</button></form>
  </div>
  <div class="policy-body">
    <p>Choose which optional cookies and similar technologies we may use. You can book with any choice.</p>
    <div class="policy-links"><a href="#privacy-policy">Privacy policy</a><a href="#booking-terms">Terms &amp; conditions</a></div>
    <div class="cookie-actions"><button type="button" data-choice="accept">Allow All</button></div>
    <h3>Manage consent preferences</h3>
    <div class="purpose-row"><details><summary>Strictly Necessary Cookies</summary><p>We save your privacy choices in this browser so you do not have to repeat them on each page.</p></details><strong>Always active</strong></div>
    <div class="purpose-row"><details><summary>Functional Cookies</summary><p>Remember your selected language and tour currency on future visits. Without this, you can still change them on the page.</p></details><input type="checkbox" role="switch" id="functional" aria-label="Functional Cookies"></div>
    <div class="purpose-row"><details><summary>Analytics Cookies</summary><p>With your permission, Google Analytics uses _ga and _ga_KCYH30X0QG cookies for up to 180 days to measure visits, referral sources, scrolling, Book Now clicks and WhatsApp handoffs. Google receives page paths, device and browser information and a pseudonymous identifier. We exclude booking form entries and WhatsApp messages. With Analytics enabled, approved promotion links identify the platform, poster and ad set in reports and add a short campaign reference to your prepared WhatsApp message. You can withdraw permission in the footer. See <a href="https://policies.google.com/privacy" target="_blank" rel="noopener noreferrer">Google’s privacy policy</a>.</p></details><input type="checkbox" role="switch" id="analytics" aria-label="Analytics Cookies"></div>
    <div class="purpose-row"><details><summary>Targeting &amp; Measurement Cookies</summary><p>On the special promotion page only, allow Meta Pixel to measure interactions and booking enquiries, optimise our ads and build audiences for relevant offers on Facebook and Instagram.</p></details><input type="checkbox" role="switch" id="targeting" aria-label="Targeting and Measurement Cookies"></div>
    <h3>How your information is used</h3>
    <details><summary>Store and access information on your device</summary><p>We use browser storage for your choices and any preferences you allow. With targeting enabled, Meta may use _fbp and _fbc to recognise browsers and ad clicks.</p></details>
    <details><summary>Personalised advertising and remarketing</summary><p>If you allow targeting, Meta may match visits to your account to show relevant travel offers across devices on Facebook and Instagram.</p></details>
    <details><summary>Measure website and campaign performance</summary><p>With targeting enabled, we measure page views, pricing views, FAQ opens, currency changes, time on page, scrolling, booking clicks, form starts and WhatsApp handoffs. Our events exclude your form entries.</p></details>
    <details><summary>Device information and approximate location</summary><p>With targeting enabled, Meta receives browser and device information and your IP address, which can suggest your approximate location. We do not request GPS access.</p></details>
    <details><summary>Save and manage your privacy choices</summary><p>Your choices last six months where browser storage is available. To change them, open Privacy, Terms &amp; Cookies in the footer and confirm your new choices.</p></details>
    <h3>Privacy and booking information</h3>
    <details id="privacy-policy">
      <summary>Privacy policy</summary>
      <p>With your permission, Google Analytics uses _ga and _ga_KCYH30X0QG cookies for up to 180 days to measure visits, referral sources, scrolling, Book Now clicks and WhatsApp handoffs. Google receives page paths, device and browser information and a pseudonymous identifier. We exclude booking form entries and WhatsApp messages. With Analytics enabled, approved promotion links identify the platform, poster and ad set in reports and add a short campaign reference to your prepared WhatsApp message. You can withdraw permission in the footer. See <a href="https://policies.google.com/privacy" target="_blank" rel="noopener noreferrer">Google’s privacy policy</a>.</p>
      <p>Longs Borneo Travel &amp; Tour Sdn. Bhd., Sandakan, Sabah, Malaysia, handles your enquiry. We use your name, date, group size, pick-up point and requests to check availability, quote a price and arrange your tour.</p>
      <p>Prices are calculated in your browser. Opening a WhatsApp enquiry passes your entries to WhatsApp in a link to prepare your message. Our team receives the message when you send it. WhatsApp processes information under its <a href="https://www.whatsapp.com/legal/privacy-policy" target="_blank" rel="noopener noreferrer">privacy policy</a>. The link may appear in your browser history. Leave sensitive details out of the form and ask us to discuss them privately.</p>
      <p>Your enquiry goes to our team in Malaysia. We use booking information to take steps at your request and provide your tour. We may share necessary arrangements with guides and transport providers. Booking records are needed for the enquiry, tour and applicable legal and accounting obligations.</p>
      <p>We store your privacy choices for six months where available. Functional cookies remember your language and currency. On the special promotion page only, if you allow targeting and measurement, Meta Pixel shares page URLs, device and browser information, IP address, advertising identifiers and events including pricing views, FAQ opens, currency changes, scroll depth, time on page, booking clicks, form starts and WhatsApp handoffs with Meta for ad measurement, optimisation and remarketing. Our events exclude your form entries. Meta may use _fbp and _fbc cookies for up to 90 days. You can withdraw consent here by choosing Reject All. See <a href="https://www.facebook.com/privacy/policy/" target="_blank" rel="noopener noreferrer">Meta’s privacy policy</a>. Following a social link opens the relevant platform, which has its own privacy practices.</p>
      <p>To ask about your information, request access, correction or deletion, object to processing or withdraw consent, email <a href="mailto:enquiry@longsborneotour.com">enquiry@longsborneotour.com</a>. UK visitors may also complain to the <a href="https://ico.org.uk/make-a-complaint/">Information Commissioner’s Office</a>.</p>
    </details>
    <details id="booking-terms">
      <summary>Terms &amp; conditions</summary>
      ${terms.map(term=>`<h3>${esc(term.title)}</h3><ul>${term.clauses.map(clause=>`<li>${esc(clause)}</li>`).join('')}</ul>`).join('')}
    </details>

  </div>
  <div class="cookie-actions policy-bottom">
    <button type="button" data-choice="reject">Reject All</button>
    <button type="button" data-choice="confirm">Confirm My Choices</button>
  </div>
</dialog>`;

module.exports = (terms, esc) => `<section hidden class="site-legal" lang="en" aria-label="Privacy and booking information">
  <div class="policy-shell">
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
<dialog class="site-legal" lang="en" id="policies" aria-labelledby="policies-title">
  <div class="policy-head">
    <h2 id="policies-title">Privacy, Terms &amp; Cookies</h2>
    <form method="dialog"><button autofocus>Close</button></form>
  </div>
  <div class="policy-body">
    <details id="privacy-policy">
      <summary>Privacy policy</summary>
      <p>Longs Borneo Travel &amp; Tour Sdn. Bhd., Sandakan, Sabah, Malaysia, handles your enquiry. We use your name, date, group size, pick-up point and requests to check availability, quote a price and arrange your tour.</p>
      <p>Prices are calculated in your browser. Opening a WhatsApp enquiry passes your entries to WhatsApp in a link to prepare your message. Our team receives the message when you send it. WhatsApp processes information under its <a href="https://www.whatsapp.com/legal/privacy-policy" target="_blank" rel="noopener noreferrer">privacy policy</a>. The link may appear in your browser history. Leave sensitive details out of the form and ask us to discuss them privately.</p>
      <p>Your enquiry goes to our team in Malaysia. We use booking information to take steps at your request and provide your tour. We may share necessary arrangements with guides and transport providers. Booking records are needed for the enquiry, tour and applicable legal and accounting obligations.</p>
      <p>This site may remember your language and stores your cookie preference in this browser for six months where available. Advertising tracking is off. Following a social link opens the relevant platform, which has its own privacy practices.</p>
      <p>To ask about your information, request access, correction or deletion, object to processing or withdraw consent, email <a href="mailto:enquiry@longsborneotour.com">enquiry@longsborneotour.com</a>. UK visitors may also complain to the <a href="https://ico.org.uk/make-a-complaint/">Information Commissioner’s Office</a>.</p>
    </details>
    <details id="booking-terms">
      <summary>Terms &amp; conditions</summary>
      ${terms.map(term=>`<h3>${esc(term.title)}</h3><ul>${term.clauses.map(clause=>`<li>${esc(clause)}</li>`).join('')}</ul>`).join('')}
    </details>
    <div id="cookie-options"></div>
  </div>
</dialog>`;

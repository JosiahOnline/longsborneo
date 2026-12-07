'use strict';

const slug='bornean-sun-bear-conservation-centre';
const title='Discovering the World’s Smallest Bear';
const description='Meet the Bornean sun bear, try the Discovery Trail, and plan a visit to the Bornean Sun Bear Conservation Centre in Sepilok.';
const hero='art/hero.webp';
const visit='https://www.bsbcc.org.my/visit-us';
const facts='https://www.bsbcc.org.my/sun-bear-facts';
const work='https://www.bsbcc.org.my/our-work';
const history='https://www.bsbcc.org.my/our-journey';
const species='https://globalbearconservation.org/Species/species_cls/11';

const discoveries=[
  {
    theme:'Identity',
    title:'A patch like sunrise',
    question:'What gives the sun bear its name?',
    choices:['Its pale chest patch','Its golden claws','Its habit of sleeping in sunlight'],
    answer:0,
    explanation:'The cream or gold patch can look like a rising sun. Its shape varies from bear to bear.',
    fieldNote:'If a bear lifts its head or stands against a trunk, look for the pale mark on its chest. Can you make out its shape?',
  },
  {
    theme:'Feeding',
    title:'Into the hollow',
    question:'What helps a sun bear reach honey inside a hollow?',
    choices:['A broad nose','A long tongue','A thick coat'],
    answer:1,
    explanation:'A long tongue reaches into tight spaces for honey and small insects. Strong claws help pry open rotten wood.',
    fieldNote:'Scan the fallen logs for a bear sniffing at a crack or pulling at rotting wood. A log can hide a meal of insects.',
  },
  {
    theme:'Life in the canopy',
    title:'A bed above ground',
    question:'Where might a sun bear build a resting nest?',
    choices:['Under a riverbank','In an open field','In a tree'],
    answer:2,
    explanation:'Sun bears can build resting nests in trees. Their curved claws help them climb.',
    fieldNote:'Follow the trunk up to the larger branches. A bear resting in a fork can be easy to miss in the shade.',
  },
  {
    theme:'Forest ecology',
    title:'A forest gardener',
    question:'How can a fruit-eating sun bear help the forest?',
    choices:['By carrying seeds to new places','By keeping fruit from ripening','By drying the forest soil'],
    answer:0,
    explanation:'As bears move through the forest, they can spread seeds away from the trees that produced them.',
    fieldNote:'Ask the platform staff which forest fruits the bears eat. You may recognise a fruit as you walk back beneath the canopy.',
  },
  {
    theme:'Conservation',
    title:'The right home for each bear',
    question:'What happens when a rescued bear cannot safely return to the wild?',
    choices:['It is released with the next group','The centre can provide long-term care','It is sent to a new forest right away'],
    answer:1,
    explanation:'Release depends on the individual bear. The centre provides ongoing care for bears that cannot return to the wild.',
    fieldNote:'Ask the staff about one of the bears you see. Learning its rescue story gives you a glimpse of the care each bear needs.',
  },
];

function discoveryCards(esc){
  return discoveries.map(({theme,title,question,choices,answer,explanation,fieldNote},index)=>`
<article class="discovery" data-correct="${answer}">
  <div class="flip">
    <div class="front">
      <p class="eyebrow">Discovery ${String(index+1).padStart(2,'0')} · ${esc(theme)}</p>
      <h3>${esc(title)}</h3>
      <p class="question">${esc(question)}</p>
      <div class="choices">${choices.map((choice,i)=>`<button type="button" class="choice" data-answer="${i}"><b aria-hidden="true">${'ABC'[i]}</b> ${esc(choice)}</button>`).join('')}</div>
      <p class="hint">Choose an answer to unlock the next discovery.</p>
    </div>
    <div class="back">
      <p class="eyebrow">Discovery unlocked!</p>
      <p class="feedback">You spotted it.</p>
      <small>The correct answer</small>
      <h3 tabindex="-1">${esc(choices[answer])}</h3>
      <h4>Explanation</h4>
      <p>${esc(explanation)}</p>
      <aside>
        <img src="art/field-note.webp" alt="" width="50" height="50" loading="lazy" decoding="async">
        <div><h4>Field note</h4>${esc(fieldNote)}</div>
      </aside>
      <button type="button" class="pill next">${index===discoveries.length-1?'Reveal My Discovery Score':'Next Discovery'}</button>
    </div>
  </div>
</article>`).join('');
}

function render({esc,canonical,robots,sharedStyle,style,script,parallaxScript,heroUrl}){
  const schema=JSON.stringify({
    '@context':'https://schema.org',
    '@type':'Article',
    headline:title,
    description,
    mainEntityOfPage:canonical,
    image:heroUrl,
    author:{'@type':'Organization',name:'Longs Borneo Travel & Tour'},
    citation:[visit,facts,work,history,species],
    inLanguage:'en',
  }).replace(/</g,'\\u003c');
  return `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width,initial-scale=1">
  <title>${esc(title)} | Longs Borneo</title>
  <meta name="description" content="${esc(description)}">
  <meta name="robots" content="${robots}">
  <link rel="canonical" href="${esc(canonical)}">
  <meta property="og:type" content="article">
  <meta property="og:title" content="${esc(title)}">
  <meta property="og:description" content="${esc(description)}">
  <meta property="og:image" content="${esc(heroUrl)}">
  <link rel="icon" type="image/svg+xml" href="/assets/longs-borneo-favicon.svg">
  <link rel="stylesheet" href="${sharedStyle}">
  <link rel="stylesheet" href="${style}">
  <script defer src="${script}"></script>
  <script defer src="${parallaxScript}"></script>
  <script type="application/ld+json">${schema}</script>
</head>
<body class="sun-bear-guide">
<a class="skip" href="#story">Skip to field guide</a>
<main>
  <section class="hero" id="top" data-bear-hero>
    <div class="scene">
      <img class="layer bear-hero-image" src="${hero}" alt="" fetchpriority="high" decoding="async">
      <div class="bear-walk" aria-hidden="true">
        <img class="bear-forest" src="art/forest.webp" alt="" fetchpriority="low" decoding="async">
        <div class="bear-walker">
          ${[1,2,3,4].map((step,index)=>`<img class="bear-stride-frame" src="art/walk-${step}.webp" alt="" fetchpriority="low" decoding="async"${index?' hidden':''}>`).join('')}
        </div>
      </div>
      <div class="scrim"></div>
      <div class="bear-foliage" aria-hidden="true">
        <img class="bear-branches" src="art/branches.webp" alt="" fetchpriority="low" decoding="async">
        <img class="bear-leaves" src="art/leaves.webp" alt="" fetchpriority="low" decoding="async">
      </div>
      <header>
        <a class="brand" href="/" aria-label="Longs Borneo home"><span class="brand-logo"><img src="/assets/longs-borneo-logo.jpeg" alt="" width="1080" height="1080" decoding="async"></span><span>LONGS BORNEO<small>T R A V E L &amp; T O U R</small><span class="brand-registration">1700755-P</span></span></a>
        <nav aria-label="Main navigation"><a href="#story">The Story</a><a href="#trail">Discovery Trail</a><a href="#visit">Visitor Guide</a></nav>
        <a class="headlink" href="/#journeys">Explore tours</a>
      </header>
      <div class="cover">
        <p class="eyebrow light"><i></i> Adventures &amp; Discoveries · Vol. 02</p>
        <h1>Discovering the World’s <em>Smallest Bear</em></h1>
        <p class="intro">At the Bornean Sun Bear Conservation Centre, rescued bears climb, forage and rest beneath the canopy. Follow five forest clues to learn how they live, then plan your visit.</p>
        <a class="pill coverbutton" href="#story">Meet the sun bear</a>
      </div>
      <div class="caption">BORNEAN SUN BEAR CONSERVATION CENTRE <span>/</span> SEPILOK, SABAH</div>
      <div class="species"><i>Helarctos malayanus</i><span>SUN BEAR</span></div>
    </div>
  </section>

  <section id="story" class="paper" aria-labelledby="conservation-story-title">
    <div class="spread wrap">
      <div>
        <p class="eyebrow">The conservation centre</p>
        <h2 id="conservation-story-title">A Small Bear with a <em>Big Story</em></h2>
        <p>At the Bornean Sun Bear Conservation Centre in Sepilok, Sandakan, Sabah, a raised walkway leads into the rainforest. Founded by wildlife biologist Wong Siew Te in 2008 and opened to visitors in 2014, the centre rescues and rehabilitates sun bears and helps protect them through research and education.</p>
      </div>
      <figure class="bear-plate">
        <img src="art/visitor-platform.webp" width="1440" height="960" loading="lazy" decoding="async" alt="Illustration of visitors on a raised platform watching a sun bear in the forest below">
        <figcaption>An illustrated view of the centre’s visitor platform</figcaption>
      </figure>
    </div>
    <div class="journal wrap">
      <div>
        <h3>Meet the World’s Smallest Bear</h3>
        <p>A sun bear can vanish into the shade even when it is close by. Look for a compact body, sleek black fur, rounded ears and a pale muzzle. Wild sun bears are usually solitary and seldom seen, which makes a glimpse here feel especially rewarding.</p>
      </div>
      <div>
        <h3>A Life Among the Trees</h3>
        <p>In Borneo’s lowland rainforest, sun bears climb out along slender branches to reach ripe fruit. They also search the forest floor for insects. By eating termites and churning the soil as they dig, these small bears help keep the forest healthy.</p>
      </div>
      <div>
        <h3>A Journey Back to the Wild</h3>
        <p>Forest clearing can take away the habitat a sun bear depends on. Poaching and the illegal pet trade put bears at risk too. At the centre, each new arrival starts with a veterinary check. Keepers support its recovery and assess when a return to the wild is possible.</p>
      </div>
    </div>
  </section>

  <section id="trail">
    <div class="spread wrap trailintro">
      <div>
        <p class="eyebrow">The Discovery Trail</p>
        <h2>Did You <em>Know?</em></h2>
        <h3>Secrets of the Sun Bear</h3>
        <p>Follow five clues, from a golden chest patch to a trail of seeds. Each reveals something you can look for or ask about from the viewing platform.</p>
        <a class="pill" href="#discoveries">Explore</a>
      </div>
      <figure class="portrait"><img src="art/portrait.webp" loading="lazy" decoding="async" alt="Illustrated portrait of a sun bear with rounded ears and a pale chest patch"></figure>
    </div>
    <div id="discoveries" class="wrap">
      <div class="trailbox">
        <div class="progress" hidden>
          <div class="progress-heading"><span>Your Discovery Trail</span><span id="count" aria-live="polite"></span></div>
          <ol aria-label="Discovery progress"></ol>
        </div>
        <div id="cards">${discoveryCards(esc)}</div>
        <div id="result" hidden>
          <img src="art/scorecard.webp" alt="Gold woodland medallion with a sun bear framed by rainforest leaves" loading="lazy" decoding="async">
          <div>
            <p class="eyebrow">Your discovery scorecard</p>
            <strong id="score"></strong>
            <h3 id="award" tabindex="-1"></h3>
            <div id="leaves"></div>
            <small>Green · Correct answer &nbsp; / &nbsp; Gold · Newly learned fact</small>
            <p id="message"></p>
            <p><em>Take your discoveries with you onto the forest walkway.</em></p>
            <button type="button" class="pill" id="restart">Explore Again</button> <a href="#visit">Continue reading</a>
          </div>
        </div>
      </div>
    </div>
  </section>

  <section id="visit" class="paper">
    <div class="wrap">
      <p class="eyebrow">The visitor’s field guide</p>
      <h2>What to Expect at <em>Bornean Sun Bear Conservation Centre</em></h2>
      <p class="lead">Take your time at the rail. A bear may be nosing through leaf litter, climbing into the canopy or resting out of sight. What you see depends on where the bears choose to spend their time.</p>
      <div class="vignettes">
        <figure>
          <img src="art/rescue.webp" alt="Sun bear using its claws to search a fallen log in the rainforest" loading="lazy" decoding="async">
          <figcaption><h3>Foraging on the forest floor</h3>Scan the roots and fallen logs for a dark shape among the leaves. A sun bear might pause to sniff the wood or pry it apart in search of insects.</figcaption>
        </figure>
        <figure>
          <img src="art/canopy-watch.webp" alt="Sun bear gripping a rainforest tree trunk as it climbs towards the canopy" loading="lazy" decoding="async">
          <figcaption><h3>A glimpse in the canopy</h3>Follow each trunk upwards. You might catch a bear climbing, pausing on a branch or settling into a shady fork.</figcaption>
        </figure>
        <figure>
          <img src="art/forest-platform.webp" alt="Visitor looking into the rainforest through a spotting scope on a raised viewing platform" loading="lazy" decoding="async">
          <figcaption><h3>A view from the boardwalk</h3>Look into the forest from the raised walkway and viewing platforms. Ask the staff at the rail who you’re watching and how that bear came to the centre.</figcaption>
        </figure>
      </div>
      <p class="lead visitor-admission">The sun bear and orangutan centres share a main entrance gate. Each has its own admission ticket.</p>
    </div>
  </section>

  <section id="plan-visit" class="timing" aria-labelledby="sun-bear-visit-title">
    <div class="spread wrap">
      <figure><img src="art/visit-in-rain.webp" alt="Rain-damp timber walkway with green railings in the Sepilok rainforest" loading="lazy" decoding="async"></figure>
      <div>
        <p class="eyebrow">Planning your visit</p>
        <h2 id="sun-bear-visit-title">Plan <em>Your Visit</em></h2>
        <div class="times">
          <div><small>Opens</small><strong><time datetime="09:00">9:00 am</time></strong></div>
          <div><small>Closes</small><strong><time datetime="15:30">3:30 pm</time></strong></div>
        </div>
        <p>The Bornean Sun Bear Conservation Centre opens daily, including public holidays. Give yourself time at the viewing platforms to look for bears from the forest floor to the canopy.</p>
        <p>Keepers vary feeding times and locations to encourage the bears to forage. Ask the staff on the platform where bears have been seen that day.</p>
        <p>Pack a light raincoat for showers and bring binoculars to scan the branches. The centre lists its facilities as wheelchair accessible.</p>
      </div>
    </div>
  </section>

  <section id="wildlife-watching" class="paper etiquette" aria-labelledby="sun-bear-etiquette-title">
    <div class="wrap">
      <p class="eyebrow">Field etiquette</p>
      <h2 id="sun-bear-etiquette-title">Responsible <em>Wildlife Watching</em></h2>
      <div class="principles">
        <div><img src="art/watching-1.webp" alt="" loading="lazy" decoding="async"><section><h3>Give wildlife room</h3><p>Use binoculars or a spotting scope for a closer look. Keep your distance from free-roaming animals.</p></section></div>
        <div><img src="art/watching-2.webp" alt="" loading="lazy" decoding="async"><section><h3>Watch quietly</h3><p>Speak softly at the viewing rail. Let the bears go about their day without calling to them.</p></section></div>
        <div><img src="art/watching-3.webp" alt="" loading="lazy" decoding="async"><section><h3>Leave food behind</h3><p>Leave food and other drinks at the ticket counter. Only drinking water is allowed on the platforms. Leave feeding to the keepers.</p></section></div>
        <div><img src="art/watching-4.webp" alt="" loading="lazy" decoding="async"><section><h3>Use the visitor route</h3><p>Stay on the marked walkways and viewing platforms. Follow posted signs and staff directions.</p></section></div>
        <div><img src="art/watching-5.webp" alt="" loading="lazy" decoding="async"><section><h3>Dress for the boardwalk</h3><p>Wear comfortable clothes and closed-toe shoes with good grip, especially after rain.</p></section></div>
        <div><img src="art/watching-6.webp" alt="" loading="lazy" decoding="async"><section><h3>Leave no trace</h3><p>Keep wrappers and other litter with you until you reach a bin. Leave the forest as you found it.</p></section></div>
      </div>
      <details>
        <summary>Sources &amp; further reading</summary>
        <p>
          <a href="${visit}">Bornean Sun Bear Conservation Centre visitor information</a><br>
          <a href="${facts}">Sun bear facts</a><br>
          <a href="${work}">The centre’s rehabilitation work</a><br>
          <a href="${history}">How the centre began</a><br>
          <a href="${species}">IUCN Bear Specialist Group species profile</a>
        </p>
        <p>The walkway illustrations are artistic interpretations of the centre’s setting.</p>
      </details>
    </div>
  </section>

  <section class="closing">
    <img class="closing-art" src="${hero}" loading="lazy" decoding="async" alt="">
    <div class="wrap">
      <p class="eyebrow light">Bornean Sun Bear Conservation Centre</p>
      <h2>See Sun Bears <em>in the Forest</em></h2>
      <p>Start at the centre’s viewing platform, then cross over to the Sepilok Orangutan Rehabilitation Centre to discover more of Borneo’s wildlife.</p>
      <a class="pill" href="/tours/lb02-sepilok-sunbear/">Explore the sun bear and orangutan tour</a>
    </div>
  </section>
  <section class="continue wrap" aria-labelledby="orangutan-guide-title">
    <img loading="lazy" decoding="async" src="/guides/sepilok-orangutan-rehabilitation-centre/art/portrait.webp" alt="Illustrated portrait of a Bornean orangutan">
    <div class="continue-copy"><p class="eyebrow">Continue exploring</p><h2 id="orangutan-guide-title">Discover Orangutan Sepilok</h2><a href="/guides/sepilok-orangutan-rehabilitation-centre/">Read the orangutan field guide</a></div>
  </section>
</main>
<footer><p>© 2026 Longs Borneo Travel &amp; Tour Sdn. Bhd.</p><i>Explore Nature. Experience Borneo.</i></footer>
</body>
</html>
`;
}

module.exports={slug,title,description,hero,render};

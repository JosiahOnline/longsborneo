'use strict';

const slug='sepilok-orangutan-rehabilitation-centre';
const image='sepilok-orangutan-illustration.jpg';
const headline='Visit Sepilok’s orangutans';

// Trace of the road used as the basis for the responsive map.
const route=[
  [87.5,36.6],[88.2,36.5],[88.3,38.1],[86.9,38.9],[84.2,46],[83.6,52.1],
  [79.3,51.5],[77.8,53.2],[76.9,51.6],[73.5,49.6],[65.1,50.7],[61,49.3],
  [50.7,48.8],[46.6,50.8],[40.9,46.9],[37.7,47.7],[33.5,45.5],[21.1,45.5],
  [15.1,44.1],[15.5,54],[13.8,68.6],
];
const batu14Index=18;
const stops=[
  {name:'Sandakan Airport',landmark:'airport',position:[82,15],index:0},
  {name:'Batu 14 roundabout',landmark:'roundabout-statues',position:[16,25],index:batu14Index},
  {name:'Orangutan Rehabilitation Centre',landmark:'entrance-sign',position:[18,87.5],index:route.length-1},
];
// Rounded from the two legs of the FOSSGIS OSRM route used for this map.
const legs=[
  {from:'Sandakan Airport',to:'Batu 14',km:'14.3',minutes:'13'},
  {from:'Batu 14',to:'Sepilok',km:'2.8',minutes:'4'},
];

function journey(g,esc){
  return `<header class="sepilok-hero">
    <div class="sepilok-hero-copy">
      <p class="sepilok-location">Sepilok, Sandakan · Sabah</p>
      <h1>${esc(headline)}</h1>
      <p class="sepilok-hero-summary">Ride with Longs Borneo from Sandakan Airport to the Sepilok Orangutan Rehabilitation Centre, then pick a feeding session that fits your day.</p>
      <a class="button sepi-button" href="#airport-route">Explore the airport route</a>
    </div>
    <figure class="sepilok-hero-picture">
      <img src="/assets/${image}" alt="Illustration of a Bornean orangutan climbing among rainforest branches" width="1350" height="900" fetchpriority="high" decoding="async">
    </figure>
  </header>
  <section id="airport-route" class="sepilok-route" aria-labelledby="sepilok-route-title" data-route-planner>
    <h2 id="sepilok-route-title">From airport to Sepilok</h2>
    <figure class="sepilok-route-figure">
      <div class="sepilok-ride-controls" data-ride-controls hidden>
        <button class="button sepi-button" type="button" data-ride-button data-ride-ready>Start to Play</button>
      </div>
      <div class="sepilok-map" data-path="${esc(JSON.stringify(route))}" data-batu14-index="${batu14Index}">
        <div class="sepilok-map-stage">
          <span class="sepilok-north" aria-label="North">↑ N</span>
          <img class="sepilok-route-line" src="/assets/sepilok-airport-route.webp" width="900" height="585" alt="">
          <div class="sepilok-drawn-route" data-drawn-route aria-hidden="true" hidden>
            <div class="sepilok-route-outline" data-route-layer></div>
            <div class="sepilok-route-stroke" data-route-layer></div>
          </div>
          <ol class="sepilok-pins" aria-label="Stops along the route">
            ${stops.map((stop,i)=>{
              const [x,y]=route[stop.index];
              const [artX,artY]=stop.position;
              return `<li class="sepilok-point" style="--pin-x:${x}%;--pin-y:${y}%;--art-x:${artX}%;--art-y:${artY}%">
                <span class="sepilok-pin-dot" aria-hidden="true">${i+1}</span>
                <div class="sepilok-landmark">
                  <img class="sepilok-landmark-art" src="/assets/sepilok-${stop.landmark}-landmark.png" alt="">
                  <span class="sepilok-landmark-name">${esc(stop.name)}</span>
                </div>
              </li>`;
            }).join('')}
          </ol>
          <div class="sepilok-van" data-van aria-hidden="true" hidden>
            <img class="sepilok-van-art" src="/assets/sepilok-tour-van.png" width="480" height="240" alt="">
          </div>
        </div>
        <div class="sepilok-map-readouts">
          <p role="status" class="sepilok-map-card sepilok-ride-status" data-ride-status hidden>Ready for pickup at Sandakan Airport.</p>
          <div class="sepilok-map-card sepilok-leg-card" data-leg-card data-active-leg="0">
            <div class="sepilok-leg-panels" aria-live="polite" aria-atomic="true">
              ${legs.map((leg,i)=>`<div class="sepilok-leg-panel" data-leg-panel="${i}" aria-hidden="${i!==0}">
                <p class="sepilok-leg-title">${esc(leg.from)} to ${esc(leg.to)}</p>
                <p class="sepilok-leg-values"><span><strong>${leg.km}</strong> km</span><span>~<strong>${leg.minutes}</strong> min<span class="sr-only"> estimated</span></span></p>
              </div>`).join('')}
            </div>
            <div class="sepilok-leg-meter" aria-hidden="true"><span></span></div>
          </div>
        </div>
      </div>
    </figure>
  </section>
  ${feedingPlanner()}
  <p class="guide-prose sepi-article-summary">${esc(g.summary)}</p>`;
}

function feedingPlanner(){
  return `<section class="sepilok-feeding" aria-labelledby="sepilok-feeding-title">
    <div class="sepilok-feeding-intro">
      <h2 id="sepilok-feeding-title">Which feeding fits your day?</h2>
      <p>Choose a session to see a suggested airport pickup time and when to reach the centre.</p>
      <p class="sepilok-feeding-note">Allow time to collect your luggage before pickup. Times are local estimates. Confirm your flight and pickup time with Longs Borneo.</p>
    </div>
    <fieldset class="sepilok-sessions">
      <legend class="sr-only">Choose a feeding session</legend>
      <input class="sr-only" type="radio" name="sepilok-session" id="sepilok-morning" checked>
      <input class="sr-only" type="radio" name="sepilok-session" id="sepilok-afternoon">
      <div class="sepilok-session-options">
        <label for="sepilok-morning">Morning</label>
        <label for="sepilok-afternoon">Afternoon</label>
      </div>
      ${timeline('morning','9:05 am','9:30 am','10:00 am')}
      ${timeline('afternoon','2:05 pm','2:30 pm','3:00 pm')}
    </fieldset>
  </section>`;
}

function timeline(session,depart,arrive,feeding){
  return `<ol class="sepilok-timeline sepi-${session}" aria-label="${session} feeding plan">
    <li><strong>~${depart}</strong><span>Suggested airport pickup</span></li>
    <li><strong>${arrive}</strong><span>Aim to reach the centre gate</span></li>
    <li><strong>${feeding}</strong><span>Scheduled platform feeding</span></li>
  </ol>`;
}

module.exports={slug,image,headline,journey};

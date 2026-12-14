'use strict';

const fs = require('node:fs');
const path = require('node:path');
const shared = 'guides/sepilok-orangutan-rehabilitation-centre/';
const root = path.join(__dirname, 'wildlife-guides');
const articles = new Map();

for (const folder of fs.readdirSync(root, {withFileTypes:true})) {
  if (!folder.isDirectory()) continue;
  if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(folder.name)) throw new Error('Invalid guide slug: '+folder.name);
  const dir = path.join(root, folder.name);
  const article = JSON.parse(fs.readFileSync(path.join(dir,'content.json'), 'utf8'));
  const hero = path.join(dir,'hero.html');
  if (fs.existsSync(hero)) article.customHero = fs.readFileSync(hero,'utf8');
  if (!article.title || !article.description || (!article.hero && !article.customHero)) {
    throw new Error(folder.name+' needs a title, description and hero');
  }
  for (const key of ['title','description','image']) {
    if (typeof article.seo?.[key] !== 'string' || !article.seo[key].trim()) {
      throw new Error(folder.name+' needs seo.'+key+' in content.json');
    }
  }
  if (article.trail?.cards?.length !== 5 || article.trail.cards.some(card =>
    card.choices.length !== 3 || !Number.isInteger(card.answer) || !card.choices[card.answer]
  )) throw new Error(folder.name+' needs five discovery cards with three choices and a correct answer each');
  articles.set(folder.name, article);
}

function render(article, {esc, robots, canonical, directory, asset}) {
  // Copy fields are repository-authored and may use inline HTML for emphasis.
  const attr = (name, value) => value == null ? '' : ' '+name+'="'+esc(String(value))+'"';
  const heading = data => `<h2${attr('id',data.headingId)}>${data.title}</h2>`;
  const label = data => attr('aria-labelledby',data.headingId);
  const image = (data, className) => '<img'+attr('class',className)+attr('src',data.src)+
    attr('alt',data.alt ?? '')+attr('width',data.width)+attr('height',data.height)+
    attr('loading',data.loading ?? 'lazy')+attr('decoding',data.decoding)+'>';
  const link = (data, className) => `<a${attr('class',className)}${attr('href',data.href)}>${data.label}</a>`;
  const navigation = '<a href="#story">The Story</a><a href="#trail">Discovery Trail</a><a href="#visit">Visitor Guide</a>'+
    (article.faq?.length ? '<a href="#visitor-faq">FAQ</a>' : '');
  const header = `
<header class="field-guide-header">
  <a class="brand" href="/" aria-label="Longs Borneo home"><span class="brand-logo"><img src="/assets/longs-borneo-logo.jpeg" alt="" width="1080" height="1080" decoding="async"></span><span>LONGS BORNEO<small>T R A V E L &amp; T O U R</small><span class="brand-registration">(1700755-P) L/N/ 13475</span></span></a>
  <nav aria-label="Main navigation">${navigation}</nav>
  <a class="headlink" href="/#journeys">${article.desktopToursLabel ?? 'Explore Tours'}</a>
  <details class="field-guide-menu"><summary>Menu <span aria-hidden="true"></span></summary>
    <nav aria-label="Main navigation">${navigation}<a class="headlink" href="/#journeys">Explore Tours</a></nav>
  </details>
</header>`;
  const hero = article.customHero ?? `
<section id="top" class="hero field-guide-static-hero"><div class="scene">
  ${image({...article.hero.image,loading:'eager'},'layer')}<div class="scrim"></div>
  <div class="cover"><p class="eyebrow light">Adventures &amp; Discoveries</p>
    <h1>${article.hero.title ?? esc(article.title)}</h1><p class="intro">${article.hero.intro}</p>
    <a class="pill coverbutton" href="#story">${article.hero.cta ?? 'Read the story'}</a></div>
</div></section>`;
  const {story,trail,visit,planning,etiquette,closing,related} = article;
  const cards = trail.cards.map((card,i)=>`
<article class="discovery" data-correct="${card.answer}"><div class="flip">
  <div class="front">
    <p class="eyebrow discovery-heading">Discovery ${String(i+1).padStart(2,'0')} · ${card.theme}</p>
    <h3>${card.title}</h3><p class="question">${card.question}</p>
    <div class="choices">${card.choices.map((choice,j)=>`<button type="button" class="choice" data-answer="${j}"><b aria-hidden="true">${'ABC'[j]}</b> ${choice}</button>`).join('')}</div>
    <p class="hint">${trail.hint ?? 'Choose an answer to unlock the next discovery.'}</p>
  </div>
  <div class="back">
    <p class="eyebrow">Discovery unlocked!</p><p class="feedback">You spotted it.</p>
    <small>The correct answer</small><h3 tabindex="-1">${card.answerLabel ?? card.choices[card.answer]}</h3>
    <h4>Explanation</h4><p>${card.explanation}</p>
    <aside>${image(trail.fieldNoteImage ?? {src:"/guides/bornean-sun-bear-conservation-centre/art/field-note.webp",alt:"",width:"50",height:"50"})}<div><h4>${trail.fieldNoteTitle ?? 'Field note'}</h4>${card.fieldNote}</div></aside>
    <button type="button" class="pill next">${i===trail.cards.length-1 ? trail.scoreLabel ?? 'Reveal My Discovery Score' : trail.nextLabel ?? 'Next Discovery'}</button>
  </div>
</div></article>`).join('\n');

  const seo = article.seo;
  const preview = new URL(seo.image,canonical).href;
  const schema = {
    '@context':'https://schema.org','@type':'Article',
    headline:article.title,mainEntityOfPage:canonical,
    author:{'@type':'Organization',name:'Longs Borneo Travel & Tour'},inLanguage:'en',
    ...article.schema,description:seo.description,image:preview,
  };
  const relatedId = related?.headingId ?? 'related-field-guide';
  return `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
  <title>${esc(seo.title)}</title><meta name="description" content="${esc(seo.description)}">
  <meta name="robots" content="${esc(robots)}"><link rel="canonical" href="${esc(canonical)}">
  <meta property="og:type" content="article"><meta property="og:title" content="${esc(seo.title)}">
  <meta property="og:description" content="${esc(seo.description)}"><meta property="og:image" content="${esc(preview)}">
  <meta property="og:url" content="${esc(canonical)}"><meta name="twitter:card" content="summary_large_image">
  <link rel="icon" type="image/svg+xml" href="/assets/longs-borneo-favicon.svg">
  ${(article.preloadImages ?? []).map(src=>'<link rel="preload" as="image"'+attr('href',src)+'>').join('\n')}
  <link rel="stylesheet" href="${asset(shared+'style.css')}">
  ${article.style ? `<link rel="stylesheet" href="${asset(directory+article.style)}">` : ''}
  <script defer src="${asset(shared+'guide.js')}"></script>
  ${article.script ? `<script defer src="${asset(directory+article.script)}"></script>` : ''}
  <script type="application/ld+json">${JSON.stringify(schema).replace(/</g,'\\u003c')}</script>
</head>
<body${attr('class',article.bodyClass)}>
<a class="skip" href="#story">Skip to field guide</a>
${header}
<main>
${hero}
<section id="story" class="paper"${label(story)}>
  <div class="spread wrap"><div><p class="eyebrow">${story.label}</p>${heading(story)}<p>${story.body}</p></div>
    <figure${attr('class',story.figureClass)}>${image(story.image)}${story.caption ? '<figcaption>'+esc(story.caption)+'</figcaption>' : ''}</figure>
  </div>
  <div class="journal wrap">${story.columns.map(column=>`<div><h3>${column.title}</h3><p>${column.body}</p></div>`).join('\n')}</div>
</section>
<section id="trail">
  <div class="spread wrap trailintro"><div><p class="eyebrow">The Discovery Trail</p><h2>Did You <em>Know?</em></h2>
    <h3>${trail.subtitle}</h3><p>${trail.body}</p><a class="pill" id="explore" href="#discoveries">${trail.exploreLabel ?? 'Explore'}</a></div>
    <figure class="portrait">${image(trail.portrait)}</figure>
  </div>
  <div id="discoveries" class="wrap"><div class="trailbox">
    <div class="progress" hidden><div class="progress-heading"><span>Your Discovery Trail</span><span id="count" aria-live="polite"></span></div><ol aria-label="Discovery progress"></ol></div>
    <div id="cards">${cards}</div>
    <div id="result" hidden>${image(trail.scorecard)}<div><p class="eyebrow">Your discovery scorecard</p>
      <strong id="score"></strong><h3 id="award" tabindex="-1"></h3><div id="leaves"></div>
      <small>Green · Correct answer &nbsp; / &nbsp; Gold · Newly learned fact</small>
      <p id="message"></p><p><em>${trail.closingNote}</em></p>
      <button type="button" class="pill" id="restart">Explore Again</button> <a href="#visit">${trail.continueLabel ?? 'Continue reading'}</a>
    </div></div>
  </div></div>
</section>
<section id="visit" class="paper"><div class="wrap">
  <p class="eyebrow">The visitor’s field guide</p>${heading(visit)}<p class="lead">${visit.body}</p>
  <div class="vignettes">${visit.items.map(item=>`<figure>${image(item.image)}<figcaption><h3>${item.title}</h3>${item.body}</figcaption></figure>`).join('\n')}</div>
  ${visit.note ? `<p class="lead visitor-admission">${visit.note}</p>` : ''}
</div></section>
<section id="plan-visit" class="timing"${label(planning)}><div class="spread wrap">
  <figure>${image(planning.image)}</figure><div><p class="eyebrow">Planning your visit</p>${heading(planning)}
    ${planning.times?.length ? `<div class="times">${planning.times.map(time=>`<div><small>${time.label}</small><strong>${time.value}</strong></div>`).join('')}</div>` : ''}
    ${planning.paragraphs.map(copy=>'<p>'+copy+'</p>').join('\n')}
  </div>
</div></section>
 ${article.faq?.length ? `<section id="visitor-faq" class="paper" aria-labelledby="visitor-faq-title"><div class="wrap">
  <h2 id="visitor-faq-title">Visitor <em>FAQs</em></h2>
  ${article.faq.map(({question,answer,source})=>`<details><summary>${esc(question)}</summary>
    <p>${esc(answer)}</p>
    ${source ? `<p>${link(source)}</p>` : ''}
  </details>`).join('\n')}
</div></section>` : ''}
<section id="wildlife-watching" class="paper etiquette"${label(etiquette)}><div class="wrap">
  <p class="eyebrow">Field etiquette</p>${heading(etiquette)}
  <div class="principles">${etiquette.items.map(item=>`<div>${image(item.image)}<section><h3>${item.title}</h3><p>${item.body}</p></section></div>`).join('\n')}</div>
  ${etiquette.sources?.length ? `<details><summary>Sources &amp; further reading</summary>
    <p>${etiquette.sources.map(source=>link(source)).join('<br>\n')}</p>${etiquette.note ? '<p>'+etiquette.note+'</p>' : ''}
  </details>` : ''}
</div></section>
<section class="closing"${attr('id',closing.id)}>
  ${image(closing.image,'closing-art')}<div class="wrap"><p class="eyebrow light">${closing.label}</p>
    ${heading(closing)}<p>${closing.body}</p>${link(closing.link,'pill')}
  </div>
</section>
${related ? `<section class="continue wrap" aria-labelledby="${esc(relatedId)}">
  ${image(related.image)}<div class="continue-copy"><p class="eyebrow">Continue exploring</p>
    <h2 id="${esc(relatedId)}">${related.title}</h2>${link(related.link)}
  </div>
</section>` : ''}
</main>
<footer><p>© 2026 Longs Borneo Travel &amp; Tour Sdn. Bhd.</p><i>Explore Nature. Experience Borneo.</i></footer>
</body>
</html>
`.replace(/^[ \t]+$/gm,'');
}

module.exports = {articles, render};

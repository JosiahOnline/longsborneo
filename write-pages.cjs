const fs=require('fs');
const crypto=require('crypto');
const guides=require('./guides.cjs');
const sepilok=require('./sepilok-journey.cjs');
const sitePolicies=require('./site-policies.cjs');
const specialPromotion=require('./special-promotion.cjs');
const wildlife=require('./wildlife-guide.cjs');
for(const [slug,guide] of wildlife.articles){
  if(guides.some(item=>item.slug===slug)) continue;
  if(!guide.indexImage) throw new Error(slug+' needs an indexImage for the wildlife guide listing');
  guides.push({
    slug,
    title:guide.listingTitle||guide.title,
    description:guide.description,
    tourSlugs:guide.tourSlugs||[],
  });
}
const asset=path=>'/'+path+'?v='+crypto.createHash('sha256').update(fs.readFileSync('dist/'+path)).digest('hex').slice(0,12);
global.window={};require('./dist/content.js');require('./dist/packages.js');require('./dist/booking-info.js');
const esc=s=>s.replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));

const origin=new URL(process.env.SITE_URL || 'https://www.longsborneotour.com');
if(origin.protocol!=='https:' || origin.pathname!=='/' || origin.search || origin.hash || origin.username || origin.password){
  throw new Error('SITE_URL must be a public HTTPS origin without a path or credentials.');
}
const indexable=!process.env.VERCEL_ENV || process.env.VERCEL_ENV==='production';
const absolute=path=>new URL(path,origin).href;
const tourPath=t=>`/tours/${t.id}/`;
const guidePath=g=>`/guides/${g.slug}/`;
const tours=window.TOURS;
const siteName='Longs Borneo Travel & Tour';
const publisherId=absolute('/#business');
const homePage={
  path:'/',
  title:'Sandakan & Sabah Wildlife Tours',
  description:'Explore Sandakan wildlife tours with Longs Borneo. Visit Sepilok orangutans, Bornean sun bears, Labuk Bay, the Kinabatangan River and Selingan Turtle Island.',
  image:'ai-sepilok.webp',
};
const guideIndex={
  path:'/guides/',
  title:'Sandakan Wildlife Guides',
  description:'Plan your visits to Sepilok Orangutan Rehabilitation Centre, the Bornean Sun Bear Conservation Centre and Labuk Bay Proboscis Monkey Sanctuary.',
  image:'ai-sepilok.webp',
};
const businessAddress={
  streetAddress:'Lot 4, First Floor, Storey Shop Lot, Taman Suria Batu 6, Jalan Lintas Sibuga',
  postalCode:'90000',
  addressLocality:'Sandakan',
  addressRegion:'Sabah',
  addressCountry:'MY',
};
const telephone='+'+window.SITE_CONFIG.whatsapp;
const business={
  '@type':'TravelAgency',
  '@id':publisherId,
  name:siteName,
  url:absolute('/'),
  logo:absolute('/assets/longs-borneo-logo.jpeg'),
  telephone,
  address:{'@type':'PostalAddress',...businessAddress},
  openingHoursSpecification:{'@type':'OpeningHoursSpecification',dayOfWeek:['Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'],opens:'09:00',closes:'17:00'},
  sameAs:['https://web.facebook.com/longsborneotours','https://www.instagram.com/longsborneo/'],
};

function breadcrumbs(...items){
  return {
    '@type':'BreadcrumbList',
    itemListElement:[['Home','/'],...items].map(([name,path],i)=>({
      '@type':'ListItem',position:i+1,name,item:absolute(path),
    })),
  };
}

const wordmarkStyles=()=>`<link rel="stylesheet" href="${asset('wordmark.css')}">`;

function head(page,{robots=indexable?'index,follow,max-image-preview:large':'noindex,follow',data=[],preload=false}={}){
  const title=esc(page.title+' | Longs Borneo');
  const desc=esc(page.description);
  const canonical=esc(absolute(page.path));
  const imagePath=page.image && '/assets/'+page.image;
  const socialImage=imagePath && esc(absolute(imagePath));
  const schema=data.length ? `<script type="application/ld+json">${JSON.stringify({'@context':'https://schema.org','@graph':data}).replace(/</g,'\\u003c')}</script>` : '';
  return `<meta charset="UTF-8">${page.path === '/' ? '\n<meta name="facebook-domain-verification" content="26ikxu52iowoqzj7n440jazs3oz3x4" />' : ''}
<meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="theme-color" content="#173f32">
<title>${title}</title>
<meta name="description" content="${desc}">
<meta name="robots" content="${robots}">
<link rel="canonical" href="${canonical}">
<meta property="og:site_name" content="${esc(siteName)}">
<meta property="og:type" content="${page.type||'website'}">
<meta property="og:title" content="${title}">
<meta property="og:description" content="${desc}">
<meta property="og:url" content="${canonical}">
${socialImage?`<meta property="og:image" content="${socialImage}">
<meta name="twitter:card" content="summary_large_image">` : ''}
<link rel="icon" type="image/svg+xml" href="/assets/longs-borneo-favicon.svg">
<link rel="apple-touch-icon" href="/assets/longs-borneo-logo.jpeg">
<link rel="stylesheet" href="${asset('styles.css')}">
<link rel="stylesheet" href="${asset('guide-styles.css')}">
${wordmarkStyles()}
${preload && imagePath?`<link rel="preload" as="image" href="${esc(imagePath)}">` : ''}
${schema}`;
}

const link=(label,url)=>`<a href="${esc(url)}">${esc(label)}</a>`;
const list=entries=>`<ul>${entries.map(entry=>`<li>${entry}</li>`).join('')}</ul>`;
const guideLinks=items=>`<ul class="guide-links" data-guide-links lang="en">${items.map(g=>`<li>${link(g.title,guidePath(g))}</li>`).join('')}</ul>`;
const relatedGuides=t=>guides.filter(g=>g.tourSlugs.includes(t.id));

function simpleHeader(){
  return `<header class="guide-header"><div class="container guide-header-inner">
    <a class="brand" href="/" aria-label="Longs Borneo home"><span class="brand-logo"><img src="/assets/longs-borneo-logo.jpeg" width="1080" height="1080" alt=""></span><span>LONGS BORNEO<small>T R A V E L &amp; T O U R</small><span class="brand-registration">(1700755-P) L/N/ 13475</span></span></a>
    <nav aria-label="Main navigation">${link('Tour packages','/#journeys')}${link('Wildlife guides',guideIndex.path)}</nav>
  </div></header>`;
}

function simpleFooter(){
  return `<footer class="site-guide-footer">
    <p>© 2026 Longs Borneo Travel &amp; Tour Sdn. Bhd.</p>
    <i>Explore Nature. Experience Borneo.</i>
    <a class="site-policy-link" href="#policies" aria-haspopup="dialog">Privacy, Terms &amp; Cookies</a>
  </footer>`;
}

function homeFallback(){
  return `<main id="main" class="container static-content">
    <h1>${esc(homePage.title)}</h1><p>${esc(homePage.description)}</p>
    <section id="journeys"><h2>Tour packages from Sandakan</h2><a href="#transportation">LB20 · Private airport transfers</a>
      ${list(tours.map(t=>`${link(t.en.title,tourPath(t))}<p>${esc(t.en.short)}</p>`))}
    </section>
    <section id="transportation"><h2>LB20 · Private airport transfers</h2><p>Sandakan Airport in either direction. Sepilok RM80 or city hotels RM50 per person, minimum two. Sukau / Bilit RM450 or Semporna RM950 for up to four passengers. Advance booking required.</p></section>
    <section><h2>${link(guideIndex.title,guideIndex.path)}</h2>${guideLinks(guides)}</section>
    <section id="faq"><h2>A few things you might be wondering.</h2><h3>FAQ</h3>
      ${window.COPY.en.faqs.map(([question,answer])=>`<h4>${esc(question)}</h4><p>${esc(answer)}</p>`).join('')}
    </section>
  </main>`;
}

function tourFallback(t){
  const d=t.en;
  const duration=d.durationLabel||`${t.days} ${t.days===1?'day':'days'}${t.nights?` / ${t.nights} ${t.nights===1?'night':'nights'}`:''}`;
  const rate=window.SITE_CONFIG.packagePrices[t.id];
  const guidesForTour=relatedGuides(t);
  const enquiry=`https://wa.me/${window.SITE_CONFIG.whatsapp}?text=${encodeURIComponent(`Hi, I would like to enquire about ${t.code} – ${d.title}. ${absolute(tourPath(t))}`)}`;
  return `<main id="main" class="container static-content">
    <h1>${esc(d.title)}</h1><p>${esc(d.summary)}</p>
    <p>${esc(t.code)} · ${esc(t.location)} · ${esc(duration)}</p>
    ${rate?.variants?.length
      ? rate.variants.map(({id,amount})=>`<p>${id==='dorm'?'Dormitory':'Deluxe room'} · RM ${amount.toLocaleString('en-MY')} per person</p>`).join('')
      : rate?.amount===null ? '<p>Price: -</p>'
      : Number.isFinite(rate?.amount) && !rate.demo ? `<p>${rate.from?'From ':''}RM ${rate.amount.toLocaleString('en-MY')} per person</p>` : ''}
    <section><h2>Tour itinerary</h2>
      ${d.itinerary.map(([name,description],i)=>`<h3>${d.itinerary.length>1?`Day ${i+1} · `:''}${esc(name)}</h3><p>${esc(description)}</p>`).join('')}
    </section>
    <section><h2>What’s included</h2>${list(d.included.map(esc))}</section>
    <section><h2>What’s excluded</h2>${list(d.excluded.map(esc))}</section>
    <section><h2>Before you go</h2><p>${esc(d.note)}</p><p>${esc(window.COPY.en.minimumPax)}</p></section>
    ${guidesForTour.length?`<section><h2>${link('Related wildlife guides',guideIndex.path)}</h2>${guideLinks(guidesForTour)}</section>
    `:''}<p><a class="button" href="${esc(enquiry)}">Enquire on WhatsApp</a></p>
  </main>`;
}

const loaderShell='<div id="page-loader" role="status" aria-live="polite" aria-atomic="true" aria-busy="true"><div class="loader-emblem" aria-hidden="true"><span class="loader-orbit"></span><span class="loader-logo"><img src="/assets/longs-borneo-logo.jpeg" width="1080" height="1080" alt=""></span></div><span class="loader-brand">LONGS BORNEO<small>TRAVEL &amp; TOUR</small></span><h2 id="loader-title">Preparing your Sabah adventure</h2><p id="loader-note">Loading your photos</p><progress id="loader-progress" value="0" max="1" aria-label="Photo loading progress"></progress><span id="loader-count">0%</span><button id="loader-continue" hidden type="button">Continue browsing</button><button id="loader-retry" hidden type="button" onclick="location.reload()">Try again</button></div>';
const loaderCss='#page-loader{display:none;position:fixed;inset:0;z-index:10000;background:#173f32;color:#ffde58;flex-direction:column;align-items:center;justify-content:center;text-align:center;padding:28px;font-family:Arial,sans-serif}html.is-page-loading #page-loader:not([hidden]){display:flex}html.is-page-loading [data-page-content]{visibility:hidden}html.is-page-loading body{overflow:hidden}#page-loader[hidden],#page-loader [hidden]{display:none!important}.loader-emblem{position:relative;width:132px;height:132px;margin-bottom:23px}.loader-logo{position:absolute;inset:8px;overflow:hidden;background:white;border-radius:50%}.loader-logo img{position:absolute;width:171.429%;height:171.429%;max-width:none;left:-37.302%;top:-39.683%}.loader-orbit{position:absolute;inset:0;border:2px solid #ffde5840;border-top-color:#ffde58;border-radius:50%;animation:nbj-spin 1s linear infinite}.loader-brand{font-size:16px;font-weight:700;letter-spacing:.08em;color:#fffdf5}.loader-brand small{display:block;font-size:11px;letter-spacing:.33em;margin:7px 0 27px}#loader-title{display:grid;place-items:center;min-height:2.7em;font-size:22px;line-height:1.35;font-weight:600;letter-spacing:-.02em;max-width:360px;margin:0 0 13px;color:#fffdf5}#loader-note{display:grid;place-items:center;min-height:3em;font-size:14px;line-height:1.5;color:#dce8de;margin:0 0 20px;max-width:330px}#loader-progress{display:block;flex:none;width:min(260px,80vw);height:5px;appearance:none;border:0;border-radius:5px;overflow:hidden;background:#fff3;color:#ffde58}#loader-progress::-webkit-progress-bar{background:#fff3}#loader-progress::-webkit-progress-value{background:#ffde58}#loader-progress::-moz-progress-bar{background:#ffde58}#loader-count{min-height:1.5em;line-height:1.5;font-size:13px;color:#dce8de;margin-top:12px;font-variant-numeric:tabular-nums}#page-loader button{margin-top:24px;border:1px solid #ffde58;border-radius:40px;background:transparent;color:#ffde58;padding:12px 20px;min-height:44px;font-size:14px;cursor:pointer}@keyframes nbj-spin{to{transform:rotate(360deg)}}@media(prefers-reduced-motion:reduce){.loader-orbit{animation:none;border-style:dashed}}';
const loaderBoot="document.documentElement.classList.add('is-page-loading');window.__nbjBootDeadline=setTimeout(function(){document.documentElement.classList.remove('is-page-loading');var el=document.querySelector('[data-page-content]');if(el){el.inert=false;el.removeAttribute('aria-hidden');el.removeAttribute('aria-busy')}var loader=document.getElementById('page-loader');if(loader)loader.hidden=true;},4000);";
const skipLink='<a class="skip-link" href="#main">Skip to content</a>';
const scripts=['content.js','packages.js','booking-info.js','feedback.js','app.js'];

function fieldGuideEnquiry(page){
  // Give the embedded control the same stylesheet and theme tokens as the homepage.
  const theme=['base.css','styles.css'].flatMap(file=>fs.readFileSync('dist/'+file,'utf8').match(/:root\s*\{[^}]+\}/g)||[])
    .join('').replaceAll(':root',':host');
  const stylesheet=`<link rel="stylesheet" href="${asset('styles.css')}">`;
  const typography='<style>'+theme+':host{color:var(--ink);font-family:var(--sans);font-size:16px;line-height:1.6}</style>';
  const widget=`<div data-guide-enquiry><template>${stylesheet}${typography}</template></div>`;
  const controls=scripts.map(path=>`<script defer src="${asset(path)}"></script>`).join('');
  return page.replace('</head>',wordmarkStyles()+controls+'</head>').replace('</body>',widget+'</body>');
}

function interactivePage(page,body,data){
  return `<!doctype html>
<html lang="en"><head>
${head(page,{preload:true,data})}
${scripts.map(path=>`<script defer src="${asset(path)}"></script>`).join('\n')}
</head><body>${skipLink}<div id="app">${simpleHeader()}${body}${simpleFooter()}</div></body></html>`;
}

function guidePage(page,body,data,robots){
  const journeyAssets=page.journey?`<link rel="stylesheet" href="${asset('sepilok-journey.css')}"><script defer src="${asset('sepilok-journey.js')}"></script>`:'';
  return `<!doctype html>
<html lang="en"><head>${head(page,{data,robots})}${journeyAssets}</head><body class="guide-site">
${skipLink}${simpleHeader()}${body}${simpleFooter()}
</body></html>`;
}

function guideHub(){
  return `<main id="main" class="container guide-hub">
    <header><h1>${esc(guideIndex.title)}</h1><p>${esc(guideIndex.description)}</p></header>
    <div class="guide-card-grid">${guides.map(g=>`<article class="guide-card">
      <img src="${esc(wildlife.articles.get(g.slug)?.indexImage ? new URL(wildlife.articles.get(g.slug).indexImage,absolute(guidePath(g))).pathname : '/assets/'+g.image)}" alt="" width="1536" height="1024" loading="lazy" decoding="async">
      <div><h2>${link(g.title,guidePath(g))}</h2><p>${esc(g.description)}</p></div>
    </article>`).join('')}</div>
  </main>`;
}

function article(g){
  const pilot=g.slug===sepilok.slug;
  const guideTours=g.tourSlugs.map(id=>{
    const tour=tours.find(t=>t.id===id);
    if(!tour)throw new Error(`Guide ${g.slug} refers to unknown tour ${id}.`);
    return tour;
  });
  const lead=pilot?sepilok.journey(g,esc):`<header class="guide-prose"><h1>${esc(g.title)}</h1><p class="guide-byline">By ${link(siteName,'/')}</p><p class="guide-summary">${esc(g.summary)}</p></header>
      <figure class="guide-hero"><img src="/assets/${esc(g.image)}" alt="${esc(g.imageAlt)}" width="1536" height="1024" fetchpriority="high" decoding="async"></figure>`;
  const faqs=g.faqs.map(f=>pilot?`<details class="sepilok-faq"><summary>${esc(f.question)}</summary><p>${esc(f.answer)}</p></details>`:`<h3>${esc(f.question)}</h3><p>${esc(f.answer)}</p>`).join('');
  return `<main id="main" class="container guide-main${pilot?' sepilok-guide':''}">
    <nav class="guide-breadcrumb" aria-label="Breadcrumb">${link('Home','/')}<span aria-hidden="true">/</span>${link(guideIndex.title,guideIndex.path)}</nav>
    <article class="guide-article">
      ${lead}
      <div class="guide-prose">
        ${g.sections.map(s=>`<section><h2>${esc(s.heading)}</h2>${s.paragraphs.map(p=>`<p>${esc(p)}</p>`).join('')}</section>`).join('')}
        <section><h2>Frequently asked questions</h2>${faqs}</section>
        <section class="guide-tour-links"><h2>Tour packages</h2>
          ${list(guideTours.map(t=>link(`${t.code} · ${t.en.title}`,tourPath(t))))}
        </section>
${pilot?'':`        <section><h2>Visitor information sources</h2>${list(g.sources.map(s=>link(s.label,s.url)))}</section>
`}        <section><h2>More Sandakan wildlife guides</h2>${guideLinks(guides.filter(other=>other!==g))}</section>
      </div>
    </article>
  </main>`;
}

const policyMarkup=sitePolicies(window.BOOKING_INFO.en.terms,esc);
const policyAssets=`<link rel="stylesheet" href="${asset('site-policies.css')}"><script defer src="${asset('site-policies.js')}"></script>`;
function withPageLoader(html){
  if(!html.includes('<footer')) html=html.replace('</body>',simpleFooter()+'</body>');
  const feedbackSrc=asset('feedback.js');
  const feedback=html.includes('src="'+feedbackSrc+'"')?'':'<script defer src="'+feedbackSrc+'"></script>';
  return html
    .replace('</head>', '<style>'+loaderCss+'</style><script>'+loaderBoot+'</script>'+feedback+policyAssets+'</head>')
    .replace(/<body\b[^>]*>/i, tag=>tag+loaderShell+'<div data-page-content>')
    .replace('</body>', '</div>'+policyMarkup+'</body>');
}

function writePage(path,html){
  const dir='dist'+path;
  fs.mkdirSync(dir,{recursive:true});
  fs.writeFileSync(dir+'index.html',withPageLoader(html));
}

writePage('/',interactivePage(homePage,homeFallback(),[
  {'@type':'WebSite','@id':absolute('/#website'),name:siteName,url:absolute('/'),publisher:{'@id':publisherId}},
  business,
]));

for(const tour of tours){
  const path=tourPath(tour);
  const page={path,title:tour.en.title,description:tour.en.summary,image:`ai-${tour.image}.webp`};
  writePage(path,interactivePage(page,tourFallback(tour),[breadcrumbs([tour.en.title,path])]));
}

writePage(guideIndex.path,guidePage(guideIndex,guideHub(),[breadcrumbs([guideIndex.title,guideIndex.path])]));
const promotionPath='/special-promotion/';
const promotionTour=tours.find(t=>t.code==='LB04');
const promotionPage={
  path:promotionPath,
  title:'Christmas & New Year Special – Sandakan Wildlife Day Tour',
  description:'Spend a day discovering Sandakan wildlife with Christmas group rates from £120 per adult for five or more adults. Book by 8 January 2027 for travel throughout 2027.',
  image:'borneo-family.webp',
};
writePage(promotionPath,specialPromotion({
  head:head(promotionPage,{preload:true}),
  stylesheet:asset('special-promotion.css'),
  script:asset('special-promotion.js'),
  rate:window.SITE_CONFIG.packagePrices[promotionTour.id].amount,
  whatsapp:window.SITE_CONFIG.whatsapp,
  telephone,
  replyHours:window.COPY.en.replyHours,
}));

for(const g of guides){
  const path=guidePath(g);
  const journey=g.slug===sepilok.slug;
  const fieldGuide=wildlife.articles.get(g.slug);
  if(fieldGuide){
    const page=wildlife.render(fieldGuide,{
      esc,asset,footer:simpleFooter(),
      robots:indexable?'index,follow,max-image-preview:large':'noindex,follow',
      canonical:absolute(path),
      directory:path.slice(1),
    });
    writePage(path,fieldGuideEnquiry(page));
    if(!journey) continue;
  }
  const articlePath=journey?'/customers/followup/':path;
  const image=journey?sepilok.image:g.image;
  writePage(articlePath,guidePage({...g,path:articlePath,type:'article',image,journey},article(g),[
    breadcrumbs([guideIndex.title,guideIndex.path],[g.title,articlePath]),
    {
      '@type':'BlogPosting',
      '@id':absolute(articlePath+'#article'),
      mainEntityOfPage:absolute(articlePath),
      headline:journey?sepilok.headline:g.title,
      description:g.description,
      image:absolute('/assets/'+image),
      inLanguage:'en',
      author:{'@type':'Organization','@id':publisherId,name:siteName,url:absolute('/')},
      publisher:{'@id':publisherId},
      ...(journey?{}:{citation:g.sources.map(s=>s.url)}),
    },
  ],journey?'noindex,follow':undefined));
}

fs.writeFileSync('dist/404.html',withPageLoader(`<!doctype html><html lang="en"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex"><title>Page not found | Longs Borneo</title><link rel="stylesheet" href="${asset('styles.css')}"></head><body><main class="container section"><span class="eyebrow">LONGS BORNEO</span><h1>This trail ends here.</h1><p>Let's find your way back to Sabah.</p><a href="/" class="button">Explore our journeys</a></main></body></html>`));

const publicPaths=['/',promotionPath,...tours.map(tourPath),guideIndex.path,...guides.map(guidePath)];
if(indexable){
  const urls=publicPaths.map(path=>`  <url><loc>${esc(absolute(path))}</loc></url>`).join('\n');
  fs.writeFileSync('dist/sitemap.xml',`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`);
}else{
  fs.rmSync('dist/sitemap.xml',{force:true});
}
fs.writeFileSync('dist/robots.txt',`User-agent: *\nAllow: /\n${indexable?`\nSitemap: ${absolute('/sitemap.xml')}\n`:''}`);
console.log(`Wrote homepage, ${tours.length} tour pages, ${guides.length} wildlife guides, a guide index and the customer follow-up page.`);

// Retire the old sample routes while preserving useful incoming links.
const legacy={'sepilok-wildlife':'lb02-sepilok-sunbear','kinabatangan-river':'lb09-kinabatangan-3d2n'};
for(const name of ['sepilok-wildlife','kinabatangan-river','kundasang-highlands','semporna-islands','danum-rainforest','kota-kinabalu-islands','kiulu-rafting','klias-wetlands','kudat-coast','poring-rainforest']){const target=legacy[name]?'/tours/'+legacy[name]+'/':'/';const dir='dist/tours/'+name;fs.mkdirSync(dir,{recursive:true});fs.writeFileSync(dir+'/index.html',`<!doctype html><html lang="en"><meta charset="UTF-8"><meta name="robots" content="noindex,nofollow"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Explore our updated packages | Longs Borneo</title><script>location.replace(${JSON.stringify(target)}+location.search+${JSON.stringify(legacy[name]?'':'#journeys')})</script><p>Our packages have been updated. <a href="${target}">Explore Longs Borneo journeys</a>.</p></html>`);}

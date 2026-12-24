const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const code=fs.readFileSync('dist/site-policies.js','utf8');
function visit(path,analytics=true,targeting=true) {
 const elements={},scripts=[],window={},events={};
 const document={cookie:'',hidden:true,referrer:'https://example.org/?private',head:{append(el){scripts.push(el.src)}},
 createElement(){return {}},querySelectorAll(){return []},addEventListener(n,fn){events[n]=fn},
 getElementById(id){return elements[id]??={addEventListener(n,fn){const prev=this[n];this[n]=()=>{prev?.();fn()}}}}};
 const context={window,document,location:new URL('https://www.longsborneotour.com'+path),URL,URLSearchParams,AbortController,performance,clearTimeout(){},setTimeout(){}};
 window.addEventListener=()=>{};
 vm.runInNewContext(code.split('  const banner =')[0]+'this.applyGA=analytics;this.applyMeta=consent;})();',context);
 const expires=Date.now()+60000;
 context.applyGA(analytics,expires);context.applyMeta(targeting?'accept':'reject',expires);
 return {context,window,events,scripts,elements};
}
for(const path of ['/','/guides/','/tours/lb04/','/special-promotion-other/']){
 const {window,scripts}=visit(path);
 assert.equal(scripts.length,1);assert.equal(window.fbq,undefined);
 assert.equal(window.dataLayer.find(x=>x[1]==='page_view')[2].content_group,'Regular website');
}
const rows=fs.readFileSync('analytics/campaign-links.csv','utf8').trim().split('\n').slice(1);
for(const row of rows){
 const [src,poster,set,url]=row.split(',');
 const path=url.replace('https://www.longsborneotour.com','').replace('{{site_source_name}}','ig')+'&email=private#private';
 const {context,window,scripts,elements}=visit(path);
 assert.equal(scripts.length,2);
 assert.equal(window.dataLayer.find(x=>x[1]==='page_view')[2].content_group,'Special promotion');
 assert(!JSON.stringify(window.dataLayer).includes('private'));
 const ref=[({facebook:'FB',threads:'TH'})[src]||'IG',poster.slice(0,3).toUpperCase(),set.toUpperCase()].join('-');
 assert.equal(window.promoReference(),ref);
 elements['promotion-form']['whatsapp-handoff']();
 assert.equal(window.dataLayer.at(-1)[1],'generate_lead');
 assert.equal(window.dataLayer.filter(x=>x[1]==='page_view').length,1);
 assert.equal(window.fbq.queue.filter(x=>x[1]==='PageView').length,1);
 assert.equal(window.fbq.queue.filter(x=>x[0]==='trackCustom' && x[1]==='BookNowWhatsApp').length,1);
 assert.equal(window.fbq.queue.some(x=>x[1]==='Lead'),false);
 context.applyGA(false,0);assert.equal(window.promoReference(),'LB04-XMAS');
 assert.equal(visit(path,false,false).scripts.length,0);
 assert.equal(visit(path,true,false).window.fbq,undefined);
 assert.equal(visit(path,false,true).window.dataLayer,undefined);
}
console.log('Regular routes, campaign links, consent combinations and WhatsApp handoff events passed.');

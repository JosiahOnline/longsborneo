// Run locally with Node 20+. Never commit credentials or put them in dist.
const fs = require('node:fs');
const path = require('node:path');
const reports = {
  'regular-website': ['Regular website', ['pagePath','sessionSourceMedium']],
  'promotion': ['Special promotion', ['pagePath','sessionSourceMedium','sessionCampaignName']],
  'promotion-posters': ['Special promotion', ['sessionManualAdContent','sessionManualTerm','sessionSourceMedium','sessionCampaignName']]
};
function query([value, fields]) {
  return {
    dateRanges:[{startDate:'2026-12-20',endDate:'2027-01-08'}],
    dimensions:[...fields,'eventName'].map(name=>({name})),
    metrics:[{name:'totalUsers'},{name:'eventCount'}],
    dimensionFilter:{andGroup:{expressions:[
      {filter:{fieldName:'contentGroup',stringFilter:{matchType:'EXACT',value}}},
      {filter:{fieldName:'eventName',inListFilter:{values:['page_view','enquiry_open','book_now_click','book_now_hero','book_now_encounters','book_now_pricing','generate_lead','whatsapp_handoff']}}}
    ]}}
  };
}
async function main(){
  const id=process.env.GA4_PROPERTY_ID, token=process.env.GA4_ACCESS_TOKEN;
  for(const [name, spec] of Object.entries(reports)){
    const body=query(spec);
    if(process.argv.includes('--templates')){
      fs.writeFileSync(path.join(__dirname,name+'.json'),JSON.stringify(body,null,2)+'\n');
      continue;
    }
    if(!/^\d+$/.test(id||'') || !token) throw Error('Set GA4_PROPERTY_ID and GA4_ACCESS_TOKEN in your environment.');
    const res=await fetch('https://analyticsdata.googleapis.com/v1beta/properties/'+id+':runReport',{
      method:'POST',headers:{Authorization:'Bearer '+token,'Content-Type':'application/json'},body:JSON.stringify(body)
    });
    const data=await res.json();
    if(!res.ok) throw Error(data.error?.message || String(res.status));
    console.log(name);
    const keys=[...body.dimensions,...body.metrics].map(d=>d.name);
    console.table((data.rows||[]).map(r=>Object.fromEntries([...r.dimensionValues,...r.metricValues].map((v,i)=>[keys[i],v.value]))));
  }
}
main().catch(e=>{console.error(e.message); process.exitCode=1});

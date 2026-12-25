const el=id=>document.getElementById(id);
const query=el('query'), filters=el('filters'), cards=el('cards');
function make(tag,text,parent){
  const node=document.createElement(tag);
  node.textContent=text;
  parent.append(node);
  return node;
}
let list=[],daily;
const date=value=>new Date(value).toLocaleDateString('en-GB',{timeZone:'America/Jamaica',dateStyle:'medium'});
function normal(text){
  return text.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f.]/g,'')
    .replace(/ds[- ]?160/g,'ds160').replace(/[^a-z0-9]+/g,' ')
    .replace(/\b(connecting|connections?)\b/g,'transit').replace(/\b(visas|forms|jobs|titles|photos|documents|certificates|passports|pictures)\b/g,s=>s.slice(0,-1)).trim();
}
function render(){
  const terms=normal(query.value).split(' ').filter(w=>w&&!['a','an','the','how','get','to','for','in','my','do','i','link','links','and','of'].includes(w));
  cards.replaceChildren();
  for(const [topic,title,info,url,keywords=''] of list){
    if(filters.value!=='All' && topic!==filters.value) continue;
    const host=url==='/resume'?'myriehq.com':new URL(url).hostname.replace(/^www\./,'');
    const words=normal([topic,title,info,host,keywords].join(' ')).split(' ');
    if(!terms.every(term=>words.some(w=>w===term||(term.length>2&&w.startsWith(term))))) continue;
    const card=make('article','',cards);
    const status=daily?.links.find(row=>row.url===url)?.status;
    const missing=status==='missing';
    make('small',topic,card);
    const heading=make('h3','',card);
    const link=make('a',title,heading);
    link.href=missing?new URL(url).origin:url;
    make('p',info,card);
    const source=make('div',missing?'Agency homepage':host,card);
    source.className='source';
    if(daily && url!=='/resume' && status!=='responded') make('span',missing?'Page unavailable':'Link unconfirmed',source);
  }
  const n=cards.childElementCount;
  el('count').textContent=n===1?'1 resource':n+' resources';
  el('status').textContent=n?(daily?'Links last checked '+date(daily.checked)+' · Jamaica':'Directory available · Link checks pending'):'Try a shorter search or reset the filters.';
  if(!n) make('button','Reset search',cards).onclick=()=>search('');
}
function search(value){
  query.value=value; filters.value='All';render();
}
async function start(){
  const refresh=fetch('/resources/daily').then(r=>r.json()).catch(()=>null);
  list=await fetch('/yard/list.json?v=2').then(r=>r.json());
  list.splice(3,0,['Jobs','Build a free résumé','Choose a layout, add your experience and save a copy on your device.','/resume','cv resume builder job']);
  for(const topic of new Set(list.map(r=>r[0]))) make('option',topic,filters);
  for(const b of document.querySelectorAll('.quick button')) b.onclick=()=>search(b.textContent);
  filters.onchange=render;
  query.oninput=()=>search(query.value);
  render();
  daily=await refresh;
  if(!daily?.links){el('status').textContent='Live link checks unavailable.';return;}
  render();
  for(const {link,title,date:published} of daily.updates){
    const item=make('article','',el('updates'));
    make('small',new URL(link).hostname+' · '+date(published),item);
    make('a',title+' ↗',item).href=link;
    el('news').hidden=false;
  }
}
start().catch(()=>{el('status').textContent='Could not load all resources. Please reload.'});

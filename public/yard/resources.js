const el = id=>document.getElementById(id);
function make(tag,text,parent){
  const node = document.createElement(tag);
  node.textContent=text;
  parent.append(node);
  return node;
}
let group='All', list=[], daily;
const date = value=>new Date(value).toLocaleDateString('en-GB',{timeZone:'America/Jamaica',dateStyle:'medium'});
function render(){
  const terms=el('query').value.toLowerCase().trim().split(/\s+/);
  const cards=el('cards');
  cards.replaceChildren();
  for (const b of el('filters').children) b.setAttribute('aria-pressed',b.textContent===group);
  for(const [topic,title,info,url] of list){
    if(group!=='All' && topic!==group) continue;
    const host=new URL(url).hostname.replace(/^www\./,'');
    const haystack=[topic,title,info,host].join(' ').toLowerCase();
    if(!terms.every(term=>haystack.includes(term))) continue;
    const card=make('article','',cards);
    make('small',topic,card);
    make('h2',title,card);
    make('p',info,card);
    const status=daily?.links.find(row=>row.url===url)?.status;
    const missing=status==='missing';
    make('a',(missing?'Agency homepage':host)+' ↗',card).href=missing?new URL(url).origin:url;
    if(daily && status!=='responded') make('small',missing?'Original page unavailable':'Link unconfirmed',card);
  }
  el('status').textContent=(cards.childElementCount?cards.childElementCount+(cards.childElementCount===1?' resource':' resources'):'No matches. Try a shorter search or select All.')+
    (daily?' · Link check attempted '+date(daily.checked)+' (Jamaica)':' · Link status unavailable');
}
async function start(){
  const refresh=fetch('/resources/daily').then(r=>r.json()).catch(()=>null);
  list=await fetch('/yard/list.json').then(r=>r.json());
  for(const topic of new Set(['All',...list.map(r=>r[0])])){
    make('button',topic,el('filters')).onclick=()=>{group=topic;render()};
  }
  el('query').oninput=render;
  render();
  daily=await refresh;
  render();
  for(const {link,title,date:published} of daily?.updates||[]){
    const item=make('article','',el('updates'));
    make('small',new URL(link).hostname+' · '+date(published),item);
    make('a',title+' ↗',item).href=link;
    el('news').hidden=false;
  }
}
start().catch(()=>{el('status').textContent='Could not load all resources. Please reload.'});

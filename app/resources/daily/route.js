import { unstable_cache } from 'next/cache';
import list from '../../../public/yard/list.json';

export const dynamic = 'force-dynamic';
export const maxDuration = 60;
const feeds = ['https://www.heart-nsta.org/feed/', 'https://www.mof.gov.jm/feed/'];
function field(item, key) {
  return item.split('<'+key+'>')[1]?.split('</'+key+'>')[0]?.trim() || '';
}
async function check(url) {
  try {
    const r = await fetch(url,{signal:AbortSignal.timeout(9000),cache:'no-store',redirect:'manual'});
    if (!feeds.includes(url)) {
      await r.body?.cancel();
      return {url,status:r.ok?'responded': [404,410].includes(r.status)?'missing':'unknown'};
    }
    if (!r.ok) return [];
    const items = (await r.text()).split('<item>').slice(1);
    return items.flatMap(item=>{
      const link = field(item,'link');
      const title = field(item,'title').replace(/<!\[CDATA\[|\]\]>/g,'').replaceAll('&amp;','&')
        .replace(/&#(\d{1,5});/g,(_,n)=>String.fromCharCode(Number(n))).slice(0,160);
      const date = Date.parse(field(item,'pubDate'));
      if (!link.startsWith(new URL(url).origin+'/') || !title || !date || date>Date.now()) return [];
      return [{link,title,date}];
    }).slice(0,2);
  } catch {
    return feeds.includes(url)?[]:{url,status:'unknown'};
  }
}
const refresh = unstable_cache(async day=>{
  const results = await Promise.all([...feeds,...list.map(row=>row[3])].map(check));
  return {day,checked:new Date().toISOString(),links:results.slice(2),
    updates:results.slice(0,2).flat().sort((a,b)=>b.date-a.date)};
},['yard-directory-v1'],{revalidate:86400});

export async function GET(){
  const day = new Date(Date.now()-5*3600000).toISOString().slice(0,10);
  return Response.json(await refresh(day),{headers:{'Cache-Control':'no-store'}});
}

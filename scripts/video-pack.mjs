// Offline handoff for a single reviewed customer PDF or ZIP. Never deploys or shares.
import fs from 'node:fs';
import path from 'node:path';
import {spawnSync} from 'node:child_process';
import {PACKS, BASE} from '../lib/prompt-packs.js';
const [action,manifest]=process.argv.slice(2);
const catalog='lib/video-packs.json';
function check(value,message){if(!value)throw new Error(message)}
function shop(id){return 'https://www.myriehq.com/prompts?pack='+encodeURIComponent(id)}
function audit(){
 const ids=new Set();
 for(const p of PACKS){
  check(!ids.has(p.id),'Duplicate ID '+p.id);ids.add(p.id);
  check(fs.statSync('public'+p.cover).size>1000,'Missing cover '+p.id);
  check(fs.statSync('packs-enc/'+p.file+'.enc').size>28,'Missing paid file '+p.id);
  if(p.practice) check(fs.statSync('packs-enc/'+p.practice+'.enc').size>28,'Missing practice file '+p.id);
  console.log(p.subject,BASE.minAmount/100,shop(p.id))
 }
}
audit();
if(action==='add'){
 const m=JSON.parse(fs.readFileSync(manifest,'utf8').replace(/^\uFEFF/,''));
 const {id,subject,tagline,blurb,metric,includes}=m;
 check(/^[a-z0-9][a-z0-9-]{2,95}$/.test(id),'Use the episode slug as ID');
 check(m.reviewed===true,'Review the customer file and cover first');
 check(Array.isArray(includes)&&includes.length&&[subject,tagline,blurb,metric,...includes].every(s=>typeof s==='string'&&s.trim().length>0&&s.length<=500),'Missing or invalid public copy');
 check(!PACKS.some(p=>p.id===id||p.subject.toLowerCase()===subject.toLowerCase()),'Already listed');
 const file=path.basename(m.file);
 check(/^[a-zA-Z0-9_-]+\.(zip|pdf)$/.test(file),'Use a simple PDF or ZIP filename');
 const src=path.join('private','packs',file);
 const data=fs.readFileSync(src);
 check(data.length>100&&data.subarray(0,2).toString()===(file.endsWith('.pdf')?'%P':'PK'),'Check file type');
 const cover='/prompts/covers/'+id+'-v3.jpg';
 check(!fs.existsSync('public'+cover)&&!fs.existsSync('packs-enc/'+file+'.enc'),'Output exists. Review manually.');
 const image=fs.readFileSync(m.cover);
 check(image[0]===255&&image[1]===216,'Expected a JPEG cover');
 const {default:sharp}=await import('sharp');
 const meta=await sharp(image).metadata();
 check(meta.width===1080&&meta.height===1440,'Expected the approved 1080 x 1440 grid export');
 const r=spawnSync(process.execPath,['scripts/encrypt-packs.js',file],{stdio:'inherit'});
 check(r.status===0,'Encryption failed');
 const entries=JSON.parse(fs.readFileSync(catalog,'utf8'));
 entries.push({id,subject,name:subject+' — Prompt Pack',tagline,blurb,metric,includes,file,cover});
 fs.writeFileSync('public'+cover,image,{flag:'wx'});
 fs.writeFileSync(catalog,JSON.stringify(entries,null,2)+'\n');
 console.log('Staged locally only',shop(id));
}else check(action==='audit','Use audit or add manifest.json');

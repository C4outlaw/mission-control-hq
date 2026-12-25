const byId = id=>document.getElementById(id);
const get = id=>byId(id).value.trim();
const jobs = byId('jobs');
const paper = byId('paper');
function addJob(){
  const entry=byId('entry').content.firstElementChild.cloneNode(true);
  entry.querySelector('button').onclick=()=>{
    if([...entry.querySelectorAll('input,textarea')].some(n=>n.value) && !confirm('Remove this experience?')) return;
    entry.remove(); render();
  };
  jobs.append(entry);
  return entry;
}
function render(){
  paper.replaceChildren();
  paper.className=get('style');
  function line(tag,value){
    if(!value) return;
    const node=document.createElement(tag);
    node.textContent=value;
    paper.append(node);
  }
  function section(name,id){
    if(get(id)){line('h3',name);line('p',get(id));}
  }
  line('h2',get('full')||'Your name');
  line('strong',get('role'));
  line('p',['town','phone','email'].map(get).filter(Boolean).join('   |   '));
  section('Profile','summary');
  section('Skills','skills');
  let first=true;
  for(const entry of jobs.children){
    const [role,dates,details]=[...entry.querySelectorAll('input,textarea')].map(n=>n.value.trim());
    if(!(role||dates||details)) continue;
    if(first) line('h3','Experience');
    first=false;
    line('strong',[role,dates].filter(Boolean).join('  ·  '));
    for(const point of details.split('\n').map(s=>s.trim()).filter(Boolean)) line('p','• '+point);
  }
  section('Education & training','education');
  section('Certifications & awards','certs');
  byId('feedback').textContent='';
}
function ready(){
  if(!get('full')){byId('feedback').textContent='Enter your name first.';byId('full').focus();return false;}
  if(!byId('email').reportValidity()) return false;
  render();
  return true;
}
// Emit plain Unicode text and fixed RTF commands only.
function editable(){
  const classic=get('style')==='Classic';
  const formats={H2:'\\b\\fs44',H3:'\\b\\fs25\\sb220',STRONG:'\\b\\fs23\\sb90',P:'\\fs22'};
  const parts=[String.raw`\rtf1\ansi\uc1{\fonttbl{\f0 Arial;}{\f1 Georgia;}}\margl1080\margr1080\margt1080\margb1080`];
  for(const node of paper.children){
    const text=node.textContent.replace(/[^\x20-\x7e]|[\\{}]/g,c=>{
      if(c==='\n') return '\\line ';
      const n=c.charCodeAt(0);
      return '\\u'+(n>32767?n-65536:n)+'?';
    });
    parts.push('{\\pard\\sa65\\f'+Number(classic)+formats[node.tagName]+' '+text+'\\par}');
  }
  return new File(['{',...parts,'}'],'Resume.rtf',{type:'application/rtf'});
}
addJob(); render();
byId('editor').oninput=render;
byId('style').onchange=render;
byId('add').onclick=()=>addJob().querySelector('input').focus();
byId('clear').onclick=()=>{
  if(!confirm('Clear all résumé details from this page?')) return;
  for(const item of document.querySelectorAll('input,textarea')) item.value='';
  jobs.replaceChildren(); addJob(); render();
};
byId('print').onclick=()=>{if(ready()) window.print()};
byId('save').onclick=()=>{
  if(!ready()) return;
  const a=document.createElement('a');
  a.href=URL.createObjectURL(editable()); a.download='Resume.rtf'; a.click();
  setTimeout(()=>URL.revokeObjectURL(a.href),60000);
};
if(navigator.canShare?.({files:[editable()]})){
  byId('share').hidden=false;
  byId('share').onclick=async()=>{
    if(!ready()) return;
    try{await navigator.share({files:[editable()],title:'Résumé'});}
    catch(e){if(e.name!=='AbortError') byId('feedback').textContent='Download the RTF and attach it in your mail app.';}
  };
} else byId('share').parentElement.after('To email yourself a copy, download the file and attach it in your mail app.');

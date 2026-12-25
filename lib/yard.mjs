import { foot } from './academy-shell.mjs';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
const pages = {
  resources: ['Jamaica Resource Centre', readFileSync(join(process.cwd(),'app/resources/body.html'),'utf8')],
  resume: ['Free résumé builder', readFileSync(join(process.cwd(),'app/resume/body.html'),'utf8')]
};
export function page(name) {
  const [title,body] = pages[name];
  return new Response(`<!doctype html><html lang="en-JM"><head><meta charset="utf-8">
  <meta name="viewport" content="width=device-width,initial-scale=1"><title>${title} | MyrieHQ</title>
  <style>${readFileSync(join(process.cwd(),'app/academy/shell.css'),'utf8')}</style>
  <link rel="stylesheet" href="/yard/site.css?v=2"><script defer src="/yard/${name}.js?v=2"></script></head><body>
  <header class="brand"><nav><a class="logo" href="/academy"><svg width="30" height="26" viewBox="0 0 44 38" aria-hidden="true"><path fill="#ffca45" d="M0 35 10 3h6l6 14 7-14h6l9 32h-9l-5-18-8 17-9-17-5 18z"/></svg>MyrieHQ</a><a class="navLink" href="${name==='resume'?'/resources':'/resume'}">${name==='resume'?'Jamaica resources':'Free résumé builder'} <span>↗</span></a></nav></header><main>${body}</main><footer class="hq-foot">${foot}</footer></body></html>`,
  {headers:{'Content-Type':'text/html; charset=utf-8','Referrer-Policy':'no-referrer',
  'Content-Security-Policy':"default-src 'self'; style-src 'self' 'unsafe-inline'; form-action 'none'; object-src 'none'; base-uri 'none'; frame-ancestors 'none'"}});
}

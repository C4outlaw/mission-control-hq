// Static markup shared by the self-contained course reader and the Next pages.
// Only fixed destinations and labels belong here.
const sections = [
  ['Courses', '/academy#courses'],
  ['Prompt packs', '/prompts'],
  ['Free tools', '/academy#resources'],
  ['About Myrie', '/academy#about'],
  ['Jamaica', '/resources'],
  ['Merch', '/store'],
];
const mark = '<svg width="34" height="30" viewBox="0 0 44 38" aria-hidden="true"><path fill="currentColor" d="M0 35 10 3h6l6 14 7-14h6l9 32h-9l-5-18-8 17-9-17-5 18z"/></svg>';
const book = '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true"><path d="M2 4q5-2 10 1 5-3 10-1v16q-5-2-10 0-5-2-10 0ZM12 5v15"/></svg>';
export function masthead(path) {
  const reader = path === '/academy';
  return `<div class="hq-inner"><a class="hq-logo" href="${reader ? '#home' : '/academy'}">${mark}<b>Myrie</b> AI Academy</a>
  <nav aria-label="Primary">${sections.map(([label,href]) =>
    `<a href="${reader ? href.replace('/academy#','#') : href}"${path === href ? ' aria-current="page"' : ''}>${label}</a>`
  ).join('')}</nav>
  <a class="hq-learn" href="${reader ? '' : '/academy'}#learning">${book}My learning</a></div>`;
}
export const foot = `<div class="hq-inner">
<div><a class="hq-logo" href="/academy">${mark}<b>Myrie</b> AI Academy</a><p>From The Lost Jamaican · MyrieHQ</p><a href="mailto:myriework@gmail.com">myriework@gmail.com</a></div>
<div><b>Learn</b><a href="/academy#courses">Courses</a><a href="/academy#resources">Free tools</a><a href="/academy#learning">My learning</a><a href="/academy#about">About Myrie</a></div>
<div><b>Explore</b><a href="/prompts">Prompt packs</a><a href="/store">Merch</a><a href="/studio">Studio services</a><a href="/projects">Portfolio</a><a href="/agency">Business services</a></div>
<div><b>Support</b><a href="/resources">Jamaica resources</a><a href="/resume">Free résumé builder</a><a href="/academy#faq">Help & FAQ</a><a href="/store/orders">Track an order</a><a href="/returns">Returns</a><a href="/privacy">Privacy</a><a href="/terms">Terms</a></div>
</div>`;

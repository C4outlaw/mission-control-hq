import { pageMeta } from '../../lib/seo';
import StudioShell from '../../components/layout/StudioShell';

export const metadata = pageMeta({
  title: 'The Lost Jamaican Studio | Films, Websites & Rates',
  description:
    'Cinematic stories, social shorts, AI music videos and website services from Myrie. Watch the work and download the client flyer.',
  path: '/studio',
});
const rates = [ ['Social Short', '$150', 'Up to 90 seconds'], ['True Story Short', '$250', 'Up to 90 seconds'], ['Cinematic Short', '$300', 'Up to 3 minutes'], ['AI Music Video', '$150', 'Up to 90 seconds'], ['Website Review', 'From $150', 'Know what to improve'], ['Website Fix', 'From $499', 'Turn the review into action'] ];
export default function StudioPage() { return <StudioShell path="/studio">
  <section className="studio-hero"><div><p className="studio-eyebrow">THE LOST JAMAICAN / CREATIVE STUDIO</p><h1>Your story.<br /><em>Made cinematic.</em></h1><p className="studio-intro">Hire Myrie to tell a true story, direct a music video or build a website. Compare project lengths and starting prices below.</p><div className="studio-actions"><a className="studio-primary" href="#rates">See rates ↓</a><a className="studio-secondary" href="/projects">View portfolio →</a></div><p className="studio-note">Daytona Beach, Florida</p></div><figure className="work-photo"><img src="/store/hero-poster.webp" alt="Myrie presenting in front of the studio video wall" /><figcaption>The Lost Jamaican · Creative studio</figcaption></figure></section>
  <section id="rates" className="studio-section"><p className="studio-eyebrow">PROJECT PRICING</p><h2>Services and rates</h2><div className="studio-rates">{rates.map(([name,price,detail],i) => <article key={name}><span className="studio-eyebrow">0{i+1}</span><h3>{name}</h3><strong>{price}</strong><p>{detail}</p><a href={`mailto:myriework@gmail.com?subject=${encodeURIComponent(name+' inquiry')}`}>Discuss this project ↗</a></article>)}</div><p className="studio-note">Confirm the scope, delivery date and payment method with Myrie before work begins.</p></section>
  <section id="flyer" className="studio-flyer studio-section"><div><p className="studio-eyebrow">DOWNLOAD</p><h2>Studio flyer</h2><p>All six services and the starting rates in one downloadable PDF.</p><div className="studio-actions"><a className="studio-primary" href="/downloads/The-Lost-Jamaican-Client-Flyer.pdf" download>Save PDF ↓</a><a className="studio-secondary" href="/flyer" target="_blank" rel="noopener noreferrer">Open PDF ↗</a></div></div><div id="showreel" className="studio-documentary"><h3>How Joshua Took Jamaica</h3><p>Watch the three-part documentary on Instagram.</p><div>{[['Part 1','p/De4xrt9ESja'],['Part 2','reel/De5Ra74kSxd'],['Part 3','reel/De6cwy-H98V']].map(([title,path]) => <a key={path} href={`https://www.instagram.com/${path}/`} target="_blank" rel="noopener noreferrer">{title} ↗</a>)}</div></div></section>
  <section className="studio-contact"><h2>Have a story in mind?</h2><a className="studio-primary" href="mailto:myriework@gmail.com?subject=The%20Lost%20Jamaican%20project">Talk to Myrie ↗</a></section>
</StudioShell>; }

import { pageMeta } from '../../lib/seo';
import StudioShell from '../../components/layout/StudioShell';
import HomeContact from '../../components/sections/HomeContact';

export const metadata = pageMeta({
  title: 'Local Business Marketing Services',
  description: 'Website reviews, short videos and local marketing for businesses in Daytona Beach and Orlando.',
  path: '/agency',
});

const localBusinessSchema = {
  '@context': 'https://schema.org',
  '@type': 'ProfessionalService',
  name: 'Myrie HQ',
  url: 'https://www.myriehq.com/agency',
  areaServed: ['Daytona Beach, FL', 'Orlando, FL'],
  serviceType: ['Restaurant Web Design', 'Bar Marketing', 'Local SEO', 'Brand Creative', 'Marketing Automation'],
  telephone: '+1-386-795-8727',
  email: 'myriework@gmail.com',
};

const services = [
  ['Website review', 'Find out where a visitor gets stuck on the way to a call, booking or order.', '/studio#rates', 'View rates'],
  ['Social video', 'Show how a product works or take viewers behind the scenes of your business.', '/studio#showreel', 'See the films'],
  ['Local search', 'Help nearby customers find your location, hours and services.', '/local-seo-orlando', 'Explore local SEO'],
];

export default function AgencyPage() {
  return <StudioShell path="/agency">
    <section className="studio-hero">
      <div>
        <p className="studio-eyebrow">DAYTONA BEACH & ORLANDO</p>
        <h1>Show people<br /><em>what you do.</em></h1>
        <p className="studio-intro">Give customers a clear look at your work and an easy way to book, buy or get in touch. Myrie works with local businesses on websites, product videos and marketing.</p>
        <div className="studio-actions">
          <a href="#contact" className="studio-primary">Discuss a project ↓</a>
          <a href="/projects" className="studio-secondary">View portfolio →</a>
        </div>
      </div>
      <figure className="work-photo">
        <img src="/store/shoot/876-tee/detail-grid.webp" alt="Gold 876 lettering on a black Lost Jamaican shirt" />
        <figcaption>Product photography · The Lost Jamaican</figcaption>
      </figure>
    </section>
    <section className="studio-section" id="services">
      <h2>What does your business need?</h2>
      <div className="studio-rates">
        {services.map(([name,description,url,action]) => <article key={name}>
          <h3>{name}</h3><p>{description}</p><a href={url}>{action} →</a>
        </article>)}
      </div>
      <div className="work-links">
        <a href="/daytona-beach-marketing-agency">Daytona Beach marketing</a>
        <a href="/orlando-marketing-agency">Orlando marketing</a>
        <a href="/restaurant-web-design-daytona">Restaurant websites</a>
        <a href="/magic-menu">Menu Magic</a>
      </div>
    </section>
    <div id="bundle" className="work-bundle">
      <h2>Restaurant marketing</h2>
      <p className="studio-intro">Need several pieces together? Ask about a package covering dish photography, menu design, a mobile website, local search and daily social posts.</p>
      <a href="#contact" className="studio-secondary">Ask about a package ↓</a>
    </div>
    <HomeContact agency />
    <script type="application/ld+json" dangerouslySetInnerHTML={{__html: JSON.stringify(localBusinessSchema)}} />
  </StudioShell>;
}

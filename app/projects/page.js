import { pageMeta } from '../../lib/seo';
import StudioShell from '../../components/layout/StudioShell';
import Showreel from '../studio/Showreel';

export const metadata = pageMeta({
  title: 'Portfolio | The Lost Jamaican',
  description: 'Explore Myrie’s Jamaican storytelling, product photography and creator education projects.',
  path: '/projects',
});

export default function ProjectsPage() {
  return <StudioShell path="/projects">
    <section className="studio-hero">
      <div>
        <p className="studio-eyebrow">THE LOST JAMAICAN · PORTFOLIO</p>
        <h1>Stories from<br /><em>Jamaica.</em></h1>
        <p className="studio-intro">Watch how Myrie tells a story through a face, a place or a familiar object. Then try the same approach with a photo of your own.</p>
        <div className="studio-actions">
          <a className="studio-primary" href="#films">Explore the films ↓</a>
          <a className="studio-secondary" href="/academy#course-0">Try the free course →</a>
        </div>
      </div>
      <figure className="work-photo">
        <img src="/store/shoot/founder-myrie.webp" alt="Myrie seated in The Lost Jamaican studio" />
        <figcaption>Myrie O’Neil · The Lost Jamaican</figcaption>
      </figure>
    </section>
    <section id="films" className="studio-section">
      <p className="studio-eyebrow">FILM & CULTURE</p>
      <h2>Selected shorts</h2>
      <p className="studio-intro">Choose a film to load its TikTok player or open the original post.</p>
      <Showreel />
    </section>
    <section className="studio-section work-case">
      <div className="work-pair">
        <img src="/store/shoot/876-tee/detail-grid.webp" loading="lazy" alt="Close view of the gold 876 print" />
        <img src="/store/shoot/876-tee/model-grid.webp" loading="lazy" alt="Full view of the 876 shirt on a model" />
      </div>
      <div>
        <p className="studio-eyebrow">PRODUCT STORY · 876</p>
        <h2>From detail to reveal</h2>
        <p className="studio-intro">First, the gold lettering catches the light. Pull back and the viewer sees how the shirt fits. In the Academy, you’ll add a third shot that shows the product in use.</p>
        <div className="studio-actions"><a className="studio-primary" href="/academy#resources">Plan three shots →</a><a className="studio-secondary" href="/store#products">Shop the collection</a></div>
      </div>
    </section>
    <section className="studio-contact"><h2>Have a project in mind?</h2><a className="studio-primary" href="/agency#contact">Talk to Myrie →</a></section>
  </StudioShell>;
}

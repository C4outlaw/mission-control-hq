import { pageMeta, serviceSchema } from '../../lib/seo';
import SEOLanding from '../../components/sections/SEOLanding';

export const metadata = pageMeta({
  title: 'Orlando Marketing Agency',
  description:
    'Myrie HQ provides Orlando marketing services including premium web design, local SEO, and growth strategy for local businesses.',
  path: '/orlando-marketing-agency',
});

const schema = serviceSchema({
  name: 'Marketing for Orlando businesses',
  serviceType: 'Marketing agency',
  areaServed: ['Orlando'],
  path: '/orlando-marketing-agency',
  description: 'Myrie HQ provides Orlando marketing services including premium web design, local SEO, and growth strategy for local businesses.',
});

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <SEOLanding ns="seo_orlando_mkt" />
    </>
  );
}

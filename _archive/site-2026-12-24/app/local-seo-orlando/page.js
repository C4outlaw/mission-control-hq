import { pageMeta, serviceSchema } from '../../lib/seo';
import SEOLanding from '../../components/sections/SEOLanding';

export const metadata = pageMeta({
  title: 'Local SEO Orlando',
  description:
    'Local SEO services in Orlando by Myrie HQ. Improve Google visibility with optimized service pages, GBP strategy, and conversion-focused content.',
  path: '/local-seo-orlando',
});

const schema = serviceSchema({
  name: 'Local SEO in Orlando',
  serviceType: 'Local search engine optimization',
  areaServed: ['Orlando'],
  path: '/local-seo-orlando',
  description: 'Local SEO services in Orlando by Myrie HQ. Improve Google visibility with optimized service pages, GBP strategy, and conversion-focused content.',
});

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <SEOLanding ns="seo_orlando_seo" />
    </>
  );
}

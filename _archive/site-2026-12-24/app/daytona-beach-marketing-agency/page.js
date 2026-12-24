import { pageMeta, serviceSchema } from '../../lib/seo';
import SEOLanding from '../../components/sections/SEOLanding';

export const metadata = pageMeta({
  title: 'Daytona Beach Marketing Agency',
  description:
    'Myrie HQ helps Daytona Beach businesses grow with premium websites, local SEO, and marketing systems that convert traffic into customers.',
  path: '/daytona-beach-marketing-agency',
});

const schema = serviceSchema({
  name: 'Marketing for Daytona Beach businesses',
  serviceType: 'Marketing agency',
  areaServed: ['Daytona Beach', 'Ormond Beach'],
  path: '/daytona-beach-marketing-agency',
  description: 'Myrie HQ helps Daytona Beach businesses grow with premium websites, local SEO, and marketing systems that convert traffic into customers.',
});

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <SEOLanding ns="seo_daytona" />
    </>
  );
}

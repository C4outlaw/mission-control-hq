import { pageMeta, serviceSchema } from '../../lib/seo';
import SEOLanding from '../../components/sections/SEOLanding';

export const metadata = pageMeta({
  title: 'Restaurant Web Design Daytona Beach',
  description:
    'Restaurant and coffee shop website design in Daytona Beach. Myrie HQ builds fast, premium websites that drive calls, bookings, and walk-ins.',
  path: '/restaurant-web-design-daytona',
});

const schema = serviceSchema({
  name: 'Restaurant website design in Daytona Beach',
  serviceType: 'Restaurant web design',
  areaServed: ['Daytona Beach', 'Ormond Beach'],
  path: '/restaurant-web-design-daytona',
  description: 'Restaurant and coffee shop website design in Daytona Beach. Myrie HQ builds fast, premium websites that drive calls, bookings, and walk-ins.',
});

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <SEOLanding ns="seo_restaurant" />
    </>
  );
}

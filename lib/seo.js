// Per-page metadata. Next.js replaces (does not merge) the root layout's
// openGraph/twitter objects, so a page that sets only title + description
// inherits the root's Lost Jamaican documentary card and the homepage og:url.
// Every public page builds its metadata here so shares and search snippets
// describe the page that was actually shared.
export const SITE = 'https://www.myriehq.com';
const DEFAULT_IMAGE = { url: '/og-image.jpg', width: 1200, height: 630, alt: 'Myrie HQ' };

export function pageMeta({ title, description, path, image, robots }) {
  const url = `${SITE}${path}`;
  const images = [image || DEFAULT_IMAGE];
  const shareTitle = `${title} | Myrie HQ`;
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: { type: 'website', url, title: shareTitle, description, siteName: 'Myrie HQ', images },
    twitter: { card: 'summary_large_image', title: shareTitle, description, images: images.map((i) => i.url) },
    ...(robots ? { robots } : {}),
  };
}

// Service schema for the local landing pages: tells Google which service,
// where, and who provides it, linked to the site-wide Organization node.
export function serviceSchema({ name, serviceType, areaServed, path, description }) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name,
    serviceType,
    description,
    url: `${SITE}${path}`,
    areaServed: areaServed.map((city) => ({ '@type': 'City', name: city })),
    provider: {
      '@type': 'ProfessionalService',
      '@id': `${SITE}/#organization`,
      name: 'Myrie HQ',
      url: `${SITE}/`,
      telephone: '+1-386-795-8727',
      email: 'myriework@gmail.com',
      address: { '@type': 'PostalAddress', addressLocality: 'Daytona Beach', addressRegion: 'FL', addressCountry: 'US' },
    },
  };
}

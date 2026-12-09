export default function sitemap() {
  const base = 'https://www.myriehq.com';
  const now = new Date();

  return [
    { url: `${base}/studio`, lastModified: now, changeFrequency: 'weekly', priority: 0.9 },
    // '/' 307s to /store, so it is not listed; a redirecting URL in a sitemap is a crawl error.
    {
      url: `${base}/about`,
      lastModified: now,
      changeFrequency: 'monthly',
      priority: 0.7,
    },
    {
      url: `${base}/magic-menu`,
      lastModified: now,
      changeFrequency: 'weekly',
      priority: 0.8,
    },
    {
      url: `${base}/daytona-beach-marketing-agency`,
      lastModified: now,
      changeFrequency: 'weekly',
      priority: 0.9,
    },
    {
      url: `${base}/orlando-marketing-agency`,
      lastModified: now,
      changeFrequency: 'weekly',
      priority: 0.9,
    },
    {
      url: `${base}/restaurant-web-design-daytona`,
      lastModified: now,
      changeFrequency: 'weekly',
      priority: 0.85,
    },
    {
      url: `${base}/local-seo-orlando`,
      lastModified: now,
      changeFrequency: 'weekly',
      priority: 0.85,
    },
    {
      url: `${base}/store`,
      lastModified: now,
      changeFrequency: 'weekly',
      priority: 0.9,
    },
    {
      url: `${base}/prompts`,
      lastModified: now,
      changeFrequency: 'weekly',
      priority: 0.9,
    },
    {
      url: `${base}/projects`,
      lastModified: now,
      changeFrequency: 'weekly',
      priority: 0.7,
    },
    { url: `${base}/projects/beach-bucket-website`, lastModified: now, changeFrequency: 'monthly', priority: 0.6 },
    { url: `${base}/projects/beach-bucket-design`, lastModified: now, changeFrequency: 'monthly', priority: 0.6 },
    // Yard Knowledge daily quiz (static page rewritten from /quiz).
    { url: `${base}/quiz`, lastModified: now, changeFrequency: 'daily', priority: 0.6 },
    {
      url: `${base}/agency`,
      lastModified: now,
      changeFrequency: 'weekly',
      priority: 0.7,
    },

      // Policy pages. Meta's shop review checks for a reachable return policy,
    // and the store forms must not collect emails with no privacy policy behind it.
    {
      url: `${base}/privacy`,
      lastModified: now,
      changeFrequency: 'yearly',
      priority: 0.3,
    },
    {
      url: `${base}/terms`,
      lastModified: now,
      changeFrequency: 'yearly',
      priority: 0.3,
    },
    {
      url: `${base}/returns`,
      lastModified: now,
      changeFrequency: 'yearly',
      priority: 0.4,
    },
];
}

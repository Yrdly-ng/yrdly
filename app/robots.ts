import type { MetadataRoute } from 'next';

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: '*',
      allow: '/',
      disallow: ['/api/', '/auth/', '/scanner/', '/studio/', '/_next/'],
    },
    sitemap: 'https://yrdly.ng/sitemap.xml',
  };
}

import type { MetadataRoute } from 'next';

export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: '*', allow: '/', disallow: '/cari' },
    sitemap: 'https://simpulseni.example/sitemap.xml',
  };
}

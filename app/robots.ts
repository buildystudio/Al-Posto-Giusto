import type { MetadataRoute } from 'next';
import { RESTAURANT_INFO } from '@/lib/menu-data';

export default function robots(): MetadataRoute.Robots {
  const baseUrl = RESTAURANT_INFO.siteUrl.replace(/\/$/, '');
  return {
    rules: [
      {
        userAgent: '*',
        allow: '/',
      },
      {
        userAgent: ['GPTBot', 'Claude-Web', 'PerplexityBot', 'Google-Extended'],
        allow: '/',
      },
    ],
    sitemap: `${baseUrl}/sitemap.xml`,
  };
}

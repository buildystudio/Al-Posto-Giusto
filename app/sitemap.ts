import type { MetadataRoute } from 'next';
import { RESTAURANT_INFO } from '@/lib/menu-data';

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = RESTAURANT_INFO.siteUrl.replace(/\/$/, '');
  return [
    {
      url: baseUrl,
      lastModified: new Date('2026-11-28T10:00:00Z'),
    },
  ];
}

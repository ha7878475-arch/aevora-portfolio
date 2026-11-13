import type { MetadataRoute } from 'next';
import { env } from '@/lib/env';
import { site } from '@/data/site';

export default function robots(): MetadataRoute.Robots {
  const siteUrl = env.NEXT_PUBLIC_SITE_URL ?? site.url;
  return {
    rules: {
      userAgent: '*',
      allow: '/',
      disallow: ['/api/']
    },
    sitemap: `${siteUrl}/sitemap.xml`
  };
}

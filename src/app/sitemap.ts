import type { MetadataRoute } from 'next';
import { env } from '@/lib/env';
import { site } from '@/data/site';

export default function sitemap(): MetadataRoute.Sitemap {
  return [{ url: env.NEXT_PUBLIC_SITE_URL ?? site.url, lastModified: new Date() }];
}

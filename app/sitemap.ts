import { MetadataRoute } from 'next';
import { SITE_URL } from '@/lib/dhbvn-config';
import { ALL_DISTRICT_SLUGS } from '@/lib/district-slug';
import { WAVE1_SECTORS } from '@/lib/sectors';

export const revalidate = 3600;

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const dailyMod = new Date(now.toISOString().slice(0, 10) + 'T00:00:00Z');
  const staticMod = new Date('2026-12-01T00:00:00Z');
  const baseUrl = SITE_URL.replace(/\/+$/, '');

  const districtPages: MetadataRoute.Sitemap = ALL_DISTRICT_SLUGS.map((slug) => ({
    url: `${baseUrl}/${slug}`,
    lastModified: now,
    changeFrequency: 'hourly' as const,
    priority: slug === 'faridabad' || slug === 'gurugram' ? 0.9 : 0.8,
  }));

  const sectorPages: MetadataRoute.Sitemap = WAVE1_SECTORS.map((s) => ({
    url: `${baseUrl}/${s.districtSlug}/${s.slug}`,
    lastModified: dailyMod,
    changeFrequency: 'daily' as const,
    priority: 0.75,
  }));

  const historyPages: MetadataRoute.Sitemap = [
    {
      url: `${baseUrl}/history`,
      lastModified: dailyMod,
      changeFrequency: 'daily' as const,
      priority: 0.7,
    },
    ...ALL_DISTRICT_SLUGS.map((slug) => ({
      url: `${baseUrl}/${slug}/history`,
      lastModified: dailyMod,
      changeFrequency: 'daily' as const,
      priority: 0.6,
    })),
  ];

  return [
    {
      url: `${baseUrl}/`,
      lastModified: now,
      changeFrequency: 'hourly' as const,
      priority: 1.0,
    },
    {
      url: `${baseUrl}/dhbvn-complaint`,
      lastModified: staticMod,
      changeFrequency: 'weekly' as const,
      priority: 0.9,
    },
    ...districtPages,
    ...sectorPages,
    ...historyPages,
  ];
}

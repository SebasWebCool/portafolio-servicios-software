import { MetadataRoute } from 'next';
import { siteConfig } from '@/data/site';
import { locales } from '@/lib/i18n';

const sections = [
  '',
  '#services',
  '#packages',
  '#process',
  '#portfolio',
  '#about',
  '#testimonials',
  '#faq',
  '#contact',
];

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = siteConfig.url;

  const urls = locales.flatMap((locale) =>
    sections.map((section) => ({
      url: `${baseUrl}/${locale}${section}`,
      lastModified: new Date(),
      changeFrequency: 'weekly' as const,
      priority: section === '' ? 1 : 0.8,
      alternates: {
        languages: locales.reduce(
          (acc, loc) => {
            acc[loc] = `${baseUrl}/${loc}${section}`;
            return acc;
          },
          {} as Record<string, string>
        ),
      },
    }))
  );

  return urls;
}
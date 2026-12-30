import type { MetadataRoute } from 'next';
import { GUIDES_DATA } from '@/lib/guides-data';
import { PLATFORMS_DATA } from '@/lib/platforms-data';
export const dynamic = 'force-static';
export default function sitemap(): MetadataRoute.Sitemap {
  const base = 'https://disputiq.in';
  const routes = ['', '/tools', '/tools/grievance-directory', '/tools/refund-letter', '/tools/scam-checker', '/tools/my-checklist', '/playbooks', '/platforms', '/guides', '/how-it-works', '/about', '/pricing', '/contact', '/disclaimer', '/privacy', '/terms'];
  return [
    ...routes.map(r => ({ url: base + r, changeFrequency: 'weekly' as const, priority: r === '' ? 1 : 0.8 })),
    ...PLATFORMS_DATA.map(p => ({ url: `${base}/platforms/${p.slug}`, changeFrequency: 'weekly' as const, priority: 0.9 })),
    ...GUIDES_DATA.map(g => ({ url: `${base}/guides/${g.slug}`, changeFrequency: 'monthly' as const, priority: 0.6 })),
  ];
}

import type { Metadata } from 'next';
import { GUIDES_DATA } from '@/lib/guides-data';
import GuideView from './GuideView';
export function generateStaticParams() { return GUIDES_DATA.map(g => ({ slug: g.slug })); }
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const g = GUIDES_DATA.find(x => x.slug === slug);
  return g ? { title: `${g.title} | Disputiq`, description: g.summary } : { title: 'Guide | Disputiq' };
}
export default function Page() { return <GuideView />; }

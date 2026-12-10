import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { ResearchArticle } from '@/components/workspace/organisms/ResearchArticle/ResearchArticle';
import { shortTitle } from '@/lib/research-view';
import { getResearch, getResearchList } from '@/lib/store/research';

type Params = { slug: string };

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const e = await getResearch((await params).slug);
  return { title: e ? `${shortTitle(e)} · Research` : 'Research', description: e?.subtitle };
}

/** /research/{slug} — 1 mục kho (project/research/<slug>.json): Phân tích · Ảnh tham chiếu · Nguồn */
export default async function ResearchEntryPage({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const [entry, list] = await Promise.all([getResearch(slug), getResearchList()]);
  if (!entry) notFound();
  return <ResearchArticle key={slug} entry={entry} titles={Object.fromEntries(list.map((e) => [e.slug, e.title]))} />;
}

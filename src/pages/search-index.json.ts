// Lokale zoekindex, gegenereerd bij de build en offline beschikbaar via de service worker.
import type { APIRoute } from 'astro';
import { getChapters, chapterUrl, url } from '../data/chapters';
import { glossary } from '../data/glossary';

const clean = (body: string) =>
  body
    .replace(/^import .*$/gm, '')
    .replace(/```[^\n]*\n/g, '\n')
    .replace(/```/g, '')
    .replace(/<\/?[A-Za-z][^>]*>/g, ' ')
    .replace(/\{[^{}\n]*\}/g, ' ')
    .replace(/[#*_>|`]/g, ' ')
    .replace(/\[([^\]]+)\]\([^)]+\)/g, '$1')
    .replace(/\s+/g, ' ')
    .trim();

export const GET: APIRoute = async () => {
  const chapters = await getChapters();
  const docs = [
    ...chapters.map((c) => ({
      t: `${c.data.id} ${c.data.titel}`,
      u: chapterUrl(c.data.id),
      k: 'Hoofdstuk',
      x: [c.data.leerdoelen.join(' '), c.data.tags.join(' '), clean(c.body ?? ''), c.data.quiz.map((q) => q.vraag).join(' ')].join(' '),
    })),
    ...glossary.map((g) => ({
      t: g.term,
      u: url(`woordenlijst/#${g.id}`),
      k: 'Woordenlijst',
      x: `${g.functioneel} ${g.technisch} ${g.uitleg}`,
    })),
  ];
  return new Response(JSON.stringify(docs), { headers: { 'Content-Type': 'application/json' } });
};

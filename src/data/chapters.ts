import { getCollection, type CollectionEntry } from 'astro:content';

export type Chapter = CollectionEntry<'chapters'>;

const sortKey = (id: string) => id.split('.').map(Number);

/** Alle hoofdstukken, gesorteerd op module en nummer. */
export async function getChapters(): Promise<Chapter[]> {
  const all = await getCollection('chapters');
  return all.sort((a, b) => {
    const [am, ac] = sortKey(a.data.id);
    const [bm, bc] = sortKey(b.data.id);
    return am - bm || ac - bc;
  });
}

const BASE = import.meta.env.BASE_URL.endsWith('/') ? import.meta.env.BASE_URL : import.meta.env.BASE_URL + '/';

export const slugOf = (id: string) => id.replace('.', '-');
export const url = (path = '') => `${BASE}${path}`;
export const chapterUrl = (id: string) => url(`hoofdstuk/${slugOf(id)}/`);

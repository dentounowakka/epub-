import { BookInfo, TocItem } from '../types/book';

export const isEpubFile = (file: File) => file.name.toLowerCase().endsWith('.epub');
export const createBookId = (file: File) => `${file.name}-${file.size}-${file.lastModified}`;

export const createBookInfo = (file: File, metadata?: { title?: string; creator?: string }): BookInfo => ({
  id: createBookId(file),
  title: metadata?.title || file.name.replace(/\.epub$/i, ''),
  author: metadata?.creator,
  fileName: file.name,
  addedAt: new Date().toISOString(),
  lastOpenedAt: new Date().toISOString(),
  progress: 0,
});

export const normalizeToc = (items: any[] = []): TocItem[] =>
  items.map((item, index) => ({
    id: `${item.href || item.label || 'toc'}-${index}`,
    label: item.label || '無題の章',
    href: item.href,
    subitems: item.subitems ? normalizeToc(item.subitems) : [],
  }));

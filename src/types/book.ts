export type BookInfo = {
  id: string;
  title: string;
  author?: string;
  fileName: string;
  addedAt: string;
  lastOpenedAt?: string;
  lastLocation?: string;
  progress?: number;
};

export type Bookmark = {
  id: string;
  bookId: string;
  location: string;
  chapterTitle?: string;
  createdAt: string;
  note?: string;
};

export type TocItem = {
  id: string;
  label: string;
  href: string;
  subitems?: TocItem[];
};

import { BookInfo, Bookmark } from '../types/book';
import { DEFAULT_READER_SETTINGS, ReaderSettings } from '../types/reader';

const BOOKS_KEY = 'tategaki-books';
const SETTINGS_KEY = 'tategaki-reader-settings';
const BOOKMARKS_KEY = 'tategaki-bookmarks';

const readJson = <T,>(key: string, fallback: T): T => {
  try {
    const value = localStorage.getItem(key);
    return value ? (JSON.parse(value) as T) : fallback;
  } catch {
    return fallback;
  }
};

const writeJson = (key: string, value: unknown) => localStorage.setItem(key, JSON.stringify(value));

export const loadBooks = (): BookInfo[] => readJson<BookInfo[]>(BOOKS_KEY, []);
export const saveBooks = (books: BookInfo[]) => writeJson(BOOKS_KEY, books);
export const upsertBook = (book: BookInfo) => {
  const books = loadBooks();
  saveBooks([book, ...books.filter((item) => item.id !== book.id)]);
};
export const removeBook = (bookId: string) => saveBooks(loadBooks().filter((book) => book.id !== bookId));
export const updateBook = (bookId: string, patch: Partial<BookInfo>) => {
  saveBooks(loadBooks().map((book) => (book.id === bookId ? { ...book, ...patch } : book)));
};

export const loadSettings = (): ReaderSettings => ({
  ...DEFAULT_READER_SETTINGS,
  ...readJson<Partial<ReaderSettings>>(SETTINGS_KEY, {}),
});
export const saveSettings = (settings: ReaderSettings) => writeJson(SETTINGS_KEY, settings);

export const loadBookmarks = (bookId?: string): Bookmark[] => {
  const bookmarks = readJson<Bookmark[]>(BOOKMARKS_KEY, []);
  return bookId ? bookmarks.filter((bookmark) => bookmark.bookId === bookId) : bookmarks;
};
export const addBookmark = (bookmark: Bookmark) => writeJson(BOOKMARKS_KEY, [bookmark, ...loadBookmarks()]);
export const removeBookmark = (bookmarkId: string) => writeJson(BOOKMARKS_KEY, loadBookmarks().filter((item) => item.id !== bookmarkId));

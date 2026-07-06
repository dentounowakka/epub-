import { useEffect, useState } from 'react';
import { BookshelfPage } from './pages/BookshelfPage';
import { ReaderPage } from './pages/ReaderPage';
import { BookInfo } from './types/book';
import { ReaderSettings } from './types/reader';
import { createBookInfo } from './utils/epub';
import { loadBooks, loadSettings, removeBook, upsertBook, saveSettings } from './utils/storage';
import './styles/global.css';
import './styles/reader.css';

type CurrentBook = { info: BookInfo; file: File };

export default function App() {
  const [books, setBooks] = useState<BookInfo[]>(() => loadBooks());
  const [currentBook, setCurrentBook] = useState<CurrentBook | null>(null);
  const [settings, setSettings] = useState<ReaderSettings>(() => loadSettings());
  const [error, setError] = useState('');
  useEffect(() => saveSettings(settings), [settings]);

  const importFile = async (file: File) => {
    try {
      const buffer = await file.arrayBuffer();
      const { default: ePub } = await import('epubjs');
      const epubBook = ePub(buffer);
      await epubBook.ready;
      const metadata = await epubBook.loaded.metadata;
      const info = { ...createBookInfo(file, metadata), lastLocation: loadBooks().find((book) => book.id === createBookInfo(file).id)?.lastLocation };
      upsertBook(info); setBooks(loadBooks()); setCurrentBook({ info, file }); setError(''); epubBook.destroy?.();
    } catch {
      setError('EPUBファイルを読み込めませんでした。DRMなしのEPUBファイルか確認してください。');
    }
  };

  const openBook = (book: BookInfo) => setError('MVPではEPUBファイル本体を保存しないため、「EPUBを追加」から同じファイルを再選択して開いてください。');
  const deleteBook = (bookId: string) => { removeBook(bookId); setBooks(loadBooks()); };

  if (currentBook) return <ReaderPage bookInfo={currentBook.info} file={currentBook.file} settings={settings} onSettingsChange={setSettings} onBack={() => { setCurrentBook(null); setBooks(loadBooks()); }} onError={setError} error={error} onClearError={() => setError('')} />;
  return <BookshelfPage books={books} error={error} onImport={importFile} onOpen={openBook} onDelete={deleteBook} onError={setError} onClearError={() => setError('')} />;
}

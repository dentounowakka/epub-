type Props = { title?: string; progress: number; onBack: () => void; onPrev: () => void; onNext: () => void; onToc: () => void; onSettings: () => void; onBookmarks: () => void; onBookmark: () => void };
export const ReaderToolbar = ({ title, progress, onBack, onPrev, onNext, onToc, onSettings, onBookmarks, onBookmark }: Props) => (
  <header className="reader-toolbar">
    <button onClick={onBack}>本棚</button><div className="reader-title"><strong>{title || '読書中'}</strong><span>{Math.round(progress)}%</span></div>
    <nav><button onClick={onPrev}>前ページ</button><button onClick={onNext}>次ページ</button><button onClick={onToc}>目次</button><button onClick={onSettings}>設定</button><button onClick={onBookmark}>しおり追加</button><button onClick={onBookmarks}>しおり</button></nav>
  </header>
);

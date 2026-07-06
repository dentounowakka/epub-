import { BookInfo } from '../types/book';
import { BookCard } from '../components/BookCard';
import { FileImportButton } from '../components/FileImportButton';
import { ErrorMessage } from '../components/ErrorMessage';

type Props = { books: BookInfo[]; error?: string; onImport: (file: File) => void; onOpen: (book: BookInfo) => void; onDelete: (bookId: string) => void; onError: (message: string) => void; onClearError: () => void };
export const BookshelfPage = ({ books, error, onImport, onOpen, onDelete, onError, onClearError }: Props) => <main className="bookshelf"><section className="hero"><div><p className="eyebrow">Tategaki EPUB Reader</p><h1>日本語小説を縦書きで読む</h1><p>DRMなしのEPUBをローカルで開き、目次・しおり・表示設定を保存できます。</p></div><FileImportButton onFileSelected={onImport} onError={onError} /></section><ErrorMessage message={error} onDismiss={onClearError} /><section className="book-grid">{books.length === 0 ? <div className="empty-state">EPUBを追加すると本棚に表示されます。MVPではファイル本体は保存しないため、再読時は必要に応じて同じEPUBを再選択してください。</div> : books.map((book) => <BookCard key={book.id} book={book} onOpen={() => onOpen(book)} onDelete={() => onDelete(book.id)} />)}</section></main>;

import { BookInfo } from '../types/book';

type Props = { book: BookInfo; onOpen: () => void; onDelete: () => void };
export const BookCard = ({ book, onOpen, onDelete }: Props) => (
  <article className="book-card">
    <div><h3>{book.title}</h3><p>{book.author || '著者不明'}</p><small>{book.fileName}</small></div>
    <dl><dt>最終読書</dt><dd>{book.lastOpenedAt ? new Date(book.lastOpenedAt).toLocaleString() : '未読'}</dd><dt>進捗</dt><dd>{Math.round(book.progress || 0)}%</dd></dl>
    <div className="card-actions"><button onClick={onOpen}>読む</button><button className="ghost" onClick={onDelete}>削除</button></div>
  </article>
);

import { isEpubFile } from '../utils/epub';

type Props = { onFileSelected: (file: File) => void; onError: (message: string) => void };
export const FileImportButton = ({ onFileSelected, onError }: Props) => (
  <label className="import-button">
    EPUBを追加
    <input type="file" accept=".epub,application/epub+zip" onChange={(event) => {
      const file = event.target.files?.[0];
      event.target.value = '';
      if (!file) return;
      if (!isEpubFile(file)) { onError('EPUBファイルを選択してください。'); return; }
      onFileSelected(file);
    }} />
  </label>
);

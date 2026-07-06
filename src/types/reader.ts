export type ThemeName = 'white' | 'sepia' | 'dark' | 'gray';

export type ReaderSettings = {
  fontSize: number;
  lineHeight: number;
  theme: ThemeName;
  margin: number;
  fontFamily: string;
};

export const DEFAULT_READER_SETTINGS: ReaderSettings = {
  fontSize: 18,
  lineHeight: 1.9,
  theme: 'sepia',
  margin: 32,
  fontFamily: '"Yu Mincho", "Hiragino Mincho ProN", "Noto Serif JP", serif',
};

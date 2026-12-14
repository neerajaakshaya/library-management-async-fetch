export type BookCategory =
  | 'All'
  | 'Programming'
  | 'Design'
  | 'Architecture'
  | 'Data Science'
  | 'Fiction';

export interface CatalogBook {
  id: string;
  title: string;
  author: string;
  category: Exclude<BookCategory, 'All'>;
  available: boolean;
  year: number;
  isbn: string;
  shelf: string;
  cover: string;
  synopsis: string;
}

export interface OpenLibraryDoc {
  key?: string;
  title?: unknown;
  author_name?: unknown;
  first_publish_year?: unknown;
  cover_i?: unknown;
  edition_count?: unknown;
  subject?: unknown;
}

export interface NormalizedApiBook {
  key: string;
  title: string;
  author: string;
  year: string;
  coverUrl: string | null;
  editionCount?: number;
  subjects?: string[];
}

export interface ValidationResult {
  valid: boolean;
  value: string;
  error: string;
}

export interface TestCaseResult {
  id: string;
  name: string;
  input: string;
  expected: string;
  passed: boolean;
}

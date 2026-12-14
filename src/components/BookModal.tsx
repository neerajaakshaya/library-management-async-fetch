import { useEffect } from 'react';
import { CatalogBook, NormalizedApiBook } from '../types/library';
import { BookCoverImage } from './BookCoverImage';

export type ModalBookSelection =
  | { kind: 'catalog'; book: CatalogBook }
  | { kind: 'api'; book: NormalizedApiBook }
  | null;

interface BookModalProps {
  selection: ModalBookSelection;
  onClose: () => void;
  onToggleBorrow: (bookId: string) => void;
}

export function BookModal({
  selection,
  onClose,
  onToggleBorrow,
}: BookModalProps) {
  useEffect(() => {
    if (!selection) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selection, onClose]);

  if (!selection) return null;

  const isCatalog = selection.kind === 'catalog';
  const title = selection.book.title;

  return (
    <div
      id="book-modal"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-book-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      className="fixed inset-0 z-50 bg-light-primary/60 p-4 flex items-center justify-center backdrop-blur-[2px]"
    >
      <div className="bg-light-surface-container-lowest rounded-3xl border border-light-outline-variant shadow-xl max-w-xl w-full overflow-hidden">
        <div className="px-6 py-4 border-b border-light-outline-variant flex items-center justify-between gap-4 bg-light-surface-container-low">
          <h3
            id="modal-book-title"
            className="font-headline text-[20px] leading-[28px] font-semibold text-light-primary truncate"
          >
            {title}
          </h3>
          <button
            id="modal-close-btn"
            type="button"
            onClick={onClose}
            aria-label="Close book details"
            className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-light-surface-container-lowest border border-light-outline-variant text-light-primary hover:bg-light-surface-container-high cursor-pointer shrink-0"
          >
            <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
              close
            </span>
          </button>
        </div>

        <div className="p-6 flex flex-col sm:flex-row gap-6">
          <div className="w-36 h-48 rounded-xl overflow-hidden shrink-0 border border-light-outline-variant bg-light-surface-container-low self-center sm:self-start">
            <BookCoverImage
              src={isCatalog ? selection.book.cover : selection.book.coverUrl}
              alt={`${title} cover`}
              title={title}
              className="w-full h-full object-cover"
            />
          </div>

          {isCatalog ? (
            <div className="flex flex-col gap-2 flex-1">
              <p className="font-body text-[14px] leading-[22px] text-light-on-surface-variant">
                By{' '}
                <strong className="text-light-primary">
                  {selection.book.author}
                </strong>{' '}
                ({selection.book.year})
              </p>
              <p className="font-body text-[14px] leading-[22px] text-light-on-surface">
                {selection.book.synopsis}
              </p>
              <div className="grid grid-cols-2 gap-2 pt-1 text-[12px] leading-[18px] font-body text-light-on-surface-variant">
                <span>
                  ISBN:{' '}
                  <strong className="font-mono text-light-primary">
                    {selection.book.isbn}
                  </strong>
                </span>
                <span>
                  Shelf:{' '}
                  <strong className="font-mono text-light-primary">
                    {selection.book.shelf}
                  </strong>
                </span>
              </div>
              <div className="pt-3 flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => onToggleBorrow(selection.book.id)}
                  className={`px-6 py-2 rounded-lg font-label text-[14px] leading-[20px] font-semibold cursor-pointer transition-colors duration-150 ${
                    selection.book.available
                      ? 'bg-light-secondary text-light-on-secondary hover:bg-teal/90'
                      : 'bg-light-primary text-light-on-primary hover:bg-navy/90'
                  }`}
                >
                  {selection.book.available ? 'Borrow Book' : 'Return Book'}
                </button>
                <span
                  className={`font-label text-[11px] leading-[14px] font-semibold px-2.5 py-1 rounded-full ${
                    selection.book.available
                      ? 'bg-success-container text-on-success-container'
                      : 'bg-warning-container text-on-warning-container'
                  }`}
                >
                  {selection.book.available ? 'Available' : 'Borrowed'}
                </span>
              </div>
            </div>
          ) : (
            <div className="flex flex-col gap-2 flex-1">
              <p className="font-body text-[14px] leading-[22px] text-light-on-surface-variant">
                By{' '}
                <strong className="text-light-primary">
                  {selection.book.author}
                </strong>{' '}
                ({selection.book.year})
              </p>
              {selection.book.editionCount !== undefined && (
                <p className="font-body text-[13px] text-light-on-surface-variant tabular-nums">
                  {selection.book.editionCount} recorded editions in Open Library
                </p>
              )}
              {selection.book.subjects && selection.book.subjects.length > 0 && (
                <p className="font-body text-[13px] text-light-on-surface">
                  Subjects: {selection.book.subjects.join(' · ')}
                </p>
              )}
              <div className="pt-3">
                {selection.book.key.startsWith('/works/') && (
                  <a
                    href={`https://openlibrary.org${selection.book.key}`}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-2 rounded-lg bg-light-secondary text-light-on-secondary hover:bg-teal/90 font-label text-[14px] leading-[20px] font-semibold transition-colors duration-150"
                  >
                    <span>Open on OpenLibrary.org</span>
                    <span
                      className="material-symbols-outlined text-[16px]"
                      aria-hidden="true"
                    >
                      open_in_new
                    </span>
                  </a>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

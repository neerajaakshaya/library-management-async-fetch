import { FormEvent, RefObject, useEffect, useRef, useState } from 'react';
import { NormalizedApiBook } from '../types/library';
import {
  fetchOpenLibraryArchive,
  validateSearchInput,
} from '../utils/libraryHelpers';
import { BookCoverImage } from './BookCoverImage';

interface DiscoverSectionProps {
  searchInputRef: RefObject<HTMLInputElement | null>;
  onSelectApiBook: (book: NormalizedApiBook) => void;
}

export function DiscoverSection({
  searchInputRef,
  onSelectApiBook,
}: DiscoverSectionProps) {
  const [inputValue, setInputValue] = useState('programming');
  const [activeQuery, setActiveQuery] = useState('programming');
  const [validationMsg, setValidationMsg] = useState(
    'Trims whitespace automatically; max 100 characters; rejects empty or invalid script-like inputs.'
  );
  const [validationStatus, setValidationStatus] = useState<
    'neutral' | 'error' | 'success'
  >('neutral');

  const [results, setResults] = useState<NormalizedApiBook[]>([]);
  const [visibleCount, setVisibleCount] = useState(8);
  const [totalFound, setTotalFound] = useState(0);
  const [isLoading, setIsLoading] = useState(false);
  const [errorDetail, setErrorDetail] = useState<string | null>(null);
  const [hasSearched, setHasSearched] = useState(false);

  const abortControllerRef = useRef<AbortController | null>(null);

  const runSearch = async (query: string) => {
    if (abortControllerRef.current) {
      abortControllerRef.current.abort();
    }
    const controller = new AbortController();
    abortControllerRef.current = controller;

    setIsLoading(true);
    setErrorDetail(null);
    setHasSearched(true);

    const timeoutId = window.setTimeout(() => controller.abort(), 8000);

    try {
      const { books, totalFound: found } = await fetchOpenLibraryArchive(
        query,
        controller.signal
      );
      window.clearTimeout(timeoutId);
      setResults(books);
      setTotalFound(found);
      setVisibleCount(8);
    } catch (err) {
      window.clearTimeout(timeoutId);
      if (abortControllerRef.current !== controller) {
        return;
      }
      const msg =
        err instanceof Error && err.name === 'AbortError'
          ? 'Request timed out after 8 seconds. Please retry.'
          : err instanceof Error && err.message
          ? `${err.message}. Please retry your request.`
          : 'Network error while contacting Open Library.';
      setErrorDetail(msg);
      setResults([]);
    } finally {
      if (abortControllerRef.current === controller) {
        setIsLoading(false);
      }
    }
  };

  useEffect(() => {
    void runSearch('programming');
    return () => {
      abortControllerRef.current?.abort();
    };
  }, []);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const check = validateSearchInput(inputValue);
    if (!check.valid) {
      setValidationStatus('error');
      setValidationMsg(check.error);
      return;
    }
    setValidationStatus('success');
    setInputValue(check.value);
    setValidationMsg(`Showing Open Library results for "${check.value}"`);
    setActiveQuery(check.value);
    void runSearch(check.value);
  };

  const visibleSlice = results.slice(0, visibleCount);
  const showEmpty = !isLoading && !errorDetail && hasSearched && results.length === 0;
  const showResults = !isLoading && !errorDetail && results.length > 0;

  return (
    <section id="discover" className="max-w-7xl mx-auto px-4 sm:px-6 py-12">
      <div className="flex flex-col gap-1 mb-6">
        <div className="inline-flex items-center gap-1.5 self-start px-2.5 py-1 rounded-full bg-light-primary-container text-light-on-primary-container mb-1">
          <span
            className="material-symbols-outlined text-[15px]"
            aria-hidden="true"
          >
            cloud_sync
          </span>
          <span className="font-label text-[12px] leading-[16px] font-semibold">
            Live Open Library Search API
          </span>
        </div>

        <h2 className="font-headline text-[28px] leading-[34px] md:text-[36px] md:leading-[44px] font-bold tracking-[-0.25px] text-light-primary">
          Explore the Universe of Books
        </h2>
        <p className="font-body text-[14px] leading-[22px] text-light-on-surface-variant max-w-prose">
          Powered by{' '}
          <code className="font-mono text-[13px] bg-light-surface-container-low px-1.5 py-0.5 rounded">
            https://openlibrary.org/search.json
          </code>{' '}
          using{' '}
          <code className="font-mono text-[13px] bg-light-surface-container-low px-1.5 py-0.5 rounded">
            fetch()
          </code>{' '}
          and{' '}
          <code className="font-mono text-[13px] bg-light-surface-container-low px-1.5 py-0.5 rounded">
            async/await
          </code>
          .
        </p>
      </div>

      <form
        id="api-search-form"
        noValidate
        onSubmit={handleSubmit}
        className="bg-light-surface-container-lowest rounded-2xl border border-light-outline-variant p-4 shadow-sm mb-6"
      >
        <div className="flex flex-col sm:flex-row items-stretch sm:items-start gap-4">
          <div className="flex-1 flex flex-col gap-1">
            <label
              htmlFor="api-search-input"
              className="font-label text-[12px] leading-[16px] font-semibold text-light-primary"
            >
              Search Open Library
            </label>
            <div className="relative flex items-center">
              <span
                className="material-symbols-outlined absolute left-3 text-[20px] text-light-on-surface-variant pointer-events-none"
                aria-hidden="true"
              >
                travel_explore
              </span>
              <input
                ref={searchInputRef}
                id="api-search-input"
                type="search"
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                aria-invalid={validationStatus === 'error'}
                aria-describedby="api-validation-msg"
                placeholder="Search any topic, title, or author (e.g. programming, javascript, architecture)..."
                className="w-full pl-10 pr-4 py-2 rounded-lg bg-light-surface border border-light-outline-variant text-light-on-surface placeholder:text-light-outline focus:outline-none focus:border-light-secondary focus:ring-2 focus:ring-light-secondary/20 text-[14px] leading-[22px] font-body"
              />
            </div>
            <p
              id="api-validation-msg"
              role="alert"
              className={`text-[12px] leading-[18px] font-body ${
                validationStatus === 'error'
                  ? 'text-error'
                  : validationStatus === 'success'
                  ? 'text-light-secondary'
                  : 'text-light-on-surface-variant'
              }`}
            >
              {validationMsg}
            </p>
          </div>

          <div className="sm:pt-5 flex items-center gap-2">
            <button
              id="api-search-submit"
              type="submit"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-2 rounded-lg bg-light-secondary text-light-on-secondary hover:bg-teal/90 transition-colors duration-150 shadow-sm cursor-pointer whitespace-nowrap"
            >
              <span
                className="material-symbols-outlined text-[18px]"
                aria-hidden="true"
              >
                search
              </span>
              <span className="font-label text-[14px] leading-[20px] font-semibold">
                Search Archive
              </span>
            </button>
          </div>
        </div>
      </form>

      {isLoading && (
        <div
          id="api-loading"
          aria-live="polite"
          className="flex flex-col gap-4"
        >
          <div className="flex items-center gap-2 text-light-secondary">
            <span
              className="material-symbols-outlined animate-spin text-[20px]"
              aria-hidden="true"
            >
              progress_activity
            </span>
            <span className="font-label text-[14px] leading-[20px] font-semibold">
              Fetching books from Open Library...
            </span>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {[0, 1, 2, 3].map((slot) => (
              <div
                key={slot}
                className="bg-light-surface-container-lowest rounded-2xl border border-light-outline-variant p-4 animate-pulse flex flex-col gap-2"
              >
                <div className="w-full h-44 rounded-xl bg-light-surface-container-high" />
                <div className="h-5 w-3/4 rounded bg-light-surface-container-high" />
                <div className="h-4 w-1/2 rounded bg-light-surface-container-low" />
              </div>
            ))}
          </div>
        </div>
      )}

      {!isLoading && errorDetail && (
        <div
          id="api-error"
          role="alert"
          className="bg-error-container text-on-error-container rounded-2xl border border-error/20 p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
        >
          <div className="flex items-start gap-4">
            <span
              className="material-symbols-outlined text-[24px] shrink-0"
              aria-hidden="true"
            >
              error
            </span>
            <div className="flex flex-col gap-1">
              <h3 className="font-title text-[16px] leading-[24px] font-semibold">
                Unable to reach Open Library
              </h3>
              <p
                id="api-error-detail"
                className="font-body text-[14px] leading-[22px]"
              >
                {errorDetail}
              </p>
            </div>
          </div>

          <button
            id="api-retry-btn"
            type="button"
            onClick={() => void runSearch(activeQuery)}
            className="inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-lg bg-error text-on-error hover:opacity-90 transition-opacity duration-150 shrink-0 cursor-pointer whitespace-nowrap"
          >
            <span
              className="material-symbols-outlined text-[18px]"
              aria-hidden="true"
            >
              refresh
            </span>
            <span className="font-label text-[14px] leading-[20px] font-semibold">
              Retry Request
            </span>
          </button>
        </div>
      )}

      {showEmpty && (
        <div
          id="api-empty"
          className="bg-light-surface-container-lowest rounded-2xl border border-light-outline-variant p-8 text-center flex flex-col items-center gap-2"
        >
          <span
            className="material-symbols-outlined text-[36px] text-light-outline"
            aria-hidden="true"
          >
            menu_book
          </span>
          <h3 className="font-headline text-[20px] leading-[28px] font-semibold text-light-primary">
            No books found in Open Library
          </h3>
          <p className="font-body text-[14px] leading-[22px] text-light-on-surface-variant">
            Try another keyword such as &quot;programming&quot;,
            &quot;typography&quot;, or &quot;algorithms&quot;.
          </p>
        </div>
      )}

      {showResults && (
        <>
          <div
            id="api-results-grid"
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 items-stretch"
          >
            {visibleSlice.map((book) => (
              <article
                key={book.key}
                onClick={() => onSelectApiBook(book)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    onSelectApiBook(book);
                  }
                }}
                tabIndex={0}
                role="button"
                aria-label={`Inspect ${book.title} by ${book.author}`}
                className="h-full bg-light-surface-container-lowest rounded-2xl border border-light-outline-variant p-4 shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all duration-150 flex flex-col justify-between gap-2 cursor-pointer text-left focus-visible:outline-2 focus-visible:outline-light-secondary"
              >
                <div className="flex flex-col gap-2">
                  <div className="w-full h-48 rounded-xl bg-light-surface-container-low overflow-hidden border border-light-outline-variant">
                    <BookCoverImage
                      src={book.coverUrl}
                      alt={`${book.title} cover`}
                      title={book.title}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <h3 className="font-headline text-[16px] leading-[24px] font-semibold text-light-primary line-clamp-2">
                    {book.title}
                  </h3>
                  <p className="font-body text-[12px] leading-[18px] text-light-on-surface-variant line-clamp-1">
                    {book.author}
                  </p>
                </div>

                <div className="pt-2 border-t border-light-outline-variant flex items-center justify-between text-[11px] leading-[14px] font-semibold font-label text-light-secondary">
                  <span>Open Library</span>
                  <span className="tabular-nums">{book.year}</span>
                </div>
              </article>
            ))}
          </div>

          <div
            id="api-load-more-wrap"
            className="mt-6 flex flex-col items-center gap-2"
          >
            <p
              id="api-results-meta"
              className="font-body text-[12px] leading-[18px] text-light-on-surface-variant tabular-nums"
            >
              Showing {visibleSlice.length} of {results.length} loaded titles (
              {totalFound.toLocaleString()} total in archive)
            </p>
            {visibleCount < results.length && (
              <button
                id="api-load-more-btn"
                type="button"
                onClick={() => setVisibleCount((prev) => prev + 8)}
                className="inline-flex items-center justify-center gap-2 px-6 py-2 rounded-lg bg-light-surface-container-lowest text-light-primary border border-light-outline-variant hover:bg-light-surface-container-low transition-colors duration-150 shadow-sm cursor-pointer whitespace-nowrap"
              >
                <span
                  className="material-symbols-outlined text-[18px]"
                  aria-hidden="true"
                >
                  expand_more
                </span>
                <span className="font-label text-[14px] leading-[20px] font-semibold">
                  Load More Books
                </span>
              </button>
            )}
          </div>
        </>
      )}
    </section>
  );
}

import { CATALOG_CATEGORIES } from '../data/catalog';
import { BookCategory, CatalogBook } from '../types/library';
import { BookCoverImage } from './BookCoverImage';

interface CatalogSectionProps {
  books: CatalogBook[];
  selectedCategory: BookCategory;
  searchQuery: string;
  onCategoryChange: (category: BookCategory) => void;
  onSearchChange: (query: string) => void;
  onSelectBook: (book: CatalogBook) => void;
  onToggleBorrow: (bookId: string) => void;
}

export function CatalogSection({
  books,
  selectedCategory,
  searchQuery,
  onCategoryChange,
  onSearchChange,
  onSelectBook,
  onToggleBorrow,
}: CatalogSectionProps) {
  const q = searchQuery.trim().toLowerCase();
  const filteredBooks = books.filter((book) => {
    const matchesCat =
      selectedCategory === 'All' || book.category === selectedCategory;
    const matchesQuery =
      !q ||
      book.title.toLowerCase().includes(q) ||
      book.author.toLowerCase().includes(q);
    return matchesCat && matchesQuery;
  });

  const borrowedBooks = books.filter((book) => !book.available);

  return (
    <section
      id="books"
      className="bg-light-surface-container-low border-y border-light-outline-variant py-12"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 mb-6">
          <div className="flex flex-col gap-1">
            <h2 className="font-headline text-[28px] leading-[34px] md:text-[36px] md:leading-[44px] font-bold tracking-[-0.25px] text-light-primary">
              Book Catalog
            </h2>
            <p className="font-body text-[14px] leading-[22px] text-light-on-surface-variant">
              Filter our curated local collection by title, author, or subject
              category.
            </p>
          </div>

          <div className="w-full lg:w-80">
            <label className="flex flex-col gap-1">
              <span className="sr-only">Search catalog by title or author</span>
              <div className="relative flex items-center">
                <span
                  className="material-symbols-outlined absolute left-3 text-[20px] text-light-on-surface-variant pointer-events-none"
                  aria-hidden="true"
                >
                  search
                </span>
                <input
                  id="catalog-search-input"
                  type="search"
                  value={searchQuery}
                  onChange={(e) => onSearchChange(e.target.value)}
                  placeholder="Filter by title or author..."
                  className="w-full pl-10 pr-4 py-2 rounded-lg bg-light-surface-container-lowest border border-light-outline-variant text-light-on-surface placeholder:text-light-outline focus:outline-none focus:border-light-secondary focus:ring-2 focus:ring-light-secondary/20 text-[14px] leading-[22px] font-body"
                />
              </div>
            </label>
          </div>
        </div>

        <div
          id="catalog-filters"
          className="flex flex-wrap items-center gap-2 mb-6"
          role="group"
          aria-label="Book category filters"
        >
          {CATALOG_CATEGORIES.map((category) => {
            const active = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                onClick={() => onCategoryChange(category)}
                aria-pressed={active}
                className={
                  active
                    ? 'px-4 py-1.5 rounded-full bg-light-primary text-light-on-primary text-[12px] leading-[16px] font-semibold font-label transition-colors duration-150 cursor-pointer whitespace-nowrap'
                    : 'px-4 py-1.5 rounded-full bg-light-surface-container-lowest text-light-on-surface border border-light-outline-variant hover:border-light-secondary text-[12px] leading-[16px] font-semibold font-label transition-colors duration-150 cursor-pointer whitespace-nowrap'
                }
              >
                {category}
              </button>
            );
          })}
        </div>

        {filteredBooks.length === 0 ? (
          <div
            id="catalog-empty"
            className="bg-light-surface-container-lowest rounded-2xl border border-light-outline-variant p-8 text-center flex flex-col items-center gap-2"
          >
            <span
              className="material-symbols-outlined text-[36px] text-light-outline"
              aria-hidden="true"
            >
              search_off
            </span>
            <h3 className="font-headline text-[20px] leading-[28px] font-semibold text-light-primary">
              No matching catalog books
            </h3>
            <p className="font-body text-[14px] leading-[22px] text-light-on-surface-variant">
              Try clearing your search term or selecting a different category
              filter.
            </p>
            <button
              type="button"
              onClick={() => {
                onSearchChange('');
                onCategoryChange('All');
              }}
              className="mt-2 px-4 py-1.5 rounded-lg bg-light-surface-container-low text-light-primary border border-light-outline-variant hover:bg-light-surface-container-high text-[12px] font-semibold font-label cursor-pointer"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div
            id="catalog-grid"
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch"
          >
            {filteredBooks.map((book) => {
              const statusClass = book.available
                ? 'bg-success-container text-on-success-container'
                : 'bg-warning-container text-on-warning-container';
              const statusLabel = book.available ? 'Available' : 'Borrowed';

              return (
                <article
                  key={book.id}
                  className="h-full bg-light-surface-container-lowest rounded-2xl border border-light-outline-variant overflow-hidden shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all duration-150 flex flex-col justify-between"
                >
                  <div className="p-4 flex flex-col gap-4">
                    <div className="w-full h-56 rounded-xl bg-light-surface-container-low overflow-hidden">
                      <BookCoverImage
                        src={book.cover}
                        alt={`${book.title} cover`}
                        title={book.title}
                        className="w-full h-full object-cover"
                      />
                    </div>

                    <header className="flex flex-col gap-1">
                      <div className="flex items-center justify-between gap-1">
                        <span className="font-label text-[11px] leading-[14px] font-semibold text-light-secondary">
                          {book.category}
                        </span>
                        <span className="font-body text-[12px] leading-[18px] text-light-on-surface-variant tabular-nums">
                          {book.year}
                        </span>
                      </div>
                      <h3 className="font-headline text-[20px] leading-[28px] font-semibold text-light-primary">
                        {book.title}
                      </h3>
                      <p className="font-body text-[12px] leading-[18px] text-light-on-surface-variant">
                        {book.author}
                      </p>
                    </header>
                  </div>

                  <footer className="px-4 pb-4 pt-2 border-t border-light-outline-variant flex items-center justify-between gap-2">
                    <span
                      className={`font-label text-[11px] leading-[14px] font-semibold px-2.5 py-1 rounded-full ${statusClass}`}
                    >
                      {statusLabel}
                    </span>
                    <button
                      type="button"
                      onClick={() => onSelectBook(book)}
                      className="inline-flex items-center gap-1 px-4 py-1.5 rounded-lg bg-light-primary text-light-on-primary hover:bg-navy/90 text-[12px] leading-[16px] font-semibold font-label transition-colors duration-150 cursor-pointer whitespace-nowrap"
                    >
                      <span>View Details</span>
                    </button>
                  </footer>
                </article>
              );
            })}
          </div>
        )}

        <div
          id="my-library"
          className="mt-8 pt-6 border-t border-light-outline-variant"
        >
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-4">
            <h3 className="font-headline text-[24px] leading-[32px] font-semibold text-light-primary">
              My Library (Active Loans)
            </h3>
            <span className="font-body text-[12px] leading-[18px] text-light-on-surface-variant">
              Borrow or return any catalog book to update your shelf
            </span>
          </div>

          <div
            id="my-library-list"
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4"
          >
            {borrowedBooks.length === 0 ? (
              <p className="text-[14px] leading-[22px] text-light-on-surface-variant col-span-full">
                You have no active borrowed books. Borrow any available title
                above.
              </p>
            ) : (
              borrowedBooks.map((book) => (
                <div
                  key={book.id}
                  className="bg-light-surface-container-lowest rounded-2xl border border-light-outline-variant p-4 flex items-center justify-between gap-4 shadow-sm"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="w-12 h-16 rounded overflow-hidden shrink-0 bg-light-surface-container-low">
                      <BookCoverImage
                        src={book.cover}
                        alt={`${book.title} cover`}
                        title={book.title}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="min-w-0">
                      <h4 className="font-headline text-[16px] leading-[24px] font-semibold text-light-primary truncate">
                        {book.title}
                      </h4>
                      <p className="font-body text-[12px] leading-[18px] text-light-on-surface-variant truncate">
                        {book.author}
                      </p>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => onToggleBorrow(book.id)}
                    className="px-3 py-1.5 rounded-lg bg-light-surface-container-low text-light-primary border border-light-outline-variant hover:bg-light-surface-container-high text-[12px] leading-[16px] font-semibold font-label shrink-0 cursor-pointer"
                  >
                    Return
                  </button>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

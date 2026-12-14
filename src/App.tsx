import { useEffect, useRef, useState } from 'react';
import { AboutSection } from './components/AboutSection';
import { BookModal, ModalBookSelection } from './components/BookModal';
import { CatalogSection } from './components/CatalogSection';
import { DashboardSection } from './components/DashboardSection';
import { DiscoverSection } from './components/DiscoverSection';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { TestSuiteSection } from './components/TestSuiteSection';
import { INITIAL_CATALOG_BOOKS } from './data/catalog';
import { BookCategory, CatalogBook } from './types/library';

const STORAGE_KEY = 'librasync_borrowed_ids_v1';

function loadInitialBooks(): CatalogBook[] {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return INITIAL_CATALOG_BOOKS;
    const borrowedIds = JSON.parse(raw);
    if (!Array.isArray(borrowedIds)) return INITIAL_CATALOG_BOOKS;
    const borrowedSet = new Set(borrowedIds.filter((id) => typeof id === 'string'));
    return INITIAL_CATALOG_BOOKS.map((book) => ({
      ...book,
      available: !borrowedSet.has(book.id),
    }));
  } catch {
    return INITIAL_CATALOG_BOOKS;
  }
}

export default function App() {
  const [books, setBooks] = useState<CatalogBook[]>(loadInitialBooks);
  const [selectedCategory, setSelectedCategory] = useState<BookCategory>('All');
  const [catalogSearch, setCatalogSearch] = useState('');
  const [modalSelection, setModalSelection] = useState<ModalBookSelection>(null);

  const apiSearchInputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    try {
      const borrowedIds = books.filter((b) => !b.available).map((b) => b.id);
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(borrowedIds));
    } catch {
      // Ignore storage write errors in private browsing modes
    }
  }, [books]);

  const handleToggleBorrow = (bookId: string) => {
    setBooks((prev) => {
      const updated = prev.map((book) =>
        book.id === bookId ? { ...book, available: !book.available } : book
      );
      setModalSelection((current) => {
        if (current?.kind === 'catalog' && current.book.id === bookId) {
          const nextBook = updated.find((b) => b.id === bookId);
          return nextBook ? { kind: 'catalog', book: nextBook } : null;
        }
        return current;
      });
      return updated;
    });
  };

  const handleJumpToSearch = () => {
    const input = apiSearchInputRef.current;
    if (input) {
      input.scrollIntoView({ behavior: 'smooth', block: 'center' });
      input.focus();
    }
  };

  const borrowedLocalCount = books.filter((b) => !b.available).length;

  return (
    <div className="min-h-screen flex flex-col bg-light-surface text-light-on-surface">
      <Header
        borrowedCount={borrowedLocalCount}
        onJumpToSearch={handleJumpToSearch}
      />

      <main className="flex-1">
        <HeroSection />
        <DashboardSection borrowedLocalCount={borrowedLocalCount} />
        <CatalogSection
          books={books}
          selectedCategory={selectedCategory}
          searchQuery={catalogSearch}
          onCategoryChange={setSelectedCategory}
          onSearchChange={setCatalogSearch}
          onSelectBook={(book) => setModalSelection({ kind: 'catalog', book })}
          onToggleBorrow={handleToggleBorrow}
        />
        <DiscoverSection
          searchInputRef={apiSearchInputRef}
          onSelectApiBook={(book) => setModalSelection({ kind: 'api', book })}
        />
        <TestSuiteSection />
        <AboutSection />
      </main>

      <Footer />

      <BookModal
        selection={modalSelection}
        onClose={() => setModalSelection(null)}
        onToggleBorrow={handleToggleBorrow}
      />
    </div>
  );
}

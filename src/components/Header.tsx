import { useState } from 'react';
import { AVATAR_READER_URL } from '../data/catalog';

interface HeaderProps {
  borrowedCount: number;
  onJumpToSearch: () => void;
}

export function Header({ borrowedCount, onJumpToSearch }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [avatarError, setAvatarError] = useState(false);

  const navItems = [
    { href: '#dashboard', label: 'Dashboard' },
    { href: '#books', label: 'Books' },
    { href: '#discover', label: 'Discover' },
  ];

  const handleMobileNavClick = () => {
    setMobileMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 bg-light-primary text-light-on-primary border-b border-light-primary-container shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-2 flex items-center justify-between gap-4">
        <a
          href="#hero"
          className="flex items-center gap-2 text-light-on-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-secondary-container rounded-lg shrink-0"
        >
          <span
            className="material-symbols-outlined text-[24px] text-light-secondary-container"
            aria-hidden="true"
          >
            local_library
          </span>
          <span className="font-headline text-[20px] leading-[28px] font-semibold tracking-tight whitespace-nowrap shrink-0">
            LibraSync
          </span>
        </a>

        <nav
          aria-label="Primary Navigation"
          className="hidden md:flex items-center gap-6"
        >
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-[14px] leading-[20px] font-semibold font-label text-light-on-primary hover:text-light-secondary-container transition-colors duration-150 whitespace-nowrap shrink-0"
            >
              {item.label}
            </a>
          ))}

          <a
            href="#my-library"
            id="nav-my-library"
            className="text-[14px] leading-[20px] font-semibold font-label text-light-on-primary hover:text-light-secondary-container transition-colors duration-150 inline-flex items-center gap-1 whitespace-nowrap shrink-0"
          >
            <span>My Library</span>
            <span
              id="my-library-count"
              className="inline-flex items-center justify-center min-w-5 px-1.5 py-0.5 rounded-full bg-light-secondary text-light-on-secondary text-[11px] leading-[14px] font-semibold font-label tabular-nums"
            >
              {borrowedCount}
            </span>
          </a>

          <a
            href="#about"
            className="text-[14px] leading-[20px] font-semibold font-label text-light-on-primary hover:text-light-secondary-container transition-colors duration-150 whitespace-nowrap shrink-0"
          >
            About
          </a>
        </nav>

        <div className="flex items-center gap-2 shrink-0">
          <button
            id="header-search-btn"
            type="button"
            onClick={onJumpToSearch}
            aria-label="Jump to search"
            className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-light-primary-container/25 text-light-on-primary hover:bg-light-secondary transition-colors duration-150 cursor-pointer"
          >
            <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
              search
            </span>
          </button>

          <div className="hidden sm:flex items-center gap-2 pl-2 border-l border-light-on-primary/20">
            {avatarError ? (
              <div className="w-8 h-8 rounded-full bg-light-secondary text-light-on-secondary flex items-center justify-center text-[12px] font-semibold border border-light-secondary-container">
                EV
              </div>
            ) : (
              <img
                src={AVATAR_READER_URL}
                alt="Elena Vance profile avatar"
                referrerPolicy="no-referrer"
                onError={() => setAvatarError(true)}
                className="w-8 h-8 rounded-full object-cover border border-light-secondary-container"
              />
            )}
            <div className="flex flex-col">
              <span className="font-label text-[12px] font-semibold text-light-on-primary leading-tight whitespace-nowrap">
                Elena Vance
              </span>
              <span className="font-body text-[12px] text-light-primary-container leading-tight whitespace-nowrap">
                Head Librarian
              </span>
            </div>
          </div>

          <button
            id="mobile-menu-btn"
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label="Toggle mobile navigation"
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-nav"
            className="md:hidden inline-flex items-center justify-center w-9 h-9 rounded-lg bg-light-primary-container/25 text-light-on-primary hover:bg-light-secondary transition-colors duration-150 cursor-pointer"
          >
            <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
              {mobileMenuOpen ? 'close' : 'menu'}
            </span>
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <nav
          id="mobile-nav"
          aria-label="Mobile Navigation"
          className="md:hidden border-t border-light-on-primary/15 bg-light-primary px-4 py-4 flex flex-col gap-2"
        >
          <a
            href="#dashboard"
            onClick={handleMobileNavClick}
            className="py-1.5 text-[14px] font-semibold font-label text-light-on-primary hover:text-light-secondary-container"
          >
            Dashboard
          </a>
          <a
            href="#books"
            onClick={handleMobileNavClick}
            className="py-1.5 text-[14px] font-semibold font-label text-light-on-primary hover:text-light-secondary-container"
          >
            Books
          </a>
          <a
            href="#discover"
            onClick={handleMobileNavClick}
            className="py-1.5 text-[14px] font-semibold font-label text-light-on-primary hover:text-light-secondary-container"
          >
            Discover
          </a>
          <a
            href="#my-library"
            onClick={handleMobileNavClick}
            className="py-1.5 text-[14px] font-semibold font-label text-light-on-primary hover:text-light-secondary-container flex items-center justify-between"
          >
            <span>My Library</span>
            <span className="inline-flex items-center justify-center min-w-5 px-1.5 py-0.5 rounded-full bg-light-secondary text-light-on-secondary text-[11px] tabular-nums">
              {borrowedCount}
            </span>
          </a>
          <a
            href="#about"
            onClick={handleMobileNavClick}
            className="py-1.5 text-[14px] font-semibold font-label text-light-on-primary hover:text-light-secondary-container"
          >
            About
          </a>
        </nav>
      )}
    </header>
  );
}

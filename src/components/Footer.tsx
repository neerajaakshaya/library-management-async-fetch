export function Footer() {
  return (
    <footer className="bg-light-primary text-light-on-primary border-t border-light-primary-container py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div className="flex flex-col gap-1">
          <div className="flex items-center gap-2">
            <span
              className="material-symbols-outlined text-light-secondary-container text-[22px]"
              aria-hidden="true"
            >
              local_library
            </span>
            <span className="font-headline text-[20px] leading-[28px] font-semibold">
              LibraSync
            </span>
          </div>
          <p className="font-body text-[12px] leading-[18px] text-light-primary-container">
            Smart Digital Library Management &amp; Open Library Discovery
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-6">
          <a
            href="#dashboard"
            className="text-[12px] leading-[16px] font-semibold font-label text-light-on-primary hover:text-light-secondary-container"
          >
            Dashboard
          </a>
          <a
            href="#books"
            className="text-[12px] leading-[16px] font-semibold font-label text-light-on-primary hover:text-light-secondary-container"
          >
            Book Catalog
          </a>
          <a
            href="#discover"
            className="text-[12px] leading-[16px] font-semibold font-label text-light-on-primary hover:text-light-secondary-container"
          >
            Open Library API
          </a>
          <a
            href="#testing"
            className="text-[12px] leading-[16px] font-semibold font-label text-light-on-primary hover:text-light-secondary-container"
          >
            Test Suite
          </a>
          <a
            href="#about"
            className="text-[12px] leading-[16px] font-semibold font-label text-light-on-primary hover:text-light-secondary-container"
          >
            Documentation
          </a>
        </div>

        <p className="font-body text-[12px] leading-[18px] text-light-primary-container">
          © 2026 LibraSync. All rights reserved.
        </p>
      </div>
    </footer>
  );
}

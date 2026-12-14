import { useState } from 'react';
import { HERO_LIBRARY_URL } from '../data/catalog';

export function HeroSection() {
  const [heroImgError, setHeroImgError] = useState(false);

  return (
    <section
      id="hero"
      className="bg-light-surface-container-low border-b border-light-outline-variant"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12 lg:py-16 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        <div className="lg:col-span-7 flex flex-col gap-4">
          <div className="inline-flex items-center gap-1.5 self-start px-2.5 py-1 rounded-full bg-light-secondary-container text-light-on-secondary-container">
            <span
              className="material-symbols-outlined text-[15px]"
              aria-hidden="true"
            >
              auto_awesome
            </span>
            <span className="font-label text-[12px] leading-[16px] font-semibold tracking-[0.2px]">
              Smart Digital Library Platform
            </span>
          </div>

          <h1 className="font-headline text-[32px] leading-[38px] md:text-[48px] md:leading-[56px] font-bold tracking-[-0.5px] text-light-primary text-balance">
            Discover. Explore. Read More.
          </h1>

          <p className="font-body text-[16px] leading-[26px] text-light-on-surface-variant max-w-prose text-pretty">
            Your smart digital library for discovering books and managing your
            reading journey. Browse curated local shelves or query the global Open
            Library archive asynchronously.
          </p>

          <div className="flex flex-wrap items-center gap-4 pt-1">
            <a
              href="#books"
              className="inline-flex items-center justify-center gap-2 px-6 py-2.5 rounded-lg bg-light-primary text-light-on-primary hover:bg-navy/90 transition-colors duration-150 shadow-sm whitespace-nowrap shrink-0"
            >
              <span
                className="material-symbols-outlined text-[18px]"
                aria-hidden="true"
              >
                menu_book
              </span>
              <span className="font-label text-[14px] leading-[20px] font-semibold">
                Explore Books
              </span>
            </a>

            <a
              href="#discover"
              className="inline-flex items-center justify-center gap-2 px-6 py-2.5 rounded-lg bg-light-secondary text-light-on-secondary hover:bg-teal/90 transition-colors duration-150 shadow-sm whitespace-nowrap shrink-0"
            >
              <span
                className="material-symbols-outlined text-[18px]"
                aria-hidden="true"
              >
                public
              </span>
              <span className="font-label text-[14px] leading-[20px] font-semibold">
                Discover More
              </span>
            </a>
          </div>
        </div>

        <div className="lg:col-span-5">
          <div className="rounded-3xl overflow-hidden border border-light-outline-variant shadow-md bg-light-surface-container-lowest">
            {heroImgError ? (
              <div className="w-full h-72 sm:h-80 bg-gradient-to-br from-light-primary to-light-secondary flex flex-col items-center justify-center text-light-on-primary p-6 text-center">
                <span
                  className="material-symbols-outlined text-[48px] mb-2 text-light-secondary-container"
                  aria-hidden="true"
                >
                  local_library
                </span>
                <p className="font-headline text-[20px] font-semibold">
                  LibraSync Reading Room
                </p>
              </div>
            ) : (
              <img
                src={HERO_LIBRARY_URL}
                alt="Sunlit editorial library desk with stacked hardcover books and brass reading lamp"
                referrerPolicy="no-referrer"
                onError={() => setHeroImgError(true)}
                className="w-full h-72 sm:h-80 object-cover"
              />
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

import { useState } from 'react';
import { WEATHER_API_CONFIG } from '../data/catalog';

interface DashboardSectionProps {
  borrowedLocalCount: number;
}

export function DashboardSection({ borrowedLocalCount }: DashboardSectionProps) {
  const [verifiedWeatherCheck, setVerifiedWeatherCheck] = useState(false);

  const baseBorrowed = 2637;
  const baseAvailable = 9843;
  const availableCount = baseAvailable - borrowedLocalCount;
  const borrowedCount = baseBorrowed + borrowedLocalCount;

  const kpis = [
    {
      id: 'stat-total-books',
      label: 'Total Books',
      value: '12,480',
      subtext: 'Across 18 curated subjects',
      icon: 'library_books',
      iconClass: 'text-light-primary',
    },
    {
      id: 'stat-available-books',
      label: 'Available Books',
      value: availableCount.toLocaleString(),
      subtext: 'Ready for immediate checkout',
      icon: 'check_circle',
      iconClass: 'text-success',
    },
    {
      id: 'stat-borrowed-books',
      label: 'Borrowed Books',
      value: borrowedCount.toLocaleString(),
      subtext: 'Active 14-day reader loans',
      icon: 'bookmark_added',
      iconClass: 'text-light-secondary',
    },
    {
      id: 'stat-readers',
      label: 'Registered Readers',
      value: '3,415',
      subtext: 'Active academic & public members',
      icon: 'group',
      iconClass: 'text-light-tertiary',
    },
  ];

  const handleVerifyConfig = () => {
    if (!WEATHER_API_CONFIG.endpoint || !WEATHER_API_CONFIG.apiKey) {
      setVerifiedWeatherCheck(true);
    }
  };

  return (
    <section id="dashboard" className="max-w-7xl mx-auto px-4 sm:px-6 py-12">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
        <div className="flex flex-col gap-1">
          <h2 className="font-headline text-[28px] leading-[34px] md:text-[36px] md:leading-[44px] font-bold tracking-[-0.25px] text-light-primary">
            Library Dashboard
          </h2>
          <p className="font-body text-[14px] leading-[22px] text-light-on-surface-variant">
            Real-time collection metrics and reading room status.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6 items-stretch">
        {kpis.map((kpi) => (
          <article
            key={kpi.id}
            className="h-full bg-light-surface-container-lowest rounded-2xl border border-light-outline-variant p-6 shadow-sm flex flex-col justify-between gap-2"
          >
            <header className="flex items-center justify-between gap-2">
              <h3 className="font-label text-[12px] leading-[16px] font-semibold text-light-on-surface-variant uppercase tracking-wider">
                {kpi.label}
              </h3>
              <span
                className={`material-symbols-outlined text-[22px] ${kpi.iconClass}`}
                aria-hidden="true"
              >
                {kpi.icon}
              </span>
            </header>
            <div>
              <p
                id={kpi.id}
                className="font-headline text-[28px] leading-[34px] md:text-[36px] md:leading-[44px] font-bold text-light-primary tabular-nums"
              >
                {kpi.value}
              </p>
              <p className="font-body text-[12px] leading-[18px] text-light-on-surface-variant">
                {kpi.subtext}
              </p>
            </div>
          </article>
        ))}
      </div>

      <article className="bg-light-surface-container-lowest rounded-2xl border border-light-outline-variant p-6 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex items-start gap-4">
          <div className="w-11 h-11 rounded-xl bg-light-surface-container-low flex items-center justify-center shrink-0">
            <span
              className="material-symbols-outlined text-light-secondary text-[24px]"
              aria-hidden="true"
            >
              partly_cloudy_day
            </span>
          </div>
          <div className="flex flex-col gap-1">
            <div className="flex items-center gap-2 flex-wrap">
              <h3 className="font-title text-[16px] leading-[24px] font-semibold text-light-primary">
                Reading Room Weather Widget
              </h3>
              <span
                id="weather-status-badge"
                className="inline-flex items-center px-2 py-0.5 rounded-full bg-warning-container text-on-warning-container text-[11px] leading-[14px] font-semibold font-label"
              >
                Setup Required
              </span>
            </div>
            <p
              id="weather-message"
              className="font-body text-[14px] leading-[22px] text-light-on-surface-variant"
            >
              {verifiedWeatherCheck ? (
                <>
                  Verified: <code className="font-mono text-[13px] bg-light-surface-container-low px-1.5 py-0.5 rounded">WEATHER_API_CONFIG.apiKey</code> is empty. Configure a valid OpenWeatherMap endpoint &amp; key to enable live weather.
                </>
              ) : (
                <>
                  External weather API key is not configured. Add a valid
                  OpenWeatherMap API key in{' '}
                  <code className="font-mono text-[13px] bg-light-surface-container-low px-1.5 py-0.5 rounded">
                    WEATHER_API_CONFIG
                  </code>{' '}
                  to fetch live reading-room conditions. No simulated weather data
                  is displayed.
                </>
              )}
            </p>
          </div>
        </div>

        <div id="weather-live-data" className="shrink-0">
          <button
            id="weather-check-btn"
            type="button"
            onClick={handleVerifyConfig}
            className="inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-lg bg-light-surface-container-low text-light-primary border border-light-outline-variant hover:bg-light-surface-container-high transition-colors duration-150 cursor-pointer whitespace-nowrap"
          >
            <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
              key
            </span>
            <span className="font-label text-[14px] leading-[20px] font-semibold">
              {verifiedWeatherCheck ? 'Config Checked' : 'Verify API Config'}
            </span>
          </button>
        </div>
      </article>
    </section>
  );
}

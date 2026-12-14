import { useEffect, useState } from 'react';
import { TestCaseResult } from '../types/library';
import { runValidationTestSuite } from '../utils/libraryHelpers';

export function TestSuiteSection() {
  const [results, setResults] = useState<TestCaseResult[]>([]);
  const [isRunning, setIsRunning] = useState(false);

  const handleRunTests = async () => {
    setIsRunning(true);
    try {
      const nextResults = await runValidationTestSuite();
      setResults(nextResults);
    } finally {
      setIsRunning(false);
    }
  };

  useEffect(() => {
    void handleRunTests();
  }, []);

  const passedCount = results.filter((r) => r.passed).length;

  return (
    <section
      id="testing"
      className="bg-light-surface-container-low border-y border-light-outline-variant py-12"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
          <div className="flex flex-col gap-1">
            <h2 className="font-headline text-[28px] leading-[34px] md:text-[36px] md:leading-[44px] font-bold tracking-[-0.25px] text-light-primary">
              Validation &amp; Async Test Suite
            </h2>
            <p className="font-body text-[14px] leading-[22px] text-light-on-surface-variant">
              Live unit assertions verifying input validation, error handling,
              and malformed API payload resilience.
            </p>
          </div>

          <div className="flex items-center gap-4">
            <span
              id="test-summary-badge"
              className={`font-label text-[12px] leading-[16px] font-semibold px-4 py-1.5 rounded-full tabular-nums whitespace-nowrap ${
                passedCount === results.length && results.length > 0
                  ? 'bg-success-container text-on-success-container'
                  : 'bg-warning-container text-on-warning-container'
              }`}
            >
              {passedCount} / {results.length} Passed
            </span>

            <button
              id="run-tests-btn"
              type="button"
              disabled={isRunning}
              onClick={() => void handleRunTests()}
              className="inline-flex items-center justify-center gap-2 px-6 py-2 rounded-lg bg-light-primary text-light-on-primary hover:bg-navy/90 disabled:opacity-60 transition-colors duration-150 shadow-sm cursor-pointer whitespace-nowrap"
            >
              <span
                className="material-symbols-outlined text-[18px]"
                aria-hidden="true"
              >
                play_arrow
              </span>
              <span className="font-label text-[14px] leading-[20px] font-semibold">
                {isRunning ? 'Running...' : 'Run All Tests'}
              </span>
            </button>
          </div>
        </div>

        <div className="bg-light-surface-container-lowest rounded-2xl border border-light-outline-variant shadow-sm overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-light-outline-variant bg-light-surface-container-low">
                <th className="px-4 py-2.5 font-label text-[12px] leading-[16px] font-semibold text-light-primary">
                  Test Case
                </th>
                <th className="px-4 py-2.5 font-label text-[12px] leading-[16px] font-semibold text-light-primary">
                  Input / Condition
                </th>
                <th className="px-4 py-2.5 font-label text-[12px] leading-[16px] font-semibold text-light-primary">
                  Expected Behavior
                </th>
                <th className="px-4 py-2.5 font-label text-[12px] leading-[16px] font-semibold text-light-primary text-right">
                  Status
                </th>
              </tr>
            </thead>
            <tbody
              id="test-results-body"
              className="divide-y divide-light-outline-variant"
            >
              {results.map((t) => (
                <tr
                  key={t.id}
                  className="hover:bg-light-surface-container-low/50 transition-colors duration-150"
                >
                  <td className="px-4 py-2.5 font-label text-[12px] leading-[16px] font-semibold text-light-primary whitespace-nowrap">
                    {t.name}
                  </td>
                  <td className="px-4 py-2.5 font-mono text-[13px] leading-[20px] text-light-on-surface-variant">
                    {t.input}
                  </td>
                  <td className="px-4 py-2.5 font-body text-[12px] leading-[18px] text-light-on-surface-variant">
                    {t.expected}
                  </td>
                  <td className="px-4 py-2.5 text-right">
                    <span
                      className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-[11px] leading-[14px] font-semibold font-label ${
                        t.passed
                          ? 'bg-success-container text-on-success-container'
                          : 'bg-error-container text-on-error-container'
                      }`}
                    >
                      {t.passed ? 'Pass' : 'Fail'}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}

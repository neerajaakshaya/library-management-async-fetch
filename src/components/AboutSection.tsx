export function AboutSection() {
  const articles = [
    {
      title: '1. Fetch API & Promises',
      summary: (
        <>
          <code className="font-mono text-[13px]">fetch()</code> initiates a
          network request and returns a Promise that resolves to a{' '}
          <code className="font-mono text-[13px]">Response</code> object once
          headers arrive.
        </>
      ),
      code: `const url = \`https://openlibrary.org/search.json?q=\${encodeURIComponent(query)}\`;
const response = await fetch(url);
if (!response.ok) throw new Error(\`HTTP \${response.status}\`);`,
    },
    {
      title: '2. Async / Await & JSON Parsing',
      summary: (
        <>
          <code className="font-mono text-[13px]">async/await</code> lets
          asynchronous code read sequentially while awaiting{' '}
          <code className="font-mono text-[13px]">response.json()</code> to
          parse the stream.
        </>
      ),
      code: `async function fetchBooks(query) {
  const res = await fetch(buildUrl(query));
  const data = await res.json();
  return Array.isArray(data.docs) ? data.docs : [];
}`,
    },
    {
      title: '3. Try / Catch Error Handling',
      summary: (
        <>
          Wrapping async calls in{' '}
          <code className="font-mono text-[13px]">try / catch / finally</code>{' '}
          guarantees loading skeletons always clear and network failures render
          a Retry button.
        </>
      ),
      code: `try {
  showLoading(true);
  renderBooks(await fetchBooks(query));
} catch (err) {
  showError(err.message);
} finally {
  showLoading(false);
}`,
    },
    {
      title: '4. Input Validation & Normalization',
      summary: (
        <>
          Queries are type-checked, trimmed, length-bounded, and sanitized
          before hitting the network; API records missing titles, authors, or
          covers receive safe defaults.
        </>
      ),
      code: `function normalizeBook(doc) {
  return {
    title: doc?.title?.trim() || "Untitled Edition",
    author: doc?.author_name?.[0] || "Unknown Author",
    year: doc?.first_publish_year || "Year N/A"
  };
}`,
    },
  ];

  return (
    <section id="about" className="max-w-7xl mx-auto px-4 sm:px-6 py-12">
      <div className="flex flex-col gap-1 mb-6">
        <h2 className="font-headline text-[28px] leading-[34px] md:text-[36px] md:leading-[44px] font-bold tracking-[-0.25px] text-light-primary">
          About &amp; Async Architecture
        </h2>
        <p className="font-body text-[14px] leading-[22px] text-light-on-surface-variant max-w-prose">
          How LibraSync orchestrates non-blocking HTTP requests, JSON
          normalization, and resilient error recovery in TypeScript &amp; React.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {articles.map((article) => (
          <article
            key={article.title}
            className="bg-light-surface-container-lowest rounded-2xl border border-light-outline-variant p-6 shadow-sm flex flex-col justify-between gap-3"
          >
            <div className="flex flex-col gap-2">
              <h3 className="font-headline text-[20px] leading-[28px] font-semibold text-light-primary">
                {article.title}
              </h3>
              <p className="font-body text-[14px] leading-[22px] text-light-on-surface-variant">
                {article.summary}
              </p>
            </div>
            <pre className="bg-light-primary text-light-on-primary p-4 rounded-lg font-mono text-[13px] leading-[20px] overflow-x-auto">
              <code>{article.code}</code>
            </pre>
          </article>
        ))}
      </div>
    </section>
  );
}

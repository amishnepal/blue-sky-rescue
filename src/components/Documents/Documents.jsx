import { useState, useMemo } from 'react';
import { documents } from '../../data/documentsData';

const categoryColors = {
  Certificates: 'bg-blue-100 text-blue-800',
  Policies: 'bg-amber-100 text-amber-800',
  Reports: 'bg-green-100 text-green-800',
};

function CertificateIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5" aria-hidden="true">
      <circle cx="12" cy="12" r="3" />
      <path d="M12 1v2M12 21v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M1 12h2M21 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42" />
    </svg>
  );
}

function PolicyIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5" aria-hidden="true">
      <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
      <polyline points="14 2 14 8 20 8" />
      <line x1="16" y1="13" x2="8" y2="13" />
      <line x1="16" y1="17" x2="8" y2="17" />
    </svg>
  );
}

function SearchIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4" aria-hidden="true">
      <circle cx="11" cy="11" r="8" />
      <line x1="21" y1="21" x2="16.65" y2="16.65" />
    </svg>
  );
}

function DownloadIcon() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="w-4 h-4" aria-hidden="true">
      <path d="M10.75 2.75a.75.75 0 0 0-1.5 0v8.614L6.295 8.235a.75.75 0 1 0-1.09 1.03l4.25 4.5a.75.75 0 0 0 1.09 0l4.25-4.5a.75.75 0 0 0-1.09-1.03l-2.955 3.129V2.75Z" />
      <path d="M3.5 12.75a.75.75 0 0 0-1.5 0v2.5A2.75 2.75 0 0 0 4.75 18h10.5A2.75 2.75 0 0 0 18 15.25v-2.5a.75.75 0 0 0-1.5 0v2.5c0 .69-.56 1.25-1.25 1.25H4.75c-.69 0-1.25-.56-1.25-1.25v-2.5Z" />
    </svg>
  );
}

const categoryIcon = {
  Certificates: <CertificateIcon />,
  Policies: <PolicyIcon />,
};

function DocumentRow({ doc }) {
  return (
    <tr className="border-b border-gray-100 last:border-b-0 hover:bg-gray-50/50 transition-colors">
      <td className="py-5 px-6">
        <div className="flex items-center gap-3.5">
          <div className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center text-gray-500 shrink-0">
            {categoryIcon[doc.category] || categoryIcon.Policies}
          </div>
          <div>
            <p className="font-heading font-semibold text-navy text-[15px] leading-tight">{doc.name}</p>
            <p className="text-gray-400 text-xs mt-0.5">
              {doc.subtitle} <span className="mx-1">&bull;</span> {doc.badge}
            </p>
          </div>
        </div>
      </td>
      <td className="py-5 px-6">
        <span className={`inline-block px-3 py-1 rounded-full text-xs font-semibold ${categoryColors[doc.category] || 'bg-gray-100 text-gray-800'}`}>
          {doc.category}
        </span>
      </td>
      <td className="py-5 px-6 text-gray-500 text-sm tabular-nums">{doc.year}</td>
      <td className="py-5 px-6 text-gray-500 text-sm tabular-nums font-mono">{doc.size}</td>
      <td className="py-5 px-6 text-right">
        <a
          href={doc.file}
          download={doc.filename}
          className="inline-flex items-center gap-2 px-5 py-2.5 bg-navy text-white text-sm font-medium rounded-lg hover:bg-navy/90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy transition-colors"
        >
          <DownloadIcon />
          Download
        </a>
      </td>
    </tr>
  );
}

function DocumentCard({ doc }) {
  return (
    <div className="bg-white rounded-xl p-5 shadow-sm border border-gray-100">
      <div className="flex items-start gap-3 mb-3">
        <div className="w-9 h-9 rounded-full bg-gray-100 flex items-center justify-center text-gray-500 shrink-0 mt-0.5">
          {categoryIcon[doc.category] || categoryIcon.Policies}
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-center justify-between gap-2">
            <span className={`inline-block px-2.5 py-0.5 rounded-full text-xs font-semibold ${categoryColors[doc.category] || 'bg-gray-100 text-gray-800'}`}>
              {doc.category}
            </span>
            <span className="text-gray-400 text-sm tabular-nums">{doc.year}</span>
          </div>
          <h3 className="font-heading font-semibold text-navy text-[15px] mt-2">{doc.name}</h3>
          <p className="text-gray-400 text-xs mt-0.5">
            {doc.subtitle} <span className="mx-1">&bull;</span> {doc.badge} <span className="mx-1">&bull;</span> {doc.size}
          </p>
        </div>
      </div>
      <a
        href={doc.file}
        download={doc.filename}
        className="inline-flex items-center gap-2 px-4 py-2 bg-navy text-white text-sm font-medium rounded-lg hover:bg-navy/90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy transition-colors w-full justify-center"
      >
        <DownloadIcon />
        Download
      </a>
    </div>
  );
}

export default function Documents() {
  const [activeFilter, setActiveFilter] = useState('All');
  const [search, setSearch] = useState('');

  const categories = useMemo(() => {
    const counts = {};
    documents.forEach((doc) => {
      counts[doc.category] = (counts[doc.category] || 0) + 1;
    });
    return Object.entries(counts).map(([name, count]) => ({ name, count }));
  }, []);

  const filtered = useMemo(() => {
    let result = documents;
    if (activeFilter !== 'All') {
      result = result.filter((doc) => doc.category === activeFilter);
    }
    if (search.trim()) {
      const q = search.trim().toLowerCase();
      result = result.filter(
        (doc) =>
          doc.name.toLowerCase().includes(q) ||
          doc.category.toLowerCase().includes(q),
      );
    }
    return result;
  }, [activeFilter, search]);

  const filters = [
    { name: 'All', count: documents.length },
    ...categories,
  ];

  return (
    <section
      id="documents"
      className="scroll-mt-20 bg-bg py-16 sm:py-20"
      aria-labelledby="documents-heading"
    >
      <div className="mx-auto max-w-[1152px] px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-10">
          <h2
            id="documents-heading"
            className="font-heading text-3xl sm:text-4xl font-bold text-navy mb-3"
          >
            Documents
          </h2>
          <p className="text-gray-500 max-w-xl mx-auto">
            Official registration certificates, organizational policies, and legal documents of Blue
            Sky Rescue Nepal — Nepal's trusted volunteer rescue organization.
          </p>
        </div>

        {/* Filter tabs + Search */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-6">
          <div className="flex items-center gap-1 bg-white rounded-full border border-gray-200 p-1 shadow-sm">
            {filters.map((f) => (
              <button
                key={f.name}
                type="button"
                onClick={() => setActiveFilter(f.name)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-colors duration-150 cursor-pointer ${
                  activeFilter === f.name
                    ? 'bg-navy text-white shadow-sm'
                    : 'text-gray-500 hover:text-navy hover:bg-gray-50'
                }`}
              >
                {f.name} ({f.count})
              </button>
            ))}
          </div>

          <div className="relative w-full sm:w-auto">
            <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400">
              <SearchIcon />
            </span>
            <input
              type="search"
              placeholder="Search documents..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full sm:w-[220px] h-10 pl-10 pr-4 rounded-lg border border-gray-200 bg-white text-sm text-navy placeholder:text-gray-400 outline-none focus:border-navy/40 focus:ring-2 focus:ring-navy/10 transition-all"
            />
          </div>
        </div>

        {/* Desktop table */}
        <div className="hidden sm:block bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
          <table className="w-full text-left">
            <caption className="sr-only">
              Organizational documents available for download
            </caption>
            <thead>
              <tr className="bg-gray-50/80 border-b border-gray-200">
                <th scope="col" className="py-3.5 px-6 text-xs font-semibold uppercase tracking-wider text-gray-500">
                  Document
                </th>
                <th scope="col" className="py-3.5 px-6 text-xs font-semibold uppercase tracking-wider text-gray-500">
                  Category
                </th>
                <th scope="col" className="py-3.5 px-6 text-xs font-semibold uppercase tracking-wider text-gray-500">
                  Year
                </th>
                <th scope="col" className="py-3.5 px-6 text-xs font-semibold uppercase tracking-wider text-gray-500">
                  Size
                </th>
                <th scope="col" className="py-3.5 px-6 text-xs font-semibold uppercase tracking-wider text-gray-500 text-right">
                  Action
                </th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((doc) => (
                <DocumentRow key={doc.id} doc={doc} />
              ))}
              {filtered.length === 0 && (
                <tr>
                  <td colSpan={5} className="py-12 text-center text-gray-400 text-sm">
                    No documents found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {/* Mobile stacked cards */}
        <div className="sm:hidden grid gap-3">
          {filtered.map((doc) => (
            <DocumentCard key={doc.id} doc={doc} />
          ))}
          {filtered.length === 0 && (
            <p className="text-center text-gray-400 text-sm py-8">No documents found.</p>
          )}
        </div>
      </div>
    </section>
  );
}

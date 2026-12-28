import { documents } from '../../data/documentsData';

const categoryColors = {
  Certificates: 'bg-blue-100 text-blue-800',
  Policies: 'bg-amber-100 text-amber-800',
  Reports: 'bg-green-100 text-green-800',
};

function DownloadIcon() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 20 20"
      fill="currentColor"
      className="w-4 h-4"
      aria-hidden="true"
    >
      <path d="M10.75 2.75a.75.75 0 0 0-1.5 0v8.614L6.295 8.235a.75.75 0 1 0-1.09 1.03l4.25 4.5a.75.75 0 0 0 1.09 0l4.25-4.5a.75.75 0 0 0-1.09-1.03l-2.955 3.129V2.75Z" />
      <path d="M3.5 12.75a.75.75 0 0 0-1.5 0v2.5A2.75 2.75 0 0 0 4.75 18h10.5A2.75 2.75 0 0 0 18 15.25v-2.5a.75.75 0 0 0-1.5 0v2.5c0 .69-.56 1.25-1.25 1.25H4.75c-.69 0-1.25-.56-1.25-1.25v-2.5Z" />
    </svg>
  );
}

function DocumentRow({ doc }) {
  return (
    <tr className="border-b border-gray-100 last:border-b-0 hover:bg-gray-50/50 transition-colors">
      <td className="py-4 px-6 font-medium text-navy text-sm">{doc.name}</td>
      <td className="py-4 px-6">
        <span
          className={`inline-block px-3 py-1 rounded-full text-xs font-semibold ${categoryColors[doc.category] || 'bg-gray-100 text-gray-800'}`}
        >
          {doc.category}
        </span>
      </td>
      <td className="py-4 px-6 text-gray-500 text-sm tabular-nums">{doc.year}</td>
      <td className="py-4 px-6 text-right">
        <a
          href={doc.file}
          download={doc.filename}
          className="inline-flex items-center gap-2 px-4 py-2 bg-navy text-white text-sm font-medium rounded-lg hover:bg-navy/90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy transition-colors"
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
      <div className="flex items-center justify-between mb-3">
        <span
          className={`inline-block px-3 py-1 rounded-full text-xs font-semibold ${categoryColors[doc.category] || 'bg-gray-100 text-gray-800'}`}
        >
          {doc.category}
        </span>
        <span className="text-gray-400 text-sm tabular-nums">{doc.year}</span>
      </div>
      <h3 className="font-heading font-semibold text-navy text-base mb-4">{doc.name}</h3>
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
  return (
    <section
      id="documents"
      className="scroll-mt-20 bg-bg py-16 sm:py-20"
      aria-labelledby="documents-heading"
    >
      <div className="mx-auto max-w-[1152px] px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2
            id="documents-heading"
            className="font-heading text-3xl sm:text-4xl font-bold text-navy mb-3"
          >
            Documents
          </h2>
          <p className="text-gray-500 max-w-xl mx-auto">
            Official registration certificates, organizational policies, and legal documents of Blue Sky Rescue Nepal — Nepal's trusted volunteer rescue organization.
          </p>
        </div>

        {/* Desktop table — hidden below 640px */}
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
                <th scope="col" className="py-3.5 px-6 text-xs font-semibold uppercase tracking-wider text-gray-500 text-right">
                  Action
                </th>
              </tr>
            </thead>
            <tbody>
              {documents.map((doc) => (
                <DocumentRow key={doc.id} doc={doc} />
              ))}
            </tbody>
          </table>
        </div>

        {/* Mobile stacked cards — visible below 640px */}
        <div className="sm:hidden grid gap-3">
          {documents.map((doc) => (
            <DocumentCard key={doc.id} doc={doc} />
          ))}
        </div>
      </div>
    </section>
  );
}

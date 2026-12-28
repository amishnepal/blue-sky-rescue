import { navLinks } from '../../data/navLinks';
import { footerDescription, contactInfo } from '../../data/footerData';

function LocationIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4 shrink-0" aria-hidden="true">
      <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
      <circle cx="12" cy="10" r="3" />
    </svg>
  );
}

function PhoneIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4 shrink-0" aria-hidden="true">
      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
    </svg>
  );
}

function EmailIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4 shrink-0" aria-hidden="true">
      <rect x="2" y="4" width="20" height="16" rx="2" />
      <polyline points="22,4 12,13 2,4" />
    </svg>
  );
}

function AsteriskIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4 shrink-0" aria-hidden="true">
      <line x1="12" y1="2" x2="12" y2="22" />
      <line x1="4.93" y1="4.93" x2="19.07" y2="19.07" />
      <line x1="19.07" y1="4.93" x2="4.93" y2="19.07" />
    </svg>
  );
}

export default function Footer() {
  return (
    <footer className="bg-[#081B33] text-white">
      <div className="mx-auto max-w-[1152px] px-4 sm:px-6 lg:px-8 pt-16">
        {/* Columns */}
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-[1fr_auto_auto] lg:gap-x-20">

          {/* Column 1 — Brand */}
          <div className="max-w-[440px]">
            <a href="#home" className="inline-flex items-center gap-2 no-underline mb-5">
              <div className="w-10 h-10 shrink-0" aria-hidden="true">
                <svg viewBox="0 0 40 40" xmlns="http://www.w3.org/2000/svg" className="w-full h-full block">
                  <rect width="40" height="40" rx="8" fill="#0B2545" />
                  <path d="M8 30L15 16L22 30H8Z" fill="#4A90D9" opacity="0.7" />
                  <path d="M16 30L24 14L32 30H16Z" fill="#6BB5FF" opacity="0.8" />
                  <circle cx="30" cy="12" r="4" fill="#FF6B1A" opacity="0.9" />
                  <path d="M6 26Q20 22 34 26" stroke="#fff" strokeWidth="1.2" fill="none" opacity="0.5" />
                </svg>
              </div>
              <span className="font-heading text-lg font-semibold text-white">
                Blue Sky Rescue Nepal
              </span>
            </a>
            <p className="text-gray-400 text-sm leading-relaxed">
              {footerDescription}
            </p>
          </div>

          {/* Column 2 — Quick Links */}
          <nav aria-label="Footer">
            <h2 className="font-heading text-lg font-semibold text-white mb-5">
              Quick Links
            </h2>
            <ul className="list-none m-0 p-0 flex flex-col gap-3">
              {navLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-gray-400 text-sm no-underline hover:text-white transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-orange focus-visible:outline-offset-2 focus-visible:rounded-sm inline-block min-h-[44px] sm:min-h-0 leading-[44px] sm:leading-normal"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {/* Column 3 — Contact */}
          <div>
            <h2 className="font-heading text-lg font-semibold text-white mb-5">
              Contact
            </h2>
            <address className="not-italic flex flex-col gap-3.5">
              <span className="flex items-center gap-2.5 text-gray-400 text-sm">
                <span className="text-blue-400"><LocationIcon /></span>
                {contactInfo.address}
              </span>
              <span className="flex items-center gap-2.5 text-gray-400 text-sm">
                <span className="text-blue-400"><PhoneIcon /></span>
                {contactInfo.phone}
              </span>
              <a
                href={`mailto:${contactInfo.email}`}
                className="flex items-center gap-2.5 text-gray-400 text-sm no-underline hover:text-white transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-orange focus-visible:outline-offset-2 focus-visible:rounded-sm"
              >
                <span className="text-blue-400"><EmailIcon /></span>
                {contactInfo.email}
              </a>
              <span className="flex items-center gap-2.5 text-orange font-semibold text-sm">
                <span className="text-orange"><AsteriskIcon /></span>
                Emergency Hotline: {contactInfo.emergencyHotline}
              </span>
            </address>
          </div>
        </div>

        {/* Divider + Copyright */}
        <hr className="border-t border-white/10 mt-12" />
        <p className="text-gray-500 text-sm text-center py-6">
          &copy; {new Date().getFullYear()} Blue Sky Rescue Nepal. All rights reserved.
        </p>
      </div>
    </footer>
  );
}

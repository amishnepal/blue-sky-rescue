import { useState, useEffect, useRef, useCallback } from 'react';
import { navLinks } from '../../data/navLinks';

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeHash, setActiveHash] = useState(window.location.hash || '#home');
  const navRef = useRef(null);
  const menuId = 'navbar-mobile-menu';

  useEffect(() => {
    const onHash = () => setActiveHash(window.location.hash || '#home');
    window.addEventListener('hashchange', onHash);
    return () => window.removeEventListener('hashchange', onHash);
  }, []);

  const closeMenu = useCallback(() => setMenuOpen(false), []);

  useEffect(() => {
    const onResize = () => { if (window.innerWidth >= 1024) closeMenu(); };
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, [closeMenu]);

  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e) => { if (e.key === 'Escape') closeMenu(); };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [menuOpen, closeMenu]);

  useEffect(() => {
    if (!menuOpen) return;
    const onClick = (e) => {
      if (navRef.current && !navRef.current.contains(e.target)) closeMenu();
    };
    document.addEventListener('mousedown', onClick);
    return () => document.removeEventListener('mousedown', onClick);
  }, [menuOpen, closeMenu]);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [menuOpen]);

  const handleLinkClick = (href) => {
    setActiveHash(href);
    closeMenu();
  };

  return (
    <header className="sticky top-0 left-0 right-0 z-50 bg-white border-b border-border-light" ref={navRef}>
      <nav className="flex items-center justify-between max-w-[1152px] mx-auto px-10 h-20 max-lg:px-6 max-lg:h-16 max-sm:px-4" aria-label="Main navigation">

        {/* Logo */}
        <a href="#home" className="flex items-center gap-2 shrink-0 no-underline" onClick={() => handleLinkClick('#home')}>
          <div className="w-10 h-10 shrink-0 max-lg:w-9 max-lg:h-9 max-sm:w-[34px] max-sm:h-[34px]" aria-hidden="true">
            <svg viewBox="0 0 40 40" xmlns="http://www.w3.org/2000/svg" className="w-full h-full block">
              <rect width="40" height="40" rx="8" fill="#0B2545" />
              <path d="M8 30L15 16L22 30H8Z" fill="#4A90D9" opacity="0.7" />
              <path d="M16 30L24 14L32 30H16Z" fill="#6BB5FF" opacity="0.8" />
              <circle cx="30" cy="12" r="4" fill="#FF6B1A" opacity="0.9" />
              <path d="M6 26Q20 22 34 26" stroke="#fff" strokeWidth="1.2" fill="none" opacity="0.5" />
            </svg>
          </div>
          <span className="font-heading text-lg font-semibold text-navy whitespace-nowrap leading-tight max-lg:text-[17px] max-sm:text-[16px] max-[379px]:text-sm">
            Blue Sky Rescue Nepal
          </span>
        </a>

        {/* Desktop nav links */}
        <ul className="flex items-center gap-8 list-none m-0 p-0 max-lg:hidden">
          {navLinks.map((link) => (
            <li key={link.label}>
              <a
                href={link.href}
                className={`font-body text-sm font-medium whitespace-nowrap py-1.5 no-underline transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-navy focus-visible:outline-offset-4 focus-visible:rounded-sm ${
                  activeHash === link.href
                    ? 'text-navy font-semibold'
                    : 'text-gray-nav hover:text-navy'
                }`}
                aria-current={activeHash === link.href ? 'page' : undefined}
                onClick={() => handleLinkClick(link.href)}
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        {/* Right side */}
        <div className="flex items-center gap-4 shrink-0">
          <a
            href="#join-us"
            className="inline-flex items-center justify-center h-10 px-6 font-body text-sm font-semibold text-navy bg-orange rounded-lg no-underline cursor-pointer whitespace-nowrap transition-colors duration-150 hover:bg-orange-dark active:scale-[0.97] focus-visible:outline-2 focus-visible:outline-navy focus-visible:outline-offset-3 max-sm:hidden"
            onClick={() => handleLinkClick('#join-us')}
          >
            Join Us
          </a>

          {/* Hamburger */}
          <button
            type="button"
            className="hidden max-lg:flex flex-col justify-center items-center gap-[5px] w-11 h-11 p-0 bg-transparent border-none cursor-pointer focus-visible:outline-2 focus-visible:outline-navy focus-visible:outline-offset-2 focus-visible:rounded"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={menuOpen}
            aria-controls={menuId}
          >
            <span className={`block w-[22px] h-0.5 bg-navy rounded-sm transition-transform duration-200 origin-center ${menuOpen ? 'translate-y-[7px] rotate-45' : ''}`} />
            <span className={`block w-[22px] h-0.5 bg-navy rounded-sm transition-opacity duration-200 ${menuOpen ? 'opacity-0' : ''}`} />
            <span className={`block w-[22px] h-0.5 bg-navy rounded-sm transition-transform duration-200 origin-center ${menuOpen ? '-translate-y-[7px] -rotate-45' : ''}`} />
          </button>
        </div>
      </nav>

      {/* Mobile menu */}
      <div
        id={menuId}
        className={`absolute top-full left-0 right-0 bg-white border-b border-border-light shadow-lg max-h-[calc(100dvh-64px)] overflow-y-auto overscroll-contain transition-all duration-200 ${
          menuOpen
            ? 'opacity-100 visible translate-y-0'
            : 'opacity-0 invisible -translate-y-2 pointer-events-none'
        } px-6 pb-6 pt-2 max-sm:px-4 max-sm:pb-5`}
        aria-hidden={!menuOpen}
      >
        <ul className="list-none m-0 p-0 flex flex-col">
          {navLinks.map((link) => (
            <li key={link.label}>
              <a
                href={link.href}
                className={`flex items-center min-h-12 px-4 py-3 font-body text-[15px] font-medium no-underline rounded-lg transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-navy focus-visible:outline-offset-[-2px] ${
                  activeHash === link.href
                    ? 'text-navy font-semibold bg-[#f0f4ff]'
                    : 'text-gray-nav hover:text-navy hover:bg-gray-100'
                }`}
                aria-current={activeHash === link.href ? 'page' : undefined}
                tabIndex={menuOpen ? 0 : -1}
                onClick={() => handleLinkClick(link.href)}
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>
        <a
          href="#join-us"
          className="hidden max-sm:flex mt-3 h-12 items-center justify-center font-body text-[15px] font-semibold text-navy bg-orange rounded-lg no-underline text-center cursor-pointer transition-colors duration-150 hover:bg-orange-dark focus-visible:outline-2 focus-visible:outline-navy focus-visible:outline-offset-3"
          tabIndex={menuOpen ? 0 : -1}
          onClick={() => handleLinkClick('#join-us')}
        >
          Join Us
        </a>
      </div>
    </header>
  );
}

export default Navbar;

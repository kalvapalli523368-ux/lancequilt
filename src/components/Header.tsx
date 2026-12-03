import { useState } from 'react';
import { COMPANY_INFO } from '../data/lancequiltData';
import './Header.css';

interface HeaderProps {
  onSelectInquiryMode: (mode: 'project' | 'hiring') => void;
}

const NAV_ITEMS = [
  { label: 'Electronics', href: '#electronics' },
  { label: 'IoT Consulting', href: '#iot' },
  { label: 'Recruitment', href: '#recruitment' },
  { label: 'Contact', href: '#contact' },
];

export function Header({ onSelectInquiryMode }: HeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false);

  const handleContactClick = () => {
    onSelectInquiryMode('project');
    setMenuOpen(false);
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <header className="site-header">
      <div className="container header-main__inner">
        <a href="#top" className="brand-mark" aria-label="Lancequilt Home">
          <svg
            width="30"
            height="30"
            viewBox="0 0 32 32"
            fill="none"
            aria-hidden="true"
          >
            <rect width="32" height="32" fill="#14171A" />
            <path
              d="M7 7V25H17"
              stroke="#F5F4EF"
              strokeWidth="2.2"
              strokeLinecap="square"
            />
            <path
              d="M13 13H21L25 17V25"
              stroke="#B84A24"
              strokeWidth="2.2"
              strokeLinecap="square"
            />
            <circle cx="13" cy="13" r="2" fill="#F5F4EF" />
            <circle cx="25" cy="25" r="2" fill="#B84A24" />
            <circle cx="23" cy="9" r="1.5" fill="#F5F4EF" />
          </svg>
          <span className="brand-mark__name">{COMPANY_INFO.name}</span>
        </a>

        <nav className="header-nav" aria-label="Primary Navigation">
          {NAV_ITEMS.map((item) => (
            <a key={item.href} href={item.href} className="header-nav__link">
              {item.label}
            </a>
          ))}
        </nav>

        <div className="header-actions">
          <button
            type="button"
            className="btn btn--primary"
            onClick={handleContactClick}
          >
            Get in Touch
          </button>
          <button
            type="button"
            className="menu-toggle"
            aria-expanded={menuOpen}
            aria-controls="mobile-nav-drawer"
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            {menuOpen ? 'Close' : 'Menu'}
          </button>
        </div>
      </div>

      <div
        id="mobile-nav-drawer"
        className={`mobile-drawer ${menuOpen ? 'is-open' : ''}`}
      >
        <nav className="mobile-drawer__links" aria-label="Mobile Navigation">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="mobile-drawer__link"
              onClick={() => setMenuOpen(false)}
            >
              {item.label}
            </a>
          ))}
        </nav>
        <button
          type="button"
          className="btn btn--primary"
          style={{ width: '100%' }}
          onClick={handleContactClick}
        >
          Get in Touch
        </button>
      </div>
    </header>
  );
}

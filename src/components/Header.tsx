import { useState } from 'react';
import logoImg from '../assets/logo.jpg';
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
          <img
            src={logoImg}
            alt="Lancequilt logo"
            className="brand-mark__logo"
          />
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

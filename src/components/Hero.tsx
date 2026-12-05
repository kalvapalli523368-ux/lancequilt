import { COMPANY_INFO, PRACTICE_SECTIONS } from '../data/lancequiltData';
import './Hero.css';

interface HeroProps {
  onSelectInquiryMode: (mode: 'project' | 'hiring') => void;
}

export function Hero({ onSelectInquiryMode }: HeroProps) {
  const handleEngageClick = (mode: 'project' | 'hiring') => {
    onSelectInquiryMode(mode);
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="top" className="hero">
      <div className="container hero__grid">
        <div>
          <div className="hero__eyebrow">
            <span className="hero__eyebrow-rule" aria-hidden="true" />
            <span className="mono-label">{COMPANY_INFO.shortLocation}</span>
          </div>

          <h1 className="hero__headline">
            Hardware systems, connected devices, and the{' '}
            <span className="hero__headline-accent">engineers</span> behind
            them.
          </h1>

          <p className="hero__summary">
            Lancequilt builds board-level electronics, deploys industrial IoT
            architectures, and places practitioner-vetted embedded talent.
          </p>

          <div className="hero__actions">
            <button
              type="button"
              className="btn btn--primary"
              onClick={() => handleEngageClick('project')}
            >
              Start a Project
            </button>
            <button
              type="button"
              className="btn btn--secondary"
              onClick={() => handleEngageClick('hiring')}
            >
              Hire Engineers
            </button>
          </div>
        </div>

        <aside className="hero-panel" aria-label="Lancequilt Practice Overview">
          <div className="hero-panel__top">
            <span className="hero-panel__tag">PRACTICE INDEX</span>
            <span className="hero-panel__loc">HYD · 500081</span>
          </div>

          <div className="hero-panel__graphic">
            <svg
              viewBox="0 0 380 96"
              fill="none"
              role="img"
              aria-label="PCB trace and telemetry signal motif"
            >
              {/* Subtle reference lines */}
              <line x1="0" y1="48" x2="380" y2="48" stroke="#25326B" strokeDasharray="3 3" />
              <line x1="126" y1="8" x2="126" y2="88" stroke="#25326B" />
              <line x1="254" y1="8" x2="254" y2="88" stroke="#25326B" />

              {/* PCB routed path */}
              <path
                d="M12 68H58L78 48H126"
                stroke="#9DB0CE"
                strokeWidth="1.8"
                strokeLinecap="square"
              />
              <circle cx="12" cy="68" r="3.5" fill="#9DB0CE" />
              <circle cx="126" cy="48" r="4" fill="#0EA5E9" />

              {/* Digital / telemetry pulse */}
              <path
                d="M126 48H152V24H180V66H206V34H228V48H254"
                stroke="#38BDF8"
                strokeWidth="2"
                strokeLinecap="square"
              />
              <circle cx="254" cy="48" r="4" fill="#F1F5F9" />

              {/* Engineering bench nodes */}
              <path
                d="M254 48H298L318 28H368"
                stroke="#9DB0CE"
                strokeWidth="1.8"
                strokeLinecap="square"
              />
              <path
                d="M254 48H298L318 68H368"
                stroke="#47598F"
                strokeWidth="1.6"
                strokeLinecap="square"
              />
              <circle cx="368" cy="28" r="3.5" fill="#38BDF8" />
              <circle cx="368" cy="68" r="3.5" fill="#9DB0CE" />
            </svg>
          </div>

          <nav className="hero-panel__nav" aria-label="Practice Sections">
            {PRACTICE_SECTIONS.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                className="hero-panel__item"
              >
                <span className="hero-panel__item-left">
                  <span className="hero-panel__num">{item.index}</span>
                  <span className="hero-panel__name">{item.label}</span>
                </span>
                <span className="hero-panel__arrow" aria-hidden="true">
                  →
                </span>
              </a>
            ))}
          </nav>
        </aside>
      </div>
    </section>
  );
}

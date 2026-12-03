import { useState, type FormEvent } from 'react';
import { COMPANY_INFO } from '../data/lancequiltData';
import './ContactSection.css';

interface ContactSectionProps {
  inquiryMode: 'project' | 'hiring';
  onChangeMode: (mode: 'project' | 'hiring') => void;
  domainOrRole: string;
  onChangeDomainOrRole: (val: string) => void;
  details: string;
  onChangeDetails: (val: string) => void;
  receipt: string | null;
  onChangeReceipt: (val: string | null) => void;
}

export function ContactSection({
  inquiryMode,
  onChangeMode,
  domainOrRole,
  onChangeDomainOrRole,
  details,
  onChangeDetails,
  receipt,
  onChangeReceipt,
}: ContactSectionProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');
  const [copied, setCopied] = useState(false);

  const handleModeSwitch = (mode: 'project' | 'hiring') => {
    setError('');
    onChangeMode(mode);
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !details.trim()) {
      setError('Please enter your name, email, and a short message.');
      return;
    }
    setError('');

    const summary = [
      `LANCEQUILT // ${inquiryMode === 'project' ? 'PROJECT INQUIRY' : 'RECRUITMENT INQUIRY'}`,
      `From: ${name.trim()} (${email.trim()})`,
      `${inquiryMode === 'project' ? 'Area' : 'Role'}: ${domainOrRole}`,
      `Message:\n${details.trim()}`,
    ].join('\n');

    onChangeReceipt(summary);
    setCopied(false);
  };

  const handleCopy = async () => {
    if (!receipt) return;
    try {
      await navigator.clipboard.writeText(receipt);
      setCopied(true);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section id="contact" className="contact-section">
      <div className="container">
        <div className="section-header">
          <div>
            <span className="mono-label mono-label--copper">CONTACT</span>
          </div>
          <div>
            <h2 className="section-title">Work with Lancequilt.</h2>
            <p className="section-lead">
              Reach out to our Hyderabad team for electronics consulting, IoT
              deployments, or technical hiring.
            </p>
          </div>
        </div>

        <div className="contact-grid">
          <div className="office-card">
            <div className="office-card__block">
              <span className="mono-label mono-label--copper">OFFICE</span>
              <address className="office-card__address">
                {COMPANY_INFO.name}
                {COMPANY_INFO.addressLines.map((line) => (
                  <span key={line} style={{ display: 'block' }}>
                    {line}
                  </span>
                ))}
              </address>
            </div>

            <div className="office-card__block office-meta-grid">
              <div className="office-meta-item">
                <span className="mono-label">Email</span>
                <span className="office-meta-item__val">
                  <a href={`mailto:${COMPANY_INFO.email}`}>
                    {COMPANY_INFO.email}
                  </a>
                </span>
              </div>
              <div className="office-meta-item">
                <span className="mono-label">Hours</span>
                <span className="office-meta-item__val">
                  {COMPANY_INFO.hours}
                </span>
              </div>
            </div>
          </div>

          <div className="inquiry-box">
            <div className="inquiry-mode-tabs" role="tablist">
              <button
                type="button"
                role="tab"
                aria-selected={inquiryMode === 'project'}
                className={`inquiry-mode-tab ${inquiryMode === 'project' ? 'is-active' : ''}`}
                onClick={() => handleModeSwitch('project')}
              >
                <span className="inquiry-mode-tab__label">
                  Electronics / IoT Project
                </span>
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={inquiryMode === 'hiring'}
                className={`inquiry-mode-tab ${inquiryMode === 'hiring' ? 'is-active' : ''}`}
                onClick={() => handleModeSwitch('hiring')}
              >
                <span className="inquiry-mode-tab__label">
                  Technical Recruitment
                </span>
              </button>
            </div>

            {receipt ? (
              <div className="submission-receipt">
                <span className="submission-receipt__badge">
                  Inquiry Ready
                </span>
                <h3>Summary prepared for {COMPANY_INFO.email}</h3>
                <p>Send directly via your email app or copy the text below.</p>
                <pre className="submission-receipt__pre">{receipt}</pre>
                <div className="submission-receipt__actions">
                  <a
                    href={`mailto:${COMPANY_INFO.email}?subject=${encodeURIComponent(
                      `Lancequilt Inquiry — ${domainOrRole}`,
                    )}&body=${encodeURIComponent(receipt)}`}
                    className="btn btn--copper"
                  >
                    Send via Email
                  </a>
                  <button
                    type="button"
                    className="btn btn--secondary"
                    onClick={handleCopy}
                  >
                    {copied ? 'Copied' : 'Copy'}
                  </button>
                  <button
                    type="button"
                    className="btn btn--secondary"
                    onClick={() => onChangeReceipt(null)}
                  >
                    Edit
                  </button>
                </div>
              </div>
            ) : (
              <form className="inquiry-form" onSubmit={handleSubmit} noValidate>
                <div className="form-grid">
                  <div className="form-field">
                    <label htmlFor="lq-name">Name *</label>
                    <input
                      id="lq-name"
                      type="text"
                      placeholder="Your name"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                    />
                  </div>
                  <div className="form-field">
                    <label htmlFor="lq-email">Work Email *</label>
                    <input
                      id="lq-email"
                      type="email"
                      placeholder="name@company.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                    />
                  </div>

                  <div className="form-field form-field--full">
                    <label htmlFor="lq-domain">
                      {inquiryMode === 'project' ? 'Practice Area' : 'Role'}
                    </label>
                    {inquiryMode === 'project' ? (
                      <select
                        id="lq-domain"
                        value={domainOrRole}
                        onChange={(e) => onChangeDomainOrRole(e.target.value)}
                      >
                        <option>Electronics &amp; PCB Design</option>
                        <option>IoT Firmware &amp; Consulting</option>
                        <option>End-to-End Hardware + IoT</option>
                      </select>
                    ) : (
                      <select
                        id="lq-domain"
                        value={domainOrRole}
                        onChange={(e) => onChangeDomainOrRole(e.target.value)}
                      >
                        <option>Embedded Firmware Engineer</option>
                        <option>PCB Layout &amp; Hardware Engineer</option>
                        <option>Embedded Linux / IoT Architect</option>
                      </select>
                    )}
                  </div>

                  <div className="form-field form-field--full">
                    <label htmlFor="lq-details">Brief Details *</label>
                    <textarea
                      id="lq-details"
                      rows={4}
                      placeholder={
                        inquiryMode === 'project'
                          ? 'Tell us about your hardware, IoT goals, and timeline...'
                          : 'Share the role, core stack, and hiring timeline...'
                      }
                      value={details}
                      onChange={(e) => onChangeDetails(e.target.value)}
                    />
                  </div>
                </div>

                {error && <p className="form-error">{error}</p>}

                <div className="form-actions">
                  <button type="submit" className="btn btn--copper">
                    Prepare Inquiry
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

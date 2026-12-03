import { COMPANY_INFO } from '../data/lancequiltData';
import './Footer.css';

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-grid">
          <div>
            <p className="footer-brand">{COMPANY_INFO.name}</p>
            <p className="footer-desc">
              Electronics engineering, IoT consulting, and technical recruitment
              in Hyderabad.
            </p>
          </div>

          <div>
            <h3 className="footer-heading">Sections</h3>
            <ul className="footer-links">
              <li>
                <a href="#electronics">Electronics</a>
              </li>
              <li>
                <a href="#iot">IoT Consulting</a>
              </li>
              <li>
                <a href="#recruitment">Recruitment</a>
              </li>
              <li>
                <a href="#contact">Contact</a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="footer-heading">Address</h3>
            <address className="footer-address">
              {COMPANY_INFO.addressLines.map((line) => (
                <span key={line} style={{ display: 'block' }}>
                  {line}
                </span>
              ))}
            </address>
          </div>
        </div>

        <div className="footer-bottom">
          <span>
            © {new Date().getFullYear()} {COMPANY_INFO.name}.
          </span>
          <span>{COMPANY_INFO.footerLocation}</span>
        </div>
      </div>
    </footer>
  );
}

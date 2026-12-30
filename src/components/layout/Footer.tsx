import { Mail, MapPin, Phone } from 'lucide-react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { FOOTER_DATA } from '../../data/footer';
import { BRAND } from '../../data/site';

interface FooterProps {
  onRequestBrochure?: () => void;
}

export function Footer({ onRequestBrochure }: FooterProps) {
  const location = useLocation();
  const navigate = useNavigate();
  const isHome = location.pathname === '/';

  const resolveAnchorHref = (href: string) => (isHome ? href : `/${href}`);

  const handleAnchor = (href: string, isBrochureTrigger?: boolean) => {
    if (isBrochureTrigger && onRequestBrochure) {
      onRequestBrochure();
    }
    if (!isHome) {
      navigate(`/${href}`);
      return;
    }
    document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer className="ax-footer">
      <div className="container">
        <div className="ax-footer-grid">
          <div>
            <div className="ax-footer-brand">
              <img src={BRAND.logoSrc} alt={BRAND.logoAlt} width={38} height={28} />
              <span className="ax-footer-brand-name">{BRAND.name}</span>
            </div>
            <p className="ax-footer-summary">{FOOTER_DATA.summary}</p>
            <div className="ax-footer-tagline">
              <span className="ax-ft-r">Connected</span> ·{' '}
              <span className="ax-ft-o">Intelligent</span> ·{' '}
              <span className="ax-ft-g">Healthcare</span>
            </div>
          </div>

          <div>
            <div className="ax-footer-col-title">Experience</div>
            <ul className="ax-footer-links">
              <li>
                <a
                  href={resolveAnchorHref('#top')}
                  onClick={(e) => {
                    e.preventDefault();
                    handleAnchor('#top');
                  }}
                >
                  Opening
                </a>
              </li>
              <li>
                <a
                  href={resolveAnchorHref('#ecosystem')}
                  onClick={(e) => {
                    e.preventDefault();
                    handleAnchor('#ecosystem');
                  }}
                >
                  Ecosystem
                </a>
              </li>
              <li>
                <a
                  href={resolveAnchorHref('#workflow')}
                  onClick={(e) => {
                    e.preventDefault();
                    handleAnchor('#workflow');
                  }}
                >
                  Patient journey
                </a>
              </li>
              <li>
                <a
                  href={resolveAnchorHref('#workspaces')}
                  onClick={(e) => {
                    e.preventDefault();
                    handleAnchor('#workspaces');
                  }}
                >
                  Nine workspaces
                </a>
              </li>
              <li>
                <a
                  href={resolveAnchorHref('#ai-capabilities')}
                  onClick={(e) => {
                    e.preventDefault();
                    handleAnchor('#ai-capabilities');
                  }}
                >
                  AI Command Centre
                </a>
              </li>
            </ul>
          </div>

          <div>
            <div className="ax-footer-col-title">Explore</div>
            <ul className="ax-footer-links">
              {FOOTER_DATA.companyLinks.map((item) => (
                <li key={item.label}>
                  {item.isRoute ? (
                    <Link to={item.href}>{item.label}</Link>
                  ) : (
                    <a
                      href={resolveAnchorHref(item.href)}
                      onClick={(e) => {
                        e.preventDefault();
                        handleAnchor(item.href, item.isBrochureTrigger);
                      }}
                    >
                      {item.label}
                    </a>
                  )}
                </li>
              ))}
            </ul>
          </div>

          <div>
            <div className="ax-footer-col-title">Contact</div>
            <ul className="ax-footer-links">
              {FOOTER_DATA.contactInfo.map((c) => (
                <li key={c.id} style={{ display: 'flex', alignItems: 'center', gap: 8, color: '#cbd5e1', fontSize: 13.5 }}>
                  {c.id === 'email' ? (
                    <Mail size={14} aria-hidden="true" />
                  ) : c.id === 'phone' ? (
                    <Phone size={14} aria-hidden="true" />
                  ) : (
                    <MapPin size={14} aria-hidden="true" />
                  )}
                  {c.href ? (
                    <a href={c.href}>{c.label}</a>
                  ) : (
                    <span>{c.label}</span>
                  )}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="ax-footer-watermark" aria-hidden="true">
          NEXTOSIS
        </div>

        <div className="ax-footer-bottom">
          <span>{FOOTER_DATA.copyright}</span>
          <div className="ax-footer-legal">
            {FOOTER_DATA.legalLinks.map((l) => (
              <Link key={l.label} to={l.href}>
                {l.label}
              </Link>
            ))}
          </div>
          <button
            type="button"
            className="ax-back-top"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          >
            Back to top ↑
          </button>
        </div>
      </div>
    </footer>
  );
}

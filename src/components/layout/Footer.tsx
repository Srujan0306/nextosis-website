import { Mail, MapPin, Phone } from 'lucide-react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { FOOTER_DATA } from '../../data/footer';
import { BRAND } from '../../data/site';
import { useScrollReveal } from '../../hooks/useScrollReveal';

interface FooterProps {
  onRequestBrochure?: () => void;
}

function SocialIcon({ name }: { name: string }) {
  switch (name) {
    case 'LinkedIn':
      return (
        <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
        </svg>
      );
    case 'Facebook':
      return (
        <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M14 13.5h2.5l1-4H14v-2c0-1.03 0-2 2-2h1.5V2.14c-.326-.043-1.557-.14-2.857-.14C11.928 2 10 3.657 10 6.7v2.8H7v4h3V22h4v-8.5z" />
        </svg>
      );
    case 'Instagram':
      return (
        <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M7.8 2h8.4C19.4 2 22 4.6 22 7.8v8.4a5.8 5.8 0 0 1-5.8 5.8H7.8C4.6 22 2 19.4 2 16.2V7.8A5.8 5.8 0 0 1 7.8 2m-.2 2A3.6 3.6 0 0 0 4 7.6v8.8C4 18.39 5.61 20 7.6 20h8.8a3.6 3.6 0 0 0 3.6-3.6V7.6C20 5.61 18.39 4 16.4 4H7.6m9.65 1.5a1.25 1.25 0 0 1 1.25 1.25A1.25 1.25 0 0 1 17.25 8 1.25 1.25 0 0 1 16 6.75a1.25 1.25 0 0 1 1.25-1.25M12 7a5 5 0 0 1 5 5 5 5 0 0 1-5 5 5 5 0 0 1-5-5 5 5 0 0 1 5-5m0 2a3 3 0 0 0-3 3 3 3 0 0 0 3 3 3 3 0 0 0 3-3 3 3 0 0 0-3-3z" />
        </svg>
      );
    case 'YouTube':
      return (
        <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M10 15l5.19-3L10 9v6m11.56-7.83c.13.47.22 1.1.28 1.9.07.8.1 1.49.1 2.09L22 12c0 2.19-.16 3.8-.44 4.83-.25.9-.83 1.48-1.73 1.73-.47.13-1.33.22-2.65.28-1.3.07-2.49.1-3.59.1L12 19c-4.19 0-6.8-.16-7.83-.44-.9-.25-1.48-.83-1.73-1.73-.13-.47-.22-1.1-.28-1.9-.07-.8-.1-1.49-.1-2.09L2 12c0-2.19.16-3.8.44-4.83.25-.9.83-1.48 1.73-1.73.47-.13 1.33-.22 2.65-.28 1.3-.07 2.49-.1 3.59-.1L12 5c4.19 0 6.8.16 7.83.44.9.25 1.48.83 1.73 1.73z" />
        </svg>
      );
    default:
      return (
        <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
        </svg>
      );
  }
}

function ContactIcon({ id }: { id: string }) {
  if (id === 'email') return <Mail size={15} aria-hidden="true" />;
  if (id === 'phone') return <Phone size={15} aria-hidden="true" />;
  return <MapPin size={15} aria-hidden="true" />;
}

export function Footer({ onRequestBrochure }: FooterProps) {
  const location = useLocation();
  const navigate = useNavigate();
  const isHome = location.pathname === '/';
  const { ref: footerRef, visible: footerVisible } = useScrollReveal<HTMLElement>(0.12);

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
    <footer
      ref={footerRef}
      className={`site-footer pjf-footer-dark s10-footer ${footerVisible ? 'is-revealed' : ''}`}
    >
      <div className="container">
        <div className="footer-grid">
          <div>
            <div className="footer-brand">
              <img
                src={BRAND.logoSrc}
                alt={BRAND.logoAlt}
                width={38}
                height={28}
              />
              <span className="footer-brand-name">{BRAND.name}</span>
            </div>
            <p className="footer-summary">{FOOTER_DATA.summary}</p>
            <div className="footer-socials">
              {FOOTER_DATA.socialLinks.map((social) => (
                <a
                  key={social.name}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="footer-social-link"
                  aria-label={social.ariaLabel}
                >
                  <SocialIcon name={social.name} />
                </a>
              ))}
            </div>
          </div>

          <div>
            <div className="footer-col-title">Products</div>
            <ul className="footer-links">
              {FOOTER_DATA.productLinks.map((item) => (
                <li key={item.label}>
                  <a
                    href={resolveAnchorHref(item.href)}
                    onClick={(e) => {
                      e.preventDefault();
                      handleAnchor(item.href);
                    }}
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <div className="footer-col-title">Company</div>
            <ul className="footer-links">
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
            <div className="footer-col-title">Contact</div>
            <ul className="footer-links footer-contact-list">
              {FOOTER_DATA.contactInfo.map((item) => (
                <li key={item.label} className="footer-contact-item">
                  <ContactIcon id={item.id} />
                  {item.href ? (
                    <a href={item.href}>{item.label}</a>
                  ) : (
                    <span>{item.label}</span>
                  )}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <p>{FOOTER_DATA.copyright}</p>
          <div className="footer-legal-links">
            {FOOTER_DATA.legalLinks.map((link) => (
              <Link key={link.label} to={link.href}>
                {link.label}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}

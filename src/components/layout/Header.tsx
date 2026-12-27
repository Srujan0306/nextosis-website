import { useEffect, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { BRAND, NAV_CTA, NAV_LINKS } from '../../data/site';

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  const isHome = location.pathname === '/';

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 10);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const resolveAnchorHref = (href: string) => (isHome ? href : `/${href}`);

  const handleAnchorClick = (href: string) => {
    setMenuOpen(false);
    if (!isHome) {
      navigate(`/${href}`);
      return;
    }
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      <a href="#main" className="skip-link">
        Skip to main content
      </a>
      <nav
        className={`navbar ${isScrolled ? 'is-scrolled' : ''}`}
        aria-label="Primary navigation"
      >
        <div className="container navbar-inner">
          <Link
            to="/"
            className="brand"
            aria-label={`${BRAND.name} home`}
            onClick={() => {
              setMenuOpen(false);
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
          >
            <img
              src={BRAND.logoSrc}
              alt={BRAND.logoAlt}
              width={42}
              height={31}
              className="brand-mark"
            />
            <span className="brand-text">
              <span className="brand-name">{BRAND.name}</span>
              <span className="brand-tagline">{BRAND.tagline}</span>
            </span>
          </Link>

          <button
            id="navToggle"
            type="button"
            className="nav-toggle"
            aria-expanded={menuOpen}
            aria-controls="navLinks"
            aria-label="Toggle navigation menu"
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            {menuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>

          <ul id="navLinks" className={`nav-links ${menuOpen ? 'open' : ''}`}>
            {NAV_LINKS.map((item) => (
              <li key={item.label}>
                {item.isRoute ? (
                  <Link
                    to={item.href}
                    className={`nav-link ${location.pathname === item.href ? 'active' : ''}`}
                    onClick={() => setMenuOpen(false)}
                  >
                    {item.label}
                  </Link>
                ) : (
                  <a
                    href={resolveAnchorHref(item.href)}
                    className="nav-link"
                    onClick={(e) => {
                      e.preventDefault();
                      handleAnchorClick(item.href);
                    }}
                  >
                    {item.label}
                  </a>
                )}
              </li>
            ))}
            <li>
              <a
                href={resolveAnchorHref(NAV_CTA.href)}
                className="contact-btn"
                onClick={(e) => {
                  e.preventDefault();
                  handleAnchorClick(NAV_CTA.href);
                }}
              >
                {NAV_CTA.label}
              </a>
            </li>
          </ul>
        </div>
      </nav>
    </>
  );
}

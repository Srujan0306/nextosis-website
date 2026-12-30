import { useEffect, useRef, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { ArrowRight, ChevronDown, Menu, X } from 'lucide-react';
import { BRAND } from '../../data/site';
import { PRODUCTS_LIST } from '../../data/products';
import { DynamicIcon } from '../common/DynamicIcon';

const CENTER_LINKS = [
  { label: 'Ecosystem', href: '#ecosystem' },
  { label: 'Journey', href: '#workflow' },
  { label: 'Workspaces', href: '#workspaces' },
  { label: 'Platform', href: '#platform' },
  { label: 'AI Centre', href: '#ai-capabilities' },
  { label: 'Security', href: '#security' },
];

const PRODUCT_TONE: Record<string, 'teal' | 'violet' | 'info' | 'success' | 'warning'> = {
  'nextosis-clinic': 'teal',
  'nextosis-hospital': 'teal',
  'nextosis-queue': 'warning',
  'nextosis-secure': 'info',
  'nextosis-visitor': 'warning',
  'nextosis-workforce': 'success',
  'nextosis-asset-inventory': 'teal',
  'nextosis-ai-integration': 'violet',
  'nextosis-mobile': 'success',
};

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [productsOpen, setProductsOpen] = useState(false);
  const [mobileProductsOpen, setMobileProductsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [scrollPct, setScrollPct] = useState(0);
  const [activeSection, setActiveSection] = useState<string>('');
  const dropdownRef = useRef<HTMLLIElement>(null);
  const closeTimerRef = useRef<number | null>(null);
  const openSourceRef = useRef<'hover' | 'click' | null>(null);
  const location = useLocation();
  const navigate = useNavigate();

  const isHome = location.pathname === '/';

  const openMenu = () => {
    if (closeTimerRef.current) {
      window.clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
    if (!productsOpen) {
      openSourceRef.current = 'hover';
    }
    setProductsOpen(true);
  };

  const scheduleCloseMenu = () => {
    if (openSourceRef.current === 'click') return;
    if (closeTimerRef.current) window.clearTimeout(closeTimerRef.current);
    closeTimerRef.current = window.setTimeout(() => {
      openSourceRef.current = null;
      setProductsOpen(false);
    }, 140);
  };

  useEffect(() => {
    const onScroll = () => {
      setIsScrolled(window.scrollY > 12);
      const doc = document.documentElement;
      const max = Math.max(doc.scrollHeight - window.innerHeight, 1);
      setScrollPct(Math.min(Math.max((window.scrollY / max) * 100, 0), 100));
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMenuOpen(false);
        openSourceRef.current = null;
        setProductsOpen(false);
      }
    };
    const onClickOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        openSourceRef.current = null;
        setProductsOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    document.addEventListener('mousedown', onClickOutside);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.removeEventListener('mousedown', onClickOutside);
    };
  }, []);

  useEffect(() => {
    setMenuOpen(false);
    setProductsOpen(false);
    if (!isHome) setActiveSection('');
  }, [location.pathname, isHome]);

  // Lightweight IntersectionObserver scroll-spy (homepage only)
  useEffect(() => {
    if (!isHome || typeof IntersectionObserver === 'undefined') return;
    const navIds = new Set(CENTER_LINKS.map((l) => l.href.replace(/^#/, '')));
    const trackedIds = [
      'top',
      'projects',
      'workflow',
      'contact',
      ...CENTER_LINKS.map((l) => l.href.replace(/^#/, '')),
    ];
    const elements = trackedIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el));
    if (elements.length === 0) return;

    const io = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        const topId = visible[0]?.target.id;
        if (!topId) return;
        const next = navIds.has(topId) ? `#${topId}` : '';
        setActiveSection((prev) => (prev === next ? prev : next));
      },
      { rootMargin: '-25% 0px -55% 0px', threshold: [0.05, 0.2, 0.4] },
    );

    elements.forEach((el) => io.observe(el));

    const onTopCheck = () => {
      if (window.scrollY < 240) {
        setActiveSection('');
      }
    };
    onTopCheck();
    window.addEventListener('scroll', onTopCheck, { passive: true });

    return () => {
      io.disconnect();
      window.removeEventListener('scroll', onTopCheck);
    };
  }, [isHome]);

  const resolveAnchorHref = (href: string) => (isHome ? href : `/${href}`);

  const handleAnchorClick = (href: string) => {
    setMenuOpen(false);
    setProductsOpen(false);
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
      <div className="ax-scroll-progress" aria-hidden="true">
        <div className="ax-scroll-progress-fill" style={{ width: `${scrollPct}%` }} />
      </div>
      <header
        className={`saas-nav ax-nav ${isScrolled ? 'is-scrolled' : ''}`}
        role="banner"
      >
        <div className="ax-nav-inner">
          {/* Left: Official Nextosis Logo (unchanged) */}
          <Link
            to="/"
            className="brand"
            aria-label={`${BRAND.name} home`}
            onClick={() => {
              setMenuOpen(false);
              setProductsOpen(false);
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
          >
            <img
              src={BRAND.logoSrc}
              alt={BRAND.logoAlt}
              width={40}
              height={30}
              className="brand-mark"
            />
            <span className="brand-text">
              <span className="brand-name">{BRAND.shortName}</span>
              <span className="brand-tagline">{BRAND.tagline}</span>
            </span>
          </Link>

          {/* Center: Desktop Navigation */}
          <nav className="saas-nav-center" aria-label="Primary navigation">
            <ul className="saas-nav-list">
              <li
                ref={dropdownRef}
                className="saas-nav-item--has-menu"
                onMouseEnter={openMenu}
                onMouseLeave={scheduleCloseMenu}
              >
                <button
                  type="button"
                  className={`saas-nav-link saas-nav-trigger ${productsOpen ? 'is-open' : ''}`}
                  aria-expanded={productsOpen}
                  aria-haspopup="true"
                  onClick={() => {
                    if (closeTimerRef.current) window.clearTimeout(closeTimerRef.current);
                    if (productsOpen && openSourceRef.current === 'hover') {
                      openSourceRef.current = 'click';
                      return;
                    }
                    const next = !productsOpen;
                    openSourceRef.current = next ? 'click' : null;
                    setProductsOpen(next);
                  }}
                >
                  <span>Products</span>
                  <ChevronDown size={14} aria-hidden="true" className="saas-chevron" />
                </button>

                {productsOpen && (
                  <div className="saas-mega-menu" role="menu" aria-label="Nextosis Products">
                    <div className="saas-mega-grid">
                      {PRODUCTS_LIST.map((product, idx) => {
                        const tone = PRODUCT_TONE[product.id] ?? 'teal';
                        return (
                          <a
                            key={product.id}
                            href={resolveAnchorHref(`#${product.id}`)}
                            role="menuitem"
                            className="saas-mega-item"
                            style={{ ['--menu-i' as string]: idx }}
                            onClick={(e) => {
                              e.preventDefault();
                              handleAnchorClick(`#${product.id}`);
                            }}
                          >
                            <span className={`saas-mega-icon saas-tone--${tone}`}>
                              <DynamicIcon name={product.iconName} size={17} />
                            </span>
                            <span className="saas-mega-copy">
                              <span className="saas-mega-title">{product.name}</span>
                              <span className="saas-mega-desc">
                                {product.tags.slice(0, 2).join(' · ')}
                              </span>
                            </span>
                          </a>
                        );
                      })}
                    </div>
                    <div className="saas-mega-foot">
                      <span>All 9 modules share one patient record and one login.</span>
                      <a
                        href={resolveAnchorHref('#projects')}
                        className="saas-mega-all"
                        onClick={(e) => {
                          e.preventDefault();
                          handleAnchorClick('#projects');
                        }}
                      >
                        <span>View all products</span>
                        <ArrowRight size={14} aria-hidden="true" />
                      </a>
                    </div>
                  </div>
                )}
              </li>

              {CENTER_LINKS.map((item) => (
                <li key={item.label}>
                  <a
                    href={resolveAnchorHref(item.href)}
                    className={`saas-nav-link ${activeSection === item.href ? 'is-active' : ''}`}
                    aria-current={activeSection === item.href ? 'true' : undefined}
                    onClick={(e) => {
                      e.preventDefault();
                      setActiveSection(item.href);
                      handleAnchorClick(item.href);
                    }}
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {/* Right: Login + Primary CTA */}
          <div className="saas-nav-actions">
            <a
              href="https://app.nextosis.com"
              target="_blank"
              rel="noopener noreferrer"
              className="saas-login-link"
            >
              Login
            </a>
            <a
              href={resolveAnchorHref('#contact')}
              className="btn saas-cta-btn"
              onClick={(e) => {
                e.preventDefault();
                handleAnchorClick('#contact');
              }}
            >
              <span>Book a Demo</span>
              <ArrowRight size={14} aria-hidden="true" />
            </a>
          </div>

          {/* Mobile Drawer Toggle */}
          <button
            id="navToggle"
            type="button"
            className="saas-mobile-toggle"
            aria-expanded={menuOpen}
            aria-controls="mobileDrawer"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            {menuOpen ? <X size={21} /> : <Menu size={21} />}
          </button>
        </div>
      </header>

      {/* Accessible Mobile Drawer (rendered outside <header> so backdrop-filter never clips position:fixed) */}
      {menuOpen && (
        <div
          className="saas-drawer-backdrop"
          onClick={() => setMenuOpen(false)}
          aria-hidden="true"
        />
      )}
      <aside
        id="mobileDrawer"
        className={`saas-mobile-drawer ${menuOpen ? 'is-open' : ''}`}
        aria-label="Mobile navigation"
        aria-hidden={!menuOpen}
      >
        <div className="saas-drawer-inner">
          <button
            type="button"
            className="saas-drawer-group-btn"
            aria-expanded={mobileProductsOpen}
            onClick={() => setMobileProductsOpen((p) => !p)}
          >
            <span>Products (9)</span>
            <ChevronDown
              size={16}
              className={`saas-chevron ${mobileProductsOpen ? 'is-rotated' : ''}`}
            />
          </button>
          {mobileProductsOpen && (
            <div className="saas-drawer-products">
              {PRODUCTS_LIST.map((product) => (
                <a
                  key={product.id}
                  href={resolveAnchorHref(`#${product.id}`)}
                  className="saas-drawer-product-link"
                  onClick={(e) => {
                    e.preventDefault();
                    handleAnchorClick(`#${product.id}`);
                  }}
                >
                  <DynamicIcon name={product.iconName} size={15} />
                  <span>{product.name}</span>
                </a>
              ))}
            </div>
          )}

          {CENTER_LINKS.map((item) => (
            <a
              key={item.label}
              href={resolveAnchorHref(item.href)}
              className="saas-drawer-link"
              onClick={(e) => {
                e.preventDefault();
                handleAnchorClick(item.href);
              }}
            >
              {item.label}
            </a>
          ))}

          <div className="saas-drawer-divider" />
          <Link
            to="/careers"
            className="saas-drawer-link"
            onClick={() => setMenuOpen(false)}
          >
            Careers
          </Link>
          <Link
            to="/blog"
            className="saas-drawer-link"
            onClick={() => setMenuOpen(false)}
          >
            Blog
          </Link>

          <div className="saas-drawer-actions">
            <a
              href="https://app.nextosis.com"
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-outline saas-drawer-btn"
            >
              Login
            </a>
            <a
              href={resolveAnchorHref('#contact')}
              className="btn saas-cta-btn saas-drawer-btn"
              onClick={(e) => {
                e.preventDefault();
                handleAnchorClick('#contact');
              }}
            >
              <span>Book a Demo</span>
              <ArrowRight size={14} aria-hidden="true" />
            </a>
          </div>
        </div>
      </aside>
    </>
  );
}

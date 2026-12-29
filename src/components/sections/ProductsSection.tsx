import { useEffect, useRef, useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { PRODUCTS_HEADER, PRODUCTS_LIST } from '../../data/products';
import { PRODUCT_PREVIEW_MAP } from '../../data/redesign';
import { DynamicIcon } from '../common/DynamicIcon';
import { HeartbeatLine } from '../common/HeartbeatLine';

/* Distinct color identity for each of the 9 connected modules */
const MODULE_COLORS = [
  '#0e7c74', // 01 Clinic — Medical Teal
  '#0b5cad', // 02 Hospital — Clinical Blue
  '#d97706', // 03 Queue — Warm Amber
  '#0284c7', // 04 Secure — Ocean Blue
  '#ea580c', // 05 Visitor — Coral Orange
  '#15803d', // 06 Workforce — Clinical Green
  '#0891b2', // 07 Asset & Inventory — Cyan
  '#5b52d1', // 08 AI — AI Indigo
  '#0d9488', // 09 Mobile — Deep Aqua
];

interface ProductsSectionProps {
  onRequestBrochure: () => void;
}

export function ProductsSection({ onRequestBrochure }: ProductsSectionProps) {
  const [activeIdx, setActiveIdx] = useState(0);
  const runwayRef = useRef<HTMLDivElement>(null);
  const pillRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const total = PRODUCTS_LIST.length;

  // Map scroll progress through the desktop runway directly to active module (0..8)
  useEffect(() => {
    const mqDesktop = window.matchMedia('(min-width: 1025px)');
    let rafId = 0;

    const update = () => {
      rafId = 0;
      if (!mqDesktop.matches) return;
      const el = runwayRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const navOffset = 84;
      const scrollable = Math.max(el.offsetHeight - window.innerHeight + navOffset, 1);
      const traveled = navOffset - rect.top;
      const progress = Math.min(Math.max(traveled / scrollable, 0), 0.9999);
      const nextIdx = Math.floor(progress * total);
      setActiveIdx((prev) => (prev === nextIdx ? prev : nextIdx));
    };

    const onScroll = () => {
      if (!rafId) rafId = window.requestAnimationFrame(update);
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, [total]);

  // Keep active pill centered inside horizontal mobile bar
  useEffect(() => {
    const btn = pillRefs.current[activeIdx];
    if (!btn) return;
    const container = btn.parentElement;
    if (!container || container.scrollWidth <= container.clientWidth) return;
    const targetLeft =
      btn.offsetLeft - container.clientWidth / 2 + btn.clientWidth / 2;
    container.scrollTo({ left: targetLeft, behavior: 'smooth' });
  }, [activeIdx]);

  const jumpToProduct = (idx: number) => {
    setActiveIdx(idx);
    const el = runwayRef.current;
    if (!el || !window.matchMedia('(min-width: 1025px)').matches) return;
    const navOffset = 84;
    const top = el.getBoundingClientRect().top + window.scrollY - navOffset;
    const scrollable = Math.max(el.offsetHeight - window.innerHeight + navOffset, 1);
    const targetY = top + (idx / total) * scrollable + 8;
    window.scrollTo({ top: targetY, behavior: 'smooth' });
  };

  const activeProduct = PRODUCTS_LIST[activeIdx] ?? PRODUCTS_LIST[0];
  const activeMeta = PRODUCT_PREVIEW_MAP[activeProduct.id];
  const activeColor = MODULE_COLORS[activeIdx] ?? '#0e7c74';
  const progressPct = total > 1 ? (activeIdx / (total - 1)) * 100 : 100;

  return (
    <section
      id="projects"
      className="section section--clinical s17-products-section"
      data-scene-id="products-showcase"
      aria-labelledby="products-heading"
    >
      <div className="container">
        <div className="saas-section-head">
          <div className="saas-section-head-main">
            <span className="saas-eyebrow">PRODUCT ECOSYSTEM</span>
            <h2 id="products-heading" className="saas-section-title">
              Every Hospital Workflow. One Connected Platform.
            </h2>
            <p className="saas-section-subtitle">{PRODUCTS_HEADER.subtitle}</p>
          </div>

          <a
            href="#contact"
            className="saas-brochure-link"
            data-request-brochure
            onClick={(e) => {
              e.preventDefault();
              onRequestBrochure();
              document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' });
            }}
          >
            <span>{PRODUCTS_HEADER.brochureCta}</span>
            <ArrowRight size={16} aria-hidden="true" />
          </a>
        </div>

        {/* Pinned Zero-Overlap Scroll Runway */}
        <div ref={runwayRef} className="s17-runway">
          {/* Hidden anchor stops so mega-menu/footer links still jump to exact module */}
          <div className="s17-anchors" aria-hidden="true">
            {PRODUCTS_LIST.map((product, idx) => (
              <span
                key={product.id}
                id={product.id}
                style={{ top: `${(idx / total) * 100}%` }}
              />
            ))}
          </div>

          <div className="s17-sticky-stage">
            {/* Top Heartbeat Navigation Bar (always cleanly above the card — zero overlap) */}
            <div
              className="s16-top-bar s17-top-bar"
              style={{ ['--active-mod-color' as string]: activeColor }}
              aria-label="Product ecosystem navigation"
            >
              <div className="s16-status-row" aria-live="polite">
                <span className="s16-live-indicator">
                  <span className="s16-live-pulse" style={{ background: activeColor }} />
                  <strong>
                    {String(activeIdx + 1).padStart(2, '0')} / {String(total).padStart(2, '0')}
                  </strong>
                  <span className="s16-status-sep">·</span>
                  <span className="s16-status-name" style={{ color: activeColor }}>
                    {activeProduct.name}
                  </span>
                </span>
                <span className="s16-status-hint">Scroll down or click a module</span>
              </div>

              <HeartbeatLine
                progress={progressPct}
                startColor="#0e7c74"
                color={activeColor}
                trackColor="#d6e2ec"
                pulses={10}
                height={20}
                className="s16-hb-progress"
              />

              <nav className="s16-module-strip" aria-label="Jump to Nextosis module">
                {PRODUCTS_LIST.map((product, idx) => {
                  const color = MODULE_COLORS[idx] ?? '#0e7c74';
                  const isActive = idx === activeIdx;
                  const isPassed = idx < activeIdx;

                  return (
                    <div key={product.id} className="s16-strip-node">
                      <button
                        ref={(el) => {
                          pillRefs.current[idx] = el;
                        }}
                        type="button"
                        className={`s16-mod-pill ${isActive ? 'is-active' : ''} ${isPassed ? 'is-passed' : ''}`}
                        style={{ ['--mod-c' as string]: color }}
                        aria-current={isActive ? 'true' : undefined}
                        onClick={() => jumpToProduct(idx)}
                      >
                        <span className="s16-mod-icon" aria-hidden="true">
                          <DynamicIcon name={product.iconName} size={14} />
                        </span>
                        <span className="s16-mod-label">{product.category}</span>
                      </button>

                      {idx < total - 1 && (
                        <svg
                          className={`s16-hb-link ${isActive ? 'is-pulsing' : ''} ${isPassed ? 'is-passed' : ''}`}
                          viewBox="0 0 36 18"
                          fill="none"
                          style={{ ['--hb-c' as string]: color }}
                          aria-hidden="true"
                        >
                          <path
                            d="M0 9 H9 L12 4 L16 14 L20 2 L24 12 L27 9 H36"
                            stroke={isActive || isPassed ? color : '#cbd5e1'}
                            strokeWidth={isActive ? '2.1' : '1.4'}
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                        </svg>
                      )}
                    </div>
                  );
                })}
              </nav>
            </div>

            {/* Single Pinned Card Stage — Swaps Smoothly In Place (Zero Scrolling Overlap!) */}
            <article
              key={activeProduct.id}
              style={{ ['--mod-c' as string]: activeColor }}
              className="s17-stage-card"
            >
              <div className="s16-card-copy">
                <div className="s16-card-meta">
                  <span className="s16-card-num">
                    {String(activeIdx + 1).padStart(2, '0')}
                  </span>
                  <span className="s16-card-icon" aria-hidden="true">
                    <DynamicIcon name={activeProduct.iconName} size={18} />
                  </span>
                  <span className="s16-card-cat">{activeProduct.category}</span>
                  <span className="s16-active-badge">
                    <span className="s16-mini-dot" />
                    Viewing
                  </span>
                </div>

                <h3>{activeProduct.name}</h3>
                <p>{activeProduct.description}</p>

                <div className="s16-card-tags">
                  {activeProduct.tags.map((tag) => (
                    <span key={tag}>{tag}</span>
                  ))}
                </div>

                <a
                  href="#contact"
                  className="s16-card-cta"
                  onClick={(e) => {
                    e.preventDefault();
                    document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' });
                  }}
                >
                  <span>See {activeProduct.category} in a Demo</span>
                  <ArrowRight size={15} aria-hidden="true" />
                </a>
              </div>

              <div className="s16-card-media">
                <div className="s16-media-bar">
                  <span>{activeProduct.name}</span>
                  <span className="s16-media-sample">Sample UI</span>
                </div>
                <div className="s16-media-img-wrap">
                  <img
                    src={activeMeta?.image ?? '/img/hero/home.webp'}
                    alt={activeMeta?.alt ?? `${activeProduct.name} preview (sample data)`}
                    width={1100}
                    height={588}
                  />
                </div>
              </div>
            </article>
          </div>
        </div>
      </div>
    </section>
  );
}

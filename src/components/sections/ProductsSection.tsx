import { useEffect, useState } from 'react';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { PRODUCTS_HEADER, PRODUCTS_LIST } from '../../data/products';
import { PRODUCT_PREVIEW_MAP } from '../../data/redesign';

const SHORT_NAME: Record<string, string> = {
  'nextosis-clinic': 'Clinic',
  'nextosis-hospital': 'Hospital',
  'nextosis-queue': 'Queue',
  'nextosis-secure': 'Secure',
  'nextosis-visitor': 'Visitor',
  'nextosis-workforce': 'Workforce',
  'nextosis-asset-inventory': 'Inventory',
  'nextosis-ai-integration': 'AI',
  'nextosis-mobile': 'Mobile',
};

const GROUP_LABEL: Record<string, string> = {
  'nextosis-clinic': 'Outpatient Care',
  'nextosis-hospital': 'Inpatient Care',
  'nextosis-queue': 'Patient Flow',
  'nextosis-secure': 'Campus Safety',
  'nextosis-visitor': 'Front Gate',
  'nextosis-workforce': 'Staff Operations',
  'nextosis-asset-inventory': 'Store & Pharmacy',
  'nextosis-ai-integration': 'AI & Integration',
  'nextosis-mobile': 'Mobile Access',
};

interface ProductsSectionProps {
  onRequestBrochure: () => void;
}

export function ProductsSection({ onRequestBrochure }: ProductsSectionProps) {
  const [activeIdx, setActiveIdx] = useState(0);
  const [paused, setPaused] = useState(false);
  const total = PRODUCTS_LIST.length;

  // Listen for Hero node clicks & header dropdown anchors
  useEffect(() => {
    const onSelect = (e: Event) => {
      const id = (e as CustomEvent<string>).detail;
      const idx = PRODUCTS_LIST.findIndex((p) => p.id === id);
      if (idx >= 0) {
        setActiveIdx(idx);
        setPaused(true);
      }
    };
    window.addEventListener('nextosis:select-workspace', onSelect);
    return () => window.removeEventListener('nextosis:select-workspace', onSelect);
  }, []);

  // Gentle auto-cycle when idle (respects hover/click pause & reduced motion)
  useEffect(() => {
    if (paused) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const id = window.setInterval(() => {
      setActiveIdx((prev) => (prev + 1) % total);
    }, 3400);
    return () => window.clearInterval(id);
  }, [paused, total]);

  const active = PRODUCTS_LIST[activeIdx] ?? PRODUCTS_LIST[0];
  const meta = PRODUCT_PREVIEW_MAP[active.id];
  const progressPct = ((activeIdx + 1) / total) * 100;
  const shortTitle = SHORT_NAME[active.id] ?? active.category;

  return (
    <section
      id="workspaces"
      className="ax-ws-section"
      data-scene-id="products-showcase"
      aria-labelledby="products-heading"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      {/* Hidden legacy anchor targets so existing header/footer links still resolve */}
      <span id="projects" aria-hidden="true" style={{ position: 'relative', top: -88 }} />
      {PRODUCTS_LIST.map((p) => (
        <span key={p.id} id={p.id} aria-hidden="true" />
      ))}

      <div className="container">
        <div className="ax-ws-grid">
          {/* Left Column — Exact AICXO #ch-04 Copy + Lavender Chips + Pill Tabs */}
          <div>
            <span className="ax-eyebrow">
              <span className="ax-dot" aria-hidden="true" />
              <span>The Nine Workspaces</span>
            </span>

            <h2 id="products-heading" className="ax-h2">
              REAL HOSPITAL
              <br />
              <span className="ax-accent">OPERATIONS.</span>
            </h2>

            <span className="ax-ws-cat">{GROUP_LABEL[active.id] ?? active.category}</span>
            <div>
              <h3 className="ax-ws-title">{shortTitle}</h3>
            </div>

            <p className="ax-ws-desc">{active.description}</p>

            {/* Soft Lavender Feature Chips */}
            <div className="ax-ws-chips" aria-label={`${active.name} highlights`}>
              {active.tags.map((tag) => (
                <span key={tag} className="ax-ws-chip">
                  {tag}
                </span>
              ))}
            </div>

            {/* 2-row Wrapping Pill Selector */}
            <div className="ax-ws-tabs" role="tablist" aria-label="Hospital workspaces">
              {PRODUCTS_LIST.map((product, idx) => {
                const isActive = idx === activeIdx;
                return (
                  <button
                    key={product.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    className={`ax-ws-tab ${isActive ? 'is-active' : ''}`}
                    onClick={() => {
                      setActiveIdx(idx);
                      setPaused(true);
                    }}
                  >
                    {SHORT_NAME[product.id] ?? product.category}
                  </button>
                );
              })}
            </div>

            <div className="ax-ws-links-row">
              <a
                href="#contact"
                className="ax-ws-text-link"
                onClick={(e) => {
                  e.preventDefault();
                  document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' });
                }}
              >
                <span>See {shortTitle} in a demo</span>
                <ArrowUpRight size={14} aria-hidden="true" />
              </a>
              <a
                href="#contact"
                className="ax-ws-text-link"
                data-request-brochure
                onClick={(e) => {
                  e.preventDefault();
                  onRequestBrochure();
                  document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' });
                }}
              >
                <span>{PRODUCTS_HEADER.brochureCta}</span>
                <ArrowRight size={14} aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Right Column — Slim Progress Bar + macOS Browser Window Frame */}
          <div className="ax-ws-right">
            <div className="ax-ws-progress-wrap">
              <span className="ax-ws-progress-label">{shortTitle}</span>
              <div className="ax-ws-progress-track" aria-hidden="true">
                <div className="ax-ws-progress-fill" style={{ width: `${progressPct}%` }} />
              </div>
            </div>

            <div className="ax-browser" role="tabpanel" aria-label={`${active.name} preview`}>
              <div className="ax-browser-bar">
                <div className="ax-browser-left">
                  <span className="ax-mac-dots" aria-hidden="true">
                    <span className="ax-mac-dot ax-mac-dot--r" />
                    <span className="ax-mac-dot ax-mac-dot--y" />
                    <span className="ax-mac-dot ax-mac-dot--g" />
                  </span>
                  <span className="ax-browser-title">
                    Nextosis · {shortTitle}
                  </span>
                </div>
                <span className="ax-demo-pill">Sample Data</span>
              </div>

              <div className="ax-browser-media">
                <img
                  key={active.id}
                  src={meta?.image ?? '/img/hero/home.webp'}
                  alt={meta?.alt ?? `${active.name} interface preview`}
                  loading="lazy"
                />
              </div>
            </div>
          </div>
        </div>

        <p className="ax-ws-footnote">
          Screenshots display illustrative demonstration data. All nine modules share
          one login, one patient record, and one price list.
        </p>
      </div>
    </section>
  );
}

import { useEffect, useRef, useState, type KeyboardEvent } from 'react';
import {
  ArrowRight,
  CheckCircle2,
  ClipboardList,
  FlaskConical,
  HeartPulse,
  Lock,
  Pill,
  Receipt,
  Settings2,
  Stethoscope,
} from 'lucide-react';
import { PLATFORM_TABS } from '../../data/redesign';
import { HeartbeatLine } from '../common/HeartbeatLine';

const TAB_ICONS: Record<string, typeof Stethoscope> = {
  'front-desk': ClipboardList,
  doctor: Stethoscope,
  nursing: HeartPulse,
  lab: FlaskConical,
  pharmacy: Pill,
  billing: Receipt,
  administration: Settings2,
};

const TAB_COLORS = [
  '#0e7c74', // Front Desk — Teal
  '#0b5cad', // Doctor — Clinical Blue
  '#15803d', // Nursing — Clinical Green
  '#0284c7', // Lab — Ocean Blue
  '#0891b2', // Pharmacy — Cyan
  '#d97706', // Billing — Warm Amber
  '#5b52d1', // Administration — Indigo
];

export function PlatformTabsSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const runwayRef = useRef<HTMLDivElement>(null);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const total = PLATFORM_TABS.length;

  // Map desktop scroll progress through the runway to active department (0..6)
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
      setActiveIndex((prev) => (prev === nextIdx ? prev : nextIdx));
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

  const jumpToTab = (idx: number) => {
    setActiveIndex(idx);
    const el = runwayRef.current;
    if (!el || !window.matchMedia('(min-width: 1025px)').matches) return;
    const navOffset = 84;
    const top = el.getBoundingClientRect().top + window.scrollY - navOffset;
    const scrollable = Math.max(el.offsetHeight - window.innerHeight + navOffset, 1);
    const targetY = top + (idx / total) * scrollable + 8;
    window.scrollTo({ top: targetY, behavior: 'smooth' });
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLButtonElement>, idx: number) => {
    let nextIdx = idx;
    if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
      e.preventDefault();
      nextIdx = (idx + 1) % total;
    } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
      e.preventDefault();
      nextIdx = (idx - 1 + total) % total;
    } else if (e.key === 'Home') {
      e.preventDefault();
      nextIdx = 0;
    } else if (e.key === 'End') {
      e.preventDefault();
      nextIdx = total - 1;
    } else {
      return;
    }
    jumpToTab(nextIdx);
    tabRefs.current[nextIdx]?.focus();
  };

  const activeTab = PLATFORM_TABS[activeIndex] ?? PLATFORM_TABS[0];
  const activeColor = TAB_COLORS[activeIndex] ?? '#0e7c74';
  const progressPct = total > 1 ? (activeIndex / (total - 1)) * 100 : 100;

  return (
    <section
      id="platform"
      className="section saas-tabs-section s5-platform-section s18-platform-section"
      aria-labelledby="platform-tabs-heading"
    >
      <div className="container">
        <div className="saas-tabs-header">
          <span className="saas-eyebrow s5-blue-eyebrow">INTERACTIVE COMMAND CONSOLE</span>
          <h2 id="platform-tabs-heading" className="saas-section-title">
            One Patient Record. Connected Departments. Less Repeated Work.
          </h2>
          <p className="saas-section-subtitle">
            Explore how each desk sees only what its job needs — while every update
            stays connected across the same hospital record.
          </p>
        </div>

        {/* Pinned Zero-Overlap Scroll Runway */}
        <div ref={runwayRef} className="s18-runway">
          <div className="s18-sticky-stage">
            {/* Pinned Top Department Bar with Heartbeat Line */}
            <div
              className="s16-top-bar s17-top-bar"
              style={{ ['--active-mod-color' as string]: activeColor }}
            >
              <div className="s16-status-row" aria-live="polite">
                <span className="s16-live-indicator">
                  <span className="s16-live-pulse" style={{ background: activeColor }} />
                  <strong>
                    {String(activeIndex + 1).padStart(2, '0')} / {String(total).padStart(2, '0')}
                  </strong>
                  <span className="s16-status-sep">·</span>
                  <span className="s16-status-name" style={{ color: activeColor }}>
                    {activeTab.label} Desk
                  </span>
                </span>
                <span className="s16-status-hint">Scroll down or click a department</span>
              </div>

              <HeartbeatLine
                progress={progressPct}
                startColor="#0e7c74"
                color={activeColor}
                trackColor="#d6e2ec"
                pulses={7}
                height={20}
                className="s16-hb-progress"
              />

              <div
                className="s16-module-strip"
                role="tablist"
                aria-label="Hospital departments"
              >
                {PLATFORM_TABS.map((tab, idx) => {
                  const isActive = idx === activeIndex;
                  const isPassed = idx < activeIndex;
                  const color = TAB_COLORS[idx] ?? '#0e7c74';
                  const Icon = TAB_ICONS[tab.id] ?? ClipboardList;

                  return (
                    <div key={tab.id} className="s16-strip-node">
                      <button
                        ref={(el) => {
                          tabRefs.current[idx] = el;
                        }}
                        id={`tab-${tab.id}`}
                        type="button"
                        role="tab"
                        aria-selected={isActive}
                        aria-controls={`panel-${tab.id}`}
                        tabIndex={isActive ? 0 : -1}
                        className={`s16-mod-pill ${isActive ? 'is-active' : ''} ${isPassed ? 'is-passed' : ''}`}
                        style={{ ['--mod-c' as string]: color }}
                        onClick={() => jumpToTab(idx)}
                        onKeyDown={(e) => handleKeyDown(e, idx)}
                      >
                        <span className="s16-mod-icon" aria-hidden="true">
                          <Icon size={14} />
                        </span>
                        <span className="s16-mod-label">{tab.label}</span>
                      </button>

                      {idx < total - 1 && (
                        <svg
                          className={`s16-hb-link ${isActive ? 'is-pulsing' : ''} ${isPassed ? 'is-passed' : ''}`}
                          viewBox="0 0 36 18"
                          fill="none"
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
              </div>
            </div>

            {/* Single Pinned Command Console Panel — Swaps Smoothly In Place */}
            <div
              id={`panel-${activeTab.id}`}
              key={activeTab.id}
              role="tabpanel"
              aria-labelledby={`tab-${activeTab.id}`}
              style={{ ['--mod-c' as string]: activeColor }}
              className="s18-stage-card"
            >
              <div className="saas-tab-copy s5-console-copy">
                <div className="s5-console-meta">
                  <span className="s16-card-cat">{activeTab.eyebrow}</span>
                  <span className="s5-step-index">
                    {String(activeIndex + 1).padStart(2, '0')} / {String(total).padStart(2, '0')}
                  </span>
                </div>

                <h3 className="saas-tab-title">{activeTab.title}</h3>
                <p className="saas-tab-desc">{activeTab.description}</p>

                <ul className="saas-tab-highlights s18-highlights">
                  {activeTab.highlights.map((item) => (
                    <li key={item}>
                      <CheckCircle2 size={16} aria-hidden="true" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <a
                  href="#contact"
                  className="btn s18-console-cta"
                  onClick={(e) => {
                    e.preventDefault();
                    document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' });
                  }}
                >
                  <span>See {activeTab.label} in a Demo</span>
                  <ArrowRight size={15} aria-hidden="true" />
                </a>
              </div>

              <div className="saas-tab-visual">
                <div className="s5-console-shell">
                  <div className="s5-console-bar">
                    <span className="s5-window-dots" aria-hidden="true">
                      <i />
                      <i />
                      <i />
                    </span>
                    <span className="s5-url-pill">
                      <Lock size={11} aria-hidden="true" />
                      <span>{activeTab.url}</span>
                    </span>
                    <span className="s5-sample-pill">Sample data</span>
                  </div>
                  <div className="saas-tab-img-wrap">
                    <img
                      src={activeTab.image}
                      alt={activeTab.imageAlt}
                      width={1100}
                      height={588}
                      className="saas-tab-img"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

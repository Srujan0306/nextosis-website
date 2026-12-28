import { useState, type KeyboardEvent } from 'react';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { PLATFORM_TABS } from '../../data/redesign';
import { useScrollReveal } from '../../hooks/useScrollReveal';

export function PlatformTabsSection() {
  const [activeId, setActiveId] = useState(PLATFORM_TABS[0].id);
  const [direction, setDirection] = useState<'next' | 'prev'>('next');
  const { ref, visible } = useScrollReveal<HTMLElement>(0.15);

  const activeIndex = PLATFORM_TABS.findIndex((t) => t.id === activeId);
  const activeTab = PLATFORM_TABS[activeIndex] ?? PLATFORM_TABS[0];

  const selectTab = (nextId: string) => {
    const nextIdx = PLATFORM_TABS.findIndex((t) => t.id === nextId);
    if (nextIdx === -1 || nextId === activeId) return;
    setDirection(nextIdx > activeIndex ? 'next' : 'prev');
    setActiveId(nextId);
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      const next = PLATFORM_TABS[(activeIndex + 1) % PLATFORM_TABS.length];
      setDirection('next');
      setActiveId(next.id);
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      const prev =
        PLATFORM_TABS[(activeIndex - 1 + PLATFORM_TABS.length) % PLATFORM_TABS.length];
      setDirection('prev');
      setActiveId(prev.id);
    }
  };

  return (
    <section
      id="platform"
      ref={ref}
      className={`section saas-tabs-section ${visible ? 'is-revealed' : ''}`}
      aria-labelledby="platform-tabs-heading"
    >
      <div className="container">
        <div className="saas-tabs-header">
          <span className="saas-eyebrow">INTERACTIVE PLATFORM OVERVIEW</span>
          <h2 id="platform-tabs-heading" className="saas-section-title">
            One Patient Record. Connected Departments. Less Repeated Work.
          </h2>
          <p className="saas-section-subtitle">
            Explore how each desk sees only what its job needs — while every update
            stays connected across the same hospital record.
          </p>
        </div>

        {/* Accessible 7-Department Tab Rail */}
        <div
          className="saas-tab-rail"
          role="tablist"
          aria-label="Hospital departments"
          onKeyDown={handleKeyDown}
        >
          {PLATFORM_TABS.map((tab) => {
            const isActive = tab.id === activeTab.id;
            return (
              <button
                key={tab.id}
                id={`tab-${tab.id}`}
                type="button"
                role="tab"
                aria-selected={isActive}
                aria-controls={`panel-${tab.id}`}
                tabIndex={isActive ? 0 : -1}
                className={`saas-tab-btn ${isActive ? 'is-active' : ''}`}
                onClick={() => selectTab(tab.id)}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Active Department Panel */}
        <div
          id={`panel-${activeTab.id}`}
          key={activeTab.id}
          role="tabpanel"
          aria-labelledby={`tab-${activeTab.id}`}
          className={`saas-tab-panel saas-tab-panel--${direction}`}
        >
          <div className="saas-tab-copy">
            <span className={`saas-tab-eyebrow saas-link--${activeTab.tone}`}>
              {activeTab.eyebrow}
            </span>
            <h3 className="saas-tab-title">{activeTab.title}</h3>
            <p className="saas-tab-desc">{activeTab.description}</p>

            <ul className="saas-tab-highlights">
              {activeTab.highlights.map((item) => (
                <li key={item}>
                  <CheckCircle2 size={16} aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <a
              href="#contact"
              className="btn saas-cta-btn saas-tab-cta"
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
            <div className="saas-tab-window">
              <div className="saas-frame-bar">
                <span className="saas-frame-label">{activeTab.url}</span>
                <span className="saas-frame-sample">Sample data</span>
              </div>
              <div className="saas-tab-img-wrap">
                <img
                  src={activeTab.image}
                  alt={activeTab.imageAlt}
                  width={1100}
                  height={588}
                  className="saas-tab-img"
                  loading="lazy"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

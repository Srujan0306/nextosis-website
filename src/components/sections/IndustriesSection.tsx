import { ArrowRight } from 'lucide-react';
import { INDUSTRIES_HEADER, INDUSTRIES_LIST } from '../../data/industries';
import { useScrollReveal } from '../../hooks/useScrollReveal';
import { useScrollPinIndex } from '../../hooks/useScrollPinIndex';
import { DynamicIcon } from '../common/DynamicIcon';

export function IndustriesSection() {
  const { ref, visible } = useScrollReveal<HTMLElement>(0.08);
  const featured = INDUSTRIES_LIST.find((i) => i.id === 'clinics-hospitals');
  const others = INDUSTRIES_LIST.filter((i) => i.id !== 'clinics-hospitals');
  const { runwayRef, activeIdx, jumpToIdx } = useScrollPinIndex(others.length);

  const activeVertical = others[activeIdx] ?? others[0];
  const activeId = activeVertical?.id ?? '';
  const activeModules = activeVertical?.products.split('·').map((s) => s.trim()) ?? [];

  return (
    <section
      id="industries"
      ref={ref}
      className={`section s8-industries-section ${visible ? 'is-revealed' : ''}`}
      data-scene-id="industries-map"
      aria-labelledby="industries-heading"
    >
      <div className="container">
        <div className="saas-section-head-main" style={{ marginBottom: 32 }}>
          <span className="s8-eyebrow-teal">{INDUSTRIES_HEADER.eyebrow}</span>
          <h2 id="industries-heading" className="saas-section-title">
            {INDUSTRIES_HEADER.title}
          </h2>
          <p className="saas-section-subtitle">{INDUSTRIES_HEADER.subtitle}</p>
        </div>

        {/* Hero-Tier Primary Vertical: Clinics & Hospitals */}
        {featured && (
          <article className="s8-ind-featured">
            <div className="s8-ind-featured-copy">
              <div className="s8-ind-featured-top">
                <span className="s8-ind-featured-icon" aria-hidden="true">
                  <DynamicIcon name={featured.iconName} size={22} />
                </span>
                <span className="s8-ind-primary-pill">Primary Focus</span>
              </div>
              <h3>{featured.title}</h3>
              <p>{featured.description}</p>
              <div className="s8-ind-featured-modules">
                {featured.products.split('·').map((mod) => (
                  <span key={mod.trim()}>{mod.trim()}</span>
                ))}
              </div>
              <a
                href="#contact"
                className="s8-ind-link"
                onClick={(e) => {
                  e.preventDefault();
                  document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' });
                }}
              >
                <span>Talk to our hospital team</span>
                <ArrowRight size={15} aria-hidden="true" />
              </a>
            </div>
            <div className="s8-ind-featured-media">
              <img
                src="/img/hero/home.webp"
                alt="Nextosis healthcare command workspace (sample data)"
                width={1100}
                height={588}
                loading="lazy"
              />
            </div>
          </article>
        )}

        {/* Interactive Split Explorer for Additional Verified Verticals */}
        {activeVertical && (
          <div ref={runwayRef} className="sp-runway sp-runway--5">
            <div className="sp-sticky">
              <div className="s8-ind-explorer">
            <div className="s8-ind-list" role="tablist" aria-label="Additional industries served">
              {others.map((item, idx) => {
                const isSelected = item.id === activeId;
                return (
                  <button
                    key={item.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    className={`s8-ind-item ${isSelected ? 'is-selected' : ''}`}
                    onClick={() => jumpToIdx(idx)}
                  >
                    <span className="s8-ind-item-icon" aria-hidden="true">
                      <DynamicIcon name={item.iconName} size={18} />
                    </span>
                    <span className="s8-ind-item-title">{item.title}</span>
                    <ArrowRight size={14} className="s8-ind-item-arrow" aria-hidden="true" />
                  </button>
                );
              })}
            </div>

            <div className="s8-ind-spotlight" key={activeVertical.id} role="tabpanel">
              <div className="s8-ind-spot-head">
                <span className="s8-ind-spot-icon" aria-hidden="true">
                  <DynamicIcon name={activeVertical.iconName} size={22} />
                </span>
                <span className="s8-ind-spot-kicker">Verified Sector</span>
              </div>
              <h3>{activeVertical.title}</h3>
              <p>{activeVertical.description}</p>
              <div className="s8-ind-spot-mods-label">Connected Nextosis Modules</div>
              <div className="s8-ind-spot-mods">
                {activeModules.map((mod) => (
                  <span key={mod}>{mod}</span>
                ))}
              </div>
              <a
                href="#contact"
                className="s8-ind-link"
                onClick={(e) => {
                  e.preventDefault();
                  document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' });
                }}
              >
                <span>Explore for {activeVertical.title}</span>
                <ArrowRight size={15} aria-hidden="true" />
              </a>
            </div>
          </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}

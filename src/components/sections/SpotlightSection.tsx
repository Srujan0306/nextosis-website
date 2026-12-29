import { useRef, type KeyboardEvent } from 'react';
import { ArrowRight, Check, Cctv, Lock, MapPinCheck } from 'lucide-react';
import { SPOTLIGHT_DATA } from '../../data/spotlight';
import { useScrollReveal } from '../../hooks/useScrollReveal';
import { useScrollPinIndex } from '../../hooks/useScrollPinIndex';

const SPOTLIGHT_MEDIA: Record<
  string,
  { src: string; alt: string; url: string; icon: typeof Cctv; tone: 'blue' | 'green' }
> = {
  secure: {
    src: '/img/hero/patrols.webp',
    alt: 'Nextosis Secure live guard patrols view (sample data)',
    url: 'app.nextosis.com/patrols',
    icon: Cctv,
    tone: 'blue',
  },
  workforce: {
    src: '/img/hero/nurse-rota.webp',
    alt: 'Nextosis Workforce nurse shift rota and attendance view (sample data)',
    url: 'app.nextosis.com/nurse-schedule-assignments',
    icon: MapPinCheck,
    tone: 'green',
  },
};

export function SpotlightSection() {
  const { ref, visible } = useScrollReveal<HTMLElement>(0.1);
  const { runwayRef, activeIdx, jumpToIdx } = useScrollPinIndex(SPOTLIGHT_DATA.cards.length);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const activeCard = SPOTLIGHT_DATA.cards[activeIdx] ?? SPOTLIGHT_DATA.cards[0];
  const isSecure = activeCard.id.toLowerCase().includes('secure');
  const activeMedia = isSecure ? SPOTLIGHT_MEDIA.secure : SPOTLIGHT_MEDIA.workforce;

  const handleKeyDown = (e: KeyboardEvent<HTMLButtonElement>, idx: number) => {
    const total = SPOTLIGHT_DATA.cards.length;
    if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
      e.preventDefault();
      const next = (idx + 1) % total;
      jumpToIdx(next);
      tabRefs.current[next]?.focus();
    }
  };

  return (
    <section
      ref={ref}
      className={`section section--clinical s7-spotlight-section ${visible ? 'is-revealed' : ''}`}
      data-scene-id="beyond-hospital"
      aria-labelledby="spotlight-heading"
    >
      <div className="container">
        <div ref={runwayRef} className="sp-runway sp-runway--2">
          <div className="sp-sticky">
            <div className="s7-spot-head">
          <div className="s7-spot-head-copy">
            <span className="s7-eyebrow-blue">{SPOTLIGHT_DATA.eyebrow}</span>
            <h2 id="spotlight-heading" className="saas-section-title">
              {SPOTLIGHT_DATA.title}
            </h2>
            <p className="saas-section-subtitle">{SPOTLIGHT_DATA.subtitle}</p>
          </div>

          {/* Interactive Spotlight Selector */}
          <div className="s7-spot-tabs" role="tablist" aria-label="Featured spotlight modules">
            {SPOTLIGHT_DATA.cards.map((card, idx) => {
              const cardSecure = card.id.toLowerCase().includes('secure');
              const Icon = cardSecure ? Cctv : MapPinCheck;
              const isSelected = idx === activeIdx;
              return (
                <button
                  key={card.id}
                  ref={(el) => {
                    tabRefs.current[idx] = el;
                  }}
                  type="button"
                  role="tab"
                  id={`spot-tab-${card.id}`}
                  aria-controls="s7-spot-panel"
                  aria-selected={isSelected}
                  tabIndex={isSelected ? 0 : -1}
                  className={`s7-spot-tab ${isSelected ? `is-active is-${cardSecure ? 'blue' : 'green'}` : ''}`}
                  onClick={() => jumpToIdx(idx)}
                  onKeyDown={(e) => handleKeyDown(e, idx)}
                >
                  <Icon size={16} aria-hidden="true" />
                  <span>{card.title}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Split Product Showcase Stage */}
        <div
          id="s7-spot-panel"
          key={activeCard.id}
          role="tabpanel"
          aria-labelledby={`spot-tab-${activeCard.id}`}
          className={`s7-spot-stage s7-tone--${activeMedia.tone}`}
        >
          <div className="s7-spot-window">
            <div className="s7-window-bar">
              <span className="s7-url">
                <Lock size={11} aria-hidden="true" />
                <span>{activeMedia.url}</span>
              </span>
              <span className="s7-sample">Sample data</span>
            </div>
            <div className="s7-window-img-wrap">
              <img
                src={activeMedia.src}
                alt={activeMedia.alt}
                width={1100}
                height={588}
                loading="lazy"
              />
            </div>
          </div>

          <div className="s7-spot-content">
            <span className="s7-spot-badge">{activeCard.badge}</span>
            <h3>{activeCard.title}</h3>
            <p className="s7-spot-desc">{activeCard.description}</p>

            <ul className="s7-spot-features">
              {activeCard.bullets.map((bullet) => (
                <li key={bullet}>
                  <Check size={14} aria-hidden="true" />
                  <span>{bullet}</span>
                </li>
              ))}
            </ul>

            <div className="s7-spot-foot">
              <div className="s7-spot-tags">
                {activeCard.tags.map((tag) => (
                  <span key={tag} className="s7-spot-tag">
                    {tag}
                  </span>
                ))}
              </div>
              <a
                href="#contact"
                className="s7-spot-cta"
                onClick={(e) => {
                  e.preventDefault();
                  document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' });
                }}
              >
                <span>Request a Demo</span>
                <ArrowRight size={14} aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
          </div>
        </div>
      </div>
    </section>
  );
}

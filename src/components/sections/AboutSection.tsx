import { useState } from 'react';
import { ABOUT_DATA } from '../../data/about';
import { useScrollReveal } from '../../hooks/useScrollReveal';
import { DynamicIcon } from '../common/DynamicIcon';

export function AboutSection() {
  const { ref, visible } = useScrollReveal<HTMLElement>(0.1);
  const [activeGroup, setActiveGroup] = useState<string | null>(null);

  return (
    <section
      id="about"
      ref={ref}
      className={`section section--warm s6-about-section ${visible ? 'is-revealed' : ''}`}
      data-scene-id="about-architecture"
      aria-labelledby="about-heading"
    >
      <div className="container">
        <div className="s6-about-grid">
          <div className="s6-about-copy">
            <span className="s6-about-eyebrow">{ABOUT_DATA.eyebrow}</span>
            <h2 id="about-heading" className="saas-section-title">
              {ABOUT_DATA.title}
            </h2>
            <p className="s6-about-intro">{ABOUT_DATA.intro}</p>
            <p className="s6-about-body">{ABOUT_DATA.body}</p>

            <ul className="s6-about-points">
              {ABOUT_DATA.highlights.map((item, idx) => (
                <li key={item.title} className={`s6-about-point ${idx === 1 ? 'is-blue' : ''}`}>
                  <span className="s6-about-icon" aria-hidden="true">
                    <DynamicIcon name={item.iconName} size={18} />
                  </span>
                  <div>
                    <strong>{item.title}</strong>{' '}
                    <span>{item.description}</span>
                  </div>
                </li>
              ))}
            </ul>
          </div>

          <div className="s6-arch-panel" aria-label="Nextosis Platform Architecture">
            <div className="s6-arch-head">
              <div>
                <span className="s6-arch-title">{ABOUT_DATA.diagram.header}</span>
                <span className="s6-arch-sub">Hover a layer to highlight</span>
              </div>
              <span className="s6-arch-pill">Unified Core</span>
            </div>

            <div className="s6-arch-groups">
              {ABOUT_DATA.diagram.groups.map((group) => {
                const isFocused = activeGroup === group.label;
                return (
                  <div
                    key={group.label}
                    className={`s6-arch-group ${isFocused ? 'is-focused' : ''}`}
                    onMouseEnter={() => setActiveGroup(group.label)}
                    onMouseLeave={() => setActiveGroup(null)}
                  >
                    <div className="s6-arch-label">{group.label}</div>
                    <div className="s6-arch-chips">
                      {group.items.map((item) => {
                        const isAi = item === 'AI';
                        return (
                          <span
                            key={item}
                            className={`s6-arch-chip ${isAi ? 'is-ai' : ''}`}
                          >
                            {item}
                          </span>
                        );
                      })}
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="s6-arch-foot">
              <span className="s6-arch-label" style={{ marginBottom: 0 }}>
                {ABOUT_DATA.diagram.choiceLabel}
              </span>
              <div className="s6-arch-choices">
                {ABOUT_DATA.diagram.choices.map((choice, idx) => (
                  <span
                    key={choice}
                    className={`s6-arch-choice ${idx === 0 ? 'is-blue' : 'is-teal'}`}
                  >
                    {choice}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Verified Metrics Ribbon */}
        <div className="s6-kpi-ribbon">
          {ABOUT_DATA.stats.map((stat, idx) => (
            <div
              key={stat.label}
              className={`s6-kpi-cell ${idx % 2 === 0 ? 'is-blue' : 'is-teal'}`}
            >
              <div className="s6-kpi-val">{stat.value}</div>
              <div className="s6-kpi-lbl">{stat.label}</div>
            </div>
          ))}
        </div>

        {/* Editorial Vision & Mission Pair */}
        <div className="s6-vm-grid">
          {ABOUT_DATA.visionMission.map((item, idx) => (
            <article
              key={item.title}
              className={`s6-vm-card ${idx === 0 ? 'is-blue' : 'is-teal'}`}
            >
              <span className="s6-vm-kicker">{item.title}</span>
              <p>{item.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

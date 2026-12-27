import { Check } from 'lucide-react';
import { SPOTLIGHT_DATA } from '../../data/spotlight';
import { SectionWrapper } from '../common/SectionWrapper';

export function SpotlightSection() {
  return (
    <SectionWrapper
      eyebrow={SPOTLIGHT_DATA.eyebrow}
      title={SPOTLIGHT_DATA.title}
      subtitle={SPOTLIGHT_DATA.subtitle}
      variant="soft"
      sceneHook={{ sceneId: 'beyond-hospital', cameraAnchor: 'campus-security' }}
    >
      <div className="grid-2">
        {SPOTLIGHT_DATA.cards.map((card) => (
          <article key={card.id} className="card spotlight-card">
            <span
              className={`spotlight-badge ${
                card.accent === 'orange' ? 'pill--orange' : 'pill--blue'
              }`}
            >
              {card.badge}
            </span>
            <h3>{card.title}</h3>
            <p className="spotlight-desc">{card.description}</p>

            <ul className="spotlight-list">
              {card.bullets.map((bullet) => (
                <li key={bullet}>
                  <Check size={16} aria-hidden="true" />
                  <span>{bullet}</span>
                </li>
              ))}
            </ul>

            <div className="product-card-tags">
              {card.tags.map((tag) => (
                <span key={tag} className="pill">
                  {tag}
                </span>
              ))}
            </div>
          </article>
        ))}
      </div>
    </SectionWrapper>
  );
}

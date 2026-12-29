import { WHY_NEXTOSIS_CARDS, WHY_NEXTOSIS_HEADER } from '../../data/services';
import { useScrollReveal } from '../../hooks/useScrollReveal';
import { DynamicIcon } from '../common/DynamicIcon';

export function WhyNextosisSection() {
  const { ref, visible } = useScrollReveal<HTMLElement>(0.1);

  return (
    <section
      ref={ref}
      className={`section section--warm s9-why-section ${visible ? 'is-revealed' : ''}`}
      data-scene-id="why-nextosis"
      aria-labelledby="why-heading"
    >
      <div className="container">
        <div className="s9-why-layout">
          <div className="s9-why-lead">
            <span className="s9-eyebrow-blue">{WHY_NEXTOSIS_HEADER.eyebrow}</span>
            <h2 id="why-heading" className="saas-section-title">
              {WHY_NEXTOSIS_HEADER.title}
            </h2>
            <p className="saas-section-subtitle">
              {WHY_NEXTOSIS_HEADER.subtitle}
            </p>
          </div>

          <ul className="s9-why-list">
            {WHY_NEXTOSIS_CARDS.map((card, idx) => (
              <li
                key={card.id}
                className={`s9-why-item ${idx % 2 === 0 ? 'is-blue' : 'is-teal'}`}
              >
                <span className="s9-why-icon" aria-hidden="true">
                  <DynamicIcon name={card.iconName} size={19} />
                </span>
                <div>
                  <h3>{card.title}</h3>
                  <p>{card.description}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

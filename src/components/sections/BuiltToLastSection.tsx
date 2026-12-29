import { CheckCircle2 } from 'lucide-react';
import { BUILT_TO_LAST_DATA } from '../../data/services';
import { useScrollReveal } from '../../hooks/useScrollReveal';

export function BuiltToLastSection() {
  const { ref, visible } = useScrollReveal<HTMLElement>(0.12);

  return (
    <section
      ref={ref}
      className={`section s9-built-section ${visible ? 'is-revealed' : ''}`}
      data-scene-id="built-to-last"
      aria-labelledby="built-heading"
    >
      <div className="container">
        <div className="s9-built-banner">
          <div className="s9-built-copy">
            <span className="s9-eyebrow-teal">{BUILT_TO_LAST_DATA.eyebrow}</span>
            <h2 id="built-heading" className="saas-section-title">
              {BUILT_TO_LAST_DATA.title}
            </h2>
            <p className="s9-built-desc">{BUILT_TO_LAST_DATA.description}</p>
          </div>

          <ul className="s9-built-grid">
            {BUILT_TO_LAST_DATA.pills.map((pill) => (
              <li key={pill} className="s9-built-item">
                <CheckCircle2 size={16} aria-hidden="true" />
                <span>{pill}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

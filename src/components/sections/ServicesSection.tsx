import { SERVICES_HEADER, SERVICES_LIST } from '../../data/services';
import { useScrollReveal } from '../../hooks/useScrollReveal';

export function ServicesSection() {
  const { ref, visible } = useScrollReveal<HTMLElement>(0.1);

  return (
    <section
      id="services"
      ref={ref}
      className={`section section--clinical s9-services-section ${visible ? 'is-revealed' : ''}`}
      data-scene-id="services-onboarding"
      aria-labelledby="services-heading"
    >
      <div className="container">
        <div className="s9-srv-head">
          <div className="s9-srv-head-copy">
            <span className="s9-eyebrow-blue">{SERVICES_HEADER.eyebrow}</span>
            <h2 id="services-heading" className="saas-section-title">
              {SERVICES_HEADER.title}
            </h2>
          </div>
          <p className="s9-srv-subtitle">{SERVICES_HEADER.subtitle}</p>
        </div>

        <ol className="s9-srv-grid">
          {SERVICES_LIST.map((item, idx) => (
            <li
              key={item.number}
              className={`s9-srv-row ${idx % 2 === 0 ? 'is-blue' : 'is-teal'}`}
            >
              <span className="s9-srv-num">{item.number}</span>
              <div className="s9-srv-copy">
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

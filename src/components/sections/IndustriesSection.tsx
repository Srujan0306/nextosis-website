import { INDUSTRIES_HEADER, INDUSTRIES_LIST } from '../../data/industries';
import { useScrollReveal } from '../../hooks/useScrollReveal';
import { DynamicIcon } from '../common/DynamicIcon';

export function IndustriesSection() {
  const { ref, visible } = useScrollReveal<HTMLElement>(0.08);

  return (
    <section
      id="industries"
      ref={ref}
      className={`section saas-industries-section ${visible ? 'is-revealed' : ''}`}
      data-scene-id="industries-map"
      aria-labelledby="industries-heading"
    >
      <div className="container">
        <div className="saas-section-head-main" style={{ marginBottom: 40 }}>
          <span className="saas-eyebrow">{INDUSTRIES_HEADER.eyebrow}</span>
          <h2 id="industries-heading" className="saas-section-title">
            {INDUSTRIES_HEADER.title}
          </h2>
          <p className="saas-section-subtitle">{INDUSTRIES_HEADER.subtitle}</p>
        </div>

        <div className="saas-industries-grid">
          {INDUSTRIES_LIST.map((item, idx) => {
            const isHealthcare = item.id === 'clinics-hospitals';
            return (
              <article
                key={item.id}
                className={`saas-industry-card ${isHealthcare ? 'is-primary' : ''} saas-stagger-item`}
                style={{ ['--stagger' as string]: `${Math.min(idx, 5) * 55}ms` }}
              >
                <div className="saas-industry-top">
                  <div className={`saas-industry-icon ${isHealthcare ? 'is-primary' : ''}`}>
                    <DynamicIcon name={item.iconName} size={20} />
                  </div>
                  {isHealthcare && (
                    <span className="saas-industry-pill">Primary Focus</span>
                  )}
                </div>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
                <div className="saas-industry-products">{item.products}</div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

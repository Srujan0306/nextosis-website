import { PROCESS_HEADER, PROCESS_STEPS } from '../../data/services';
import { useScrollReveal } from '../../hooks/useScrollReveal';

export function ProcessSection() {
  const { ref, visible } = useScrollReveal<HTMLElement>(0.1);

  return (
    <section
      id="process"
      ref={ref}
      className={`section section--soft saas-process-section ${visible ? 'is-revealed' : ''}`}
      aria-labelledby="process-heading"
    >
      <div className="container">
        <div className="saas-section-head-main" style={{ marginBottom: 44 }}>
          <span className="saas-eyebrow">IMPLEMENTATION &amp; SUPPORT</span>
          <h2 id="process-heading" className="saas-section-title">
            From Setup to Everyday Operations
          </h2>
          <p className="saas-section-subtitle">{PROCESS_HEADER.subtitle}</p>
        </div>

        <ol className="saas-process-grid">
          {PROCESS_STEPS.map((step, idx) => (
            <li
              key={step.number}
              className="saas-process-card saas-stagger-item"
              style={{ ['--stagger' as string]: `${idx * 75}ms` }}
            >
              <div className="saas-process-num">{step.number}</div>
              <h3>{step.title}</h3>
              <p>{step.description}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

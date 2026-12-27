import { PROCESS_HEADER, PROCESS_STEPS } from '../../data/services';
import { SectionWrapper } from '../common/SectionWrapper';

export function ProcessSection() {
  return (
    <SectionWrapper
      eyebrow={PROCESS_HEADER.eyebrow}
      title={PROCESS_HEADER.title}
      subtitle={PROCESS_HEADER.subtitle}
    >
      <div className="grid-4">
        {PROCESS_STEPS.map((step) => (
          <article key={step.number} className="card numbered-card">
            <div className="numbered-card-num">{step.number}</div>
            <h3>{step.title}</h3>
            <p>{step.description}</p>
          </article>
        ))}
      </div>
    </SectionWrapper>
  );
}

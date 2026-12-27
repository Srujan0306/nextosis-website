import { SERVICES_HEADER, SERVICES_LIST } from '../../data/services';
import { SectionWrapper } from '../common/SectionWrapper';

export function ServicesSection() {
  return (
    <SectionWrapper
      id="services"
      eyebrow={SERVICES_HEADER.eyebrow}
      title={SERVICES_HEADER.title}
      subtitle={SERVICES_HEADER.subtitle}
      variant="soft"
      sceneHook={{ sceneId: 'services-onboarding', cameraAnchor: 'rollout' }}
    >
      <div className="grid-3">
        {SERVICES_LIST.map((item) => (
          <article key={item.number} className="card numbered-card">
            <div className="numbered-card-num">{item.number}</div>
            <h3>{item.title}</h3>
            <p>{item.description}</p>
          </article>
        ))}
      </div>
    </SectionWrapper>
  );
}

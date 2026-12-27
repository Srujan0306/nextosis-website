import { INDUSTRIES_HEADER, INDUSTRIES_LIST } from '../../data/industries';
import { DynamicIcon } from '../common/DynamicIcon';
import { SectionWrapper } from '../common/SectionWrapper';

export function IndustriesSection() {
  return (
    <SectionWrapper
      id="industries"
      eyebrow={INDUSTRIES_HEADER.eyebrow}
      title={INDUSTRIES_HEADER.title}
      subtitle={INDUSTRIES_HEADER.subtitle}
      sceneHook={{ sceneId: 'industries-map', cameraAnchor: 'sectors' }}
    >
      <div className="grid-3">
        {INDUSTRIES_LIST.map((item) => (
          <article key={item.id} className="card industry-card">
            <div className="icon-box">
              <DynamicIcon name={item.iconName} size={22} />
            </div>
            <h3>{item.title}</h3>
            <p>{item.description}</p>
            <div className="industry-products">{item.products}</div>
          </article>
        ))}
      </div>
    </SectionWrapper>
  );
}

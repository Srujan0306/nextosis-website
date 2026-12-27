import { SECURITY_CARDS, SECURITY_HEADER } from '../../data/security';
import { DynamicIcon } from '../common/DynamicIcon';
import { SectionWrapper } from '../common/SectionWrapper';

export function SecuritySection() {
  return (
    <SectionWrapper
      id="security"
      eyebrow={SECURITY_HEADER.eyebrow}
      title={SECURITY_HEADER.title}
      subtitle={SECURITY_HEADER.subtitle}
      variant="soft"
      sceneHook={{ sceneId: 'security-vault', cameraAnchor: 'data-protection' }}
    >
      <div className="grid-3">
        {SECURITY_CARDS.map((card) => (
          <article key={card.id} className="card feature-card">
            <div className="icon-box">
              <DynamicIcon name={card.iconName} size={20} />
            </div>
            <h3>{card.title}</h3>
            <p>{card.description}</p>
          </article>
        ))}
      </div>
    </SectionWrapper>
  );
}

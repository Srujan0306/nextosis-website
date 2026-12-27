import {
  WHY_NEXTOSIS_CARDS,
  WHY_NEXTOSIS_HEADER,
} from '../../data/services';
import { DynamicIcon } from '../common/DynamicIcon';
import { SectionWrapper } from '../common/SectionWrapper';

export function WhyNextosisSection() {
  return (
    <SectionWrapper
      eyebrow={WHY_NEXTOSIS_HEADER.eyebrow}
      title={WHY_NEXTOSIS_HEADER.title}
      subtitle={WHY_NEXTOSIS_HEADER.subtitle}
      variant="soft"
    >
      <div className="grid-3">
        {WHY_NEXTOSIS_CARDS.map((card) => (
          <article key={card.id} className="card feature-card">
            <div className="icon-box icon-box--orange">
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

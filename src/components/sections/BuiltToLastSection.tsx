import { BUILT_TO_LAST_DATA } from '../../data/services';
import { SectionWrapper } from '../common/SectionWrapper';

export function BuiltToLastSection() {
  return (
    <SectionWrapper>
      <div className="built-last-box">
        <span className="eyebrow">{BUILT_TO_LAST_DATA.eyebrow}</span>
        <h2 className="section-title">{BUILT_TO_LAST_DATA.title}</h2>
        <p>{BUILT_TO_LAST_DATA.description}</p>
        <div className="built-last-pills">
          {BUILT_TO_LAST_DATA.pills.map((pill) => (
            <span key={pill} className="pill pill--blue">
              {pill}
            </span>
          ))}
        </div>
      </div>
    </SectionWrapper>
  );
}

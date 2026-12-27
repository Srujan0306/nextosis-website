import { ABOUT_DATA } from '../../data/about';
import { DynamicIcon } from '../common/DynamicIcon';
import { SectionWrapper } from '../common/SectionWrapper';

export function AboutSection() {
  return (
    <SectionWrapper
      id="about"
      eyebrow={ABOUT_DATA.eyebrow}
      title={ABOUT_DATA.title}
      subtitle={ABOUT_DATA.intro}
      variant="soft"
      sceneHook={{ sceneId: 'about-architecture', cameraAnchor: 'overview' }}
    >
      <div className="about-grid">
        <div>
          <p className="about-body">{ABOUT_DATA.body}</p>
          <div className="about-highlights">
            {ABOUT_DATA.highlights.map((item) => (
              <div key={item.title} className="about-highlight-item">
                <div className="icon-box">
                  <DynamicIcon name={item.iconName} size={20} />
                </div>
                <div>
                  <span className="about-highlight-title">{item.title} </span>
                  <span className="about-highlight-desc">
                    {item.description}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="arch-diagram" aria-label="Nextosis Platform Architecture">
          <div className="arch-diagram-head">{ABOUT_DATA.diagram.header}</div>

          {ABOUT_DATA.diagram.groups.map((group) => (
            <div key={group.label}>
              <div className="arch-group-label">{group.label}</div>
              <div className="arch-chips">
                {group.items.map((item) => (
                  <span key={item} className="arch-chip">
                    {item}
                  </span>
                ))}
              </div>
            </div>
          ))}

          <div className="arch-choice-row">
            <span className="arch-group-label" style={{ marginBottom: 0 }}>
              {ABOUT_DATA.diagram.choiceLabel}
            </span>
            <div className="arch-choice-pills">
              {ABOUT_DATA.diagram.choices.map((choice) => (
                <span key={choice} className="pill pill--blue">
                  {choice}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="stats-band">
        {ABOUT_DATA.stats.map((stat) => (
          <div key={stat.label} className="stat-item">
            <div className="stat-value">{stat.value}</div>
            <div className="stat-label">{stat.label}</div>
          </div>
        ))}
      </div>

      <div className="grid-2">
        {ABOUT_DATA.visionMission.map((item) => (
          <div key={item.title} className="card vision-card">
            <h3>{item.title}</h3>
            <p>{item.description}</p>
          </div>
        ))}
      </div>
    </SectionWrapper>
  );
}

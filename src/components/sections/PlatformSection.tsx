import { PLATFORM_DATA } from '../../data/platform';
import { DynamicIcon } from '../common/DynamicIcon';
import { SectionWrapper } from '../common/SectionWrapper';

export function PlatformSection() {
  return (
    <SectionWrapper
      id="platform"
      eyebrow={PLATFORM_DATA.eyebrow}
      title={PLATFORM_DATA.title}
      subtitle={PLATFORM_DATA.subtitle}
      sceneHook={{ sceneId: 'platform-integrations', cameraAnchor: 'system-hub' }}
    >
      <div className="platform-diagram">
        <div className="platform-col">
          <div className="platform-col-label">
            {PLATFORM_DATA.leftColumn.heading}
          </div>
          {PLATFORM_DATA.leftColumn.items.map((item) => (
            <div key={item.title} className="platform-node">
              <div className="icon-box">
                <DynamicIcon name={item.iconName} size={20} />
              </div>
              <div>
                <h4>{item.title}</h4>
                <p>{item.description}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="platform-col platform-col--center">
          <div className="platform-center-head">
            <h3>{PLATFORM_DATA.centerColumn.title}</h3>
            <p>{PLATFORM_DATA.centerColumn.subtitle}</p>
          </div>

          <div>
            <div className="arch-group-label">
              {PLATFORM_DATA.centerColumn.productsLabel}
            </div>
            <div className="arch-chips">
              {PLATFORM_DATA.centerColumn.products.map((prod) => (
                <span key={prod} className="arch-chip">
                  {prod}
                </span>
              ))}
            </div>
          </div>

          <div>
            <div className="arch-group-label">
              {PLATFORM_DATA.centerColumn.trustLabel}
            </div>
            <div className="arch-chips">
              {PLATFORM_DATA.centerColumn.trustItems.map((trust) => (
                <span key={trust} className="pill pill--blue">
                  {trust}
                </span>
              ))}
            </div>
          </div>
        </div>

        <div className="platform-col">
          <div className="platform-col-label">
            {PLATFORM_DATA.rightColumn.heading}
          </div>
          {PLATFORM_DATA.rightColumn.items.map((item) => (
            <div key={item.title} className="platform-node">
              <div className="icon-box icon-box--orange">
                <DynamicIcon name={item.iconName} size={20} />
              </div>
              <div>
                <h4>{item.title}</h4>
                <p>{item.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="platform-bottom-bar">
        <span className="platform-col-label">
          {PLATFORM_DATA.bottomBar.label}
        </span>
        <div className="arch-choice-pills">
          {PLATFORM_DATA.bottomBar.options.map((opt) => (
            <span key={opt.label} className="pill pill--blue">
              <DynamicIcon name={opt.iconName} size={14} />
              <span>{opt.label}</span>
            </span>
          ))}
        </div>
      </div>
    </SectionWrapper>
  );
}

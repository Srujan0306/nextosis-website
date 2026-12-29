import { ArrowRight, Check, Cloud, Laptop, Lock, Server, ShieldCheck } from 'lucide-react';
import { useScrollReveal } from '../../hooks/useScrollReveal';
import { useScrollPinIndex } from '../../hooks/useScrollPinIndex';

type DeployId = 'cloud' | 'on-premise';

const DEPLOYMENTS: {
  id: DeployId;
  icon: typeof Cloud;
  badge: string;
  label: string;
  title: string;
  subtitle: string;
  flow: [string, string, string];
  points: string[];
  tone: 'blue' | 'navy';
}[] = [
  {
    id: 'cloud',
    icon: Cloud,
    badge: 'MANAGED HOSTING',
    label: 'Our cloud',
    title: 'Our Cloud',
    subtitle: 'Nothing to install — ready from day one.',
    flow: ['Staff devices', 'Nextosis Cloud', 'Checked backups'],
    points: [
      'Simple monthly plan with no server setup',
      'Managed software updates and monitoring',
      'Nightly backups checked before being kept',
      'Access from computer, tablet, and phone',
    ],
    tone: 'blue',
  },
  {
    id: 'on-premise',
    icon: Server,
    badge: 'HOSPITAL-CONTROLLED',
    label: 'Your own servers',
    title: 'Your Own Servers',
    subtitle: 'Every record stays inside your building.',
    flow: ['On-site desks', 'Your server room', 'Local records'],
    points: [
      'Full local control over where records stay',
      'Uses your hospital’s own infrastructure',
      'Same features and same product support',
      'Safe camera & device connections on site',
    ],
    tone: 'navy',
  },
];

export function DeploymentSection() {
  const { ref, visible } = useScrollReveal<HTMLElement>(0.1);
  const { runwayRef, activeIdx, jumpToIdx } = useScrollPinIndex(DEPLOYMENTS.length);
  const activeOption = DEPLOYMENTS[activeIdx] ?? DEPLOYMENTS[0];
  const selected = activeOption.id;

  return (
    <section
      id="deployment"
      ref={ref}
      className={`section section--clinical s8-deploy-section ${visible ? 'is-revealed' : ''}`}
      aria-labelledby="deployment-heading"
    >
      <div className="container">
        <div ref={runwayRef} className="sp-runway sp-runway--2">
          <div className="sp-sticky">
            <div className="s8-dep-head">
          <div className="s8-dep-head-copy">
            <span className="s8-eyebrow-blue">DEPLOYMENT OPTIONS</span>
            <h2 id="deployment-heading" className="saas-section-title">
              Your Data, Your Choice
            </h2>
            <p className="saas-section-subtitle">
              Run Nextosis in our managed cloud or keep every record on your own
              servers. Same features, same reliable support either way.
            </p>
          </div>

          <div className="s8-dep-tabs" role="tablist" aria-label="Highlight deployment option">
            {DEPLOYMENTS.map(({ id, icon: Icon, label }, idx) => {
              const isSelected = id === selected;
              return (
                <button
                  key={id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  className={`s8-dep-tab ${isSelected ? `is-active is-${id}` : ''}`}
                  onClick={() => jumpToIdx(idx)}
                >
                  <Icon size={15} aria-hidden="true" />
                  <span>{label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Side-by-Side Architecture Comparison */}
        <div className="s8-dep-grid">
          {DEPLOYMENTS.map(({ id, icon: Icon, badge, title, subtitle, flow, points, tone }, idx) => {
            const isActive = id === selected;
            return (
              <article
                key={id}
                className={`s8-dep-card s8-dep-card--${tone} ${isActive ? 'is-focused' : ''}`}
                onClick={() => jumpToIdx(idx)}
              >
                <div className="s8-dep-card-top">
                  <span className="s8-dep-icon" aria-hidden="true">
                    <Icon size={22} />
                  </span>
                  <span className="s8-dep-badge">{badge}</span>
                </div>

                <h3>{title}</h3>
                <p className="s8-dep-sub">{subtitle}</p>

                {/* Crisp 3-Node Architecture Flow */}
                <div className="s8-dep-flow" aria-label={`${title} architecture flow`}>
                  {flow.map((step, i) => (
                    <span key={step} className="s8-dep-flow-part">
                      <span className="s8-dep-flow-node">{step}</span>
                      {i < flow.length - 1 && (
                        <ArrowRight size={13} className="s8-dep-flow-arrow" aria-hidden="true" />
                      )}
                    </span>
                  ))}
                </div>

                <ul className="s8-dep-list">
                  {points.map((pt) => (
                    <li key={pt}>
                      <Check size={15} aria-hidden="true" />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>

                <a
                  href="#contact"
                  className="s8-dep-cta"
                  onClick={(e) => {
                    e.stopPropagation();
                    e.preventDefault();
                    document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' });
                  }}
                >
                  <span>Discuss {title}</span>
                  <ArrowRight size={15} aria-hidden="true" />
                </a>
              </article>
            );
          })}
        </div>

        {/* Shared Parity Ribbon */}
        <div className="s8-dep-highlight-bar" aria-live="polite">
          <div className="s8-dep-parity-left">
            <ShieldCheck size={18} aria-hidden="true" />
            <span>
              Selected: <strong>{activeOption.title}</strong> — {activeOption.subtitle}
            </span>
          </div>
          <div className="s8-dep-parity-tags">
            <span>
              <Lock size={13} aria-hidden="true" /> Same features
            </span>
            <span>
              <Laptop size={13} aria-hidden="true" /> Same support
            </span>
          </div>
        </div>
          </div>
        </div>
      </div>
    </section>
  );
}

import { ArrowRight, Check, Cloud, Server } from 'lucide-react';
import { useScrollReveal } from '../../hooks/useScrollReveal';

const DEPLOYMENTS = [
  {
    id: 'cloud',
    icon: Cloud,
    badge: 'MANAGED',
    title: 'Cloud Deployment',
    subtitle: 'From our cloud — nothing to install.',
    points: [
      'Simple monthly plan with no server setup',
      'Managed software updates and monitoring',
      'Nightly backups checked before being kept',
      'Access from computer, tablet, and phone',
    ],
    tone: 'teal' as const,
  },
  {
    id: 'on-premise',
    icon: Server,
    badge: 'HOSPITAL-CONTROLLED',
    title: 'On-Premise Deployment',
    subtitle: 'On your own servers — inside your building.',
    points: [
      'Full local control over where records stay',
      'Uses your hospital’s own infrastructure',
      'Same features and same product support',
      'Safe camera & device connections on site',
    ],
    tone: 'navy' as const,
  },
];

export function DeploymentSection() {
  const { ref, visible } = useScrollReveal<HTMLElement>(0.1);

  return (
    <section
      id="deployment"
      ref={ref}
      className={`section section--soft saas-deploy-section ${visible ? 'is-revealed' : ''}`}
      aria-labelledby="deployment-heading"
    >
      <div className="container">
        <div className="saas-deploy-head">
          <span className="saas-eyebrow">DEPLOYMENT OPTIONS</span>
          <h2 id="deployment-heading" className="saas-section-title">
            Your Data, Your Choice
          </h2>
          <p className="saas-section-subtitle">
            Run Nextosis in our managed cloud or keep every record on your own
            servers. Same features, same reliable support either way.
          </p>
        </div>

        <div className="saas-deploy-grid">
          {DEPLOYMENTS.map(({ id, icon: Icon, badge, title, subtitle, points, tone }, idx) => (
            <article
              key={id}
              className={`saas-deploy-card saas-deploy-card--${tone} saas-stagger-item`}
              style={{ ['--stagger' as string]: `${idx * 80}ms` }}
            >
              <div className="saas-deploy-top">
                <div className={`saas-deploy-icon saas-deploy-icon--${tone}`}>
                  <Icon size={22} aria-hidden="true" />
                </div>
                <span className={`saas-deploy-badge saas-deploy-badge--${tone}`}>
                  {badge}
                </span>
              </div>

              <h3>{title}</h3>
              <p className="saas-deploy-sub">{subtitle}</p>

              <ul className="saas-deploy-list">
                {points.map((pt) => (
                  <li key={pt}>
                    <Check size={16} aria-hidden="true" />
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>

              <a
                href="#contact"
                className="saas-deploy-link"
                onClick={(e) => {
                  e.preventDefault();
                  document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' });
                }}
              >
                <span>Discuss {title}</span>
                <ArrowRight size={15} aria-hidden="true" />
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

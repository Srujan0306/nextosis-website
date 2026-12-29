import { Lock, ShieldCheck } from 'lucide-react';
import { SECURITY_CARDS, SECURITY_HEADER } from '../../data/security';
import { useScrollReveal } from '../../hooks/useScrollReveal';
import { DynamicIcon } from '../common/DynamicIcon';

const PILLAR_GROUPS = [
  {
    num: '01',
    title: 'Access & Privacy',
    subtitle: 'Controlled entry for every role',
    ids: ['locked-down', 'right-people', 'role-access'],
    tone: 'blue' as const,
  },
  {
    num: '02',
    title: 'Accountability & Safety',
    subtitle: 'Clear audit trails and nightly backups',
    ids: ['records-stay-yours', 'audit-trail', 'nightly-backups'],
    tone: 'teal' as const,
  },
  {
    num: '03',
    title: 'Operations & Control',
    subtitle: 'Monitored systems, your hosting choice',
    ids: ['monitoring', 'safe-cameras', 'your-choice'],
    tone: 'blue' as const,
  },
];

export function SecuritySection() {
  const { ref, visible } = useScrollReveal<HTMLElement>(0.08);
  const byId = new Map(SECURITY_CARDS.map((c) => [c.id, c]));

  return (
    <section
      id="security"
      ref={ref}
      className={`section s7-security-section ${visible ? 'is-revealed' : ''}`}
      data-scene-id="security-vault"
      aria-labelledby="security-heading"
    >
      <div className="container">
        {/* Top Asymmetric Trust Lead */}
        <div className="s7-sec-top">
          <div className="s7-sec-copy">
            <span className="s7-sec-eyebrow">
              <ShieldCheck size={14} aria-hidden="true" />
              <span>{SECURITY_HEADER.eyebrow}</span>
            </span>
            <h2 id="security-heading" className="saas-section-title">
              {SECURITY_HEADER.title}
            </h2>
            <p className="saas-section-subtitle">{SECURITY_HEADER.subtitle}</p>
          </div>

          <div className="s7-sec-preview">
            <div className="s7-sec-bar">
              <span className="s7-sec-url">
                <Lock size={11} aria-hidden="true" />
                <span>Live Guard Patrols &amp; Audit View</span>
              </span>
              <span className="s7-sec-sample">Sample data</span>
            </div>
            <div className="s7-sec-img-wrap">
              <img
                src="/img/hero/patrols.webp"
                alt="Nextosis Secure guard patrols and monitoring overview (sample data)"
                width={1100}
                height={588}
                loading="lazy"
              />
            </div>
          </div>
        </div>

        {/* 3 Grouped Hairline-Ruled Security Pillars (replaces repetitive 3x3 card grid) */}
        <div className="s7-sec-pillars">
          {PILLAR_GROUPS.map((group) => (
            <div key={group.num} className={`s7-sec-col s7-sec-col--${group.tone}`}>
              <div className="s7-sec-col-head">
                <span className="s7-sec-num">{group.num}</span>
                <div>
                  <h3>{group.title}</h3>
                  <span>{group.subtitle}</span>
                </div>
              </div>

              <div className="s7-sec-list">
                {group.ids.map((id) => {
                  const card = byId.get(id);
                  if (!card) return null;
                  return (
                    <article key={card.id} className="s7-sec-item">
                      <span className="s7-sec-icon" aria-hidden="true">
                        <DynamicIcon name={card.iconName} size={17} />
                      </span>
                      <div>
                        <h4>{card.title}</h4>
                        <p>{card.description}</p>
                      </div>
                    </article>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

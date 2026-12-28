import { ShieldCheck } from 'lucide-react';
import { SECURITY_CARDS, SECURITY_HEADER } from '../../data/security';
import { useScrollReveal } from '../../hooks/useScrollReveal';
import { DynamicIcon } from '../common/DynamicIcon';

export function SecuritySection() {
  const { ref, visible } = useScrollReveal<HTMLElement>(0.08);

  return (
    <section
      id="security"
      ref={ref}
      className={`section saas-security-section ${visible ? 'is-revealed' : ''}`}
      data-scene-id="security-vault"
      aria-labelledby="security-heading"
    >
      <div className="container">
        <div className="saas-security-top">
          <div className="saas-security-copy">
            <span className="saas-security-eyebrow">
              <ShieldCheck size={14} aria-hidden="true" />
              <span>{SECURITY_HEADER.eyebrow}</span>
            </span>
            <h2 id="security-heading" className="saas-security-title">
              {SECURITY_HEADER.title}
            </h2>
            <p className="saas-security-subtitle">{SECURITY_HEADER.subtitle}</p>
          </div>

          <div className="saas-security-preview">
            <div className="saas-security-bar">
              <span>Live Guard Patrols &amp; Audit View</span>
              <span className="saas-security-sample">Sample data</span>
            </div>
            <div className="saas-security-img-wrap">
              <img
                src="/img/hero/patrols.webp"
                alt="Nextosis Secure guard patrols and monitoring overview (sample data)"
                width={1100}
                height={588}
                className="saas-security-img"
                loading="lazy"
              />
            </div>
          </div>
        </div>

        <div className="saas-security-grid">
          {SECURITY_CARDS.map((card, idx) => (
            <article
              key={card.id}
              className="saas-security-card saas-stagger-item"
              style={{ ['--stagger' as string]: `${Math.min(idx, 5) * 50}ms` }}
            >
              <div className="saas-security-icon">
                <DynamicIcon name={card.iconName} size={19} />
              </div>
              <h3>{card.title}</h3>
              <p>{card.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

import { useEffect, useState } from 'react';
import { Cloud, Globe, Layers, MonitorSmartphone } from 'lucide-react';
import { PRODUCTS_LIST } from '../../data/products';

const TRUST_ITEMS = [
  { icon: Layers, label: 'One connected system', detail: 'From registration to discharge' },
  { icon: Globe, label: '22 Indian languages', detail: 'For patient forms' },
  { icon: MonitorSmartphone, label: 'Computer, tablet & phone', detail: 'Every desk stays in sync' },
  { icon: Cloud, label: 'Cloud or on-premise', detail: 'Same features & support' },
];

const SHORT_LABEL: Record<string, string> = {
  'nextosis-clinic': 'Clinic',
  'nextosis-hospital': 'Hospital',
  'nextosis-queue': 'Queue',
  'nextosis-secure': 'Secure',
  'nextosis-visitor': 'Visitor',
  'nextosis-workforce': 'Workforce',
  'nextosis-asset-inventory': 'Inventory',
  'nextosis-ai-integration': 'AI',
  'nextosis-mobile': 'Mobile',
};

export function TrustStripSection() {
  const [activeIdx, setActiveIdx] = useState(0);
  const [paused, setPaused] = useState(false);
  const total = PRODUCTS_LIST.length;

  useEffect(() => {
    if (paused) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const id = window.setInterval(() => {
      setActiveIdx((prev) => (prev + 1) % total);
    }, 2800);
    return () => window.clearInterval(id);
  }, [paused, total]);

  const active = PRODUCTS_LIST[activeIdx] ?? PRODUCTS_LIST[0];
  const progressPct = ((activeIdx + 1) / total) * 100;

  return (
    <section
      id="ecosystem"
      className="ax-eco-section"
      aria-labelledby="ecosystem-heading"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div className="container">
        <div className="ax-eco-grid">
          <div>
            <span className="ax-eyebrow">
              <span className="ax-dot" aria-hidden="true" />
              <span>The Hospital Ecosystem</span>
            </span>
            <h2 id="ecosystem-heading" className="ax-h2">
              EVERY DEPARTMENT
              <br />
              <span className="ax-accent">HAS A PLACE.</span>
            </h2>
            <p className="ax-subtitle" style={{ marginTop: 18 }}>
              Watch all nine connected modules link together around one shared
              patient, staff, and pricing foundation.
            </p>

            <div className="ax-eco-spot" role="status" aria-live="polite">
              <span className="ax-eco-spot-eyebrow">
                {String(activeIdx + 1).padStart(2, '0')} / {String(total).padStart(2, '0')} · {active.category}
              </span>
              <h3>{active.name}</h3>
              <p>{active.description}</p>
            </div>

            <div className="ax-eco-progress" aria-hidden="true">
              <div className="ax-eco-progress-fill" style={{ width: `${progressPct}%` }} />
            </div>
          </div>

          <div className="ax-hub" role="group" aria-label="Connected Nextosis modules">
            <svg className="ax-hub-svg" viewBox="0 0 100 100" aria-hidden="true">
              <circle
                cx="50"
                cy="50"
                r="40"
                fill="none"
                stroke="#dde1ef"
                strokeWidth="0.35"
                strokeDasharray="1.6 1.6"
              />
              <circle
                cx="50"
                cy="50"
                r="24"
                fill="none"
                stroke="rgba(245,148,30,0.28)"
                strokeWidth="0.35"
              />
              {PRODUCTS_LIST.map((p, idx) => {
                const angle = ((idx / total) * 2 * Math.PI) - Math.PI / 2;
                const x = 50 + Math.cos(angle) * 40;
                const y = 50 + Math.sin(angle) * 40;
                const isAct = idx === activeIdx;
                return (
                  <line
                    key={p.id}
                    x1="50"
                    y1="50"
                    x2={x}
                    y2={y}
                    stroke={isAct ? '#f5941e' : '#cfd4e6'}
                    strokeWidth={isAct ? 0.65 : 0.35}
                  />
                );
              })}
            </svg>

            <div className="ax-hub-center">
              <span className="ax-hub-center-top">Nextosis</span>
              <span className="ax-hub-center-main">HMS</span>
              <span className="ax-hub-center-sub">{total} Workspaces</span>
            </div>

            {PRODUCTS_LIST.map((p, idx) => {
              const angle = ((idx / total) * 2 * Math.PI) - Math.PI / 2;
              const left = 50 + Math.cos(angle) * 40;
              const top = 50 + Math.sin(angle) * 40;
              const isAct = idx === activeIdx;
              return (
                <button
                  key={p.id}
                  type="button"
                  className={`ax-hub-node ${isAct ? 'is-active' : ''}`}
                  style={{ left: `${left}%`, top: `${top}%` }}
                  aria-pressed={isAct}
                  onClick={() => setActiveIdx(idx)}
                  onMouseEnter={() => setActiveIdx(idx)}
                >
                  {SHORT_LABEL[p.id] ?? p.category}
                </button>
              );
            })}
          </div>
        </div>

        <div className="ax-trust-bar" aria-label="Verified platform capabilities">
          {TRUST_ITEMS.map(({ icon: Icon, label, detail }) => (
            <div key={label} className="ax-trust-cell">
              <span className="ax-trust-icon" aria-hidden="true">
                <Icon size={17} />
              </span>
              <div>
                <span className="ax-trust-label">{label}</span>
                <span className="ax-trust-detail">{detail}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

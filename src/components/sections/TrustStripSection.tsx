import { Cloud, Globe, Layers, MonitorSmartphone } from 'lucide-react';

const TRUST_ITEMS = [
  {
    icon: Layers,
    label: 'One connected system',
    detail: 'From registration to discharge',
    tone: 'blue' as const,
  },
  {
    icon: Globe,
    label: '22 Indian languages',
    detail: 'For patient forms',
    tone: 'teal' as const,
  },
  {
    icon: MonitorSmartphone,
    label: 'Computer, tablet & phone',
    detail: 'Every desk stays in sync',
    tone: 'blue' as const,
  },
  {
    icon: Cloud,
    label: 'Cloud or on-premise',
    detail: 'Same features & support',
    tone: 'teal' as const,
  },
];

export function TrustStripSection() {
  return (
    <section className="saas-trust-strip s4-trust-strip" aria-label="Verified platform capabilities">
      <div className="container s4-trust-grid">
        {TRUST_ITEMS.map(({ icon: Icon, label, detail, tone }) => (
          <div key={label} className={`s4-trust-item s4-trust-item--${tone}`}>
            <span className="s4-trust-icon" aria-hidden="true">
              <Icon size={18} />
            </span>
            <div className="s4-trust-copy">
              <span className="s4-trust-label">{label}</span>
              <span className="s4-trust-detail">{detail}</span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

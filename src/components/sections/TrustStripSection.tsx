import { Cloud, Cpu, Globe, Layers, ShieldCheck } from 'lucide-react';

const TRUST_ITEMS = [
  { icon: Layers, label: 'One integrated platform' },
  { icon: ShieldCheck, label: 'Designed for Indian healthcare' },
  { icon: Cloud, label: 'Cloud or on-premise deployment' },
  { icon: Cpu, label: 'Works with existing hardware' },
  { icon: Globe, label: 'Multilingual patient forms' },
];

export function TrustStripSection() {
  return (
    <section className="saas-trust-strip" aria-label="Platform highlights">
      <div className="container saas-trust-inner">
        {TRUST_ITEMS.map(({ icon: Icon, label }) => (
          <div key={label} className="saas-trust-item">
            <Icon size={17} aria-hidden="true" className="saas-trust-icon" />
            <span>{label}</span>
          </div>
        ))}
      </div>
    </section>
  );
}

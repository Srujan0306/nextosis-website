import { ArrowRight, CheckCircle2, MessageSquare } from 'lucide-react';
import { useScrollReveal } from '../../hooks/useScrollReveal';

const CTA_PILLARS = [
  'One connected record',
  'Cloud or on-premise',
  'Setup & staff training included',
];

export function FinalCtaSection() {
  const { ref, visible } = useScrollReveal<HTMLElement>(0.15);

  const scrollToContact = () => {
    document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="final-cta"
      ref={ref}
      className={`saas-final-cta s10-cta-section ${visible ? 'is-revealed' : ''}`}
      aria-labelledby="final-cta-heading"
    >
      <div className="container">
        <div className="s10-cta-card">
          <div className="s10-cta-content">
            <span className="s10-cta-eyebrow">NEXTOSIS TECHNOLOGIES</span>
            <h2 id="final-cta-heading">Ready to Bring Your Hospital Together?</h2>
            <p className="s10-cta-desc">
              See how Nextosis can simplify your hospital workflows and connect
              every department — from the front desk to discharge.
            </p>

            <ul className="s10-cta-pillars" aria-label="Key highlights">
              {CTA_PILLARS.map((item) => (
                <li key={item}>
                  <CheckCircle2 size={15} aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <div className="s10-cta-actions">
              <a
                href="#contact"
                className="btn s10-btn-primary"
                onClick={(e) => {
                  e.preventDefault();
                  scrollToContact();
                }}
              >
                <span>Request a Demo</span>
                <ArrowRight size={17} aria-hidden="true" />
              </a>
              <a
                href="#contact"
                className="btn s10-btn-secondary"
                onClick={(e) => {
                  e.preventDefault();
                  scrollToContact();
                  window.setTimeout(() => {
                    document.getElementById('cf-name')?.focus();
                  }, 450);
                }}
              >
                <MessageSquare size={16} aria-hidden="true" />
                <span>Contact Our Team</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

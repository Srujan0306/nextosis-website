import { ArrowRight, MessageSquare } from 'lucide-react';
import { useScrollReveal } from '../../hooks/useScrollReveal';

export function FinalCtaSection() {
  const { ref, visible } = useScrollReveal<HTMLElement>(0.15);

  const scrollToContact = () => {
    document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="final-cta"
      ref={ref}
      className={`saas-final-cta ${visible ? 'is-revealed' : ''}`}
      aria-labelledby="final-cta-heading"
    >
      <div className="container">
        <div className="saas-final-cta-card saas-stagger-item">
          <div className="saas-final-cta-glow" aria-hidden="true" />
          <div className="saas-final-cta-content">
            <span className="saas-final-cta-eyebrow">NEXTOSIS TECHNOLOGIES</span>
            <h2 id="final-cta-heading">Ready to Bring Your Hospital Together?</h2>
            <p>
              See how Nextosis can simplify your hospital workflows and connect
              every department — from the front desk to discharge.
            </p>
            <div className="saas-final-cta-actions">
              <a
                href="#contact"
                className="btn saas-final-btn-primary"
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
                className="btn saas-final-btn-secondary"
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

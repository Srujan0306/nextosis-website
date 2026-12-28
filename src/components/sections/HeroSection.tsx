import { ArrowRight, CheckCircle2, FileText, Sparkles } from 'lucide-react';

export function HeroSection() {
  const scrollToSection = (href: string) => {
    document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="top" className="saas-hero" aria-labelledby="hero-heading">
      <div className="saas-hero-bg" aria-hidden="true" />
      <div className="container saas-hero-grid">
        {/* Left: Crisp Enterprise Copy */}
        <div className="saas-hero-copy">
          <div className="saas-hero-badge">
            <span className="saas-hero-badge-dot" aria-hidden="true" />
            <span>Made in India · Connected Healthcare Platform</span>
          </div>

          <h1 id="hero-heading" className="saas-hero-title">
            <span className="saas-hero-line" style={{ ['--line-i' as string]: 0 }}>
              One Intelligent
            </span>{' '}
            <span className="saas-hero-line" style={{ ['--line-i' as string]: 1 }}>
              Platform for Your
            </span>{' '}
            <span className="saas-hero-line" style={{ ['--line-i' as string]: 2 }}>
              Entire Hospital
            </span>
          </h1>

          <p className="saas-hero-subtitle">
            Connect clinical workflows, hospital operations, staff, inventory,
            and security in one integrated system built for the way Indian
            healthcare works.
          </p>

          <div className="saas-hero-ctas">
            <a
              href="#contact"
              className="btn saas-cta-btn saas-hero-btn-primary"
              onClick={(e) => {
                e.preventDefault();
                scrollToSection('#contact');
              }}
            >
              <span>Request a Demo</span>
              <ArrowRight size={17} aria-hidden="true" />
            </a>

            <a
              href="#platform"
              className="btn saas-hero-btn-secondary"
              onClick={(e) => {
                e.preventDefault();
                scrollToSection('#platform');
              }}
            >
              Explore the Platform
            </a>
          </div>

          <ul className="saas-hero-checks" aria-label="Core advantages">
            <li>
              <CheckCircle2 size={16} aria-hidden="true" />
              <span>Single record from registration to discharge</span>
            </li>
            <li>
              <CheckCircle2 size={16} aria-hidden="true" />
              <span>Pen on tablet in local languages &amp; English</span>
            </li>
            <li>
              <CheckCircle2 size={16} aria-hidden="true" />
              <span>Cloud or on-premise — same features</span>
            </li>
          </ul>
        </div>

        {/* Right: Layered Real SaaS Dashboard Composition (Sample Data) */}
        <div className="saas-hero-visual" aria-label="Nextosis platform dashboard preview using sample data">
          <div className="saas-main-frame">
            <div className="saas-frame-bar">
              <span className="saas-frame-label">Nextosis™ Command Desk</span>
              <span className="saas-frame-sample">Sample data</span>
            </div>
            <div className="saas-frame-body">
              <img
                src="/img/hero/home.webp"
                alt="Nextosis hospital operations dashboard with today's appointments and queues (sample data)"
                width={1100}
                height={588}
                className="saas-frame-img"
              />
            </div>
          </div>

          {/* Floating Contextual Card 1: Doctor Desk Snapshot */}
          <div className="saas-float-card saas-float-card--queue">
            <div className="saas-float-head">
              <FileText size={14} aria-hidden="true" />
              <span>OPD &amp; Lab Flow</span>
            </div>
            <img
              src="/img/hero/doctor.webp"
              alt="Doctor Desk queue view (sample data)"
              width={1100}
              height={588}
              className="saas-float-img"
              loading="lazy"
            />
          </div>

          {/* Floating Contextual Card 2: Verified AI Capability Highlight */}
          <div className="saas-float-card saas-float-card--ai">
            <div className="saas-ai-pill">
              <Sparkles size={13} aria-hidden="true" />
              <span>Nextosis AI</span>
            </div>
            <p className="saas-ai-note">
              Reads scanned documents and answers staff questions from your own
              hospital policies.
            </p>
            <div className="saas-ai-tags">
              <span>Document OCR</span>
              <span>Policy Q&amp;A</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

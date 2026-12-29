import { ArrowRight, Cloud, Globe, PlayCircle, ShieldCheck } from 'lucide-react';

const HERO_BENEFITS = [
  {
    icon: ShieldCheck,
    text: 'Single record from registration to discharge',
  },
  {
    icon: Globe,
    text: 'Pen on tablet in local languages & English',
  },
  {
    icon: Cloud,
    text: 'Cloud or on-premise — same features',
  },
];

export function HeroSection() {
  const scrollToSection = (href: string) => {
    document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="top"
      className="s15-hero"
      aria-labelledby="hero-heading"
    >
      {/* Daylight Hospital Photorealistic Backdrop + subtle Ken Burns breathe */}
      <div className="s15-hero-media" aria-hidden="true">
        <img
          src="/img/hero/hospital-hero-bg.jpg"
          alt=""
          className="s15-hero-img"
        />
      </div>

      {/* Soft sky-white left gradient scrim for AAA headline contrast */}
      <div className="s15-hero-scrim" aria-hidden="true" />

      {/* Live Animated Curved Light Arcs + Subtle ECG Pulse Sweep (pure 60fps SVG/CSS) */}
      <svg
        className="s15-hero-arcs"
        viewBox="0 0 1440 760"
        fill="none"
        preserveAspectRatio="xMidYMid slice"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="s15ArcGrad" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#0b5cad" stopOpacity="0" />
            <stop offset="45%" stopColor="#0b5cad" stopOpacity="0.42" />
            <stop offset="80%" stopColor="#14b8a6" stopOpacity="0.55" />
            <stop offset="100%" stopColor="#67e8f9" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="s15EcgGrad" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#14b8a6" stopOpacity="0" />
            <stop offset="35%" stopColor="#0b5cad" stopOpacity="0.6" />
            <stop offset="85%" stopColor="#14b8a6" stopOpacity="0.9" />
            <stop offset="100%" stopColor="#67e8f9" stopOpacity="0" />
          </linearGradient>
        </defs>

        {/* Sweeping architectural glass light arcs */}
        <path
          d="M610 740 C690 420, 860 190, 1180 20"
          stroke="url(#s15ArcGrad)"
          strokeWidth="2.2"
          className="s15-arc-path s15-arc-1"
        />
        <path
          d="M520 740 C640 480, 910 260, 1420 110"
          stroke="url(#s15ArcGrad)"
          strokeWidth="1.6"
          className="s15-arc-path s15-arc-2"
        />
        <path
          d="M720 690 C920 620, 1180 560, 1450 510"
          stroke="url(#s15ArcGrad)"
          strokeWidth="2"
          className="s15-arc-path s15-arc-3"
        />

        {/* Subtle animated heartbeat ECG trace sweeping along the lower right */}
        <path
          d="M850 618 L940 618 L956 604 L970 632 L988 574 L1006 648 L1024 610 L1042 618 L1130 618 L1146 606 L1160 630 L1176 582 L1194 644 L1212 612 L1230 618 L1380 618"
          stroke="url(#s15EcgGrad)"
          strokeWidth="2.4"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="s15-ecg-line"
        />
      </svg>

      {/* Subtle floating glass pulse indicator chip near holographic screen */}
      <div className="s15-float-chip s15-float-chip--1" aria-hidden="true">
        <span className="s15-live-dot" />
        <span>Live Hospital Record</span>
      </div>
      <div className="s15-float-chip s15-float-chip--2" aria-hidden="true">
        <span className="s15-chip-dot-blue" />
        <span>All 9 Modules Synced</span>
      </div>

      {/* Main Left-Aligned High-Contrast Content */}
      <div className="container s15-hero-inner">
        <div className="s15-hero-copy">
          <div className="s15-hero-badge">
            <span className="s15-badge-dot" aria-hidden="true" />
            <span>Made in India · Connected Healthcare Platform</span>
          </div>

          <h1 id="hero-heading" className="s15-hero-title">
            <span className="s15-line">One Connected</span>
            <span className="s15-line">Intelligence for</span>
            <span className="s15-line s15-title-gradient">
              Modern Healthcare
            </span>
          </h1>

          <p className="s15-hero-subtitle">
            Connect clinical workflows, hospital operations, staff, inventory,
            and security in one integrated system built for the way Indian
            healthcare works.
          </p>

          <div className="s15-hero-ctas">
            <a
              href="#contact"
              className="s15-btn-primary"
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
              className="s15-btn-secondary"
              onClick={(e) => {
                e.preventDefault();
                scrollToSection('#platform');
              }}
            >
              <PlayCircle size={17} aria-hidden="true" />
              <span>Explore the Platform</span>
            </a>
          </div>

          {/* 3 Horizontal Icon-Badge Benefits separated by soft vertical hairlines */}
          <ul className="s15-benefits" aria-label="Core platform advantages">
            {HERO_BENEFITS.map(({ icon: Icon, text }) => (
              <li key={text} className="s15-benefit-item">
                <span className="s15-benefit-icon" aria-hidden="true">
                  <Icon size={17} />
                </span>
                <span>{text}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Layered Curved Teal + Deep Navy Wave Transition */}
      <svg
        className="s15-hero-wave"
        viewBox="0 0 1440 96"
        fill="none"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <path
          d="M0 18 C320 82, 740 88, 1120 26 C1260 6, 1360 12, 1440 24 L1440 96 L0 96 Z"
          fill="#14b8a6"
          fillOpacity="0.88"
        />
        <path
          d="M0 42 C360 96, 820 92, 1180 34 C1290 16, 1375 20, 1440 32 L1440 96 L0 96 Z"
          fill="#0b468c"
        />
      </svg>
    </section>
  );
}

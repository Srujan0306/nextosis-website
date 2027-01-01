import {
  ArrowDown,
  ArrowUpRight,
  Boxes,
  Building2,
  IdCard,
  ListOrdered,
  ShieldAlert,
  Sparkles,
  Stethoscope,
  Users,
} from 'lucide-react';

const FLOATING_NODES = [
  { id: 'nextosis-clinic', label: 'Clinic', Icon: Stethoscope, top: '16%', left: '9%', delay: '0s', accent: false },
  { id: 'nextosis-hospital', label: 'Hospital', Icon: Building2, top: '39%', left: '4.5%', delay: '0.7s', accent: true },
  { id: 'nextosis-queue', label: 'Queue', Icon: ListOrdered, top: '63%', left: '8%', delay: '1.3s', accent: false },
  { id: 'nextosis-secure', label: 'Secure', Icon: ShieldAlert, top: '82%', left: '21%', delay: '0.4s', accent: false },
  { id: 'nextosis-visitor', label: 'Visitor', Icon: IdCard, top: '18%', right: '9%', delay: '0.9s', accent: true },
  { id: 'nextosis-workforce', label: 'Workforce', Icon: Users, top: '42%', right: '5%', delay: '0.2s', accent: false },
  { id: 'nextosis-asset-inventory', label: 'Inventory', Icon: Boxes, top: '65%', right: '8%', delay: '1.5s', accent: false },
  { id: 'nextosis-ai-integration', label: 'AI Centre', Icon: Sparkles, top: '82%', right: '21%', delay: '1.1s', accent: true },
];

export function HeroSection() {
  const scrollTo = (selector: string) => {
    document.querySelector(selector)?.scrollIntoView({ behavior: 'smooth' });
  };

  const jumpToWorkspace = (productId: string) => {
    window.dispatchEvent(new CustomEvent('nextosis:select-workspace', { detail: productId }));
    scrollTo('#workspaces');
  };

  return (
    <section id="top" className="ax-hero" aria-labelledby="hero-heading">
      {/* Subtle hospital background image + soft editorial veil */}
      <div className="ax-hero-bg" aria-hidden="true">
        <img
          src="/img/hero/hospital-hero-bg.jpg"
          alt=""
          className="ax-hero-bg-img"
        />
        <div className="ax-hero-bg-veil" />
      </div>

      {/* Subtle curved connector lines matching AICXO editorial hero */}
      <svg
        className="ax-hero-curves"
        viewBox="0 0 1440 900"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <path
          d="M -40 310 C 260 220, 420 420, 720 350 C 1020 280, 1200 180, 1480 260"
          fill="none"
          stroke="rgba(27,32,88,0.10)"
          strokeWidth="1.5"
        />
        <path
          d="M -40 620 C 240 500, 480 680, 760 560 C 1060 430, 1240 540, 1480 420"
          fill="none"
          stroke="rgba(245,148,30,0.22)"
          strokeWidth="1.5"
        />
        <path
          d="M 120 120 C 420 260, 620 180, 920 320 C 1180 440, 1340 240, 1480 180"
          fill="none"
          stroke="rgba(27,32,88,0.06)"
          strokeWidth="1.2"
        />
      </svg>

      {/* 8 Floating Circular Module Nodes */}
      <div className="ax-hero-nodes" aria-label="Jump to hospital modules">
        {FLOATING_NODES.map(({ id, label, Icon, top, left, right, delay, accent }) => (
          <button
            key={id}
            type="button"
            className={`ax-hero-node ${accent ? 'is-accent' : ''}`}
            style={{ top, left, right, animationDelay: delay }}
            onClick={() => jumpToWorkspace(id)}
            aria-label={`Explore ${label} workspace`}
          >
            <span className="ax-hero-node-circle" aria-hidden="true">
              <Icon size={20} strokeWidth={1.85} />
            </span>
            <span className="ax-hero-node-lbl">{label}</span>
          </button>
        ))}
      </div>

      {/* Centered Editorial Copy Stack */}
      <div className="ax-hero-center">
        <div className="ax-badge-pill">
          <span className="ax-dot" aria-hidden="true" />
          <span>NEXTOSIS HEALTHCARE PLATFORM</span>
        </div>

        <h1 id="hero-heading" className="ax-h1">
          BRING YOUR HOSPITAL
          <br />
          OPERATIONS INTO
          <br />
          <span className="ax-accent">BETTER SYNC.</span>
        </h1>

        <p className="ax-hero-sub">
          One hospital. Nine connected workspaces. Scroll through the operating
          experience built for Indian clinics and hospitals.
        </p>

        <div className="ax-hero-actions">
          <a
            href="#contact"
            className="ax-btn-orange"
            onClick={(e) => {
              e.preventDefault();
              scrollTo('#contact');
            }}
          >
            <span>Book a Product Demo</span>
            <ArrowUpRight size={15} strokeWidth={2.4} aria-hidden="true" />
          </a>
          <a
            href="#workspaces"
            className="ax-btn-outline"
            onClick={(e) => {
              e.preventDefault();
              scrollTo('#workspaces');
            }}
          >
            <span>Explore Workspaces</span>
            <ArrowDown size={15} strokeWidth={2.2} aria-hidden="true" />
          </a>
        </div>

        <a
          href="#ecosystem"
          className="ax-scroll-cue"
          onClick={(e) => {
            e.preventDefault();
            scrollTo('#ecosystem');
          }}
        >
          <span className="ax-scroll-cue-line" aria-hidden="true" />
          <span>Scroll to begin the journey</span>
        </a>
      </div>
    </section>
  );
}

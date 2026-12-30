import { useEffect, useState } from 'react';
import { ArrowUpRight } from 'lucide-react';

const AI_MODULES = [
  {
    num: '01',
    id: 'ocr',
    name: 'Document OCR',
    sub: 'Paper to record',
    badge: 'RECEPTION & LAB',
    status: 'Assisted capture',
    title: 'Document OCR',
    description:
      'Turns scanned referral notes, lab reports, and paper forms into organized fields so staff spend less time retyping.',
    alertTitle: 'Scanned referral note ready for review',
    alertMeta: 'OPD & Diagnostics',
    alertFoot: 'Staff review extracted fields before saving',
    target: '#workspaces',
    bannerLeft: 'OCR PIPELINE',
    bannerTags: ['Scanned PDF', 'Field Extract', 'Human Review'],
    prompt: '“Extract patient name, test orders, and referral date from this scanned slip.”',
    promptNote: 'Illustrative example: extracted details remain editable before entering the patient record.',
  },
  {
    num: '02',
    id: 'policy',
    name: 'Policy Q&A',
    sub: 'Hospital SOPs',
    badge: 'NURSING & ADMIN',
    status: 'Grounded lookup',
    title: 'Policy Q&A',
    description:
      'Helps teams quickly look up your own hospital SOPs and policies in plain language without digging through binders.',
    alertTitle: 'Evening shift handover checklist',
    alertMeta: 'Nursing Policy',
    alertFoot: 'Answered from your uploaded SOP documents',
    target: '#platform',
    bannerLeft: 'SOURCE DOCUMENTS',
    bannerTags: ['Nursing Policy', 'OPD Handbook', 'Billing Guidelines'],
    prompt: '“What is the standard evening shift handover checklist for general wards?”',
    promptNote: 'Illustrative example: answers point staff back to your hospital’s own uploaded documents.',
  },
  {
    num: '03',
    id: 'apis',
    name: 'Open APIs',
    sub: 'Connected labs',
    badge: 'INTEGRATION',
    status: 'Standard links',
    title: 'Open APIs',
    description:
      'Links smoothly with supported government health systems, external laboratories, and devices your hospital already deals with.',
    alertTitle: 'Lab & billing sync ready',
    alertMeta: 'System Integration',
    alertFoot: 'Orders and updates move without duplicate entry',
    target: '#deployment',
    bannerLeft: 'CONNECTED ENDPOINTS',
    bannerTags: ['External Labs', 'Existing Machines', 'Hospital Systems'],
    prompt: '“Send new ward test orders to the connected lab system automatically.”',
    promptNote: 'Illustrative example: confirm supported integrations and permissions during a live demo.',
  },
];

export function AiCapabilitiesSection() {
  const [activeIdx, setActiveIdx] = useState(0);
  const [paused, setPaused] = useState(false);
  const current = AI_MODULES[activeIdx] ?? AI_MODULES[0];

  useEffect(() => {
    if (paused) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const id = window.setInterval(() => {
      setActiveIdx((prev) => (prev + 1) % AI_MODULES.length);
    }, 3400);
    return () => window.clearInterval(id);
  }, [paused]);

  return (
    <section
      id="ai-capabilities"
      className="ax-ai-section"
      aria-labelledby="ai-heading"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div className="container">
        <div className="ax-ai-head">
          <div>
            <span className="ax-eyebrow">
              <span className="ax-dot" aria-hidden="true" />
              <span>Nextosis AI Command</span>
            </span>
            <h2 id="ai-heading" className="ax-h2">
              INTELLIGENCE THAT STAYS
              <br />
              <span className="ax-accent">CLOSE TO THE WORK.</span>
            </h2>
          </div>

          <p className="ax-subtitle" style={{ margin: 0 }}>
            Practical assistants designed to reduce retyping, surface your own
            SOPs, and connect with labs and systems your hospital already uses.
          </p>
        </div>

        <div className="ax-ai-shell">
          {/* Top Tab Bar — exact #ch-06 style */}
          <div className="ax-ai-tabs" role="tablist" aria-label="AI capabilities">
            {AI_MODULES.map((mod, idx) => {
              const isAct = idx === activeIdx;
              return (
                <button
                  key={mod.id}
                  type="button"
                  role="tab"
                  aria-selected={isAct}
                  className={`ax-ai-tab ${isAct ? 'is-active' : ''}`}
                  onClick={() => {
                    setActiveIdx(idx);
                    setPaused(true);
                  }}
                >
                  <span className="ax-ai-tab-left">
                    <span className="ax-ai-tab-num">{mod.num}</span>
                    <span>
                      <span className="ax-ai-tab-name">{mod.name}</span>
                      <span className="ax-ai-tab-sub">{mod.sub}</span>
                    </span>
                  </span>
                  <span className="ax-ai-tab-dot" aria-hidden="true" />
                </button>
              );
            })}
          </div>

          {/* 2-Column Body */}
          <div className="ax-ai-body" role="tabpanel" aria-label={current.title}>
            <div className="ax-ai-left">
              <div className="ax-ai-meta">
                <span className="ax-ai-chip">{current.badge}</span>
                <span className="ax-ai-live">{current.status}</span>
              </div>

              <h3>{current.title}</h3>
              <p>{current.description}</p>

              <div className="ax-ai-alert">
                <div className="ax-ai-alert-top">
                  <span>Illustrative Example</span>
                  <span>{current.alertMeta}</span>
                </div>
                <strong>{current.alertTitle}</strong>
                <div className="ax-ai-alert-foot">
                  <span>{current.alertFoot}</span>
                  <a
                    href={current.target}
                    onClick={(e) => {
                      e.preventDefault();
                      document.querySelector(current.target)?.scrollIntoView({ behavior: 'smooth' });
                    }}
                  >
                    Open <ArrowUpRight size={12} aria-hidden="true" />
                  </a>
                </div>
              </div>
            </div>

            <div className="ax-ai-right">
              <div className="ax-ai-banner-card">
                <div className="ax-ai-banner-head">
                  <span>Workspace Assist</span>
                  <span>Nextosis AI</span>
                </div>
                <div className="ax-ai-banner-row">
                  <span className="ax-ai-pill-tag">{current.bannerLeft}</span>
                  {current.bannerTags.map((t) => (
                    <span key={t} className="ax-ai-flow-chip">
                      {t}
                    </span>
                  ))}
                </div>
              </div>

              <div className="ax-ai-prompt-card">
                <div className="ax-ai-prompt-head">
                  <span>Ask Nextosis · Plain-Language Example</span>
                  <span>Illustrative</span>
                </div>
                <p className="ax-ai-prompt-quote">{current.prompt}</p>
                <p>{current.promptNote}</p>
              </div>
            </div>
          </div>
        </div>

        <p className="ax-ai-disclaimer">
          Scope note: Staff always review extracted details before saving to the
          patient record. Validate exact workflows and permissions in a live demo.
        </p>
      </div>
    </section>
  );
}

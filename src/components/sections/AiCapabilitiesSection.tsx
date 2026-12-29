import { lazy, Suspense, useRef, type KeyboardEvent } from 'react';
import {
  ArrowRight,
  CheckCircle2,
  FileScan,
  Link2,
  MessageSquareText,
  Sparkles,
} from 'lucide-react';
import { useScrollReveal } from '../../hooks/useScrollReveal';
import { useScrollPinIndex } from '../../hooks/useScrollPinIndex';
import { SceneErrorBoundary } from '../three/SceneErrorBoundary';
import { useWebGLSupport } from '../three/useWebGLSupport';

const AiNeuralScene = lazy(() => import('../three/AiNeuralScene'));

type AiModeId = 'ocr' | 'qa' | 'integrations';

const AI_PILLARS: {
  id: AiModeId;
  icon: typeof FileScan;
  title: string;
  description: string;
  badge: string;
}[] = [
  {
    id: 'ocr',
    icon: FileScan,
    title: 'Reads scanned documents',
    description:
      'Turns scanned referral notes, lab reports, and paper forms into organized fields so staff spend less time retyping.',
    badge: 'Document OCR',
  },
  {
    id: 'qa',
    icon: MessageSquareText,
    title: 'Answers staff questions from your policies',
    description:
      'Helps teams quickly look up your own hospital SOPs and policies in plain language without digging through binders.',
    badge: 'Policy Q&A',
  },
  {
    id: 'integrations',
    icon: Link2,
    title: 'Connects health systems and labs',
    description:
      'Links smoothly with the supported government health systems and external laboratories your hospital already deals with.',
    badge: 'Open APIs',
  },
];

const INTEGRATION_PROTOCOLS = [
  { name: 'REST APIs', desc: 'Secure API keys & structured data exchange' },
  { name: 'HL7 / FHIR', desc: 'Healthcare & lab system interoperability' },
  { name: 'Webhooks', desc: 'Event-driven updates across desks' },
  { name: 'MQTT', desc: 'Connected devices & on-site hardware streams' },
];

export function AiCapabilitiesSection() {
  const { ref, visible } = useScrollReveal<HTMLElement>(0.1);
  const canUse3D = useWebGLSupport(1025);
  const { runwayRef, activeIdx, jumpToIdx } = useScrollPinIndex(AI_PILLARS.length);
  const btnRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const activePillar = AI_PILLARS[activeIdx] ?? AI_PILLARS[0];
  const activeMode = activePillar.id;

  const handleKeyDown = (e: KeyboardEvent<HTMLButtonElement>, idx: number) => {
    const total = AI_PILLARS.length;
    let nextIdx = idx;
    if (e.key === 'ArrowDown' || e.key === 'ArrowRight') {
      e.preventDefault();
      nextIdx = (idx + 1) % total;
    } else if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') {
      e.preventDefault();
      nextIdx = (idx - 1 + total) % total;
    } else if (e.key === 'Home') {
      e.preventDefault();
      nextIdx = 0;
    } else if (e.key === 'End') {
      e.preventDefault();
      nextIdx = total - 1;
    } else {
      return;
    }
    jumpToIdx(nextIdx);
    btnRefs.current[nextIdx]?.focus();
  };

  return (
    <section
      id="ai-capabilities"
      ref={ref}
      className={`section saas-ai-section s5-ai-section ${visible ? 'is-revealed' : ''}`}
      aria-labelledby="ai-heading"
    >
      <div className="container">
        <div className="pj-ai-head-row">
          <div className="saas-ai-header" style={{ marginBottom: 0 }}>
            <div className="saas-ai-badge">
              <Sparkles size={13} aria-hidden="true" />
              <span>NEXTOSIS AI &amp; INTEGRATION</span>
            </div>
            <h2 id="ai-heading" className="saas-section-title">
              Intelligence That Simplifies Hospital Operations
            </h2>
            <p className="saas-section-subtitle">
              Practical everyday assistance that handles repetitive paperwork,
              answers questions from your own policies, and connects external
              health systems — so staff stay focused on patients.
            </p>
          </div>

          {canUse3D && (
            <SceneErrorBoundary fallback={null}>
              <Suspense fallback={null}>
                <AiNeuralScene />
              </Suspense>
            </SceneErrorBoundary>
          )}
        </div>

        <div ref={runwayRef} className="sp-runway sp-runway--3">
          <div className="sp-sticky">
            <div className="saas-ai-grid s5-ai-grid">
          {/* Left: Interactive Verified AI Capability Selector */}
          <div className="saas-ai-pillars" role="tablist" aria-label="Nextosis AI capabilities">
            {AI_PILLARS.map(({ id, icon: Icon, title, description, badge }, idx) => {
              const isSelected = id === activeMode;
              return (
                <button
                  key={id}
                  ref={(el) => {
                    btnRefs.current[idx] = el;
                  }}
                  type="button"
                  role="tab"
                  id={`ai-tab-${id}`}
                  aria-controls="ai-workspace-panel"
                  aria-selected={isSelected}
                  tabIndex={isSelected ? 0 : -1}
                  className={`saas-ai-pillar s5-ai-selector ${isSelected ? 'is-selected' : ''}`}
                  onClick={() => jumpToIdx(idx)}
                  onKeyDown={(e) => handleKeyDown(e, idx)}
                >
                  <div className="saas-ai-pillar-icon s5-ai-icon">
                    <Icon size={20} aria-hidden="true" />
                  </div>
                  <div className="s5-ai-selector-copy">
                    <div className="s5-ai-selector-head">
                      <h3>{title}</h3>
                      <span className="s5-ai-mini-badge">{badge}</span>
                    </div>
                    <p>{description}</p>
                  </div>
                </button>
              );
            })}

            <a
              href="#contact"
              className="btn saas-ai-cta s5-ai-cta"
              onClick={(e) => {
                e.preventDefault();
                document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' });
              }}
            >
              <span>See Nextosis AI in a Demo</span>
              <ArrowRight size={16} aria-hidden="true" />
            </a>
          </div>

          {/* Right: Interactive Illustrative AI Workspace */}
          <div
            id="ai-workspace-panel"
            role="tabpanel"
            aria-labelledby={`ai-tab-${activePillar.id}`}
            className="saas-ai-demo s5-ai-workspace"
          >
            <div className="saas-ai-demo-bar">
              <span className="saas-ai-demo-title">
                <Sparkles size={14} aria-hidden="true" />
                <span>{activePillar.badge} Workspace</span>
              </span>
              <span className="saas-ai-demo-tag">Illustrative preview</span>
            </div>

            {activeMode === 'ocr' && (
              <div className="s5-ai-view" key="ocr">
                <div className="saas-ai-stage saas-ai-stage--1">
                  <div className="saas-ai-stage-label">1. Input Document</div>
                  <div className="saas-ai-doc-card">
                    <FileScan size={20} aria-hidden="true" />
                    <div>
                      <strong>Scanned_Lab_Referral.pdf</strong>
                      <span>Sample scanned referral note · 2 pages</span>
                    </div>
                    <span className="saas-ai-status-dot">Queued</span>
                  </div>
                </div>

                <div className="saas-ai-connector" aria-hidden="true">
                  <span className="saas-ai-connector-line" />
                  <span className="saas-ai-connector-pill">AI Extraction Layer</span>
                </div>

                <div className="saas-ai-stage saas-ai-stage--2">
                  <div className="saas-ai-stage-label">2. Structured Output (Sample)</div>
                  <div className="saas-ai-extract-grid">
                    <div>
                      <span>Patient Name</span>
                      <strong>Mrs. Priya Nair</strong>
                    </div>
                    <div>
                      <span>Department</span>
                      <strong>General Medicine</strong>
                    </div>
                    <div>
                      <span>Requested Tests</span>
                      <strong>CBC, HbA1c</strong>
                    </div>
                    <div>
                      <span>Status</span>
                      <strong className="saas-ai-ok">
                        <CheckCircle2 size={13} aria-hidden="true" /> Ready for review
                      </strong>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {activeMode === 'qa' && (
              <div className="s5-ai-view" key="qa">
                <div className="saas-ai-stage">
                  <div className="saas-ai-stage-label">Source Knowledge Base (Your Documents)</div>
                  <div className="s5-source-chips">
                    <span>Nursing Policy v2</span>
                    <span>OPD SOP Handbook</span>
                    <span>Billing Guidelines</span>
                  </div>
                </div>

                <div className="saas-ai-connector" aria-hidden="true">
                  <span className="saas-ai-connector-line" />
                  <span className="saas-ai-connector-pill">Policy Lookup</span>
                </div>

                <div className="saas-ai-stage">
                  <div className="saas-ai-stage-label">Staff Question &amp; Grounded Answer</div>
                  <div className="saas-ai-chat">
                    <div className="saas-ai-q">
                      “What is the standard evening shift handover checklist?”
                    </div>
                    <div className="saas-ai-a">
                      Based on your uploaded Nursing Policy v2, staff confirm pending
                      lab orders, open ward notes, and pharmacy indents before sign-off.
                    </div>
                  </div>
                </div>
              </div>
            )}

            {activeMode === 'integrations' && (
              <div className="s5-ai-view" key="integrations">
                <div className="saas-ai-stage">
                  <div className="saas-ai-stage-label">Open Healthcare Integration Layer</div>
                  <div className="s5-int-grid">
                    {INTEGRATION_PROTOCOLS.map((proto) => (
                      <div key={proto.name} className="s5-int-card">
                        <strong>{proto.name}</strong>
                        <span>{proto.desc}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            <p className="saas-ai-disclaimer">
              Illustrative UI preview only. Staff always review extracted details
              before saving to the patient record.
            </p>
          </div>
        </div>
          </div>
        </div>
      </div>
    </section>
  );
}

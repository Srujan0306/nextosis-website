import {
  ArrowRight,
  CheckCircle2,
  FileScan,
  Link2,
  MessageSquareText,
  Sparkles,
} from 'lucide-react';
import { useScrollReveal } from '../../hooks/useScrollReveal';

const AI_PILLARS = [
  {
    icon: FileScan,
    title: 'Reads scanned documents',
    description:
      'Turns scanned referral notes, lab reports, and paper forms into organized fields so staff spend less time retyping.',
  },
  {
    icon: MessageSquareText,
    title: 'Answers staff questions from your policies',
    description:
      'Helps teams quickly look up your own hospital SOPs and policies in plain language without digging through binders.',
  },
  {
    icon: Link2,
    title: 'Connects health systems and labs',
    description:
      'Links smoothly with the supported government health systems and external laboratories your hospital already deals with.',
  },
];

export function AiCapabilitiesSection() {
  const { ref, visible } = useScrollReveal<HTMLElement>(0.1);

  return (
    <section
      id="ai-capabilities"
      ref={ref}
      className={`section saas-ai-section ${visible ? 'is-revealed' : ''}`}
      aria-labelledby="ai-heading"
    >
      <div className="container">
        <div className="saas-ai-header">
          <div className="saas-ai-badge">
            <Sparkles size={13} aria-hidden="true" />
            <span>NEXTOSIS AI</span>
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

        <div className="saas-ai-grid">
          {/* Left: Verified AI Capabilities */}
          <div className="saas-ai-pillars">
            {AI_PILLARS.map(({ icon: Icon, title, description }, idx) => (
              <div
                key={title}
                className="saas-ai-pillar saas-stagger-item"
                style={{ ['--stagger' as string]: `${idx * 70}ms` }}
              >
                <div className="saas-ai-pillar-icon">
                  <Icon size={20} aria-hidden="true" />
                </div>
                <div>
                  <h3>{title}</h3>
                  <p>{description}</p>
                </div>
              </div>
            ))}

            <a
              href="#contact"
              className="btn saas-ai-cta"
              onClick={(e) => {
                e.preventDefault();
                document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' });
              }}
            >
              <span>See Nextosis AI in a Demo</span>
              <ArrowRight size={16} aria-hidden="true" />
            </a>
          </div>

          {/* Right: Illustrative Staged Document -> Extraction -> Policy Q&A Visual */}
          <div className="saas-ai-demo" aria-label="Illustrative preview of Nextosis AI document processing and policy lookup">
            <div className="saas-ai-demo-bar">
              <span className="saas-ai-demo-title">
                <Sparkles size={14} aria-hidden="true" />
                <span>Document &amp; Policy Assistant</span>
              </span>
              <span className="saas-ai-demo-tag">Illustrative preview</span>
            </div>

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
              <span className="saas-ai-connector-pill">Extracting fields</span>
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

            <div className="saas-ai-stage saas-ai-stage--3">
              <div className="saas-ai-stage-label">3. Policy Q&amp;A (Your Documents)</div>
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

            <p className="saas-ai-disclaimer">
              Illustrative UI preview only. Staff always review extracted details
              before saving to the patient record.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

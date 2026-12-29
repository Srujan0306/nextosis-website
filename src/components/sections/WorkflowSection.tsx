import { useRef, type KeyboardEvent } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  BedDouble,
  ClipboardCheck,
  FlaskConical,
  Pill,
  Receipt,
  Stethoscope,
} from 'lucide-react';
import { useScrollReveal } from '../../hooks/useScrollReveal';
import { useScrollPinIndex } from '../../hooks/useScrollPinIndex';
import { HeartbeatLine } from '../common/HeartbeatLine';

const WORKFLOW_STEPS = [
  {
    num: '01',
    icon: ClipboardCheck,
    title: 'Registration',
    desk: 'Front Desk',
    desc: 'Capture patient details, fee, token, and OPD sheet once.',
    detail:
      'Bookings from reception, WhatsApp, phone, and kiosk sit together so front-desk staff register patients, collect consultation fees, and issue tokens from a single screen.',
  },
  {
    num: '02',
    icon: Stethoscope,
    title: 'Consultation',
    desk: 'Doctor Desk',
    desc: 'Doctor calls the queue, prescribes, and orders tests.',
    detail:
      'Doctors view the live waiting queue, write prescriptions or tablet notes in local languages, and send lab and pharmacy orders directly without paper slips.',
  },
  {
    num: '03',
    icon: FlaskConical,
    title: 'Laboratory',
    desk: 'Diagnostics',
    desc: 'Orders arrive instantly from sample collection to report.',
    detail:
      'Every test order written at the OPD desk or inpatient ward shows up in the lab immediately, tracked cleanly from collection to signed report.',
  },
  {
    num: '04',
    icon: Pill,
    title: 'Pharmacy',
    desk: 'Dispensing',
    desc: 'Dispense from tracked batches with expiry visibility.',
    detail:
      'Prescriptions flow straight to pharmacy with batch-level tracking, multi-store visibility, and early expiry alerts before stock is lost.',
  },
  {
    num: '05',
    icon: Receipt,
    title: 'Billing',
    desk: 'Accounts',
    desc: 'Charges pull from your price list — nothing billed twice.',
    detail:
      'Fees, admissions, advances, and ward orders automatically reach one bill using your hospital’s own price list, with every change recorded.',
  },
  {
    num: '06',
    icon: BedDouble,
    title: 'Discharge',
    desk: 'Inpatient Ward',
    desc: 'All ward orders already linked for faster sign-off.',
    detail:
      'Because orders and consents stay connected throughout the stay, final billing and discharge clearance happen faster with fewer missed items.',
  },
];

export function WorkflowSection() {
  const { ref, visible } = useScrollReveal<HTMLElement>(0.12);
  const total = WORKFLOW_STEPS.length;
  const { runwayRef, activeIdx, jumpToIdx } = useScrollPinIndex(total);
  const btnRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const activeStep = WORKFLOW_STEPS[activeIdx];
  const ActiveIcon = activeStep.icon;
  const prevStep = activeIdx > 0 ? WORKFLOW_STEPS[activeIdx - 1] : null;
  const nextStep = activeIdx < total - 1 ? WORKFLOW_STEPS[activeIdx + 1] : null;
  const progressPct = total > 1 ? (activeIdx / (total - 1)) * 100 : 100;

  const handleKeyDown = (e: KeyboardEvent<HTMLButtonElement>, idx: number) => {
    let target = idx;
    if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
      e.preventDefault();
      target = (idx + 1) % total;
    } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
      e.preventDefault();
      target = (idx - 1 + total) % total;
    } else if (e.key === 'Home') {
      e.preventDefault();
      target = 0;
    } else if (e.key === 'End') {
      e.preventDefault();
      target = total - 1;
    } else {
      return;
    }
    jumpToIdx(target);
    btnRefs.current[target]?.focus();
  };

  return (
    <section
      id="workflow"
      ref={ref}
      className={`section saas-workflow-section s6-workflow-section ${visible ? 'is-revealed' : ''}`}
      aria-labelledby="workflow-heading"
    >
      <div className="container">
        <div className="s6-wf-head">
          <div className="s6-wf-head-copy">
            <span className="pjf-cyan-eyebrow">CONNECTED WORKFLOW</span>
            <h2 id="workflow-heading" className="pjf-dark-title">
              From Patient Arrival to Discharge — Connected
            </h2>
            <p className="pjf-dark-subtitle">
              Select any stage to follow how one hospital record moves across every
              desk — zero re-entry from registration to discharge.
            </p>
          </div>
          <div className="s6-wf-progress-meta" aria-live="polite">
            <span className="s6-wf-counter">
              {String(activeIdx + 1).padStart(2, '0')} / {String(total).padStart(2, '0')}
            </span>
            <span className="s6-wf-counter-label">Patient journey stage</span>
          </div>
        </div>

        <div ref={runwayRef} className="sp-runway sp-runway--6">
          <div className="sp-sticky">
            {/* Connected Interactive Stage Rail */}
            <div className="s6-wf-rail-wrap">
          <HeartbeatLine
            progress={progressPct}
            startColor="#0b5cad"
            color="#14b8a6"
            trackColor="rgba(255,255,255,0.18)"
            pulses={6}
            height={22}
            className="s6-wf-track hb-track-overlay"
          />

          <div
            className="s6-wf-rail"
            role="tablist"
            aria-label="Hospital patient journey stages"
          >
            {WORKFLOW_STEPS.map(({ num, icon: Icon, title, desc }, idx) => {
              const isSelected = idx === activeIdx;
              const isComplete = idx < activeIdx;
              return (
                <button
                  key={num}
                  ref={(el) => {
                    btnRefs.current[idx] = el;
                  }}
                  type="button"
                  role="tab"
                  id={`wf-tab-${num}`}
                  aria-controls="wf-spotlight-panel"
                  aria-selected={isSelected}
                  tabIndex={isSelected ? 0 : -1}
                  className={`s6-wf-node-btn ${isSelected ? 'is-selected' : ''} ${isComplete ? 'is-complete' : ''}`}
                  style={{ ['--step-i' as string]: idx }}
                  onClick={() => jumpToIdx(idx)}
                  onKeyDown={(e) => handleKeyDown(e, idx)}
                >
                  <span className="s6-wf-node-top">
                    <span className="s6-wf-circle" aria-hidden="true">
                      <Icon size={19} />
                    </span>
                    <span className="s6-wf-num">{num}</span>
                  </span>
                  <span className="s6-wf-node-title">{title}</span>
                  <span className="s6-wf-node-desc">{desc}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Interactive Stage Spotlight + Shared Record Handoff Chain */}
        <div
          id="wf-spotlight-panel"
          key={activeStep.num}
          role="tabpanel"
          aria-labelledby={`wf-tab-${activeStep.num}`}
          className="s6-wf-spotlight"
        >
          <div className="s6-wf-spot-main">
            <span className="s6-wf-spot-icon" aria-hidden="true">
              <ActiveIcon size={22} />
            </span>
            <div className="s6-wf-spot-text">
              <div className="s6-wf-spot-badges">
                <span className="s6-wf-stage-pill">STAGE {activeStep.num}</span>
                <span className="s6-wf-desk-pill">{activeStep.desk}</span>
              </div>
              <h3>{activeStep.title}</h3>
              <p>{activeStep.detail}</p>
            </div>
          </div>

          <div className="s6-wf-handoff" aria-label="Shared patient record flow">
            <div className="s6-wf-chain">
              <div className={`s6-wf-chain-node ${prevStep ? '' : 'is-empty'}`}>
                <span className="s6-wf-chain-lbl">From</span>
                <strong>{prevStep ? prevStep.title : 'Patient Arrival'}</strong>
              </div>
              <ArrowRight size={15} className="s6-wf-chain-arrow" aria-hidden="true" />
              <div className="s6-wf-chain-node is-current">
                <span className="s6-wf-chain-lbl">Active</span>
                <strong>{activeStep.title}</strong>
              </div>
              <ArrowRight size={15} className="s6-wf-chain-arrow" aria-hidden="true" />
              <div className={`s6-wf-chain-node ${nextStep ? '' : 'is-empty'}`}>
                <span className="s6-wf-chain-lbl">Next</span>
                <strong>{nextStep ? nextStep.title : 'Record Closed'}</strong>
              </div>
            </div>

            <div className="s6-wf-controls">
              <button
                type="button"
                className="s6-wf-nav-btn"
                disabled={activeIdx === 0}
                onClick={() => jumpToIdx(Math.max(0, activeIdx - 1))}
                aria-label="Previous workflow stage"
              >
                <ArrowLeft size={14} aria-hidden="true" />
                <span>Previous</span>
              </button>
              <button
                type="button"
                className="s6-wf-nav-btn is-next"
                disabled={activeIdx === total - 1}
                onClick={() => jumpToIdx(Math.min(total - 1, activeIdx + 1))}
                aria-label="Next workflow stage"
              >
                <span>Next stage</span>
                <ArrowRight size={14} aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
          </div>
        </div>
      </div>
    </section>
  );
}

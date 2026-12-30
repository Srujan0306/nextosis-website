import { useEffect, useMemo, useState } from 'react';
import { ArrowRight, Check } from 'lucide-react';

/**
 * Generates a realistic, slightly randomized ECG (P-Q-R-S-T) monitor path
 * spanning x = 0..1000, baseline y = 26, height = 44.
 * Re-seeded on every step transition so every movement feels like a real monitor.
 */
function buildRandomEcgPath(seed: number): string {
  const rand = (n: number) => {
    const x = Math.sin((seed + 1) * 91.345 + n * 47.921) * 43758.5453;
    return x - Math.floor(x);
  };

  const base = 26;
  const segments = 6;
  const segW = 1000 / segments;
  let d = `M 0 ${base}`;

  for (let i = 0; i < segments; i++) {
    const x0 = i * segW;
    const jitter = (rand(i * 11 + 1) - 0.5) * 14;
    const peakAmp = 15 + rand(i * 11 + 2) * 8; // crisp tall R-peak
    const qDip = 4 + rand(i * 11 + 3) * 3;
    const sDip = 6 + rand(i * 11 + 4) * 5;
    const pAmp = 2.5 + rand(i * 11 + 5) * 2;
    const tAmp = 4 + rand(i * 11 + 6) * 3.5;

    const c = x0 + segW * 0.48 + jitter;
    const pStart = c - 34;
    const pPeak = c - 26;
    const pEnd = c - 18;
    const qX = c - 9;
    const rX = c - 1;
    const sX = c + 7;
    const tStart = c + 17;
    const tPeak = c + 28;
    const tEnd = c + 40;

    d +=
      ` L ${pStart.toFixed(1)} ${base}` +
      ` Q ${pPeak.toFixed(1)} ${(base - pAmp).toFixed(1)} ${pEnd.toFixed(1)} ${base}` +
      ` L ${qX.toFixed(1)} ${(base + qDip).toFixed(1)}` +
      ` L ${rX.toFixed(1)} ${(base - peakAmp).toFixed(1)}` +
      ` L ${sX.toFixed(1)} ${(base + sDip).toFixed(1)}` +
      ` L ${(sX + 5).toFixed(1)} ${base}` +
      ` L ${tStart.toFixed(1)} ${base}` +
      ` Q ${tPeak.toFixed(1)} ${(base - tAmp).toFixed(1)} ${tEnd.toFixed(1)} ${base}` +
      ` L ${(x0 + segW).toFixed(1)} ${base}`;
  }
  return d;
}

const JOURNEY_STEPS = [
  {
    num: '01',
    title: 'Registration',
    pendingNote: 'Awaiting patient check-in',
    activeNote: 'Capturing token & OPD sheet',
    doneNote: 'Linked in workflow',
    detail:
      'Capture patient details, consultation fee, token number, and OPD sheet on a single screen without duplicate entry.',
  },
  {
    num: '02',
    title: 'Consultation',
    pendingNote: 'Awaiting doctor call',
    activeNote: 'Prescription in progress',
    doneNote: 'Connected record',
    detail:
      'Doctors see their live queue, write prescriptions on computer or tablet, and send orders directly to lab and pharmacy.',
  },
  {
    num: '03',
    title: 'Laboratory',
    pendingNote: 'Orders awaiting collection',
    activeNote: 'Processing test orders',
    doneNote: 'Verified report',
    detail:
      'Every test order placed at the OPD desk or inpatient ward shows up in the lab immediately from sample collection to report.',
  },
  {
    num: '04',
    title: 'Pharmacy',
    pendingNote: 'Pending batch dispense',
    activeNote: 'Dispensing medicines',
    doneNote: 'Batch recorded',
    detail:
      'Dispense medicines from tracked batches with expiry visibility so nothing runs out unexpectedly.',
  },
  {
    num: '05',
    title: 'Billing',
    pendingNote: 'Awaiting charge sync',
    activeNote: 'Reconciling charges',
    doneNote: 'Charges synced',
    detail:
      'Orders written on the ward or desk flow into the bill automatically — fewer missed items and nothing billed twice.',
  },
  {
    num: '06',
    title: 'Discharge',
    pendingNote: 'Final sign-off pending',
    activeNote: 'Preparing summary',
    doneNote: 'Discharge complete',
    detail:
      'With every department sharing one patient record, final billing and discharge sign-off stay quick and traceable.',
  },
];

/**
 * Automated state machine matching the AICXO reference:
 *  stepIdx = 0        -> RED   ("ATTENTION REQUIRED" / "AT RISK")
 *  stepIdx = 1 .. 5   -> ORANGE ("WORK IN PROGRESS" / "IN PROGRESS")
 *  stepIdx = 6        -> GREEN  ("WORKFLOW ORGANISED" / "DISCHARGE-READY")
 */
export function WorkflowSection() {
  const [stepIdx, setStepIdx] = useState(0);
  const [beatSeed, setBeatSeed] = useState(1);
  const [paused, setPaused] = useState(false);
  const total = JOURNEY_STEPS.length; // 6

  // Default steady monitor cadence — advances automatically step by step
  useEffect(() => {
    if (paused) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const id = window.setInterval(() => {
      setStepIdx((prev) => (prev >= total ? 0 : prev + 1));
      setBeatSeed((s) => s + 1);
    }, 2400);
    return () => window.clearInterval(id);
  }, [paused, total]);

  const ecgPath = useMemo(() => buildRandomEcgPath(beatSeed), [beatSeed]);

  const phase: 'red' | 'orange' | 'green' =
    stepIdx === 0 ? 'red' : stepIdx >= total ? 'green' : 'orange';

  const progressPct = phase === 'red' ? 6 : (stepIdx / total) * 100;
  const activeStep =
    stepIdx === 0
      ? null
      : stepIdx >= total
        ? JOURNEY_STEPS[total - 1]
        : JOURNEY_STEPS[stepIdx - 1];

  const primaryPill =
    phase === 'red'
      ? 'Attention Required'
      : phase === 'green'
        ? 'Workflow Organised'
        : 'Work in Progress';

  const secondaryPill =
    phase === 'red'
      ? 'At Risk'
      : phase === 'green'
        ? 'Discharge-Ready'
        : 'In Progress';

  const bannerKicker =
    phase === 'red'
      ? 'Disconnected Records'
      : phase === 'green'
        ? 'Discharge-Ready'
        : 'Workflow Connecting';

  const bannerTitle =
    phase === 'red'
      ? 'Paper slips and siloed desks slow patient care down.'
      : phase === 'green'
        ? 'Every desk connected and patient record ready for discharge.'
        : `${activeStep?.title}: connecting records across departments.`;

  const bannerDetail =
    phase === 'red'
      ? 'Without one shared workflow, reception, lab, pharmacy, and billing retype the same patient details and risk missed charges.'
      : phase === 'green'
        ? 'From registration through consultation, lab, pharmacy, and billing, every update stays tied to one traceable patient record.'
        : activeStep?.detail ?? '';

  const statTop =
    phase === 'red'
      ? 'Pending Action'
      : phase === 'green'
        ? 'Completed State'
        : 'Documented Order';

  const statVal =
    phase === 'red'
      ? `0 / ${total} linked`
      : phase === 'green'
        ? `${total} / ${total} organised`
        : `${stepIdx} / ${total} linked`;

  return (
    <section
      id="workflow"
      className={`ax-journey-section is-phase-${phase}`}
      aria-labelledby="workflow-heading"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div className="container">
        <div className="ax-journey-head">
          <div>
            <span className="ax-eyebrow">
              <span className="ax-dot" aria-hidden="true" />
              <span>Patient Journey Flow</span>
            </span>
            <h2 id="workflow-heading" className="ax-h2">
              FROM WAITING ROOM
              <br />
              <span className="ax-accent">TO DISCHARGE-READY.</span>
            </h2>
            <p className="ax-subtitle" style={{ marginTop: 14 }}>
              Watch the workflow progress automatically from disconnected risk
              (red) through active care (orange) to discharge-ready (green).
            </p>
          </div>

          <div className="ax-journey-pills">
            <span className="ax-status-pill is-state">● {primaryPill}</span>
            <span className="ax-status-pill">{secondaryPill}</span>
          </div>
        </div>

        <div className="ax-journey-track-labels" aria-hidden="true">
          <span className="ax-lbl-red">Pending Risk</span>
          <span className="ax-lbl-amber">Work in Progress</span>
          <span className="ax-lbl-green">Workflow Organised</span>
        </div>

        <div className="ax-journey-bar" aria-hidden="true">
          <svg
            className="ax-ecg-svg"
            viewBox="0 0 1000 44"
            preserveAspectRatio="none"
          >
            <defs>
              <linearGradient id="axEcgGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#dc4c3e" />
                <stop offset="50%" stopColor="#f5941e" />
                <stop offset="100%" stopColor="#2e7d4a" />
              </linearGradient>
              <clipPath id="axEcgClip">
                <rect
                  x="0"
                  y="0"
                  width={`${progressPct}%`}
                  height="44"
                  style={{ transition: 'width 520ms cubic-bezier(0.22, 1, 0.36, 1)' }}
                />
              </clipPath>
            </defs>

            {/* Dim upcoming monitor trace */}
            <path
              d={ecgPath}
              fill="none"
              stroke="rgba(27,32,88,0.16)"
              strokeWidth="1.6"
              strokeLinecap="round"
              strokeLinejoin="round"
            />

            {/* Active Red -> Orange -> Green randomized ECG trace */}
            <path
              key={beatSeed}
              d={ecgPath}
              fill="none"
              stroke="url(#axEcgGrad)"
              strokeWidth="2.6"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeDasharray="1200"
              clipPath="url(#axEcgClip)"
              className="ax-ecg-draw"
            />
          </svg>
          <span
            className="ax-ecg-pulse-dot"
            style={{ left: `${Math.min(Math.max(progressPct, 1.2), 98.8)}%` }}
          />
        </div>

        <div className="ax-journey-grid" role="tablist" aria-label="Patient journey stages">
          {JOURNEY_STEPS.map((step, idx) => {
            const cardStep = idx + 1;
            const isComplete = stepIdx >= total || cardStep < stepIdx;
            const isActive = stepIdx > 0 && stepIdx < total && cardStep === stepIdx;
            const note = isComplete
              ? step.doneNote
              : isActive
                ? step.activeNote
                : step.pendingNote;

            return (
              <button
                key={step.num}
                type="button"
                role="tab"
                aria-selected={isActive || (phase === 'green' && idx === total - 1)}
                className={`ax-journey-card ${isComplete ? 'is-complete' : ''} ${isActive ? 'is-active' : ''}`}
                onClick={() => {
                  setStepIdx(cardStep);
                  setBeatSeed((s) => s + 1);
                  setPaused(true);
                }}
              >
                <div>
                  <div className="ax-journey-card-top">
                    <span className="ax-journey-num">{step.num}</span>
                    <span className="ax-journey-arrow" aria-hidden="true">
                      {isComplete ? <Check size={13} strokeWidth={2.8} /> : <ArrowRight size={13} />}
                    </span>
                  </div>
                  <h3>{step.title}</h3>
                </div>
                <span className="ax-journey-card-note">{note}</span>
              </button>
            );
          })}
        </div>

        <div className="ax-journey-banner" role="status" aria-live="polite">
          <div>
            <span className="ax-journey-banner-kicker">{bannerKicker}</span>
            <h3>{bannerTitle}</h3>
            <p>{bannerDetail}</p>
          </div>

          <div className="ax-journey-stat">
            <span className="ax-dot" aria-hidden="true" />
            <div>
              <span className="ax-journey-stat-top">{statTop}</span>
              <span className="ax-journey-stat-val">{statVal}</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

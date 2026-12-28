import {
  ArrowRight,
  BedDouble,
  ClipboardCheck,
  FlaskConical,
  Pill,
  Receipt,
  Stethoscope,
} from 'lucide-react';
import { useScrollReveal } from '../../hooks/useScrollReveal';

const WORKFLOW_STEPS = [
  {
    num: '01',
    icon: ClipboardCheck,
    title: 'Registration',
    desc: 'Capture patient details, fee, token, and OPD sheet once.',
  },
  {
    num: '02',
    icon: Stethoscope,
    title: 'Consultation',
    desc: 'Doctor calls the queue, prescribes, and orders tests.',
  },
  {
    num: '03',
    icon: FlaskConical,
    title: 'Laboratory',
    desc: 'Orders arrive instantly from sample collection to report.',
  },
  {
    num: '04',
    icon: Pill,
    title: 'Pharmacy',
    desc: 'Dispense from tracked batches with expiry visibility.',
  },
  {
    num: '05',
    icon: Receipt,
    title: 'Billing',
    desc: 'Charges pull from your price list — nothing billed twice.',
  },
  {
    num: '06',
    icon: BedDouble,
    title: 'Discharge',
    desc: 'All ward orders already linked for faster sign-off.',
  },
];

export function WorkflowSection() {
  const { ref, visible } = useScrollReveal<HTMLElement>(0.18);

  return (
    <section
      id="workflow"
      ref={ref}
      className={`section saas-workflow-section ${visible ? 'is-revealed' : ''}`}
      aria-labelledby="workflow-heading"
    >
      <div className="container">
        <div className="saas-workflow-head">
          <span className="saas-eyebrow">CONNECTED WORKFLOW</span>
          <h2 id="workflow-heading" className="saas-section-title">
            From Patient Arrival to Discharge — Connected
          </h2>
          <p className="saas-section-subtitle">
            Every step updates the same patient record automatically, eliminating
            re-entry and keeping every desk aligned.
          </p>
        </div>

        <ol className="saas-workflow-rail">
          {WORKFLOW_STEPS.map(({ num, icon: Icon, title, desc }, idx) => (
            <li
              key={num}
              className="saas-workflow-item saas-stagger-item"
              style={{
                ['--stagger' as string]: `${idx * 70}ms`,
                ['--step-i' as string]: idx,
              }}
            >
              <div className="saas-workflow-card">
                <div className="saas-workflow-top">
                  <span className="saas-workflow-icon">
                    <Icon size={18} aria-hidden="true" />
                  </span>
                  <span className="saas-workflow-num">{num}</span>
                </div>
                <h3>{title}</h3>
                <p>{desc}</p>
              </div>
              {idx < WORKFLOW_STEPS.length - 1 && (
                <span className="saas-workflow-arrow" aria-hidden="true">
                  <ArrowRight size={16} />
                </span>
              )}
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

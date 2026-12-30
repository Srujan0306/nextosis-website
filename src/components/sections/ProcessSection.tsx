import { useEffect, useRef, useState, type KeyboardEvent } from 'react';
import { ArrowRight } from 'lucide-react';
import { PROCESS_HEADER, PROCESS_STEPS } from '../../data/services';
import { useScrollReveal } from '../../hooks/useScrollReveal';
import { useScrollPinIndex } from '../../hooks/useScrollPinIndex';
import { EcgMonitorBar } from '../common/EcgMonitorBar';

export function ProcessSection() {
  const { ref, visible } = useScrollReveal<HTMLElement>(0.1);
  const total = PROCESS_STEPS.length;
  const { runwayRef, activeIdx, jumpToIdx } = useScrollPinIndex(total);
  const [beatSeed, setBeatSeed] = useState(1);
  const btnRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const activeStep = PROCESS_STEPS[activeIdx] ?? PROCESS_STEPS[0];
  const progressPct = total > 0 ? ((activeIdx + 1) / total) * 100 : 100;

  useEffect(() => {
    setBeatSeed((s) => s + 1);
  }, [activeIdx]);

  const handleKeyDown = (e: KeyboardEvent<HTMLButtonElement>, idx: number) => {
    let next = idx;
    if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
      e.preventDefault();
      next = (idx + 1) % total;
    } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
      e.preventDefault();
      next = (idx - 1 + total) % total;
    } else if (e.key === 'Home') {
      e.preventDefault();
      next = 0;
    } else if (e.key === 'End') {
      e.preventDefault();
      next = total - 1;
    } else {
      return;
    }
    jumpToIdx(next);
    btnRefs.current[next]?.focus();
  };

  return (
    <section
      id="process"
      ref={ref}
      className={`section s9-process-section ${visible ? 'is-revealed' : ''}`}
      aria-labelledby="process-heading"
    >
      <div className="container">
        <div className="s9-proc-head">
          <div className="s9-proc-head-copy">
            <span className="s9-eyebrow-teal">IMPLEMENTATION &amp; SUPPORT</span>
            <h2 id="process-heading" className="saas-section-title">
              From Setup to Everyday Operations
            </h2>
            <p className="saas-section-subtitle">{PROCESS_HEADER.subtitle}</p>
          </div>
          <span className="s9-proc-counter" aria-live="polite">
            Step {activeStep.number} / {String(total).padStart(2, '0')}
          </span>
        </div>

        <div ref={runwayRef} className="sp-runway sp-runway--4">
          <div className="sp-sticky">
            {/* ECG monitor sits cleanly ABOVE the step numbers (never overlapping) */}
            <EcgMonitorBar
              progress={progressPct}
              seed={beatSeed}
              beats={4}
              className="s9-proc-ecg-top"
            />
            <div className="s9-proc-shell">
          <div className="s9-proc-grid" role="tablist" aria-label="Implementation steps">
            {PROCESS_STEPS.map((step, idx) => {
              const isSelected = idx === activeIdx;
              const isComplete = idx < activeIdx;
              return (
                <button
                  key={step.number}
                  ref={(el) => {
                    btnRefs.current[idx] = el;
                  }}
                  type="button"
                  role="tab"
                  id={`proc-tab-${step.number}`}
                  aria-controls="s9-proc-panel"
                  aria-selected={isSelected}
                  tabIndex={isSelected ? 0 : -1}
                  className={`s9-proc-step ${isSelected ? 'is-selected' : ''} ${isComplete ? 'is-complete' : ''}`}
                  onClick={() => jumpToIdx(idx)}
                  onKeyDown={(e) => handleKeyDown(e, idx)}
                >
                  <span className="s9-proc-node">{step.number}</span>
                  <h3>{step.title}</h3>
                  <p>{step.description}</p>
                </button>
              );
            })}
          </div>
        </div>

        <div
          id="s9-proc-panel"
          key={activeStep.number}
          role="tabpanel"
          aria-labelledby={`proc-tab-${activeStep.number}`}
          className="s9-proc-detail"
        >
          <span className="s9-proc-pill">STEP {activeStep.number}</span>
          <div className="s9-proc-detail-copy">
            <h3>{activeStep.title}</h3>
            <p>{activeStep.description}</p>
          </div>
          <a
            href="#contact"
            className="s9-proc-link"
            onClick={(e) => {
              e.preventDefault();
              document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' });
            }}
          >
            <span>Start with a demo</span>
            <ArrowRight size={14} aria-hidden="true" />
          </a>
        </div>
          </div>
        </div>
      </div>
    </section>
  );
}

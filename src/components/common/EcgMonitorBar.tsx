import { useId, useMemo } from 'react';

interface EcgMonitorBarProps {
  /** Progress percentage from 0 to 100 */
  progress: number;
  /** Re-seed value to generate a fresh randomized heartbeat waveform on each step */
  seed: number;
  /** Number of heartbeat complexes across the strip */
  beats?: number;
  /** Optional wrapper class name */
  className?: string;
}

function buildRandomEcgPath(seed: number, beats: number): string {
  const rand = (n: number) => {
    const x = Math.sin((seed + 1) * 91.345 + n * 47.921) * 43758.5453;
    return x - Math.floor(x);
  };

  const base = 26;
  const segW = 1000 / beats;
  let d = `M 0 ${base}`;

  for (let i = 0; i < beats; i++) {
    const x0 = i * segW;
    const jitter = (rand(i * 11 + 1) - 0.5) * 14;
    const peakAmp = 15 + rand(i * 11 + 2) * 8;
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

export function EcgMonitorBar({
  progress,
  seed,
  beats = 4,
  className = '',
}: EcgMonitorBarProps) {
  const uid = useId().replace(/:/g, '');
  const gradId = `ecgGrad-${uid}`;
  const clipId = `ecgClip-${uid}`;
  const clampedDot = Math.min(Math.max(progress, 1.2), 98.8);
  const dotColor =
    progress < 25 ? '#dc4c3e' : progress >= 99 ? '#2e7d4a' : '#f5941e';
  const ecgPath = useMemo(() => buildRandomEcgPath(seed, beats), [seed, beats]);

  return (
    <div className={`ax-journey-bar ${className}`.trim()} aria-hidden="true">
      <svg className="ax-ecg-svg" viewBox="0 0 1000 44" preserveAspectRatio="none">
        <defs>
          <linearGradient id={gradId} x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#dc4c3e" />
            <stop offset="50%" stopColor="#f5941e" />
            <stop offset="100%" stopColor="#2e7d4a" />
          </linearGradient>
          <clipPath id={clipId}>
            <rect
              x="0"
              y="0"
              width={`${Math.min(Math.max(progress, 0), 100)}%`}
              height="44"
              style={{ transition: 'width 520ms cubic-bezier(0.22, 1, 0.36, 1)' }}
            />
          </clipPath>
        </defs>

        <path
          d={ecgPath}
          fill="none"
          stroke="rgba(27,32,88,0.16)"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        <path
          key={seed}
          d={ecgPath}
          fill="none"
          stroke={`url(#${gradId})`}
          strokeWidth="2.6"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeDasharray="1200"
          clipPath={`url(#${clipId})`}
          className="ax-ecg-draw"
        />
      </svg>

      <span
        className="ax-ecg-pulse-dot"
        style={{
          left: `${clampedDot}%`,
          ['--ax-state' as string]: dotColor,
          ['--ax-state-glow' as string]: `${dotColor}44`,
        }}
      />
    </div>
  );
}

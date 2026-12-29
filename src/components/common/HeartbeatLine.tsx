import { useMemo } from 'react';

interface HeartbeatLineProps {
  /** Progress fill percentage from 0 to 100 */
  progress: number;
  /** CSS color for the active/end stroke */
  color?: string;
  /** CSS color for the start stroke gradient */
  startColor?: string;
  /** Base muted track color behind progress */
  trackColor?: string;
  /** Number of heartbeat pulses repeated across width */
  pulses?: number;
  /** Height in pixels */
  height?: number;
  /** Optional wrapper class */
  className?: string;
}

/**
 * Reusable signature SVG ECG / Heartbeat line for progress bars & connector rails.
 * Smoothly clips the gradient active trace to `progress%` and animates a gentle pulse sweep.
 */
export function HeartbeatLine({
  progress,
  color = '#14b8a6',
  startColor = '#0b5cad',
  trackColor = '#d6e2ec',
  pulses = 8,
  height = 20,
  className = '',
}: HeartbeatLineProps) {
  const clamped = Math.max(0, Math.min(100, progress));
  const width = 1000;
  const gradId = useMemo(
    () => `hb-grad-${startColor.replace('#', '')}-${color.replace('#', '')}`,
    [startColor, color],
  );

  const d = useMemo(() => {
    const seg = width / pulses;
    const mid = height / 2;
    const amp = height * 0.42;
    const parts: string[] = [`M0 ${mid}`];
    for (let i = 0; i < pulses; i++) {
      const x0 = i * seg;
      const p1 = x0 + seg * 0.28;
      const p2 = x0 + seg * 0.36;
      const p3 = x0 + seg * 0.43;
      const p4 = x0 + seg * 0.5;
      const p5 = x0 + seg * 0.57;
      const p6 = x0 + seg * 0.64;
      const p7 = x0 + seg * 0.72;
      parts.push(
        `L${p1.toFixed(1)} ${mid}`,
        `L${p2.toFixed(1)} ${(mid - amp * 0.28).toFixed(1)}`,
        `L${p3.toFixed(1)} ${(mid + amp * 0.36).toFixed(1)}`,
        `L${p4.toFixed(1)} ${(mid - amp).toFixed(1)}`,
        `L${p5.toFixed(1)} ${(mid + amp * 0.78).toFixed(1)}`,
        `L${p6.toFixed(1)} ${(mid - amp * 0.22).toFixed(1)}`,
        `L${p7.toFixed(1)} ${mid}`,
        `L${(x0 + seg).toFixed(1)} ${mid}`,
      );
    }
    return parts.join(' ');
  }, [pulses, height]);

  return (
    <div
      className={`hb-line-wrap ${className}`}
      style={{ height }}
      aria-hidden="true"
    >
      {/* Muted full-width ECG baseline track */}
      <svg
        className="hb-line-svg"
        viewBox={`0 0 ${width} ${height}`}
        preserveAspectRatio="none"
        fill="none"
      >
        <path
          d={d}
          stroke={trackColor}
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>

      {/* Active colored ECG trace clipped cleanly to current progress */}
      <div
        className="hb-line-fill"
        style={{ width: `${Math.max(clamped, 8)}%` }}
      >
        <svg
          className="hb-line-svg hb-line-svg--active"
          viewBox={`0 0 ${width} ${height}`}
          preserveAspectRatio="none"
          fill="none"
          style={{ width: `${(100 / Math.max(clamped, 8)) * 100}%` }}
        >
          <defs>
            <linearGradient id={gradId} x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor={startColor} />
              <stop offset="100%" stopColor={color} />
            </linearGradient>
          </defs>
          <path
            d={d}
            stroke={`url(#${gradId})`}
            strokeWidth="2.3"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d={d}
            stroke="#ffffff"
            strokeOpacity="0.65"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="hb-line-sweep"
          />
        </svg>
      </div>
    </div>
  );
}

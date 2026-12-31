import { useState } from 'react';
import { RETENTION_POINTS } from '@/data/samples';
import { cn } from '@/lib/cn';

export default function RetentionCurve() {
  const [activeIndex, setActiveIndex] = useState<number>(0);
  const active = RETENTION_POINTS[activeIndex] ?? RETENTION_POINTS[0];

  return (
    <div className="rounded-[20px] border border-[var(--border)] bg-[var(--bg-elevated)] p-6 sm:p-7">
      <div className="mb-5 flex flex-wrap items-start justify-between gap-3">
        <div>
          <h3 className="font-display text-xl font-bold tracking-[-0.02em] text-[var(--ink)]">
            Predicted Retention Curve
          </h3>
          <p className="mt-1 font-mono text-xs text-[var(--ink-dim)]">
            Sample comparison · Select a timestamp to inspect drop-offs
          </p>
        </div>
        <div className="flex items-center gap-4 font-mono text-xs text-[var(--ink-muted)]">
          <span className="inline-flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full bg-[var(--brand)]" aria-hidden="true" />
            Rewrite (73%)
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full bg-[var(--danger)]" aria-hidden="true" />
            Original (28%)
          </span>
        </div>
      </div>

      <svg
        className="h-auto w-full overflow-visible"
        viewBox="0 0 560 220"
        role="img"
        aria-label="Sample retention curve comparing original script at 28 percent average retention with CloutIQ rewrite at 73 percent average retention"
      >
        <g stroke="var(--grid-line)" strokeWidth="1">
          <line x1="36" y1="24" x2="540" y2="24" />
          <line x1="36" y1="74" x2="540" y2="74" />
          <line x1="36" y1="124" x2="540" y2="124" />
          <line x1="36" y1="174" x2="540" y2="174" />
        </g>

        <g fill="var(--ink-dim)" fontFamily="var(--font-mono)" fontSize="10">
          <text x="4" y="28">100%</text>
          <text x="10" y="78">70%</text>
          <text x="10" y="128">40%</text>
          <text x="10" y="178">10%</text>
        </g>

        <path
          d="M 36 28 C 90 105, 130 132, 195 148 C 280 162, 390 168, 540 176"
          fill="none"
          stroke="var(--danger)"
          strokeWidth="2.2"
          strokeDasharray="5 5"
        />

        <path
          d="M 36 28 C 95 40, 145 50, 210 58 C 300 66, 405 76, 540 86"
          fill="none"
          stroke="var(--brand)"
          strokeWidth="3"
        />

        {RETENTION_POINTS.map((pt, idx) => {
          const isCurrent = idx === activeIndex;
          return (
            <g
              key={pt.time}
              className="cursor-pointer"
              onClick={() => setActiveIndex(idx)}
            >
              <line
                x1={pt.x}
                y1={pt.rewriteY}
                x2={pt.x}
                y2="192"
                stroke={isCurrent ? 'var(--brand-guide)' : 'var(--grid-line)'}
                strokeDasharray="3 3"
              />
              <circle cx={pt.x} cy={pt.originalY} r="4" fill="var(--danger)" />
              <circle
                cx={pt.x}
                cy={pt.rewriteY}
                r={isCurrent ? 7 : 5}
                fill={isCurrent ? 'var(--brand)' : 'var(--bg)'}
                stroke="var(--brand)"
                strokeWidth="2.2"
              />
              <text
                x={pt.x}
                y="208"
                textAnchor="middle"
                fill={isCurrent ? 'var(--brand)' : 'var(--ink-dim)'}
                fontFamily="var(--font-mono)"
                fontSize="10"
              >
                {pt.time}
              </text>
            </g>
          );
        })}
      </svg>

      <div className="mt-4 flex flex-wrap gap-2" role="tablist" aria-label="Retention timestamps">
        {RETENTION_POINTS.map((pt, idx) => {
          const isCurrent = idx === activeIndex;
          return (
            <button
              key={pt.time}
              type="button"
              role="tab"
              aria-selected={isCurrent}
              onClick={() => setActiveIndex(idx)}
              className={cn(
                'rounded-full border px-3 py-1.5 font-mono text-xs transition-colors',
                isCurrent
                  ? 'border-[var(--brand)] bg-[var(--brand)] font-semibold text-[var(--brand-ink)]'
                  : 'border-[var(--border)] text-[var(--ink-muted)] hover:border-[var(--border-strong)] hover:text-[var(--ink)]'
              )}
            >
              {pt.time}
            </button>
          );
        })}
      </div>

      <p className="mt-4 rounded-xl border border-[var(--border)] bg-[var(--bg)] px-4 py-3.5 text-sm leading-relaxed text-[var(--ink-muted)]">
        <strong className="font-semibold text-[var(--ink)]">{active.title}:</strong>{' '}
        {active.detail}
      </p>
    </div>
  );
}

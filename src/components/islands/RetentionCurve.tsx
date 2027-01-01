import { useRef, useState, type KeyboardEvent, type PointerEvent } from 'react';
import { RETENTION_POINTS } from '@/data/samples';

const WIDTH = 520;
const HEIGHT = 190;
const PAD_X = 16;
const PAD_TOP = 16;
const PAD_BOTTOM = 28;
const PLOT_W = WIDTH - PAD_X * 2;
const PLOT_H = HEIGHT - PAD_TOP - PAD_BOTTOM;

interface Point2D {
  x: number;
  y: number;
}

// Anchored at 0:00 (100%) + all 6 measured timestamps so curves and markers align exactly
const SERIES = [
  { time: '0:00', rewritePct: 100, originalPct: 100 },
  ...RETENTION_POINTS.map((p) => ({
    time: p.time,
    rewritePct: p.rewritePct,
    originalPct: p.originalPct,
  })),
];

const xAt = (idx: number) => PAD_X + (idx / (SERIES.length - 1)) * PLOT_W;
const yAt = (pct: number) => PAD_TOP + ((100 - pct) / 100) * PLOT_H;

const REWRITE_PTS: Point2D[] = SERIES.map((p, i) => ({ x: xAt(i), y: yAt(p.rewritePct) }));
const ORIGINAL_PTS: Point2D[] = SERIES.map((p, i) => ({ x: xAt(i), y: yAt(p.originalPct) }));

function smoothPath(pts: readonly Point2D[]): string {
  if (pts.length < 2) return '';
  let d = `M ${pts[0].x.toFixed(1)} ${pts[0].y.toFixed(1)}`;
  for (let i = 0; i < pts.length - 1; i++) {
    const p0 = pts[Math.max(i - 1, 0)];
    const p1 = pts[i];
    const p2 = pts[i + 1];
    const p3 = pts[Math.min(i + 2, pts.length - 1)];

    const cp1x = p1.x + (p2.x - p0.x) / 6;
    const cp1y = p1.y + (p2.y - p0.y) / 6;
    const cp2x = p2.x - (p3.x - p1.x) / 6;
    const cp2y = p2.y - (p3.y - p1.y) / 6;

    d += ` C ${cp1x.toFixed(1)} ${cp1y.toFixed(1)}, ${cp2x.toFixed(1)} ${cp2y.toFixed(1)}, ${p2.x.toFixed(1)} ${p2.y.toFixed(1)}`;
  }
  return d;
}

const REWRITE_LINE = smoothPath(REWRITE_PTS);
const ORIGINAL_LINE = smoothPath(ORIGINAL_PTS);
const REWRITE_AREA = `${REWRITE_LINE} L ${REWRITE_PTS[REWRITE_PTS.length - 1].x.toFixed(1)} ${(PAD_TOP + PLOT_H).toFixed(1)} L ${REWRITE_PTS[0].x.toFixed(1)} ${(PAD_TOP + PLOT_H).toFixed(1)} Z`;

export default function RetentionCurve() {
  // activeIdx indexes into RETENTION_POINTS (0..5), matching SERIES[activeIdx + 1]
  const [activeIdx, setActiveIdx] = useState<number>(0);
  const svgRef = useRef<SVGSVGElement | null>(null);

  const active = RETENTION_POINTS[activeIdx] ?? RETENTION_POINTS[0];
  const seriesIdx = activeIdx + 1;
  const activeX = REWRITE_PTS[seriesIdx].x;
  const activeRewriteY = REWRITE_PTS[seriesIdx].y;
  const activeOriginalY = ORIGINAL_PTS[seriesIdx].y;
  const delta = active.rewritePct - active.originalPct;

  const updateFromClientX = (clientX: number) => {
    const svg = svgRef.current;
    if (!svg) return;
    const rect = svg.getBoundingClientRect();
    const relX = ((clientX - rect.left) / rect.width) * WIDTH;

    let closest = 0;
    let bestDist = Infinity;
    for (let i = 0; i < RETENTION_POINTS.length; i++) {
      const dist = Math.abs(REWRITE_PTS[i + 1].x - relX);
      if (dist < bestDist) {
        bestDist = dist;
        closest = i;
      }
    }
    setActiveIdx(closest);
  };

  const handlePointerMove = (e: PointerEvent<SVGSVGElement>) => {
    updateFromClientX(e.clientX);
  };

  const handlePointerDown = (e: PointerEvent<SVGSVGElement>) => {
    updateFromClientX(e.clientX);
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      setActiveIdx((i) => Math.min(i + 1, RETENTION_POINTS.length - 1));
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      setActiveIdx((i) => Math.max(i - 1, 0));
    }
  };

  return (
    <div
      tabIndex={0}
      onKeyDown={handleKeyDown}
      role="region"
      aria-label="Interactive predicted retention curve. Move across the chart or use left and right arrow keys to inspect timestamps."
      className="rounded-[22px] border border-[var(--border)] bg-[var(--bg-elevated)] p-6 sm:p-8"
    >
      {/* Clean Live Readout Header */}
      <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
        <div>
          <h3 className="font-display text-lg font-bold tracking-[-0.02em] text-[var(--ink)]">
            Predicted retention
          </h3>
          <p className="mt-1 font-mono text-xs text-[var(--ink-dim)]">
            Sample · Hover chart to scrub
          </p>
        </div>

        <div className="flex items-baseline gap-5 font-mono">
          <div className="text-right">
            <span className="block text-xs text-[var(--ink-dim)]">Rewrite</span>
            <span className="text-lg font-bold text-[var(--brand-text)]">{active.rewritePct}%</span>
          </div>
          <div className="text-right">
            <span className="block text-xs text-[var(--ink-dim)]">Original</span>
            <span className="text-lg font-semibold text-[var(--danger)]">
              {active.originalPct}%
            </span>
          </div>
          <div className="text-right">
            <span className="block text-xs text-[var(--ink-dim)]">Lift</span>
            <span className="text-lg font-semibold text-[var(--ok)]">+{delta}%</span>
          </div>
        </div>
      </div>

      {/* Scrubbable Minimal Chart Canvas */}
      <svg
        ref={svgRef}
        onPointerMove={handlePointerMove}
        onPointerDown={handlePointerDown}
        className="h-auto w-full cursor-ew-resize select-none overflow-visible touch-none"
        viewBox={`0 0 ${WIDTH} ${HEIGHT}`}
        role="img"
        aria-label={`Retention at ${active.time}: ${active.rewritePct}% rewrite vs ${active.originalPct}% original`}
      >
        <defs>
          <linearGradient id="retention-fill" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="var(--brand)" stopOpacity="0.18" />
            <stop offset="100%" stopColor="var(--brand)" stopOpacity="0" />
          </linearGradient>
        </defs>

        {/* Subtle baseline only (no noisy gridlines) */}
        <line
          x1={PAD_X}
          y1={PAD_TOP + PLOT_H}
          x2={WIDTH - PAD_X}
          y2={PAD_TOP + PLOT_H}
          stroke="var(--grid-line)"
          strokeWidth="1"
        />

        {/* Soft area wash under Rewrite curve */}
        <path d={REWRITE_AREA} fill="url(#retention-fill)" />

        {/* Original Curve */}
        <path
          d={ORIGINAL_LINE}
          fill="none"
          stroke="var(--danger)"
          strokeOpacity="0.7"
          strokeWidth="1.75"
          strokeDasharray="4 4"
        />

        {/* Rewrite Curve */}
        <path
          d={REWRITE_LINE}
          fill="none"
          stroke="var(--brand-text)"
          strokeWidth="2.5"
          strokeLinecap="round"
        />

        {/* Single Active Scrub Crosshair */}
        <line
          x1={activeX}
          y1={PAD_TOP}
          x2={activeX}
          y2={PAD_TOP + PLOT_H}
          stroke="var(--brand-guide)"
          strokeWidth="1"
          strokeDasharray="3 3"
        />

        {/* Active Markers (exact curve positions) */}
        <circle cx={activeX} cy={activeOriginalY} r="4" fill="var(--danger)" />
        <circle cx={activeX} cy={activeRewriteY} r="10" fill="var(--brand)" fillOpacity="0.18" />
        <circle
          cx={activeX}
          cy={activeRewriteY}
          r="5"
          fill="var(--brand-text)"
          stroke="var(--bg-elevated)"
          strokeWidth="2"
        />

        {/* Minimal X-axis Timestamps (clickable fallback) */}
        {RETENTION_POINTS.map((pt, idx) => {
          const x = REWRITE_PTS[idx + 1].x;
          const isCurrent = idx === activeIdx;
          return (
            <text
              key={pt.time}
              x={x}
              y={HEIGHT - 6}
              textAnchor="middle"
              onClick={() => setActiveIdx(idx)}
              fill={isCurrent ? 'var(--brand-text)' : 'var(--ink-dim)'}
              fontFamily="var(--font-mono)"
              fontSize="11"
              fontWeight={isCurrent ? '600' : '400'}
              className="cursor-pointer"
            >
              {pt.time}
            </text>
          );
        })}
      </svg>

      {/* Unboxed Single-Line Insight Below Hairline */}
      <p className="mt-5 border-t border-[var(--border-subtle)] pt-4 text-sm leading-relaxed text-[var(--ink-muted)]">
        <span className="font-mono text-xs font-semibold text-[var(--brand-text)]">{active.time}</span>
        <span className="mx-2 text-[var(--ink-dim)]">·</span>
        <strong className="font-semibold text-[var(--ink)]">{active.title}:</strong>{' '}
        {active.detail}
      </p>
    </div>
  );
}

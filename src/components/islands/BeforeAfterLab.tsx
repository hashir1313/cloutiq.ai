import { useEffect, useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { SCRIPT_SAMPLES, type LabMode, type SampleId } from '@/data/samples';
import { ROUTES } from '@/data/site';
import { cn } from '@/lib/cn';

export default function BeforeAfterLab() {
  const [sampleId, setSampleId] = useState<SampleId>('fitness');
  const [mode, setMode] = useState<LabMode>('after');

  useEffect(() => {
    const onSelect = (event: Event) => {
      const detail = (event as CustomEvent<{ sample?: SampleId; mode?: LabMode }>).detail;
      if (detail?.sample) setSampleId(detail.sample);
      if (detail?.mode) setMode(detail.mode);
    };
    window.addEventListener('cloutiq:select-sample', onSelect);
    return () => window.removeEventListener('cloutiq:select-sample', onSelect);
  }, []);

  const current = SCRIPT_SAMPLES[sampleId];
  const view = current[mode];
  const supportingMeters = view.meters.filter((m) => m.label !== view.scoreLabel);

  return (
    <div
      className="overflow-hidden rounded-[22px] border border-[var(--border-subtle)] bg-[var(--bg-elevated)]"
      aria-live="polite"
    >
      {/* Clean Single-Accent Header Bar */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[var(--border-subtle)] px-6 py-4 sm:px-8">
        <div
          className="flex items-center gap-1"
          role="tablist"
          aria-label="Sample script"
        >
          {(['fitness', 'mealprep'] as const).map((id) => (
            <button
              key={id}
              type="button"
              role="tab"
              aria-selected={sampleId === id}
              onClick={() => setSampleId(id)}
              className={cn(
                'rounded-full px-3.5 py-1.5 text-sm font-medium transition-colors',
                sampleId === id
                  ? 'bg-[var(--fill-active)] text-[var(--ink)]'
                  : 'text-[var(--ink-dim)] hover:text-[var(--ink-muted)]'
              )}
            >
              {SCRIPT_SAMPLES[id].tabLabel}
            </button>
          ))}
        </div>

        <div
          className="inline-flex rounded-full border border-[var(--border-subtle)] bg-[var(--bg-inset)] p-1"
          role="tablist"
          aria-label="Before or after CloutIQ rewrite"
        >
          <button
            type="button"
            role="tab"
            aria-selected={mode === 'before'}
            onClick={() => setMode('before')}
            className={cn(
              'rounded-full px-4 py-1.5 text-xs font-semibold transition-colors sm:text-sm',
              mode === 'before'
                ? 'bg-[var(--danger)] text-[var(--danger-ink)]'
                : 'text-[var(--ink-muted)] hover:text-[var(--ink)]'
            )}
          >
            Before
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={mode === 'after'}
            onClick={() => setMode('after')}
            className={cn(
              'rounded-full px-4 py-1.5 text-xs font-semibold transition-colors sm:text-sm',
              mode === 'after'
                ? 'bg-[var(--brand)] text-[var(--brand-ink)]'
                : 'text-[var(--ink-muted)] hover:text-[var(--ink)]'
            )}
          >
            After rewrite
          </button>
        </div>
      </div>

      {/* Primary Two-Column Stage — Zero Nested Boxes */}
      <div className="grid grid-cols-1 lg:grid-cols-[1.3fr_0.85fr]">
        {/* Left: Script Focus */}
        <div className="flex flex-col justify-between gap-8 border-b border-[var(--border-subtle)] p-7 sm:p-10 lg:border-b-0 lg:border-r">
          <div>
            <p className="mb-5 font-mono text-xs text-[var(--ink-dim)]">
              Sample · {current.tabLabel}
            </p>
            <div className="text-xl leading-[1.52] tracking-[-0.01em] text-[var(--ink)] sm:text-2xl">
              {view.segments.map((seg, i) =>
                seg.type === 'cue' ? (
                  <span
                    key={i}
                    className="mx-1 my-1 inline-block rounded-md bg-[var(--fill-subtle)] px-2 py-0.5 align-middle font-mono text-xs tracking-normal text-[var(--ink-muted)]"
                  >
                    {seg.value}
                  </span>
                ) : (
                  <span key={i}>{seg.value}</span>
                )
              )}
            </div>
          </div>

          <p className="border-t border-[var(--border-subtle)] pt-5 text-sm leading-relaxed text-[var(--ink-muted)]">
            <span className="font-semibold text-[var(--ink)]">{view.diagnosisLead}</span>{' '}
            {view.diagnosisBody}
          </p>
        </div>

        {/* Right: Single Hero Score + 3 Quiet Supporting Metrics */}
        <div className="flex flex-col justify-between gap-8 p-7 sm:p-10">
          <div>
            <p className="font-mono text-xs text-[var(--ink-dim)]">{view.scoreLabel}</p>
            <div className="mt-2 flex items-baseline gap-3">
              <span
                className={cn(
                  'font-display text-6xl font-extrabold leading-none tracking-[-0.04em] transition-colors duration-200',
                  view.isStrong ? 'text-[var(--brand-text)]' : 'text-[var(--danger)]'
                )}
              >
                {view.bigScore}
              </span>
              <span className="font-mono text-sm text-[var(--ink-dim)]">/ 100</span>
            </div>
            <p
              className={cn(
                'mt-2 text-sm font-medium',
                view.isStrong ? 'text-[var(--ok)]' : 'text-[var(--danger)]'
              )}
            >
              {view.verdict}
            </p>
          </div>

          <div className="flex flex-col gap-4">
            {supportingMeters.map((meter) => (
              <div key={meter.label}>
                <div className="mb-1.5 flex justify-between text-sm">
                  <span className="text-[var(--ink-muted)]">{meter.label}</span>
                  <span className="font-mono text-xs font-semibold text-[var(--ink)]">
                    {meter.display}
                  </span>
                </div>
                <div className="h-1 w-full overflow-hidden rounded-full bg-[var(--fill-subtle)]">
                  <div
                    style={{
                      transform: `scaleX(${meter.pct / 100})`,
                      transition: 'transform 380ms var(--ease-out), background-color 200ms ease',
                    }}
                    className={cn(
                      'h-full w-full origin-left rounded-full',
                      view.isStrong ? 'bg-[var(--brand)]' : 'bg-[var(--danger)]'
                    )}
                  />
                </div>
              </div>
            ))}
          </div>

          <div className="flex items-center justify-between gap-4 border-t border-[var(--border-subtle)] pt-5">
            <span className="text-xs text-[var(--ink-dim)]">AI structural estimate</span>
            <a
              href={ROUTES.register}
              data-cta="lab-score-own"
              className="btn-ghost text-sm text-[var(--brand-text)]"
            >
              Score your script
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}

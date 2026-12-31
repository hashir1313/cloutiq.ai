import { useEffect, useState } from 'react';
import { ArrowRight, Check, Copy } from 'lucide-react';
import { SCRIPT_SAMPLES, type LabMode, type SampleId } from '@/data/samples';
import { ROUTES } from '@/data/site';
import { cn } from '@/lib/cn';

export default function BeforeAfterLab() {
  const [sampleId, setSampleId] = useState<SampleId>('fitness');
  const [mode, setMode] = useState<LabMode>('after');
  const [copiedIndex, setCopiedIndex] = useState<number | null>(null);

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

  const handleCopyHook = (hook: string, index: number) => {
    if (typeof navigator !== 'undefined' && navigator.clipboard) {
      navigator.clipboard.writeText(hook).catch(() => {});
    }
    setCopiedIndex(index);
    window.setTimeout(() => {
      setCopiedIndex((prev) => (prev === index ? null : prev));
    }, 1600);
  };

  return (
    <div
      className="overflow-hidden rounded-[20px] border border-[var(--border)] bg-[var(--bg-elevated)]"
      aria-live="polite"
    >
      {/* Minimal Lab Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--border)] bg-[var(--bg-surface)] px-5 py-3.5 sm:px-6">
        <div
          className="inline-flex rounded-full border border-[var(--border)] bg-[var(--bg)] p-1"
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
                'rounded-full px-4 py-1.5 text-xs font-semibold transition-colors sm:text-sm',
                sampleId === id
                  ? 'bg-[var(--brand)] text-[var(--brand-ink)]'
                  : 'text-[var(--ink-muted)] hover:text-[var(--ink)]'
              )}
            >
              {SCRIPT_SAMPLES[id].tabLabel}
            </button>
          ))}
        </div>

        <div
          className="inline-flex rounded-full border border-[var(--border)] bg-[var(--bg)] p-1"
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
            Before CloutIQ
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
            After Rewrite
          </button>
        </div>
      </div>

      {/* Two-Column Core Comparison */}
      <div className="grid grid-cols-1 lg:grid-cols-[1.2fr_0.9fr]">
        {/* Left: Script & Diagnosis */}
        <div className="flex flex-col justify-between gap-7 border-b border-[var(--border)] p-6 sm:p-8 lg:border-b-0 lg:border-r">
          <div>
            <p className="mb-4 font-mono text-xs text-[var(--ink-dim)]">
              {current.metaLabel}
            </p>
            <div className="text-lg leading-relaxed text-[var(--ink)] sm:text-xl">
              {view.segments.map((seg, i) =>
                seg.type === 'cue' ? (
                  <span
                    key={i}
                    className="mx-0.5 my-1 inline-block rounded-md bg-[var(--brand-surface)] px-2 py-0.5 align-baseline font-mono text-xs text-[var(--brand)]"
                  >
                    {seg.value}
                  </span>
                ) : (
                  <span key={i}>{seg.value}</span>
                )
              )}
            </div>
          </div>

          <p className="rounded-xl border border-[var(--border)] bg-[var(--bg)] px-4 py-3.5 text-sm leading-relaxed text-[var(--ink-muted)]">
            <strong className="font-semibold text-[var(--ink)]">{view.diagnosisLead}</strong>{' '}
            {view.diagnosisBody}
          </p>
        </div>

        {/* Right: Focal Score + Compositor-Only Meters */}
        <div className="flex flex-col justify-between gap-6 p-6 sm:p-8">
          <div className="flex items-end justify-between border-b border-[var(--border)] pb-5">
            <div>
              <p className="mb-1 font-mono text-xs text-[var(--ink-dim)]">{view.scoreLabel}</p>
              <div
                className={cn(
                  'font-display text-5xl font-extrabold leading-none tracking-[-0.04em] transition-colors duration-200 sm:text-6xl',
                  view.isStrong ? 'text-[var(--brand)]' : 'text-[var(--danger)]'
                )}
              >
                {view.bigScore}
              </div>
            </div>
            <span
              className={cn(
                'rounded-full px-3 py-1 font-mono text-xs font-semibold',
                view.isStrong
                  ? 'bg-[var(--ok-surface)] text-[var(--ok)]'
                  : 'bg-[var(--danger-surface)] text-[var(--danger)]'
              )}
            >
              {view.verdict}
            </span>
          </div>

          <div className="flex flex-col gap-4">
            {view.meters.map((meter) => (
              <div key={meter.label}>
                <div className="mb-1.5 flex justify-between text-sm">
                  <span className="text-[var(--ink-muted)]">{meter.label}</span>
                  <span className="font-mono font-semibold text-[var(--ink)]">
                    {meter.display}
                  </span>
                </div>
                <div className="h-1.5 w-full overflow-hidden rounded-full bg-white/8">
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

          <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
            <span className="font-mono text-xs text-[var(--ink-dim)]">
              AI structural estimate, not a view guarantee.
            </span>
            <a
              href={ROUTES.register}
              data-cta="lab-score-own"
              className="btn-primary px-5 py-2.5 text-sm"
            >
              Score yours free
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>

      {/* Attached 3 Click-to-Copy Hooks */}
      <div className="border-t border-[var(--border)] bg-[var(--brand-tint)] px-6 py-5 sm:px-8 sm:py-6">
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2 font-mono text-xs text-[var(--ink-muted)]">
          <span>3 niche-voice hook rewrites generated by CloutIQ</span>
          <span className="text-[var(--ink-dim)]">Click any hook to copy</span>
        </div>
        <div className="grid grid-cols-1 gap-3 md:grid-cols-3">
          {current.hooks.map((hook, idx) => {
            const isCopied = copiedIndex === idx;
            return (
              <button
                key={hook}
                type="button"
                onClick={() => handleCopyHook(hook, idx)}
                className="hook-option flex flex-col justify-between gap-3 rounded-xl border border-[var(--border)] bg-[var(--bg)] p-4 text-left"
              >
                <span className="text-sm leading-snug text-[var(--ink)]">“{hook}”</span>
                <span
                  className={cn(
                    'inline-flex items-center gap-1.5 font-mono text-xs',
                    isCopied ? 'text-[var(--ok)]' : 'text-[var(--brand)]'
                  )}
                >
                  {isCopied ? (
                    <>
                      <Check className="h-3.5 w-3.5" aria-hidden="true" />
                      Copied
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                      Copy hook
                    </>
                  )}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}

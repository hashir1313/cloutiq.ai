import { useState } from 'react';
import { Check } from 'lucide-react';
import { PARTNER_HIGHLIGHT, PRICING_FOOTNOTE, PRICING_TIERS } from '@/data/pricing';
import { cn } from '@/lib/cn';

type BillingPeriod = 'monthly' | 'yearly';

export default function PricingToggle() {
  const [billing, setBilling] = useState<BillingPeriod>('yearly');

  return (
    <div>
      {/* Header + Switch */}
      <div className="mb-10 flex flex-wrap items-end justify-between gap-6">
        <div className="max-w-xl">
          <h2 className="text-3xl font-extrabold leading-[1.07] tracking-[-0.03em] sm:text-5xl">
            Simple pricing. Start with 3 checks free.
          </h2>
          <p className="mt-3.5 text-base text-[var(--ink-muted)] sm:text-lg">
            Every feature is included on Free so you can judge the rewrites on your own scripts first.
          </p>
        </div>

        <div
          className="inline-flex rounded-full border border-[var(--border)] bg-[var(--bg-elevated)] p-1"
          role="tablist"
          aria-label="Billing interval"
        >
          <button
            type="button"
            role="tab"
            aria-selected={billing === 'monthly'}
            onClick={() => setBilling('monthly')}
            className={cn(
              'rounded-full px-4 py-2 text-xs font-semibold transition-colors sm:text-sm',
              billing === 'monthly'
                ? 'bg-[var(--brand)] text-[var(--brand-ink)]'
                : 'text-[var(--ink-muted)] hover:text-[var(--ink)]'
            )}
          >
            Monthly
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={billing === 'yearly'}
            onClick={() => setBilling('yearly')}
            className={cn(
              'rounded-full px-4 py-2 text-xs font-semibold transition-colors sm:text-sm',
              billing === 'yearly'
                ? 'bg-[var(--brand)] text-[var(--brand-ink)]'
                : 'text-[var(--ink-muted)] hover:text-[var(--ink)]'
            )}
          >
            Yearly · Save 34%
          </button>
        </div>
      </div>

      {/* 3 Plan Cards */}
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-3">
        {PRICING_TIERS.map((tier) => {
          const price = billing === 'yearly' ? tier.yearlyPrice : tier.monthlyPrice;
          const suffix = billing === 'yearly' ? tier.yearlySuffix : tier.monthlySuffix;
          const sub = billing === 'yearly' ? tier.yearlySub : tier.monthlySub;
          const isTextPrice = tier.id === 'team';

          return (
            <div
              key={tier.id}
              className={cn(
                'flex flex-col justify-between gap-7 rounded-[20px] border p-7',
                tier.featured
                  ? 'border-[var(--brand)] bg-[linear-gradient(180deg,var(--brand-soft)_0%,var(--bg-elevated)_46%)]'
                  : 'border-[var(--border)] bg-[var(--bg-elevated)]'
              )}
            >
              <div>
                <h3
                  className={cn(
                    'font-display text-xl font-bold',
                    tier.featured ? 'text-[var(--brand)]' : 'text-[var(--ink)]'
                  )}
                >
                  {tier.name}
                </h3>

                <div
                  className={cn(
                    'mt-3 font-display font-extrabold leading-none tracking-[-0.04em]',
                    isTextPrice ? 'py-2 text-3xl' : 'text-5xl'
                  )}
                >
                  {price}
                  {suffix && (
                    <span className="ml-1.5 font-sans text-base font-medium tracking-normal text-[var(--ink-muted)]">
                      {suffix}
                    </span>
                  )}
                </div>

                <p className="mt-2.5 min-h-[42px] text-sm text-[var(--ink-muted)]">{sub}</p>

                <ul className="mt-6 flex flex-col gap-3">
                  {tier.features.map((feat) => (
                    <li key={feat} className="flex items-start gap-2.5 text-sm text-[var(--ink)]">
                      <Check
                        className="mt-0.5 h-4 w-4 shrink-0 text-[var(--brand)]"
                        aria-hidden="true"
                      />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <a
                href={tier.ctaHref}
                data-cta={tier.ctaKey}
                className={cn(
                  'w-full py-3 text-sm',
                  tier.featured ? 'btn-primary' : 'btn-outline'
                )}
              >
                {tier.ctaLabel}
              </a>
            </div>
          );
        })}
      </div>

      <p className="mt-5 text-center text-xs text-[var(--ink-dim)]">{PRICING_FOOTNOTE}</p>

      {/* Compact Partner Line Directly Integrated (No Extra Bloated Section) */}
      <div
        id="partners"
        className="mt-10 grid grid-cols-1 items-center gap-6 rounded-[20px] border border-[var(--border)] bg-[var(--bg-elevated)] px-7 py-6 lg:grid-cols-[minmax(0,1fr)_auto_auto]"
      >
        <div>
          <h3 className="font-display text-xl font-extrabold tracking-[-0.02em]">
            {PARTNER_HIGHLIGHT.heading}
          </h3>
          <p className="mt-1 max-w-md text-sm text-[var(--ink-muted)]">{PARTNER_HIGHLIGHT.summary}</p>
        </div>

        <div className="flex flex-wrap gap-7">
          {PARTNER_HIGHLIGHT.stats.map((stat) => (
            <div key={stat.label}>
              <strong className="block font-display text-2xl font-extrabold leading-tight text-[var(--brand)]">
                {stat.value}
              </strong>
              <span className="text-xs text-[var(--ink-muted)]">{stat.label}</span>
            </div>
          ))}
        </div>

        <a
          href={PARTNER_HIGHLIGHT.ctaHref}
          data-cta="partner-terms"
          className="btn-outline w-fit px-5 py-2.5 text-sm"
        >
          {PARTNER_HIGHLIGHT.ctaLabel}
        </a>
      </div>
    </div>
  );
}

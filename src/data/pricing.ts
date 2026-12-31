import { ROUTES } from './site';

export interface PricingTier {
  id: 'free' | 'creator' | 'team';
  name: string;
  featured: boolean;
  monthlyPrice: string;
  yearlyPrice: string;
  monthlySuffix: string;
  yearlySuffix: string;
  monthlySub: string;
  yearlySub: string;
  features: readonly string[];
  ctaLabel: string;
  ctaHref: string;
  ctaKey: string;
}

export const PRICING_TIERS: readonly PricingTier[] = [
  {
    id: 'free',
    name: 'Free',
    featured: false,
    monthlyPrice: '$0',
    yearlyPrice: '$0',
    monthlySuffix: 'no card',
    yearlySuffix: 'no card',
    monthlySub: '3 script checks total + 1 new script in your voice. Every feature included.',
    yearlySub: '3 script checks total + 1 new script in your voice. Every feature included.',
    features: [
      '3 script checks total (one-time)',
      'Viral score, 5 dimensions & retention curve',
      '3 niche hooks, full rewrite & posting pack',
      '8 languages (Arabic RTL) + Claude & ChatGPT MCP',
    ],
    ctaLabel: 'Start free',
    ctaHref: ROUTES.register,
    ctaKey: 'pricing-free',
  },
  {
    id: 'creator',
    name: 'Creator',
    featured: true,
    monthlyPrice: '$29',
    yearlyPrice: '$19',
    monthlySuffix: '/mo',
    yearlySuffix: '/mo',
    monthlySub: 'Billed $29 monthly (or $19/mo billed $228/year). Cancel anytime.',
    yearlySub: 'Billed $228/year (save 34% vs. $29/mo monthly). Cancel anytime.',
    features: [
      '100 script checks every month',
      '3 weekly scripts written in your voice',
      'Brand-deal scripts checked against the brief',
      '$15 for 50 extra checks (never expire)',
    ],
    ctaLabel: 'Get Creator',
    ctaHref: ROUTES.register,
    ctaKey: 'pricing-creator',
  },
  {
    id: 'team',
    name: 'Team',
    featured: false,
    monthlyPrice: 'Coming soon',
    yearlyPrice: 'Coming soon',
    monthlySuffix: '',
    yearlySuffix: '',
    monthlySub: 'Built for agencies and brand teams managing shared client pipelines.',
    yearlySub: 'Built for agencies and brand teams managing shared client pipelines.',
    features: [
      'Everything in Creator',
      'A seat for every teammate',
      'One shared pool of checks',
    ],
    ctaLabel: 'Email team@cloutiq.ai',
    ctaHref: ROUTES.teamEmail,
    ctaKey: 'pricing-team',
  },
] as const;

export const PRICING_FOOTNOTE =
  '1 check covers up to 3,000 characters (~500 words). Longer scripts use 1 extra check per additional 3,000 characters. USD pricing. Scores are AI structural estimates, not a guarantee of views.';

export const PARTNER_HIGHLIGHT = {
  heading: 'Share CloutIQ. Earn 20% for 4 months.',
  summary:
    'Every free account comes with a referral link and code—no application needed. Payouts via PayPal or Wise ($50 min, 60-day hold).',
  stats: [
    { value: '$23.20', label: 'Monthly referral (4 mo)' },
    { value: '$45.60', label: 'Yearly referral ($228)' },
    { value: '+25', label: 'Bonus checks for them' },
  ],
  ctaLabel: 'Partner terms',
  ctaHref: ROUTES.partners,
} as const;

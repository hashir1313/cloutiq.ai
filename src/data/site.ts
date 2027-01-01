const APP_BASE = (import.meta.env.PUBLIC_APP_URL as string | undefined) || 'https://cloutiq.ai';

export const ROUTES = {
  home: '/',
  register: `${APP_BASE}/register`,
  login: `${APP_BASE}/login`,
  example: `${APP_BASE}/example`,
  integrations: `${APP_BASE}/integrations`,
  partners: `${APP_BASE}/partners`,
  privacy: `${APP_BASE}/privacy`,
  terms: `${APP_BASE}/terms`,
  teamEmail: 'mailto:team@cloutiq.ai',
} as const;

export const SITE = {
  name: 'CloutIQ',
  title: 'CloutIQ — Know if your short-form video will perform before you film',
  description:
    'Pre-production script intelligence for TikTok, Reels, YouTube Shorts, and YouTube. Get a 0–100 viral score, 3 niche hooks, a retention drop-off curve, and a full rewrite in about a minute.',
  url: 'https://cloutiq.ai',
  email: 'team@cloutiq.ai',
  year: 2026,
} as const;

export interface NavItem {
  label: string;
  href: string;
}

export const NAV_LINKS: readonly NavItem[] = [
  { label: 'Live rewrite', href: '#lab' },
  { label: 'How it works', href: '#workflow' },
  { label: 'Claude & ChatGPT', href: '#mcp' },
  { label: 'Pricing', href: '#pricing' },
] as const;

export interface FooterColumn {
  heading: string;
  links: readonly NavItem[];
}

export const FOOTER_COLUMNS: readonly FooterColumn[] = [
  {
    heading: 'Product',
    links: [
      { label: 'How it works', href: '#workflow' },
      { label: 'Features', href: '#lab' },
      { label: 'Pricing', href: '#pricing' },
      { label: 'Use in Claude & ChatGPT', href: '#mcp' },
      { label: 'Start free', href: ROUTES.register },
    ],
  },
  {
    heading: 'For teams',
    links: [
      { label: 'For agencies', href: '#pillars' },
      { label: 'Team plan', href: '#pricing' },
      { label: 'Log in', href: ROUTES.login },
    ],
  },
  {
    heading: 'Company',
    links: [
      { label: 'Sample report', href: ROUTES.example },
      { label: 'Privacy', href: ROUTES.privacy },
      { label: 'Terms', href: ROUTES.terms },
      { label: 'Contact', href: ROUTES.teamEmail },
    ],
  },
] as const;

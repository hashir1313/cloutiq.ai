export type SampleId = 'fitness' | 'mealprep';
export type HeroVideoId = 'fitness' | 'mealprep' | 'storyteller' | 'director';
export type LabMode = 'before' | 'after';

export interface HeroSampleVideo {
  id: HeroVideoId;
  shortLabel: string;
  tag: string;
  quote: string;
  badge: string;
  durationFallback: string;
  videoUrl: string;
  labSample?: SampleId;
}

// Verified royalty-free 9:16 (720x1280) vertical sample MP4s from Mixkit CDN
export const HERO_SAMPLE_VIDEOS: readonly HeroSampleVideo[] = [
  {
    id: 'fitness',
    shortLabel: 'TikTok',
    tag: 'Sample · TikTok',
    quote: '“The one rule trainers warned me against...”',
    badge: 'Hook 91',
    durationFallback: '00:07',
    videoUrl: 'https://assets.mixkit.co/videos/52079/52079-720.mp4',
    labSample: 'fitness',
  },
  {
    id: 'mealprep',
    shortLabel: 'Reels',
    tag: 'Sample · Reels',
    quote: '“Five lunches. One pan. Twelve dollars.”',
    badge: '3 Hooks',
    durationFallback: '00:15',
    videoUrl: 'https://assets.mixkit.co/videos/12171/12171-720.mp4',
    labSample: 'mealprep',
  },
  {
    id: 'storyteller',
    shortLabel: 'Claude',
    tag: 'Sample · Claude',
    quote: '“No coffee for 30 days. Here’s what I missed.”',
    badge: '58 → Fixed',
    durationFallback: '00:13',
    videoUrl: 'https://assets.mixkit.co/videos/41865/41865-720.mp4',
  },
  {
    id: 'director',
    shortLabel: 'Agency',
    tag: 'Sample · Agency',
    quote: 'Pre-review quality gate in 8 native languages.',
    badge: 'EN · AR · +6',
    durationFallback: '00:15',
    videoUrl: 'https://assets.mixkit.co/videos/2963/2963-720.mp4',
  },
] as const;

export interface ScoreMeter {
  label: string;
  pct: number;
  display: string;
}

export interface ScriptSegment {
  type: 'text' | 'cue';
  value: string;
}

export interface SampleState {
  bigScore: number;
  scoreLabel: string;
  verdict: string;
  isStrong: boolean;
  segments: readonly ScriptSegment[];
  diagnosisLead: string;
  diagnosisBody: string;
  meters: readonly ScoreMeter[];
}

export interface SampleCase {
  id: SampleId;
  tabLabel: string;
  metaLabel: string;
  hooks: readonly string[];
  before: SampleState;
  after: SampleState;
}

export const SCRIPT_SAMPLES: Record<SampleId, SampleCase> = {
  fitness: {
    id: 'fitness',
    tabLabel: 'Fitness · TikTok',
    metaLabel: "Sample analysis · Not a real creator's score · Fitness · TikTok",
    hooks: [
      'I got in the best shape of my life doing the one thing every trainer told me not to do — and I have the before photos to prove it.',
      'Stop doing 60-minute workouts if you missed this one rule for three years.',
      'Every trainer warned me against this split. Ninety days later, here is what happened.',
    ],
    before: {
      bigScore: 18,
      scoreLabel: 'Hook Strength',
      verdict: 'Weak · Loses viewers in 3s',
      isStrong: false,
      segments: [
        {
          type: 'text',
          value:
            "“Hey guys, so today I wanted to talk about something I've been thinking about for a while. I've been working out for 3 years and learned a lot, so I wanted to share some tips…”",
        },
      ],
      diagnosisLead: 'Why it stalls:',
      diagnosisBody:
        'Opens with a filler greeting and no stakes. Viewers have no reason to stop scrolling during the first three seconds.',
      meters: [
        { label: 'Hook Strength', pct: 18, display: '18 / 100' },
        { label: 'Curiosity Gap', pct: 12, display: '12 / 100' },
        { label: 'Emotional Pull', pct: 21, display: '21 / 100' },
        { label: 'Avg Retention', pct: 28, display: '28%' },
      ],
    },
    after: {
      bigScore: 91,
      scoreLabel: 'Hook Strength',
      verdict: 'Strong · Ready to film',
      isStrong: true,
      segments: [
        {
          type: 'text',
          value:
            '“I got in the best shape of my life doing the one thing every trainer told me not to do — and I have the before photos to prove it.” ',
        },
        { type: 'cue', value: '[B-ROLL: before/after photo held to lens]' },
        { type: 'cue', value: '[PATTERN INTERRUPT: beat cut at 0:04]' },
      ],
      diagnosisLead: 'Why it holds:',
      diagnosisBody:
        'Contrarian tension in line one paired with tangible proof (“before photos”) opens a curiosity loop immediately.',
      meters: [
        { label: 'Hook Strength', pct: 91, display: '91 / 100' },
        { label: 'Curiosity Gap', pct: 88, display: '88 / 100' },
        { label: 'Emotional Pull', pct: 84, display: '84 / 100' },
        { label: 'Avg Retention', pct: 73, display: '73%' },
      ],
    },
  },
  mealprep: {
    id: 'mealprep',
    tabLabel: 'Meal Prep · Reels',
    metaLabel: 'Sample analysis · From cloutiq.ai/example · Meal Prep · Reels',
    hooks: [
      'Five lunches. One pan. Twelve dollars. Watch.',
      'What did your lunch cost today? Mine cost two dollars and forty cents.',
      'You are not bad with money. You are buying lunch five times a week.',
    ],
    before: {
      bigScore: 46,
      scoreLabel: 'Viral Probability',
      verdict: 'Weak · Payoff buried late',
      isStrong: false,
      segments: [
        {
          type: 'text',
          value:
            '“Hi guys, welcome back to my channel. Today I want to talk about meal prep. A lot of people ask me how I save money on food, so I thought I would share my routine… It costs me around twelve dollars.”',
        },
      ],
      diagnosisLead: 'Why it stalls:',
      diagnosisBody:
        'A channel greeting uses up the first five seconds, and the strongest fact ($12 for five lunches) arrives near the end.',
      meters: [
        { label: 'Hook Strength', pct: 28, display: '28 / 100' },
        { label: 'Curiosity Gap', pct: 34, display: '34 / 100' },
        { label: 'Emotional Intensity', pct: 39, display: '39 / 100' },
        { label: 'Avg Retention', pct: 48, display: '48%' },
      ],
    },
    after: {
      bigScore: 89,
      scoreLabel: 'Rewritten Brief',
      verdict: 'Strong · Annotated for shoot',
      isStrong: true,
      segments: [
        { type: 'text', value: '“Five lunches. One pan. Twelve dollars.” ' },
        { type: 'cue', value: '[B-ROLL: 5 filled boxes overhead]' },
        {
          type: 'text',
          value: ' “What did you pay for lunch today? Keep that number in your head.” ',
        },
        { type: 'cue', value: '[PATTERN INTERRUPT: hold receipt to camera]' },
        { type: 'text', value: ' “Forty minutes later, it is done.” ' },
        { type: 'cue', value: '[PATTERN INTERRUPT: snap 5 lids on beat]' },
      ],
      diagnosisLead: 'Why it holds:',
      diagnosisBody:
        'Moves the $12 promise to 0:00, opens a viewer math loop, and flashes the receipt right when skepticism hits.',
      meters: [
        { label: 'Hook Strength', pct: 90, display: '90 / 100' },
        { label: 'Curiosity Gap', pct: 86, display: '86 / 100' },
        { label: 'Clarity', pct: 92, display: '92 / 100' },
        { label: 'On-Screen Text', pct: 100, display: '3 timed cues' },
      ],
    },
  },
};

export interface RetentionPoint {
  time: string;
  seconds: number;
  rewritePct: number;
  originalPct: number;
  title: string;
  detail: string;
}

export const RETENTION_POINTS: readonly RetentionPoint[] = [
  {
    time: '0:03',
    seconds: 3,
    rewritePct: 91,
    originalPct: 48,
    title: 'Scroll-stop threshold',
    detail:
      'Original loses half its viewers during “Hey guys, so today…”. Rewrite opens with contrarian tension and proof.',
  },
  {
    time: '0:08',
    seconds: 8,
    rewritePct: 82,
    originalPct: 31,
    title: 'Proof check',
    detail:
      'Showing concrete visual proof right after the hook stops second-wave skepticism drop-off.',
  },
  {
    time: '0:15',
    seconds: 15,
    rewritePct: 75,
    originalPct: 22,
    title: 'Pattern interrupt',
    detail:
      'A visual cut and timed on-screen text beat reset attention before pacing flattens.',
  },
  {
    time: '0:24',
    seconds: 24,
    rewritePct: 69,
    originalPct: 18,
    title: 'Value escalation',
    detail:
      'Every sentence advances the core promise instead of meandering backstory.',
  },
  {
    time: '0:35',
    seconds: 35,
    rewritePct: 64,
    originalPct: 14,
    title: 'Payoff beat',
    detail:
      'Delivers the exact number and visual reveal set up in line one on an audio snap.',
  },
  {
    time: '0:45',
    seconds: 45,
    rewritePct: 59,
    originalPct: 11,
    title: 'Comment trigger',
    detail:
      'A specific reply prompt turns passive viewers into comments and saves.',
  },
] as const;

export type McpClientId = 'claude' | 'claudecode' | 'chatgpt' | 'cursor';

export interface McpClientConfig {
  id: McpClientId;
  label: string;
  snippet: string;
  note: string;
}

export const MCP_CLIENTS: readonly McpClientConfig[] = [
  {
    id: 'claude',
    label: 'Claude',
    snippet: `https://api.cloutiq.ai/mcp\n\n# In Claude:\n# Customize → Connectors → Add custom connector\n# Name: CloutIQ · Paste URL · Sign in with OAuth`,
    note: 'Claude Free allows 1 custom connector. On Team & Enterprise, an owner adds it for everyone.',
  },
  {
    id: 'claudecode',
    label: 'Claude Code',
    snippet: `claude mcp add --transport http cloutiq https://api.cloutiq.ai/mcp\n\n# Then type /mcp in Claude Code and sign in.`,
    note: 'Uses the exact same Free (3 checks total) or Creator (100/mo) check pool as the web app.',
  },
  {
    id: 'chatgpt',
    label: 'ChatGPT',
    snippet: `https://api.cloutiq.ai/mcp\n\n# In ChatGPT:\n# Plugins → + → Add custom MCP server → OAuth\n# Type @CloutIQ in any chat.`,
    note: 'Full MCP scoring on Business, Enterprise & Edu. Pro can read saved analyses.',
  },
  {
    id: 'cursor',
    label: 'Cursor',
    snippet: `{\n  "mcpServers": {\n    "cloutiq": {\n      "url": "https://api.cloutiq.ai/mcp"\n    }\n  }\n}`,
    note: 'Add to ~/.cursor/mcp.json to score and inspect scripts directly inside Cursor.',
  },
] as const;

export const MCP_EXAMPLE_CHAT = {
  userPrompt: 'Score this Reel script with CloutIQ and fix the weakest part.',
  assistantLead:
    "It scores 58 out of 100. The hook is the weakest part, because the first line doesn't say why to keep watching. Here is a stronger opening:",
  rewrittenHook: '“I stopped buying coffee for 30 days. This is what I missed.”',
  disclaimer: 'Example chat',
} as const;

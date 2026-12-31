export interface FaqEntry {
  question: string;
  answer: string;
}

export const FAQ_ITEMS: readonly FaqEntry[] = [
  {
    question: 'How accurate is the viral score?',
    answer:
      'The score benchmarks your script against thousands of high- and low-performing scripts calibrated to your niche and platform. Scripts above 75 consistently show stronger hook retention and completion rates. It is an AI estimate of structural content quality—not a guarantee of views, since distribution and timing also play a role.',
  },
  {
    question: 'How is CloutIQ different from asking ChatGPT?',
    answer:
      'ChatGPT is general-purpose; you spend 20 minutes prompting to get half the output. CloutIQ is purpose-built for short-form pre-production—niche-calibrated scoring, 5-dimension reasoning, 3 hook rewrites, 6-timestamp retention curve, and a full posting pack in about a minute—and plugs straight into Claude and ChatGPT via MCP.',
  },
  {
    question: 'What languages and niches are supported?',
    answer:
      'CloutIQ reads your niche directly from the script (fitness, finance, food, comedy, beauty, business, lifestyle, and more) and generates native-quality output—not translations—in English, Arabic (with full RTL layout), Hindi, Spanish, French, German, Turkish, and Bengali.',
  },
  {
    question: 'Is there an agency or team plan?',
    answer:
      'A Team plan with individual teammate seats and one shared check pool is coming soon. Until it opens, each person uses their own account. Email team@cloutiq.ai to be notified when Team opens.',
  },
] as const;

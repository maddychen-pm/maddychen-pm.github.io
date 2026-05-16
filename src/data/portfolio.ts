export const STRENGTHS = [
  {
    title: 'Strategic thinking',
    body: 'Framing problems, prioritizing bets, and aligning teams on outcomes—not just outputs.',
    emoji: '🧭',
  },
  {
    title: 'AI-first mindset',
    body: 'Pairing model capabilities with user value: prompts, evals, guardrails, and product surfaces.',
    emoji: '⚡',
  },
  {
    title: 'Cross-functional collaboration',
    body: 'Engineering, design, data, and GTM—facilitating tradeoffs with clarity and momentum.',
    emoji: '🤝',
  },
] as const;

export const EXPERIENCE = [
  {
    id: '1',
    meta: '2023 — Present · Company A',
    title: 'AI Product Manager',
    summary: 'Leading roadmap for LLM-powered features; shipped experiments from 0→1 with measurable adoption.',
  },
  {
    id: '2',
    meta: '2021 — 2023 · Company B',
    title: 'Product Manager',
    summary: 'Owned core workflows; partnered with research to turn insights into roadmap and delivery.',
  },
  {
    id: '3',
    meta: '2019 — 2021 · Company C',
    title: 'Business Analyst',
    summary: 'Built dashboards and narratives that shaped investment decisions and product direction.',
  },
] as const;

export const PROJECTS = [
  {
    id: 'p1',
    category: 'AI product',
    title: 'Copilot-style assistant for internal teams',
    description: 'Scoped MVP, defined success metrics, and coordinated rollout across security and UX constraints.',
    tags: ['LLM', 'B2B', '0→1'],
    url: '#projects',
  },
  {
    id: 'p2',
    category: 'Growth',
    title: 'Experimentation platform v2',
    description: 'Reduced time-to-ship for A/B tests by unifying config, analysis, and stakeholder reporting.',
    tags: ['Data', 'Platform'],
    url: '#projects',
  },
  {
    id: 'p3',
    category: 'UX',
    title: 'Design system adoption program',
    description: 'Partnered with design eng to migrate legacy surfaces with minimal disruption to roadmap.',
    tags: ['Design systems', 'Migration'],
    url: '#projects',
  },
] as const;

export const LEARNING = [
  {
    title: 'Agents & tool use',
    body: 'Exploring reliable patterns for planning, retrieval, and human-in-the-loop review.',
    href: '#learning',
  },
  {
    title: 'Evaluation & safety',
    body: 'Diving deeper into offline/online evals and product-level guardrails for generative UX.',
    href: '#learning',
  },
  {
    title: 'Storytelling for PMs',
    body: 'Sharpening narrative structure for exec reviews and cross-org alignment.',
    href: '#learning',
  },
] as const;

export const HOBBIES = [
  { label: 'Music', emoji: '🎵', bg: 'pw-bg-violet' },
  { label: 'Reading', emoji: '📚', bg: 'pw-bg-pink' },
  { label: 'Rock climbing', emoji: '🧗', bg: 'pw-bg-yellow' },
  { label: 'Travel', emoji: '✈️', bg: 'pw-bg-mint' },
  { label: 'Cooking', emoji: '🍳', bg: 'pw-bg-cream' },
] as const;

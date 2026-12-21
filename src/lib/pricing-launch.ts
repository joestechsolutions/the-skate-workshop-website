// The LAUNCH pricing (Version B). DRAFT: waits for Willy's yes. Do not merge before Willy says yes AND the paid plans
// are live in the app: the page would sell a promise nobody keeps.
// Source: the Paywall plan (~/Work/skate-factory/plans/paywall/Paywall plan.pdf, 16 Dec 2026), all 15 defaults accepted
// by Joe on 2026-12-16. Page 9 (what each tier holds), page 10 (a Willy Review), page 11 (the weekly cap), page 26
// (bought reviews never run out), page 33 (clip expiry rules), pages 37-38 (decisions 1-14).
export type Tier = { name: string; price: string; note: string; items: readonly string[] }

export const TIERS: readonly Tier[] = [
  {
    name: 'Free',
    price: '$0',
    note: 'Stays free. Nobody loses anything they have today.',
    items: [
      'Being in a coach’s crew: ask to join, the coach says yes or no.',
      'Sending clips to your coach, with no limit and no deadline.',
      'Messages and sessions with your coach.',
      'The trick list and the park map.',
      'A weekly email for a parent, if you add one.',
      'Your clips kept for 90 days (see below).',
    ],
  },
  {
    name: 'Willy’s Club',
    price: '$19.99 a month',
    note: 'Monthly. No free trial. Cancel any time in your phone’s subscription settings.',
    items: [
      'A live group call with Willy every week, 45 minutes.',
      'One challenge a week.',
      'Every clip kept for good.',
      'Past calls to watch again.',
    ],
  },
  {
    name: 'Willy Review',
    price: '$39.99, or 3 for $99.99',
    note: 'For anyone signed in, 13 and up. Bought reviews never run out.',
    items: [
      'One clip, up to 60 seconds: a trick, or a whole contest run.',
      'Answered by Willy within 3 days, with a drawing, a voice note and one next step.',
      'If he is late, the review goes back to you, and he still answers.',
      'Willy answers 10 a week. When they are sold, it says “Full this week”. Reviews you already have still work.',
    ],
  },
]

export const CLIP_RULES = [
  'Clips of anyone not in Willy’s Club are kept for 90 days.',
  'Kept for good: clips your coach answered, drew on or brought in; playbook clips; every Willy Review.',
  'You are told 7 days before, in the app and with one notification, and you can save them to your phone.',
  'Nothing is removed until 90 days after paid plans start.',
] as const

export const SMALL_PRINT = [
  'Prices in US dollars. You pay in the app, through the App Store or Google Play.',
  'Cancel any time in your phone’s subscription settings.',
  'Refunds are given by Apple or Google.',
  'Willy’s crew keeps everything it has today, free. The Club and Reviews are paid for everyone.',
] as const

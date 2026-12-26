// The pricing page's words (Joe, 2026-12-20: "we have to explain pricing right? we cant just have a free app for the
// whole world?" then: "saying something like we are beta testing and have some limitations because of data use ...
// and have a vague pricing or if its better give some estimates pricing").
//
// Every FREE line names something the app does today, checked against the app's code (joestechsolutions/the-skate-workshop,
// main 8e7e0df0, 2026-12-20). Every LIMIT is one the app enforces: 60 s (capture-logic.ts MAX_CLIP_SECONDS), 720p from the
// in-app camera (CAMERA_QUALITY), 50 MB per upload (uploads/limits.ts, the project's storage limit). No messaging or photo
// limit is enforced, so none is invented. The ESTIMATE comes from the Paywall plan Joe accepted on 2026-12-16 (its $19.99
// plan, rounded to "about $20"); the plan's name and its coach are NOT named, and no review from any one coach is promised,
// because Willy has not said yes. WHAT CHANGES is the same plan's decisions 10 to 14 (90 days, coach-answered clips kept,
// 7 days' warning). No "Olympic".
export const FREE_TODAY = [
  { title: 'Join a crew', text: 'Ask to join a coach’s crew in the app. The coach says yes or no.' },
  { title: 'Send clips', text: 'Send your clips to your coach and get drawings and voice notes back.' },
  { title: 'Messages', text: 'Message your coach in the app.' },
  { title: 'Sessions', text: 'Ask your coach for a session, or book one if you coach.' },
  { title: 'Trick list', text: 'Learn tricks and keep track of what you land.' },
  { title: 'Park map', text: 'Find skateparks near you.' },
  { title: 'Parent email', text: 'A weekly email for a parent, if you add one.' },
] as const

export const LIMITS = [
  'Clips can be up to 60 seconds.',
  'The camera in the app films at 720p.',
  'Each upload can be up to 50 MB.',
  'Messages, photos and videos use storage and data, so we may add limits.',
] as const

export const WHY_PAID = 'Storing videos, running the servers and coaches’ time all cost money.'

export const ESTIMATE =
  'Paid plans are expected to start at about $20 a month for full access, with coach clip reviews priced separately. Final prices will be shown here and in the app before anything changes.'

export const WHAT_CHANGES = [
  'When paid plans start, clips on the free plan will be kept for 90 days. Clips your coach answered or drew on are kept.',
  'You will be told 7 days before a clip goes, and you can save it to your phone first.',
  'Paid plans and prices will be announced here and in the app before anything changes. Nothing you use today will be charged without you choosing a plan.',
] as const

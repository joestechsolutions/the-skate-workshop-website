// Who gives feedback, and the limits (Joe, 2026-12-15: "I also don't want to have false advertisement on the website
// saying Willy is capable of giving feedback to everyone. Need to explain limitations"). Our words about Willy, not a
// quote. True to the app as built: a skater asks to join, the coach says yes or no, and clips and messages go only
// between a skater and her own coach. No prices here until Joe and Willy set them.
export const WHAT_TO_EXPECT = [
  {
    title: 'The app is free',
    text: 'Download it, learn tricks, film yourself and track what you land. You can use all of that without a coach.',
  },
  {
    title: 'Feedback comes from your coach',
    text: 'Clips, drawings, voice notes and messages go between you and your own coach. Your coach answers when they can; there is no set time.',
  },
  {
    title: "Willy's crew is small",
    text: 'Willy coaches a small group of elite athletes, and his time is limited. Ask to join in the app and you get a yes or a no. Not everyone gets a yes.',
  },
  {
    title: 'A review from Willy, later',
    text: 'We plan a paid option for Willy to look at one of your clips himself. It is not available yet, and it has no price yet.',
  },
] as const

export default function WhatToExpect() {
  return (
    <section className="section-spacing-lg border-b border-white/10" data-testid="what-to-expect">
      <div className="section-container">
        <p className="text-white/60 uppercase tracking-widest text-sm mb-8">Before you start</p>
        <h2 className="text-h2 font-heading text-white mb-12 md:mb-20">
          What to <span className="text-brand-primary">expect</span>
        </h2>

        <div className="grid md:grid-cols-2 gap-10 md:gap-12 max-w-5xl">
          {WHAT_TO_EXPECT.map((item) => (
            <div key={item.title} className="border-l-2 border-brand-primary pl-6">
              <h3 className="text-h4 font-heading text-white mb-3">{item.title}</h3>
              <p className="text-body-sm text-white/60">{item.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

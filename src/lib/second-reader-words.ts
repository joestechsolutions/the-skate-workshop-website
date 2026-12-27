// The words of the second reader's page. No name and no address stands here: names come from the server with each report.
// {from} is who sent it, {about} whom it is about, {at} a day and time.

export const WORDS = {
  title: 'For you alone',
  before: 'This opens on this phone or computer, and then only here.',
  forgets: 'This window forgets everything when you close it, so you would need a new link after that. Better open the link in your usual browser.',
  open: 'Open',
  wait: 'One moment.',

  noLink: 'This page opens only from the link in the mail.',
  noScript: 'This page needs JavaScript. Please open the link in another browser.',
  tooOld: 'This browser is too old to open it safely. Please open the link on another phone or computer.',
  invalid: 'This link does not work.',
  expired: 'This link has run out.',
  otherDevice: 'This was opened on another phone or computer on {at}. Was that not you? Then somebody else has seen it.',
  again: 'Send me a new link',
  sent: 'It comes by mail in a few minutes.',
  failed: 'That did not go through. Check your connection and try again.',
  closedPage: 'You left this page. Open the link in the mail again.',

  list: 'What waits for you',
  empty: 'Nothing waits for you.',
  until: 'This link works until {at}.',
  row: 'Reported {at}',
  urgent: 'someone could get hurt',
  notOpened: 'not opened yet',
  opened: 'opened',
  closed: 'closed',
  back: 'Back to the list',
  gone: 'This one is not there any more.',

  number: 'Number {number}',
  reasons: {
    bullying: 'Mean or bullying',
    sexual: 'Sexual or not appropriate',
    danger: 'Someone could get hurt',
    spam: 'Fake or spam',
    other: 'Something else',
  },
  from: 'From',
  ages: { yes: 'under 18', no: '18 or over', unknown: 'we do not know the age' },
  about: 'About',
  is: { their_coach: '{from}’s coach', their_coach_before: '{from}’s coach before', other: 'not {from}’s coach' },
  someone: 'The skater',
  somebody: 'Somebody who runs the app',
  reported: 'What was reported',
  noWords: 'There are no words with it.',
  note: 'What {from} wrote',
  noNote: 'Nothing.',
  more: 'Reported again {at}',
  moreThere: 'There is a film, a picture or a voice note as well. It is not shown here.',
  looked: 'Looked at by the team',
  lookedLine: '{by}, {at}',
  because: 'because “{why}”',

  family: 'How to reach the family',
  familyWritten: 'This is written down.',
  noFamily: 'We have no address of the family. {from}’s own is not shown here.',
  notConfirmed: 'has not confirmed this address yet',

  law: 'Keep it for the law',
  lawAsk: 'Why, in a few words?',
  lawDone: 'Kept until {day}.',
  decide: 'I have decided',
  decideAsk: 'What was decided, in a few words?',
  decideDone: 'Closed. Thank you.',
  wasClosed: 'It was closed already.',
  decided: 'Closed on {at}: {what}',
  save: 'Write it down',
  cancel: 'Not now',
  wordsNeeded: 'Please write a few words, 500 letters at most.',

  endTitle: 'Who can end the training',
  end: '{from} can do it in the app, at any age: in the Coach tab, “Stop training with …”. Once a parent gets copies of the messages, the parent can pause all messages with the link in each mail.',

  lawYes: 'Do this first',
  lawMaybe: 'Is somebody under 18 in it? Then do this:',
  steps: [
    'A child in danger now: call 911, or the local emergency number.',
    'Press “Keep it for the law” before anything else.',
    'Do not try to open the film or the picture, and ask nobody for it.',
    'Report it today to the CyberTipline: report.cybertip.org, or 1-800-843-5678, day and night. Then write their number down here, with “Keep it for the law”.',
    'Tell neither the person it is about, nor the team.',
  ],
  /** What can be tapped in the steps, in the order it stands there. */
  links: [
    { text: 'report.cybertip.org', href: 'https://report.cybertip.org' },
    { text: '1-800-843-5678', href: 'tel:+18008435678' },
  ],
}

export type Words = typeof WORDS

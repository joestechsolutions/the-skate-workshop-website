import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { fireEvent, screen, within } from '@testing-library/dom'
import { DEVICE_KEY, SCRIPT } from '../lib/second-reader-script'
import { WORDS } from '../lib/second-reader-words'

// The script of the second reader's page, run as the browser runs it, against a function that is made up here. Everybody in it
// is invented. The answers have the shape of the app repo's 0147 (second_reader_act).

const URL_ = 'https://example.test/second-reader'
const TOKEN = 'T'.repeat(42) + '_'
const AT = '2026-12-27T00:12:00Z'
type Body = Record<string, unknown>
let asked: Body[] = []
let answer: (body: Body) => unknown = () => ({ status: 'ok', reports: [] })

class FakeRequest {
  status = 0
  responseText = ''
  timeout = 0
  headers: Record<string, string> = {}
  onload: () => void = () => {}
  onerror: () => void = () => {}
  ontimeout: () => void = () => {}
  onabort: () => void = () => {}
  method = ''
  open(method: string, url: string) {
    this.method = method
    expect(url).toBe(URL_)
  }
  setRequestHeader(name: string, value: string) {
    this.headers[name] = value
  }
  send(text: string) {
    expect(this.method).toBe('POST')
    expect(this.headers).toEqual({ 'Content-Type': 'application/json' })
    const body = JSON.parse(text) as Body
    asked.push(body)
    const said = answer(body)
    if (said === 'down') return this.onerror()
    if (said === 'waits') return
    this.status = said === 'broken' ? 500 : 200
    this.responseText = said === 'broken' ? '{"error":"failed"}' : JSON.stringify(said)
    this.onload()
  }
}

/** The browser's own shelf, which this test environment does not have. */
let kept: Record<string, string> = {}
const shelf = (keeps: boolean) => ({
  getItem: (key: string) => kept[key] ?? null,
  setItem: (key: string, value: string) => {
    if (!keeps) throw new Error('private window')
    kept[key] = value
  },
  removeItem: (key: string) => {
    delete kept[key]
  },
})
const shelve = (keeps = true) => Object.defineProperty(window, 'localStorage', { value: shelf(keeps), configurable: true })

/** Each start is a new page: the listeners of the one before go with it. */
let listeners: [string, EventListener][] = []
const leave = () => {
  for (const [type, run] of listeners) window.removeEventListener(type, run)
  listeners = []
}
const start = (hash = `#${TOKEN}`) => {
  document.body.innerHTML = '<div id="page"></div><div id="live"></div>'
  window.history.replaceState(null, '', `/second-reader${hash}`)
  leave()
  const add = window.addEventListener
  window.addEventListener = ((type: string, run: EventListener) => {
    listeners.push([type, run])
    add.call(window, type, run)
  }) as never
  new Function(`${SCRIPT}(${JSON.stringify(WORDS)}, ${JSON.stringify(URL_)}, ${JSON.stringify(DEVICE_KEY)});`)()
  window.addEventListener = add
}
const press = (name: string | RegExp) => fireEvent.click(screen.getByRole('button', { name }))
const text = () => document.getElementById('page')!.textContent!
const last = () => asked[asked.length - 1]

const REPORT = {
  status: 'ok', number: 482913, at: AT, reason: 'danger', urgent: true, kind: 'message', note: 'He keeps asking.', more: [],
  from: { name: 'Sam', under_18: 'yes' }, about: { name: 'Robin Vega', is: 'their_coach' }, words: ['See you alone at nine.'],
  more_there: false, law: null, kept_until: null, closed: null, decided: null, others_looked: [],
}
const serve = (report: Body = {}, more: Record<string, unknown> = {}) => {
  answer = (body) => {
    const action = String(body.action)
    if (action in more) return more[action]
    if (action === 'open') return { status: 'ok', until: AT, reports: [{ number: 482913, at: AT, urgent: true, opened_at: null, closed: null }] }
    if (action === 'read') return { ...REPORT, ...report }
    return { status: 'ok' }
  }
}
const openReport = (report: Body = {}, more: Record<string, unknown> = {}) => {
  serve(report, more)
  start()
  press('Open')
  press(/^Reported /)
}

beforeEach(() => {
  asked = []
  kept = {}
  shelve()
  window.scrollTo = vi.fn() as never
  vi.stubGlobal('XMLHttpRequest', FakeRequest)
  answer = () => ({ status: 'ok', reports: [] })
})
afterEach(() => {
  leave()
  vi.unstubAllGlobals()
  vi.restoreAllMocks()
})

describe('before it opens', () => {
  it('asks nothing by itself: a mail scanner that loads the page opens nothing', () => {
    start()
    expect(screen.getByRole('heading', { name: 'For you alone' })).toBeInTheDocument()
    expect(text()).toContain('This opens on this phone or computer, and then only here.')
    expect(asked).toEqual([])
    expect(kept).toEqual({})
  })

  it('takes the word out of the address line at once', () => {
    start()
    expect(window.location.hash).toBe('')
    expect(window.location.pathname).toBe('/second-reader')
  })

  it.each([['no word', ''], ['a word of another shape', '#short'], ['something else', `#${TOKEN}<script>`]])('%s: only the link in the mail opens it', (_what, hash) => {
    start(hash)
    expect(text()).toContain(WORDS.noLink)
    expect(screen.queryByRole('button')).toBeNull()
    expect(asked).toEqual([])
  })

  it('a second link opened in the same window starts over with the new word', () => {
    start('')
    window.history.replaceState(null, '', `/second-reader#${TOKEN}`)
    window.dispatchEvent(new HashChangeEvent('hashchange'))
    press('Open')
    expect(last()).toMatchObject({ action: 'open', token: TOKEN })
  })

  it('a window that keeps nothing says so before it is too late', () => {
    shelve(false)
    start()
    expect(text()).toContain(WORDS.forgets)
    press('Open')
    expect(last().device).toMatch(/^[A-Za-z0-9_-]{43}$/)
  })
})

describe('opening', () => {
  it('keeps one word of its own for this browser, the same the next time, and nothing else', () => {
    openReport()
    const device = asked[0].device as string
    expect(device).toMatch(/^[A-Za-z0-9_-]{43}$/)
    expect(asked[0]).toEqual({ action: 'open', token: TOKEN, device })
    expect(kept).toEqual({ [DEVICE_KEY]: device })
    expect(SCRIPT).not.toMatch(/sessionStorage|indexedDB|document\.cookie|caches/)
    expect(document.cookie).toBe('')
    start()
    press('Open')
    expect(last().device).toBe(device)
  })

  it('a browser without good chance is told so, and asks nothing', () => {
    vi.stubGlobal('crypto', undefined)
    start()
    press('Open')
    expect(text()).toContain(WORDS.tooOld)
    expect(asked).toEqual([])
  })

  it('lists what waits, with what is urgent and what was not opened', () => {
    serve()
    start()
    press('Open')
    expect(screen.getByRole('button', { name: /^Reported .* someone could get hurt, not opened yet$/ })).toBeInTheDocument()
    expect(text()).toContain('This link works until ')
  })

  it('nothing waits', () => {
    start()
    press('Open')
    expect(text()).toContain('Nothing waits for you.')
  })

  it.each([
    ['the switch is off, or a wrong word', { status: 'invalid' }, WORDS.invalid, false],
    ['run out', { status: 'expired' }, WORDS.expired, true],
    ['another device', { status: 'other_device', opened_at: AT }, 'Was that not you? Then somebody else has seen it.', true],
  ])('%s', (_what, said, line, renew) => {
    answer = (body) => (body.action === 'again' ? { status: 'ok' } : said)
    start()
    press('Open')
    expect(text()).toContain(line)
    expect(screen.queryAllByRole('button')).toHaveLength(renew ? 1 : 0)
    if (!renew) return
    press('Send me a new link')
    expect(last()).toMatchObject({ action: 'again', token: TOKEN })
    expect(text()).toContain('It comes by mail in a few minutes.')
    expect(screen.queryByRole('button')).toBeNull()
  })

  it.each(['down', 'broken'])('no answer (%s): said, once, and the button is still there', (how) => {
    answer = () => how
    start()
    press('Open')
    press('Open')
    expect(screen.getAllByRole('alert')).toHaveLength(1)
    expect(screen.getByRole('alert')).toHaveTextContent('It did not work. Please try again.')
    expect(screen.getByRole('button', { name: 'Open' })).toBeInTheDocument()
  })

  // An answer from a later server must never read as good news.
  it.each([['a word it does not know', { status: 'later' }], ['no list', { status: 'ok' }], ['nothing', null], ['no status', {}], ['a name every object has', { status: 'toString' }]])('%s: it did not work, never "nothing waits"', (_what, said) => {
    answer = () => said
    start()
    press('Open')
    expect(screen.getByRole('alert')).toHaveTextContent('It did not work. Please try again.')
    expect(text()).not.toContain('Nothing waits for you.')
  })

  it('one thing at a time: a second press while it asks does nothing', () => {
    answer = () => 'waits'
    start()
    press('Open')
    // It says so itself, and to a screen reader.
    press('One moment.')
    expect(asked).toHaveLength(1)
    expect(document.getElementById('live')).toHaveTextContent('One moment.')
  })
})

describe('one report', () => {
  it('says who, about whom, what they are to each other, what was reported and what she wrote', () => {
    openReport()
    expect(last()).toMatchObject({ action: 'read', number: 482913 })
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(/^Number 482913$/)
    expect(text()).toMatch(/Reported \w{3}, Dec 2[67], /)
    expect(text()).toContain('Someone could get hurt')
    expect(text()).toContain('Sam, under 18')
    expect(text()).toContain('Robin Vega, Sam’s coach')
    expect(text()).toContain('See you alone at nine.')
    expect(text()).toContain('What Sam wrote')
    expect(text()).toContain('He keeps asking.')
    expect(text()).toContain('Sam can do it in the app, at any age')
    expect(text()).not.toContain('It is not shown here.')
    expect(text()).not.toMatch(/\{\w+\}/)
  })

  it.each([
    [{ from: { name: null, under_18: 'unknown' }, about: { name: null, is: 'other' }, words: [], note: null, more_there: true }, ['The skater, we do not know the age', 'Somebody who runs the app, not The skater’s coach', 'There are no words with it.', 'It is not shown here.', 'Nothing.']],
    [{ from: { name: 'Sam', under_18: 'no' }, about: { name: 'Robin', is: 'their_coach_before' } }, ['Sam, 18 or over', 'Robin, Sam’s coach before']],
    [{ more: [{ at: AT, reason: 'bullying', note: 'Again today.' }], others_looked: [{ at: AT, by: 'Kim', what: 'show', why: 'the police asked' }] }, ['Reported again ', 'Mean or bullying', 'Again today.', 'Looked at by the team', 'Kim, ', 'because “the police asked”']],
    [{ closed: AT, decided: 'Spoke with the family.', kept_until: '2028-01-26T12:00:00Z' }, ['Closed on ', 'Spoke with the family.', 'Kept until Jan 26, 2028.']],
  ])('what else it can say (%#)', (over, lines) => {
    openReport(over as Body)
    for (const line of lines) expect(text()).toContain(line)
  })

  it('somebody could get hurt: the emergency number stands at the top; with the steps, or closed, it does not stand there twice', () => {
    const line = 'If somebody is in danger now, call the local emergency number first.'
    openReport()
    expect(text().indexOf(line)).toBeGreaterThan(0)
    expect(text().indexOf(line)).toBeLessThan(text().indexOf('What was reported'))
    openReport({ law: 'yes' })
    expect(text()).not.toContain(line)
    openReport({ urgent: false, reason: 'bullying' })
    expect(text()).not.toContain(line)
  })

  it('a closed one cannot be decided a second time; who is not her coach has no training to end', () => {
    openReport({ closed: AT, decided: 'Done.', about: { name: 'Robin', is: 'other' } })
    expect(screen.queryByRole('button', { name: 'I have decided' })).toBeNull()
    expect(text()).not.toContain('Who can end the training')
  })

  it.each([['yes', 'Do this first'], ['maybe', 'Is somebody under 18 in it? Then do this:']])('sexual (%s): what must be done first stands before the words', (law, title) => {
    openReport({ reason: 'sexual', law })
    expect(screen.getByRole('heading', { name: title })).toBeInTheDocument()
    expect(screen.getAllByRole('listitem')).toHaveLength(WORDS.steps.length)
    expect(text().indexOf(title)).toBeLessThan(text().indexOf('See you alone at nine.'))
    expect(screen.getByRole('link', { name: 'report.cybertip.org' })).toHaveAttribute('rel', 'noopener noreferrer')
    expect(screen.getByRole('link', { name: '1-800-843-5678' })).toHaveAttribute('href', 'tel:+18008435678')
  })

  it('what somebody typed is shown as it is and never run', () => {
    const bad = '<img src=x onerror=alert(1)><script>alert(2)</script> {from}'
    openReport({ words: [bad], note: bad, from: { name: bad, under_18: 'yes' }, about: { name: bad, is: 'their_coach' }, others_looked: [{ at: AT, by: bad, why: bad }] })
    expect(document.querySelectorAll('#page img, #page script')).toHaveLength(0)
    expect(screen.getAllByText(bad)).toHaveLength(2)
  })

  it('it is not there any more: said, with the way back', () => {
    openReport({}, { read: { status: 'not_found' } })
    expect(text()).toContain('This one is not there any more.')
    press('Back to the list')
    expect(last()).toMatchObject({ action: 'open' })
  })
})

describe('what can be done', () => {
  it('the family: only behind the press, and that it is written down', () => {
    openReport({}, { family: { status: 'ok', parents: [{ name: 'Alex', email: 'alex@example.com', said_yes: true }, { name: null, email: 'kim@example.com', said_yes: false }] } })
    expect(text()).not.toContain('alex@example.com')
    press('How to reach the family')
    expect(last()).toMatchObject({ action: 'family', number: 482913 })
    expect(text()).toContain('Alex, alex@example.com')
    expect(text()).toContain('kim@example.com (has not confirmed this address yet)')
    expect(text()).toContain('This is written down.')
  })

  it('no address of the family: said, and that hers is not shown', () => {
    openReport({}, { family: { status: 'ok', parents: [] } })
    press('How to reach the family')
    expect(text()).toContain('We have no address of the family. Sam’s own is not shown here.')
  })

  it('keep it for the law: asks why first; the day stands there, and it can be written to again', () => {
    openReport({}, { law: { status: 'ok', kept_until: '2028-01-26T12:00:00Z' } })
    press('Keep it for the law')
    expect(asked.filter((one) => one.action === 'law')).toHaveLength(0)
    press('Write it down')
    expect(screen.getByRole('alert')).toHaveTextContent('Please write a few words')
    const field = screen.getByLabelText('Why, in a few words?')
    expect(field).toHaveAttribute('spellcheck', 'false')
    expect(field).toHaveAttribute('autocomplete', 'off')
    fireEvent.change(field, { target: { value: '  The police asked.  ' } })
    press('Write it down')
    expect(last()).toMatchObject({ action: 'law', number: 482913, words: 'The police asked.' })
    expect(text()).toContain('Kept until Jan 26, 2028.')
    expect(screen.getByRole('button', { name: 'Keep it for the law' })).toBeInTheDocument()
  })

  it('I have decided: closed, with the way back; "Not now" sends nothing', () => {
    openReport()
    press('I have decided')
    press('Not now')
    expect(last().action).toBe('read')
    press('I have decided')
    fireEvent.change(screen.getByLabelText('What was decided, in a few words?'), { target: { value: 'Spoke with the family.' } })
    press('Write it down')
    expect(last()).toMatchObject({ action: 'close', number: 482913, words: 'Spoke with the family.' })
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('Closed. Thank you.')
  })

  it('no signal while something is written: said, and the words are still there', () => {
    openReport({}, { close: 'down' })
    press('I have decided')
    const field = screen.getByLabelText('What was decided, in a few words?')
    fireEvent.change(field, { target: { value: 'Spoke with the family.' } })
    press('Write it down')
    expect(screen.getByRole('alert')).toHaveTextContent('It did not work. Please try again.')
    expect(field).toHaveValue('Spoke with the family.')
  })

  it('she has written more in the meantime: it is read again, that is said, and what was typed is still there', () => {
    openReport({}, { close: { status: 'news' } })
    press('I have decided')
    fireEvent.change(screen.getByLabelText('What was decided, in a few words?'), { target: { value: 'Spoke with the family.' } })
    serve({ more: [{ at: AT, reason: 'danger', note: 'It happened again.' }] }, { close: { status: 'news' } })
    press('Write it down')
    expect(asked.slice(-2).map((one) => one.action)).toEqual(['close', 'read'])
    expect(text()).toContain('Sam has written more. Please read it before you close this.')
    expect(text()).toContain('It happened again.')
    expect(document.activeElement).toBe(screen.getByRole('heading', { level: 1 }))
    expect(screen.getByLabelText('What was decided, in a few words?')).toHaveValue('Spoke with the family.')
    serve()
    press('Write it down')
    expect(last()).toMatchObject({ action: 'close', words: 'Spoke with the family.' })
    expect(text()).toContain('Closed. Thank you.')
  })

  it('she has written more, and it cannot be read just now: said, and nothing is closed', () => {
    openReport({}, { close: { status: 'news' } })
    press('I have decided')
    fireEvent.change(screen.getByLabelText('What was decided, in a few words?'), { target: { value: 'x' } })
    serve({}, { close: { status: 'news' }, read: 'down' })
    press('Write it down')
    expect(screen.getByRole('alert')).toHaveTextContent('It did not work.')
    expect(text()).not.toContain('Closed. Thank you.')
  })

  it('closed by somebody else in the meantime, and too many words', () => {
    openReport({}, { close: { status: 'ok', was_closed: true } })
    press('I have decided')
    fireEvent.change(screen.getByLabelText('What was decided, in a few words?'), { target: { value: 'x' } })
    press('Write it down')
    expect(text()).toContain('It was closed already.')
    openReport({}, { close: { status: 'words_needed' } })
    press('I have decided')
    fireEvent.change(screen.getByLabelText('What was decided, in a few words?'), { target: { value: 'x' } })
    press('Write it down')
    expect(screen.getByRole('alert')).toHaveTextContent('500 letters at most')
  })

  it('the link runs out while the page is open: said, with the way to a new one', () => {
    openReport({}, { family: { status: 'expired' } })
    press('How to reach the family')
    expect(text()).toContain('This link has run out.')
    expect(text()).not.toContain('See you alone at nine.')
    expect(screen.getByRole('button', { name: 'Send me a new link' })).toBeInTheDocument()
  })
})

describe('leaving', () => {
  it('nothing of the report stays in the page, and an answer that comes late is not drawn', () => {
    openReport()
    window.dispatchEvent(new Event('pagehide'))
    expect(text()).toBe(`${WORDS.title}${WORDS.closedPage}`)
    expect(within(document.body).queryByRole('button')).toBeNull()
  })
})

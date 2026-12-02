import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest'
import { render, screen, fireEvent, waitFor } from '@testing-library/react'
import { renderToString } from 'react-dom/server'
import WaitlistForm from '../components/WaitlistForm'
import ContactPage from '../app/contact/page'
import CoachesPage from '../app/coaches/page'
import { startedBeforeScript } from '../components/BotCheckField'
import { MIN_FILL_MS } from '../lib/bot-check'

// The form half of the invisible bot check (spec: website-bot-check.md): a person sees
// no new step, the phone can still autofill, and screen readers never meet the honeypot.

vi.mock('canvas-confetti', () => ({ default: vi.fn() }))

const forms: Array<{
  form: string
  mount: () => ReturnType<typeof render>
  submit: RegExp
  api: string
  values: Record<string, string>
}> = [
  {
    form: 'waitlist',
    mount: () => render(<WaitlistForm />),
    submit: /notify me when we launch/i,
    api: '/api/waitlist',
    values: { email: 'rider@example.com', name: 'Maria Lopez' },
  },
  {
    form: 'contact',
    mount: () => render(<ContactPage />),
    submit: /send message/i,
    api: '/api/contact',
    values: {
      name: 'Maria Lopez',
      email: 'rider@example.com',
      subject: 'Weekend lessons',
      message: 'Do you teach beginners on weekends?',
    },
  },
  {
    form: 'coaches',
    mount: () => render(<CoachesPage />),
    submit: /send my application/i,
    api: '/api/coach-application',
    values: {
      fullName: 'Maria Lopez',
      email: 'rider@example.com',
      phone: '5551234567',
      yearsExperience: '6',
      message: 'I have coached kids at my local park for years.',
    },
  },
]

// performance.now(), which the form reads when it appears and when it is sent.
let now = 0

beforeEach(() => {
  now = 50_000
  vi.spyOn(performance, 'now').mockImplementation(() => now)
  vi.stubGlobal('fetch', vi.fn(async () => ({ ok: true, json: async () => ({ success: true }) })))
})

afterEach(() => {
  vi.unstubAllGlobals()
  vi.restoreAllMocks()
})

const honeypotIn = (root: ParentNode) => {
  const trap = root.querySelector<HTMLInputElement>('input[name="comment"]')
  if (!trap) throw new Error('no honeypot')
  return trap
}

// Autofill drops every value in at once, without typing or focus.
const autofill = (values: Record<string, string>) => {
  for (const [id, value] of Object.entries(values)) {
    const el = document.getElementById(id)
    if (!el) throw new Error(`no field #${id}`)
    fireEvent.change(el, { target: { value } })
  }
}

const sent = async () => {
  await waitFor(() => expect(fetch).toHaveBeenCalledTimes(1))
  const [url, init] = vi.mocked(fetch).mock.calls[0]
  return { url, body: JSON.parse(String(init?.body)) }
}

describe.each(forms)('$form form', ({ mount, submit, api, values }) => {
  it('keeps the honeypot off screen, out of the tab order and silent for screen readers', () => {
    const { container } = mount()
    const trap = honeypotIn(container)
    const wrapper = trap.closest<HTMLElement>('[aria-hidden="true"]')

    expect(wrapper).not.toBeNull()
    expect(screen.queryAllByRole('textbox')).not.toContain(trap)
    expect(trap.tabIndex).toBe(-1)
    expect(trap).toHaveAttribute('autocomplete', 'off')
    // Off screen rather than display:none, so a bot still finds and fills it.
    expect(wrapper?.style.position).toBe('absolute')
    expect(wrapper?.style.left).toBe('-10000px')
    expect(wrapper?.style.display).toBe('')
  })

  it('posts an autofilled form with an empty honeypot and how long the form was up', async () => {
    mount()
    autofill(values)
    now += MIN_FILL_MS + 200
    fireEvent.click(screen.getByRole('button', { name: submit }))

    const { url, body } = await sent()
    expect(url).toBe(api)
    expect(body).toMatchObject({ ...values, comment: '', elapsedMs: MIN_FILL_MS + 200 })
  })

  it('sends whatever a bot put in the honeypot, so the server can drop the post', async () => {
    const { container } = mount()
    autofill(values)
    fireEvent.change(honeypotIn(container), { target: { value: 'Acme Inc' } })
    now += 30
    fireEvent.click(screen.getByRole('button', { name: submit }))

    const { body } = await sent()
    expect(body).toMatchObject({ comment: 'Acme Inc', elapsedMs: 30 })
  })
})

describe('a slow phone, where the person fills the form before the page script takes over', () => {
  it('starts the clock at page load, so a submit right after the script loads still counts', async () => {
    const container = document.createElement('div')
    container.innerHTML = renderToString(<WaitlistForm />)
    document.body.appendChild(container)
    // Autofilled while the page was still loading its script.
    const email = container.querySelector<HTMLInputElement>('#email')
    if (!email) throw new Error('no email field in the server render')
    email.value = 'rider@example.com'

    now = 6_000 // six seconds after the page started loading
    render(<WaitlistForm />, { container, hydrate: true })
    now += 50 // and the tap on submit lands right after
    fireEvent.click(screen.getByRole('button', { name: /notify me when we launch/i }))

    const { body } = await sent()
    expect(body).toMatchObject({ email: 'rider@example.com', comment: '', elapsedMs: 6_050 })
  })
})

describe('startedBeforeScript', () => {
  const build = () => {
    document.body.innerHTML = `
      <form>
        <div aria-hidden="true"><input name="comment" type="text" /></div>
        <input id="email" type="email" />
        <textarea id="message"></textarea>
        <select id="kind"><option value="general">General</option></select>
        <button type="submit">Send</button>
      </form>`
    const form = document.querySelector('form')
    if (!form) throw new Error('no form')
    return { form, trap: honeypotIn(form), field: (id: string) => form.querySelector<HTMLInputElement>(`#${id}`)! }
  }

  afterEach(() => {
    document.body.innerHTML = ''
  })

  it('is false for an untouched form, so the clock starts when the form appears', () => {
    const { form, trap } = build()
    expect(startedBeforeScript(form, trap)).toBe(false)
  })

  it('is true when a field already holds text or has focus', () => {
    const typed = build()
    typed.field('email').value = 'rider@example.com'
    expect(startedBeforeScript(typed.form, typed.trap)).toBe(true)

    const written = build()
    written.field('message').value = 'Hello'
    expect(startedBeforeScript(written.form, written.trap)).toBe(true)

    const focused = build()
    focused.field('email').focus()
    expect(startedBeforeScript(focused.form, focused.trap)).toBe(true)
  })

  it('ignores the honeypot and a preset choice', () => {
    const { form, trap, field } = build()
    trap.value = 'Acme Inc'
    ;(field('kind') as unknown as HTMLSelectElement).value = 'general'
    expect(startedBeforeScript(form, trap)).toBe(false)
  })
})

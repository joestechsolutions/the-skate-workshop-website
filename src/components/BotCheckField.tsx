'use client'

import { useEffect, useRef, type CSSProperties, type RefObject } from 'react'
import { ELAPSED_FIELD, HONEYPOT_FIELD } from '@/lib/bot-check'

// The form half of the invisible bot check (rules in src/lib/bot-check.ts).

// Off screen rather than display:none, because bots skip fields they can tell are hidden.
const OFF_SCREEN: CSSProperties = {
  position: 'absolute',
  left: '-10000px',
  top: 'auto',
  width: '1px',
  height: '1px',
  overflow: 'hidden',
}

/** True when the person was already in the form before its script took over: a field
 *  has focus or holds text. That happens on a slow phone, or when the browser restores
 *  a form, and then the clock must start at page load rather than now. */
export function startedBeforeScript(form: HTMLFormElement, honeypot: HTMLInputElement | null): boolean {
  if (form.contains(document.activeElement)) return true
  return Array.from(form.elements).some(
    (el) =>
      el !== honeypot &&
      (el instanceof HTMLTextAreaElement ||
        (el instanceof HTMLInputElement && !['hidden', 'submit', 'button', 'checkbox', 'radio'].includes(el.type))) &&
      el.value !== el.defaultValue,
  )
}

/** Wires a form to the bot check: render <BotCheckField inputRef={honeypot} /> inside the
 *  form, and post stamp(data) instead of data. */
export function useBotCheck() {
  const honeypot = useRef<HTMLInputElement>(null)
  // performance.now() when the form appeared; 0 is page load.
  const shownAt = useRef<number | null>(null)

  useEffect(() => {
    const form = honeypot.current?.form
    shownAt.current = form && startedBeforeScript(form, honeypot.current) ? 0 : performance.now()
  }, [])

  const stamp = <T extends object>(data: T) => ({
    ...data,
    [HONEYPOT_FIELD]: honeypot.current?.value ?? '',
    [ELAPSED_FIELD]: shownAt.current === null ? null : Math.round(performance.now() - shownAt.current),
  })

  return { honeypot, stamp }
}

/** The honeypot: off screen, out of the tab order, hidden from screen readers, and
 *  named so that autofill leaves it alone. */
export function BotCheckField({ inputRef }: { inputRef: RefObject<HTMLInputElement> }) {
  return (
    <div aria-hidden="true" style={OFF_SCREEN}>
      <label>
        Leave this field empty
        <input ref={inputRef} type="text" name={HONEYPOT_FIELD} tabIndex={-1} autoComplete="off" defaultValue="" />
      </label>
    </div>
  )
}

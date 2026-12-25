'use client'

import { useSyncExternalStore } from 'react'

const never = () => () => {}
const touched = () => navigator.maxTouchPoints > 1

/**
 * The button that opens the app, or, where there is no address to open it with, where to go instead. `ifTouched`: the
 * address for a browser that says it is a Mac, used only when it has a touch screen (an iPad; no Mac has one).
 */
export default function OpenInApp({ href, ifTouched }: { href: string | null; ifTouched: string | null }) {
  const isTouched = useSyncExternalStore(never, touched, () => false)
  const open = href ?? (isTouched ? ifTouched : null)
  if (!open) return <p className="text-body text-white mt-10">Open this link on your phone.</p>
  return (
    <div className="mt-10">
      <a
        href={open}
        className="inline-flex min-h-[56px] w-full items-center justify-center rounded-full bg-brand-primary px-8 text-lg font-bold text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:w-auto"
      >
        Open in the app
      </a>
      <p className="text-body-sm text-white/60 mt-4 max-w-md mx-auto">
        Nothing happens? Get the app first, on your phone. If you have it, open this page in Safari or Chrome.
      </p>
    </div>
  )
}

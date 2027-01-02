import type { ReactNode } from 'react'
import Link from 'next/link'

// One legal text, shared word for word with the app (src/legal/master.json).
// A part is [kind, text]: kind is h2, h3, p or li; text may hold **bold** and [label](href).
export type LegalPart = [string, string]

const linkClass = 'text-white underline decoration-brand-primary underline-offset-2 hover:decoration-brand-red-light'

// Bold must stand alone: "j***@g***.com" in the text is not bold.
function inline(text: string): ReactNode[] {
  const out: ReactNode[] = []
  const re = /(?<![*\w])\*\*(?![*\s])(.+?)(?<![*\s])\*\*(?![*\w])|\[([^\]]+)\]\(([^)]+)\)/g
  let last = 0
  let m: RegExpExecArray | null
  while ((m = re.exec(text))) {
    if (m.index > last) out.push(text.slice(last, m.index))
    if (m[1] !== undefined) {
      out.push(<strong key={m.index} className="text-white">{m[1]}</strong>)
    } else if (m[3].startsWith('/')) {
      out.push(<Link key={m.index} href={m[3]} className={linkClass}>{m[2]}</Link>)
    } else {
      out.push(<a key={m.index} href={m[3]} className={linkClass}>{m[2]}</a>)
    }
    last = m.index + m[0].length
  }
  if (last < text.length) out.push(text.slice(last))
  return out
}

function renderBody(parts: LegalPart[], card: boolean): ReactNode[] {
  const out: ReactNode[] = []
  let i = 0
  while (i < parts.length) {
    const [kind, text] = parts[i]
    const first = out.length === 0
    if (kind === 'li') {
      const items: string[] = []
      while (i < parts.length && parts[i][0] === 'li') items.push(parts[i++][1])
      out.push(
        <ul key={i} className={`list-disc list-inside space-y-2 text-ink-muted ml-4${first ? '' : ' mt-4'}`}>
          {items.map((t, n) => <li key={n}>{inline(t)}</li>)}
        </ul>,
      )
      continue
    }
    if (kind === 'h3') {
      out.push(<h3 key={i} className="text-2xl font-bold text-white mb-3 mt-6">{inline(text)}</h3>)
    } else if (card) {
      out.push(<p key={i} className={first ? 'text-white mb-2' : 'text-ink-muted'}>{inline(text)}</p>)
    } else {
      const prev = out.length ? parts[i - 1][0] : ''
      const gap = first || prev === 'h3' ? '' : ' mt-4'
      out.push(<p key={i} className={`text-ink-muted leading-relaxed${gap}`}>{inline(text)}</p>)
    }
    i++
  }
  return out
}

export default function LegalText({ parts }: { parts: LegalPart[] }) {
  const groups: { h2: string; body: LegalPart[] }[] = []
  for (const part of parts) {
    if (part[0] === 'h2') groups.push({ h2: part[1], body: [] })
    else groups[groups.length - 1].body.push(part)
  }
  return (
    <div className="space-y-8">
      {groups.map((g) => {
        const card = g.h2.startsWith('Contact')
        const body = renderBody(g.body, card)
        return (
          <div key={g.h2}>
            <h2 className="text-3xl font-bold text-white mb-4">{g.h2}</h2>
            {card ? <div className="bg-surface border border-line rounded-xl p-6">{body}</div> : body}
          </div>
        )
      })}
    </div>
  )
}

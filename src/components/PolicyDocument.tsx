import fs from 'node:fs'
import path from 'node:path'
import type { ReactNode } from 'react'
import Link from 'next/link'
import ReactMarkdown from 'react-markdown'
import AccountPage from '@/components/AccountPage'

type PolicyDocumentProps = {
  /** Path under docs/, for example "Terms-of-Service.md" or "guidance/Hands-free-driving.md". */
  fileName: string
  /** Show the "On this page" list of sections (legal documents). */
  contents?: boolean
}

const slug = (text: string) => text.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')
const textOf = (children: ReactNode): string => Array.isArray(children) ? children.map(textOf).join('') : typeof children === 'string' || typeof children === 'number' ? String(children) : children && typeof children === 'object' && 'props' in children ? textOf((children as { props: { children?: ReactNode } }).props.children) : ''
const firstLine = (text: string) => text.split(/\r?\n/)[0]

/** Maps links between docs to their app routes; leaves web links unchanged. */
function route(href: string | undefined) {
  if (!href) return '#'
  if (/^(https?:|mailto:|#)/.test(href)) return href
  const name = href.split('/').pop()?.split('#')[0] || ''
  if (name === 'Terms-of-Service.md') return '/terms-of-service'
  if (name === 'Privacy-Policy.md') return '/privacy-policy'
  if (name.endsWith('.md') && (href.includes('guidance') || fs.existsSync(path.join(process.cwd(), 'docs', 'guidance', name)))) return `/help/${slug(name.replace(/\.md$/, ''))}`
  return '#'
}

const components = {
  h1: ({ children }: { children?: ReactNode }) => <h1 className="policy-title">{children}</h1>,
  h2: ({ children }: { children?: ReactNode }) => <h2 id={slug(textOf(children))} className="policy-h2">{children}</h2>,
  h3: ({ children }: { children?: ReactNode }) => <h3 className="policy-h3">{children}</h3>,
  p: ({ children }: { children?: ReactNode }) => <p className="policy-p">{children}</p>,
  ul: ({ children }: { children?: ReactNode }) => <ul className="policy-ul">{children}</ul>,
  li: ({ children }: { children?: ReactNode }) => <li>{children}</li>,
  blockquote: ({ children }: { children?: ReactNode }) => <blockquote className="policy-callout">{children}</blockquote>,
  a: ({ href, children }: { href?: string; children?: ReactNode }) => { const to = route(href); return /^https?:/.test(to) ? <a href={to} target="_blank" rel="noopener noreferrer">{children}<span className="sr-only"> (opens a new tab)</span></a> : <Link href={to}>{children}</Link> },
}

export default function PolicyDocument({ fileName, contents = false }: PolicyDocumentProps) {
  const raw = fs.readFileSync(path.join(process.cwd(), 'docs', fileName), 'utf8')
  const title = /^# (.+)$/m.exec(raw)?.[1]?.trim() || 'Seatbelt'
  const content = raw.replace(/^# .+\r?\n/m, '')
  const parts = content.split(/^## /m)
  // Legal documents get an "On this page" list of every section, placed after the title.
  const sections = contents ? parts.slice(1).map(part => firstLine(part).replace(/[*_`]/g, '').trim()) : []
  return (
    <AccountPage title={title} back="/help">
    <div className="policy-document">
      <ReactMarkdown components={components}>{sections.length ? parts[0] : content}</ReactMarkdown>
      {sections.length > 0 && <>
        <details className="settings-disclosure settings-list policy-contents">
          <summary className="settings-link"><span className="settings-row-text"><strong>On this page</strong><small>{sections.length} sections</small></span><span className="settings-row-end"><span className="settings-mark" aria-hidden="true">▾</span></span></summary>
          <ol className="settings-disclosure-body">{sections.map(section => <li key={section}><a href={`#${slug(section)}`}>{section}</a></li>)}</ol>
        </details>
        <ReactMarkdown components={components}>{'## ' + parts.slice(1).join('## ')}</ReactMarkdown>
      </>}
    </div>
    </AccountPage>
  )
}

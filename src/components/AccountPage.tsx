'use client'

import Link from 'next/link'
import { useEffect, type ReactNode } from 'react'
import {useBackNavigation, usePageHeader} from '@/components/AppChrome'

/** The page shell: on phones the back arrow and title sit under the banner; on wide screens the banner shows them. */
export default function AccountPage({ title, children, back = '/profile/settings', showBack = true, action, wide = false }: { title: string; children: ReactNode; back?: string; showBack?: boolean; action?: ReactNode; wide?: boolean }) {
  const goBack=useBackNavigation(back)
  const setHeader=usePageHeader()
  useEffect(()=>{setHeader({title,showBack});return()=>setHeader(null)},[setHeader,title,showBack])
  return <main className={`account-page${wide ? ' wide' : ''}`}><header className="account-heading">{showBack && <button type="button" className="back-button" aria-label="Go back" onClick={goBack}>←</button>}<h1>{title}</h1>{action && <div className="account-heading-action">{action}</div>}</header>{children}</main>
}

type RowText = { title: string; description?: string; value?: string; badge?: string }
function RowLabel({ title, description, badge }: RowText) {
  return <span className="settings-row-text"><strong>{title}{badge && <span className="settings-badge">{badge}</span>}</strong>{description && <small>{description}</small>}</span>
}
function RowEnd({ value, mark }: { value?: string; mark: string }) {
  return <span className="settings-row-end">{value && <span className="settings-value">{value}</span>}{mark && <span className="settings-mark" aria-hidden="true">{mark}</span>}</span>
}

/** One whole-row link: the full width and height of the row opens it. */
export function SettingsLink({ href, title, description, value, badge, external = false, danger = false, current = false }: RowText & { href: string; external?: boolean; danger?: boolean; current?: boolean }) {
  const className = `settings-link${danger ? ' danger' : ''}${current ? ' selected' : ''}`
  const content = <><RowLabel title={title} description={description} badge={badge} /><RowEnd value={value} mark={external ? '↗' : '›'} /></>
  if (external) return <a href={href} className={className} target="_blank" rel="noopener noreferrer">{content}<span className="sr-only"> (opens a new tab)</span></a>
  return <Link href={href} className={className} aria-current={current ? 'page' : undefined}>{content}</Link>
}

/** One whole-row action button, for actions that call an API or open a hosted provider page. */
export function SettingsAction({ title, description, value, badge, onClick, disabled = false, external = false, danger = false }: RowText & { onClick: () => void; disabled?: boolean; external?: boolean; danger?: boolean }) {
  return <button type="button" className={`settings-link${danger ? ' danger' : ''}`} disabled={disabled} onClick={onClick}><RowLabel title={title} description={description} badge={badge} /><RowEnd value={value} mark={external ? '↗' : danger ? '' : '›'} /></button>
}

/** A read-only row: a label and its current value. */
export function SettingsInfo({ title, description, value, badge }: RowText) {
  return <div className="settings-link info"><RowLabel title={title} description={description} badge={badge} /><RowEnd value={value} mark="" /></div>
}

/** A whole-row switch: tapping anywhere in the row toggles it. */
export function SettingsToggle({ id, title, description, checked, disabled = false, onChange }: { id: string; title: string; description?: string; checked: boolean; disabled?: boolean; onChange: (checked: boolean) => void }) {
  return <label className={`settings-link toggle${disabled ? ' disabled' : ''}`} htmlFor={id}><RowLabel title={title} description={description} /><input id={id} type="checkbox" role="switch" className="settings-switch" checked={checked} disabled={disabled} onChange={event => onChange(event.target.checked)} /></label>
}

/** A grouped list of rows under a short heading. */
export function SettingsGroup({ title, children, className = '' }: { title?: string; children: ReactNode; className?: string }) {
  return <section className={`settings-group ${className}`.trim()}>{title && <h2 className="settings-group-title">{title}</h2>}<div className="settings-list">{children}</div></section>
}

/** A row that opens in place to show more text. */
export function SettingsDisclosure({ title, description, value, children }: RowText & { children: ReactNode }) {
  return <details className="settings-disclosure"><summary className="settings-link"><RowLabel title={title} description={description} /><RowEnd value={value} mark="▾" /></summary><div className="settings-disclosure-body">{children}</div></details>
}

/** A two-to-four part switch where each part is the whole button. */
export function SegmentedControl<T extends string>({ label, name, options, value, onChange, disabled = false }: { label: string; name: string; options: { value: T; label: string; disabled?: boolean; dot?: string }[]; value: T; onChange: (value: T) => void; disabled?: boolean }) {
  return <fieldset className="segmented" disabled={disabled}><legend className="settings-group-title">{label}</legend><div className="segmented-options">{options.map(option => <label key={option.value} className={`segmented-option${value === option.value ? ' selected' : ''}${option.disabled ? ' disabled' : ''}`}><input type="radio" name={name} value={option.value} checked={value === option.value} disabled={option.disabled} onChange={() => onChange(option.value)} />{option.dot && <span className="segmented-dot" style={{ background: option.dot }} aria-hidden="true" />}{option.label}</label>)}</div></fieldset>
}

export function Feedback({ error, success }: { error?: string; success?: string }) {
  return <>{error && <div className="form-error-summary" role="alert" tabIndex={-1}>{error}</div>}{success && <p className="success-message" role="status">{success}</p>}</>
}

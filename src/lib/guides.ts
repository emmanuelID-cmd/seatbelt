import fs from 'node:fs'
import path from 'node:path'

/** Guides are the Markdown files in docs/guidance; the route is the file name in lowercase. */
export type Guide = { slug: string; file: string; title: string }
export function listGuides(): Guide[] {
  const dir = path.join(process.cwd(), 'docs', 'guidance')
  return fs.readdirSync(dir).filter(name => name.endsWith('.md')).map(file => {
    const text = fs.readFileSync(path.join(dir, file), 'utf8')
    const title = /^# (.+)$/m.exec(text)?.[1]?.trim() || file.replace(/\.md$/, '').replace(/-/g, ' ')
    return { slug: file.replace(/\.md$/, '').toLowerCase().replace(/[^a-z0-9]+/g, '-'), file, title }
  }).sort((a, b) => a.title.localeCompare(b.title))
}

import { readdirSync, readFileSync, statSync } from 'node:fs'
import { join } from 'node:path'

const dist = 'docs/.vitepress/dist'
const base = process.env.BASE_PATH || '/'
const root = new URL(base, 'https://docs.invalid')
const errors = []
const html = new Map()
const files = readdirSync(dist, { recursive: true })
for (const file of files.filter(name => name.endsWith('.html'))) {
  html.set(file, readFileSync(join(dist, file), 'utf8'))
}

let checked = 0
for (const [file, source] of html) {
  const page = new URL(file, root)
  // VitePress emits double-quoted attributes in its pre-rendered HTML.
  for (const [, ref] of source.matchAll(/<(?:a|link|script|img)\b[^>]*?\s(?:src|href)="([^"]+)"/g)) {
    const url = new URL(ref, page)
    if (url.origin !== root.origin) continue
    checked++
    if (!url.pathname.startsWith(base)) {
      errors.push(file + ' escapes base path: ' + ref)
      continue
    }
    const pathname = decodeURIComponent(url.pathname.slice(base.length))
    const target = pathname + (url.pathname.endsWith('/') ? 'index.html' : '')
    if (!statSync(join(dist, target), { throwIfNoEntry: false })?.isFile()) {
      errors.push(file + ' missing target: ' + ref)
    } else if (url.hash && html.has(target)) {
      const id = decodeURIComponent(url.hash.slice(1))
      if (!html.get(target).includes('id="' + id + '"')) errors.push(file + ' missing anchor: ' + ref)
    }
  }
}

if (!html.has('index.html') || !checked) throw new Error('Empty documentation build')
if (errors.length) throw new Error([...new Set(errors)].join('\n'))
console.log('Verified ' + checked + ' local references in ' + html.size + ' HTML files under ' + base)

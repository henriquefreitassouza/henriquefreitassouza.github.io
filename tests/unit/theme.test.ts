// Every theme folder must define the tokens the components and base styles rely on (see app/themes/README.md).
import { existsSync, readdirSync, readFileSync } from 'node:fs'
import { join } from 'node:path'
import { describe, expect, it } from 'vitest'
import { readSiteConfig } from '../../modules/content-pipeline/pipeline'

const themesDir = join(import.meta.dirname, '../../app/themes')
const required = [
  '--font-body', '--font-mono', '--font-size-base', '--line-height', '--measure', '--target-size', '--focus-ring',
  '--color-background', '--color-surface', '--color-text', '--color-text-muted', '--color-link', '--color-link-visited',
  '--color-accent', '--color-border', '--color-focus', '--color-highlight', '--color-on-highlight',
  '--space-1', '--space-2', '--space-3', '--space-4', '--motion-duration',
]
const themes = readdirSync(themesDir, { withFileTypes: true }).filter(entry => entry.isDirectory()).map(entry => entry.name)

describe('themes', () => {
  it('has the theme chosen in content/config.yml', () => {
    const { site } = readSiteConfig(join(import.meta.dirname, '../../content/config.yml'))
    expect(existsSync(join(themesDir, site.theme, 'index.css'))).toBe(true)
  })

  it.each(themes)('%s defines every required token', (name) => {
    const tokens = readFileSync(join(themesDir, name, 'tokens.css'), 'utf8')
    const missing = required.filter(token => !new RegExp(`${token}\\s*:`).test(tokens))
    expect(missing).toEqual([])
  })
})

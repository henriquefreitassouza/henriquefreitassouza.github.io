// Keyboard focus must stay readable even when the pointer also hovers the control (WCAG 1.4.3, 2.4.7).
import { expect, test, type Page } from '@playwright/test'

const luminance = ([r, g, b]: number[]) => {
  const [lr, lg, lb] = [r, g, b].map(v => (v /= 255) <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4) as [number, number, number]
  return 0.2126 * lr + 0.7152 * lg + 0.0722 * lb
}
const ratio = (a: number[], b: number[]) => {
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x) as [number, number]
  return (hi + 0.05) / (lo + 0.05)
}

// Text colour and the first non-transparent background behind it, as numbers.
async function colours(page: Page, selector: string) {
  return page.locator(selector).first().evaluate((element) => {
    const parse = (value: string) => (value.match(/[\d.]+/g) ?? []).map(Number)
    const text = parse(getComputedStyle(element).color)
    let node: Element | null = element
    while (node) {
      const background = parse(getComputedStyle(node).backgroundColor)
      if (background.length < 4 || background[3]! > 0) return { text, background: background.slice(0, 3) }
      node = node.parentElement
    }
    return { text, background: [255, 255, 255] }
  })
}

for (const colorScheme of ['light', 'dark'] as const) {
  for (const selector of ['.site-brand', '.nav-link', '.lang-switcher a']) {
    test(`${selector} stays readable when focused and hovered in ${colorScheme} mode`, async ({ page }) => {
      await page.emulateMedia({ colorScheme })
      await page.goto('/')
      const link = page.locator(selector).first()
      await link.hover()
      // Tab until the link has keyboard focus (focus-visible only applies after a key press).
      for (let i = 0; i < 12; i++) {
        await page.keyboard.press('Tab')
        if (await link.evaluate(element => element === document.activeElement)) break
      }
      await expect(link).toBeFocused()
      const { text, background } = await colours(page, selector)
      expect(ratio(text.slice(0, 3), background)).toBeGreaterThanOrEqual(7)
    })
  }
}

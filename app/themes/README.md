# Themes

A theme is the whole look of the site: colours, fonts, sizes, layout and motion. The content (`content/`), the Vue components (`app/components/`, `app/pages/`) and the build do not change when a theme changes.

## Switching themes

1. Set `site.theme` in `content/config.yml` to the folder name (for example `theme: default`).
2. Rebuild. The build stops with a clear message if the folder has no `index.css`.

The active theme is also written to `<html data-theme="…">`, so a theme's CSS can scope itself if two themes ever share a page.

## Folder layout

```text
app/themes/<name>/
  index.css        imports the files below, in this order
  fonts.css        @font-face rules (files in fonts/)
  tokens.css       every colour, font, size, space and motion value (custom properties)
  elements.css     how plain HTML elements look (headings, links, tables, buttons, code…)
  components.css   how each component looks (the class names listed below)
  fonts/           self-hosted font files and their licence
```

`app/assets/css/base.css` is shared by all themes. It holds only structure and accessibility rules: box sizing, the visually-hidden helper, print rules, scrolling boxes, and the code-highlight dark mode switch.

## Rules for any theme

- Keyboard focus wins over every other state: a focused control must stay readable whether it is also hovered, visited or the current page. The default theme ends `components.css` with one rule that guarantees it.
Accessibility wins over the look (see [docs/principles/accessibility.md](../../docs/principles/accessibility.md)):
- Body text at least 7:1 contrast, UI boundaries at least 3:1, in light and dark. Write each ratio next to its token.
- Support `prefers-color-scheme`, `forced-colors` and `prefers-reduced-motion`. Motion only inside `prefers-reduced-motion: no-preference`.
- Sizes in `rem`. Targets at least 44 px (`--target-size`). A visible focus style on every control.
- The skip link stays the first focusable element, hidden until focused, and appears clearly when focused.
- No web font beyond one family in two or three files, with `font-display: swap` and Latin Extended.
- Never use colour alone to carry meaning.

## Tokens a theme must define

Fonts and type: `--font-body`, `--font-mono`, `--font-size-base`, `--font-size-small`, `--font-size-h1`, `--font-size-h2`, `--font-size-h3`, `--line-height`, `--line-height-heading`.
Colour: `--color-background`, `--color-surface`, `--color-text`, `--color-text-muted`, `--color-link`, `--color-link-visited`, `--color-accent`, `--color-on-accent`, `--color-border`, `--color-focus`, `--color-highlight`, `--color-on-highlight`, `--color-highlight-border`, `--color-footer-background`, `--color-footer-text`, `--color-footer-link`, `--color-footer-rule`.
Space and shape: `--space-1` to `--space-5`, `--measure` (text column; if it changes, update `COLUMN` in `ResponsivePicture.vue`), `--page-width`, `--target-size`, `--border-width`, `--focus-ring`, `--radius`.
Motion: `--motion-duration`, `--motion-easing`.

Components may also read `--color-background`, `--color-text` and `currentColor` directly (the chart does), so those must exist in every theme.

## Class names components provide (the markup contract)

A theme styles these. Components must keep them; to restyle, change the theme, not the component. The only styles left in components are values that depend on content, such as an embed's aspect ratio.

Order note: on a post, the table of contents comes first in the HTML (a jump list for keyboard and screen-reader users) and is placed beside the text on wide screens with CSS. Keep the reading order sensible if you move it.

| Component | Classes |
|---|---|
| `app.vue`, `error.vue` | `skip-link` |
| `SiteHeader` | `site-header`, `site-header__bar`, `site-brand`, `site-nav`, `nav-link`, `menu-toggle` (`aria-expanded`; the menu is `.site-nav[data-open]` below 48rem) |
| `LanguageSwitcher` | `lang-switcher` (the current language is `[aria-current]` with a `strong` inside) |
| Icons (Lucide, inline SVG) | `icon` |
| `SiteBreadcrumbs` | `breadcrumbs` |
| Home page | `hero` |
| `PostList` | `post-list`, `post-card` (the title link is stretched over the card) |
| Post page | `post-header`, `chip-list`, `chip`, `post-layout`, `post-layout__aside`, `post-layout__body`, `summary-box`, `meta` |
| `TableOfContents` | `toc` |
| `BlogPagination` | `pagination` |
| `SiteFooter` | `site-footer`, `page-width`, `footer-columns`, `footer-legal` |
| `Chart` | `chart`, `chart-marker-hollow` (give it a `forced-colors` rule: its fill must be `Canvas` there) |
| Content components | `callout`, `callout-label`, `code-block-header`, `media-placeholder`, `table-scroll`, `link-list` |

## Adding a theme

1. Copy `default/` to a new folder and change `tokens.css` first (a change of colours and fonts alone already gives a new look).
2. Change `elements.css` and `components.css` for layout or motion. Keep the class names above.
3. Set `site.theme`, run `pnpm check`, and test with a keyboard and a screen reader.

If a theme ever needs different HTML (not only different CSS), make it a Nuxt layer that overrides components. This is not needed yet.

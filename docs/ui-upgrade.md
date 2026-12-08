# UI upgrade: precision workbench

This document describes the current panel design, how themes work, and how to check a change visually. It replaces the earlier "true-black flat" notes.

## Direction

The panel is a small workbench for a repetitive task, so it favours legibility and a calm surface over decoration.

- Light theme is warm off-white paper. Dark theme is deep graphite, not pure black.
- One teal accent marks primary actions, progress and selection. Warm amber (the `warn` hue) marks caution only: a batch that stopped at its limit, unsaved configuration, the stop-reason notice.
- Surfaces are layered. The panel is a raised sheet on the page, cards sit one level above it, and soft shadows carry the depth. Shadows are allowed again (the old design banned them).
- Numbers are large and tabular where they matter (batch counter, statistics, salary). Eyebrow labels in tracked capitals are gone; labels are sentence case.
- The RunBay (run button, batch counter, progress track, metrics, stream) is the one bold element. Everything else stays quiet.
- Fonts are local system fonts. Nothing is fetched from a font service, and icons are bundled or inline SVG.

## Tokens

All colours are literal per theme in `src/assets/main.css`. They are not `var()` references to each other, because a custom property that references another resolves where it is declared and would freeze the dark value into the light shell. Every `-soft` token is an opaque, pre-composited colour. Text and backgrounds behind text must never use alpha, because the e2e contrast audit reads only the rgb channels and asserts they are opaque. Translucency is fine in shadows and borders.

Use the `-on` token for text that sits on a `-soft` background.

| Token                                                      | Role                                            | Light                | Dark                 |
| ---------------------------------------------------------- | ----------------------------------------------- | -------------------- | -------------------- |
| `--cr-bg`                                                  | Panel sheet and page-level backdrop             | `#f5f4f0`            | `#101214`            |
| `--cr-bg2`                                                 | Recessed backdrop                               | `#ecebe6`            | `#0b0c0e`            |
| `--cr-surf`                                                | Cards, RunBay, inputs                           | `#ffffff`            | `#16181b`            |
| `--cr-surf2`                                               | Quiet fills, table headers, hover rows          | `#faf9f6`            | `#1c1f23`            |
| `--cr-surf3`                                               | Chips, segmented tracks, pressed fills          | `#f1efe9`            | `#252930`            |
| `--cr-line`                                                | Hairlines                                       | `#e4e1da`            | `#2d3238`            |
| `--cr-line2`                                               | Stronger borders, empty bars                    | `#cfcbc2`            | `#3d434b`            |
| `--cr-fg`                                                  | Primary text                                    | `#1b1d1f`            | `#eceef0`            |
| `--cr-fg2`                                                 | Secondary text                                  | `#44484d`            | `#b6bdc5`            |
| `--cr-fg3`                                                 | Tertiary text, hints                            | `#5c6167`            | `#9ba3ad`            |
| `--cr-acc`, `--cr-acc2`                                    | Accent fill, and its hover step                 | `#0f766e`, `#0d655e` | `#2dd4bf`, `#5eead4` |
| `--cr-acc-ink`                                             | Text on a solid accent, warn or error fill      | `#ffffff`            | `#04201c`            |
| `--cr-acc-soft`, `--cr-acc-on`                             | Accent tint, and text on it                     | `#e7f1f1`, `#0b625b` | `#193232`, `#2dd4bf` |
| `--cr-ok`, `--cr-err`, `--cr-info`, `--cr-warn`, `--cr-ai` | Status hues (borders, dots, fills)              | one per hue          | one per hue          |
| `--cr-*-soft`, `--cr-*-on`                                 | Opaque tint and text colour for each status hue | per hue              | per hue              |
| `--cr-*-soft2`                                             | Opaque hover tint for soft and subtle buttons   | per hue              | per hue              |
| `--cr-ok-hover` and the other `--cr-*-hover` tokens        | Opaque hover fill (solid) and hover text (link) | per hue              | per hue              |
| `--cr-mute-on`                                             | Text on the neutral chip                        | `#44484d`            | `#b6bdc5`            |
| `--cr-shadow-1`, `--cr-shadow-2`                           | Card elevation, sheet and overlay elevation     | soft drop            | ring plus deep drop  |
| `--cr-r-sm`, `--cr-r-md`, `--cr-r-lg`                      | Radius 6, 10, 16 px                             | same                 | same                 |
| `--cr-t-xs` to `--cr-t-xl`                                 | Type scale 11, 12, 13, 15, 22 px                | same                 | same                 |
| `--cr-ui`, `--cr-zh`, `--cr-num`                           | Font stacks; `--cr-num` with `tabular-nums`     | same                 | same                 |

`--ui-*` (Nuxt UI) variables are bridged to these tokens, so semantic Nuxt UI classes such as `bg-default`, `border-default` and `text-highlighted` follow the theme. Alerts and badges in the `subtle` variant are overridden in `wxt.config.ts` to use the opaque soft/on pairs instead of Nuxt UI's translucent tints.

Token values that the e2e and unit checks read (`:root, #app-root, [data-cr-theme]` selectors, `--ui-bg`, `--ui-text`, `--ui-primary`) must keep their current form. `bun scripts/verify-state-foundations.mjs` checks every text-on-surface pair for at least 4.5:1.

Button hover and active states are opaque. `wxt.config.ts` overrides the Nuxt UI button compound variants so that no state uses a translucent `/75` or `/15` fill; text on every state is checked at 4.5:1 in both themes by `bun scripts/verify-state-foundations.mjs`. Solid primary hovers to `--cr-acc2`.

The options page (`src/entrypoints/options/style.css`) carries its own small token set with the same values. The BOSS page itself is always light, so `src/entrypoints/boss/inject.css` does not follow the theme: it keeps BOSS's own colours and only applies the teal accent (`#0f766e`) to the filter hover and active text and to `#loader`.

## Theme modes

- Modes are `system`, `light` and `dark`. The default is `system`, resolved with `prefers-color-scheme`.
- The header button cycles system, light, dark. Its `aria-label` contains the visible label and names the next mode, for example `主题：浅色，切换到深色主题`.
- The choice is stored as `theme` in the `appearance-conf` object (sync storage). Existing installs that already stored `dark` or `light` keep that value as a manual mode. Installs without a stored value follow the system.
- The panel sets `data-cr-theme` on `.cr-shell`. Overlays are portalled into the shell, so they inherit it.
- The options page defaults to the system scheme using `light-dark()`. `main.ts` reads `appearance-conf` from `browser.storage.sync` and sets `data-cr-theme` on `<html>` only when the stored value is `light` or `dark`. A missing or unparsable value falls back to the system scheme, and `storage.onChanged` keeps the page in sync.

## Component rules

- One focus ring for everything: `outline: 2px solid var(--cr-acc); outline-offset: 2px` on `:focus-visible`. Tabs, section headers and log rows use an inset offset so a clipping container does not hide the ring.
- Transitions run only on `transform`, `opacity` and colours. There is no `transition: all`, and the `prefers-reduced-motion` block shortens every transition and animation in the panel.
- Job cards have no transform or margin at rest. They lift only on `:hover` and `:focus-within`. The status strip keeps `background: var(--state-soft)`. `.card-grid` keeps `scrollbar-gutter: stable`.
- Panel CSS lives in `src/assets/main.css` and `src/assets/components.css`. SFC `<style>` blocks are not loaded into the shadow root.
- Cautions use `--cr-warn*`; errors use `--cr-err*`; everything else that is coloured is teal.
- Nuxt UI overlays (modal, slideover), buttons, tabs, alerts and badges are tuned through the `ui()` options in `wxt.config.ts`: `--cr-r-*` radii, `--cr-shadow-2` on overlays and an accent-tinted rule under overlay headers.

## Checking a change

```sh
bun run check && bun run lint && bun run test
BOSS_UI_CAPTURE=/path/to/dir bun run test:e2e
```

`BOSS_UI_CAPTURE` is optional. When set, the e2e run writes screenshots and a `measurements.json` (theme, h1, shell width, overflow, active tab) into that directory:

- `{light,dark}-{1440,768,390}-{tab}.png` for the five tabs.
- `{light,dark}-{1440,768,390}-overlay-{models,prompt,chat,version}.png` for the model manager, prompt editor, chat drawer and version modal.
- `{light,dark}-{1440,768,390}-options.png` for the options page under each system scheme, and `forced-{light,dark}-options.png` for a stored theme that differs from the system scheme.

Open the files and look at both themes at all three widths. Without the variable the overlays and options captures do not run, so normal CI behaviour is unchanged. The e2e run also asserts no page overflow at 1024, 800, 512, 320 and 256 px, no duplicate ids, labelled fields, and that job-card colours are opaque and meet 4.5:1 in system and manual modes.

Limits: the moved filter bar and `#loader` sit on Boss-owned markup that the offline fixture does not contain, so they are not screenshot-verified.

## Bundle size

`content.js` inlines the panel CSS and must stay under 2,000,000 bytes.

| Point                                           | `content.js` bytes |
| ----------------------------------------------- | ------------------ |
| Baseline before the redesign                    | 1,908,803          |
| After step 1 (tokens, theme mode)               | 1,909,068          |
| After step 2 (panel restyle)                    | 1,907,758          |
| After step 3 (overlays, options page, page CSS) | 1,911,308          |

`content.css` (the page-level `inject.css`) is 3,397 bytes after step 3.

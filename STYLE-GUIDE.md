# Medha AI style guide

Source: Figma frame `161:14964` (1440px). Tokens and classes live in `src/styles/global.css`; see them rendered at `/style-guide` (noindex). Utilities override component classes.

## Fonts
Self-hosted by the Astro Fonts API (`astro.config.mjs`). Geist and Roboto Serif are the developer's files in `src/assets/fonts`.

| Token | Font | Use |
| --- | --- | --- |
| `font-body` | Geist 300-700 | Text, buttons, small headings |
| `font-heading` | Roboto Serif 28pt cut, 300-600 | H1-H3 |
| `font-logo` | El Messiri 400 | Wordmark only |

## Type
| Class | Size / line | Tracking |
| --- | --- | --- |
| `heading-h1` | 64/73 (min 40) | -1px |
| `heading-h2` | 52/60 (min 34) | -2px |
| `heading-h3` | 48/52 (min 32) | -2px |
| `heading-h4` / `h5` / `h6` | 24/30, 20/24, 16/24 Geist 500 | - |
| `text-body` / `text-medium` / `text-small` | 16/24, 15/24, 14/20 | - |
| `eyebrow` | 14/16, accent | 1px |
| `label-caps` | 15/24, uppercase, muted | 1px |

H4 is our own step (not seen in the design yet).

## Colours
`background` #fff, `surface` #f5f5f5, `surface-soft` #fcfcfc, `foreground` #101010, `muted` #606060, `muted-light` #767676, `placeholder` #8c8c8c, `faint` #c2c2c2, `border` #ededed, `accent` #3b82f6, `success` #65a358, `wordmark` #1b2334. Gradients: `--gradient-brand` (purple), `--gradient-warm` (`text-gradient`). Gradients are CSS approximations of Figma's radial fills.

## Components
- `<Button text link variant="dark|light" arrow />`: pill, 14/16 medium.
- `badge`, `chip`, `card` (12px radius, `rounded-card`), `input-field`.
- `<Logo />`, `<Container size="small|medium|large|xlarge">` (48, 53, 75, 80rem).

## Layout
Gutter `padding-global` 20px to 80px. Section `section-padding` 56px to 80px. Breakpoints: 30, 48, 62, 75, 90rem. Mobile and tablet layouts are ours (no frames). Hover, focus and mobile menu states are ours.

## Motion
`fd-parent` blocks (`src/animations/revealSequence.js`), `fd-animate="heading-anime"` headings (`src/animations/initAnimations.js`) and Lenis.

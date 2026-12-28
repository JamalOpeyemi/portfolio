# Brand: Elijah Opeyemi

Documented from the built site, not created before it. The design source is the Figma file "Portfolio — Elijah Opeyemi" (pages: Logo, Foundations). This folder holds exports and notes.

## Logo (approved 28 Dec 2026)
- Main mark: the paint splash E. Files are in `logo/`.
- Use `mark-small.svg` at 48px and below, `mark.svg` above that.
- The E is always ink on orange, never paper on orange.
- The live site still uses the older header splash, tab icon and share image. Swapping them is a later step.

## Colour
| Name | Token | Hex | Use |
|---|---|---|---|
| Ink | `--background` | #0B0B0C | Page background, text on orange or paper |
| Charcoal | `--surface` | #151516 | Page transition curtain, tile behind the current tab icon |
| Line | `--line` | #2A2A2C | Dividers and borders, never text |
| Paper | `--foreground` | #F2F0EB | Headlines, main text, filled button |
| Vermilion | `--accent` | #FF4D1F | Logo splash, italic accent word, hover and focus |

Contrast (normal text needs 4.5:1):
- On ink: paper 17.3, paper 70% 8.6, paper 60% 6.5, paper 50% 4.9, vermilion 5.9
- Ink on vermilion 5.9, ink on paper 17.3
- Avoid: paper on vermilion 2.9, vermilion on paper 2.9, paper 40% on ink 3.5 (large text only)

## Typography
- **Archivo**: headlines, project names, reading text
- **Instrument Serif Italic**: one word or short phrase inside a headline, lowercase, usually vermilion
- **JetBrains Mono**: labels, buttons, navigation, in capitals with wide spacing
- Keep labels at 12px or larger, apart from tiny hero details on phones

## Real decisions from the Git history
- 20 Oct 2026: display font changed from Bricolage Grotesque to Archivo
- 26 Oct 2026: plain text name in the header replaced by the paint splash logo

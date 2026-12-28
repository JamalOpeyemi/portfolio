# Style guide

Values read from the code on 28 Dec 2026, after the site was built. Figma page: Style guide. Colours and fonts: [brand notes](../brand/README.md).

## Layout
- Side margins 24px on phones, 64px on desktop. The layout changes at 768px.
- Sections usually have 80px above and below on phones, 112px on desktop.
- Header 56px on phones, 64px on desktop, fixed at the top.
- Big headlines are sized from the screen width with CSS only.
- Square boxes and images, fully round buttons.

## Buttons
- Filled for the main action, outlined for the second. Orange on hover.
- Padding 12px by 24px, or 16px by 32px for large ones.

## Motion
- Hero name: 0.9s, second line 0.12s later. Sections: rise 64px over 1s. Portrait: 1.1s.
- Main easing: `cubic-bezier(0.22, 1, 0.36, 1)`.
- Page curtain: 0.6s in, 0.7s out, `cubic-bezier(0.76, 0, 0.24, 1)`.
- Letter flip: 0.3s. Cursor: 8px dot, ring 32px, 56px over links. Off on touch screens.
- Animation is removed or simplified for visitors who prefer reduced motion.

## Accessibility
- Main links and buttons have a 2px orange focus outline; the others use the browser's own. Form fields brighten their underline.
- Flipping letters are hidden from screen readers, which read the whole word once.

## Case study themes
Each case study redefines the colour variables inside a wrapper, then returns to dark. Elysian is the example shown.

## To tidy
- The Header component in Figma still has a Services link, and some Services text styles and components remain. The page was removed on 21 Dec 2026.

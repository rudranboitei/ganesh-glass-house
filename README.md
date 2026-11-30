# Ganesh Glass House — Next.js 16 + Tailwind CSS v4

Pure Tailwind: every element is styled with Tailwind utility classes. There are no custom CSS classes.
`src/app/globals.css` only contains Tailwind's import, the design tokens (`@theme`), the breakpoints,
the animation tokens/keyframes and the dark-mode token overrides.

## Run
```bash
npm install
cp .env.example .env.local   # set NEXT_PUBLIC_SITE_URL to your live domain (needed for the share image)
npm run dev                  # http://localhost:3000
npm run build && npm start
```
Needs Node 20.9+.

## Tokens (src/app/globals.css)
- Colours: `bg-page`, `text-ink`, `text-mut`, `border-line`, `bg-card`, `bg-btn text-onbtn`, `bg-seg`, `text-brand`,
  `bg-alert border-alert-border text-alert-text`, `text-danger` (light + dark values)
- Breakpoints: `xs:` 481px, `sm:` 700px, `md:` 900px, `lg:` 1200px
- Animations: `animate-kb-1`, `animate-up-1`, `animate-drop-1`, `animate-pulse-1`, `animate-mq-1` ...
- Dark mode: follows the OS, or force it with `<html data-theme="dark">` / `data-theme="light"`

## State variants used in markup
`data-[on]:` (active tab / nav item), `data-[open]:` + `group-data-[open]/bar:` (menu, FAQ),
`group-[.js]/html:` + `data-[vis]:` (scroll reveal), `aria-selected:` (tabs, filters).
`src/components/Interactions.tsx` only toggles those attributes.

## Structure
```
src/app/layout.tsx · page.tsx · about | products | gallery | contact | privacy /page.tsx
src/app/icon.svg · favicon.ico · apple-icon.png · opengraph-image.jpg · twitter-image.jpg
src/components/Header.tsx · Footer.tsx · Symbols.tsx · Interactions.tsx
public/images · public/icons/check.svg
```

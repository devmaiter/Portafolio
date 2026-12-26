# Portfolio — Julián Osorio

Personal portfolio: who I am, what I build, and how to reach me. Featuring an
animated "hack" intro, a circuit-board background, theme picker, and a
skills-to-projects filter.

## Stack

- [Next.js 16](https://nextjs.org/) (App Router, static export) + React 19
- TypeScript 5
- Tailwind CSS 4 + [shadcn/ui](https://ui.shadcn.com/) (only the primitives in use)

## Run it locally

```bash
npm install
npm run dev
```

Then open http://localhost:3000.

Before pushing, run the same checks as CI:

```bash
npm run lint    # type check (tsc --noEmit)
npm run build   # static export to out/
```

## Deploy

Every push to `main` runs `.github/workflows/pages.yml`: lint, build and publish `out/` to
GitHub Pages at https://devmaiter.github.io/Portafolio/.

`NEXT_PUBLIC_BASE_PATH` sets the sub-path the site lives under. CI sets it to `/Portafolio`;
leave it empty locally so the site runs at `/`.

## Structure

- `app/` — layout, page, and providers
- `components/` — portfolio sections (hero, skills, experience, projects, contact…)
- `components/ui/` — shadcn/ui primitives

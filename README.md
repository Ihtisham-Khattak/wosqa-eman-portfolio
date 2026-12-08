# Wosqa Eman — HR Portfolio

A personal site for an HR Manager: hero with a résumé download, about, six core
competency groups, a two-role experience timeline with impact notes, five HR
initiative case studies, the HR tools stack, education and a contact section.
Deep slate canvas, warm ivory type, champagne gold accent, with frosted glass
cards throughout.

Every claim on the site comes from the résumé in
`public/resume/Wosqa-Eman-HR-Manager-Resume.pdf`. No testimonials or
certifications are shown because none were provided.

## Run it

```sh
bun install
bun run dev        # http://localhost:5173
bun run build      # dist/client (assets) + dist/portfolio/index.js (Worker)
bun run typecheck
bun test tests
```

## Make it yours

- `src/data/site.ts` is the whole site: name, role, location, contact details,
  stats, competency groups, roles, initiatives, tools, education and languages.
  The pages only read from this file.
- `src/styles.css` holds the three brand colours (`--color-bg` deep slate,
  `--color-fg` warm ivory, `--color-accent` champagne gold), the display type
  and the `glass` / `glass-quiet` surface utilities.
- `src/app/components/motion.tsx` holds the animation primitives (masked line
  reveals, parallax, magnetic buttons). Motion respects
  `prefers-reduced-motion`.
- `src/app/components/ProfileFrame.tsx` shows a monogram plate because no
  professional photograph was supplied. Add one to `public/images/` and point
  `site.photo` at it to use a real portrait.
- `public/resume/` holds the downloadable CV linked from the nav, hero, about
  and contact sections. Replace the PDF when the résumé is updated.
- `src/worker/index.ts` serves the assets and a `/api/contact` endpoint that
  validates and acknowledges form posts. Nothing currently submits to it — the
  contact section uses direct email and LinkedIn links — so wire it to an email
  API (key in Sites → Secrets) or D1 before adding a form.

## Deploy with Freebuff Sites

`deploy.json` points at the build output. After `bun run build`, deploy with
the `sites_deploy` tool from this directory.

# Make it yours

You can fork this and turn it into your own. There's no setup script. The site
is small enough to edit by hand, and nearly all the text is in `lib/data/`.

## 1. Identity

- `lib/site-config.ts` - name, email, GitHub handle, LinkedIn. This one
  file feeds metadata, JSON-LD, comms, the resume header.
- `app/layout.tsx` - review the metadata keywords and JSON-LD claims;
  they describe a specific person, so rewrite them for you.

## 2. Content

Work through `lib/data/` file by file. The
vitest suite (`npm run test`) encodes counts and rules about *this*
site's content - update the tests alongside the data; they are meant to
be edited, not deleted.

## 3. Art

Everything under `public/art/` is SVG drawn for this site. Replace it with your
own set. The portrait is a photo posterized to five tones, and that's what makes
it look like game art. Project art is statically imported in
`lib/data/projects.ts`, so TypeScript tells you exactly what is missing.
Replace `public/resume.pdf` and the portrait, or remove their surfaces.

## 4. Games

A game is one file with four functions, and [field-sims.md](field-sims.md) goes
through them. The clock, the input and the sound are already there.

## 5. Deploy

Any Next.js host works. On Vercel:

- Share cards self-correct: `siteConfig.url` reads
  `VERCEL_PROJECT_PRODUCTION_URL` at build time, so og:url matches your
  deployment out of the box.
- Fronting it with a custom domain? Set `NEXT_PUBLIC_SITE_URL` to that
  origin (e.g. `https://yourname.dev`) so canonicals and cards point at
  the domain visitors actually share.
- The CSP in `next.config.ts` is strict in production (`unsafe-eval` is
  dev-only). If you add third-party scripts, extend it consciously.

## 6. Verify before you ship

```bash
npm run typecheck && npm run lint && npm run test && npm run build
```

Then the manual pass: every hint-bar key does what it advertises, games
stay contained (arrows in a sim must never move the menus; one ESC exits
only the sim), the resume prints as one Letter page, and the 404 degrades
to sepia. If you keep the theme, write your own
facts into it.

## Attribution

The BO2 acknowledgment line lives in `lib/data/contact.ts`
(`colophon.originalWork`) and renders in the comms footer. Keep the
"not affiliated" phrasing if you keep the theme; it is there for a
reason. All fonts are OFL (licenses vendored in `app/fonts`).

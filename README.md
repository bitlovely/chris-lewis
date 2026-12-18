# Keel

A site for an independent practice. Web and desktop application development is the preferred service, with Azure, infrastructure, storage and disaster recovery, Microsoft enterprise, and fractional CTO consulting around it.

The name on the site is a stand-in. Put the LLC’s real name, and the inbox that should receive project briefs, in [`src/lib/site.ts`](src/lib/site.ts). Service lines, results, and fixed-price engagements live in [`src/lib/services.ts`](src/lib/services.ts).

## Run it locally

```bash
npm install
npm run dev
```

The dev server listens on [http://127.0.0.1:3847](http://127.0.0.1:3847).

```bash
npm run lint
npm run build
```

## What visitors can do

- Read the practice, the results, and the five service areas.
- Choose a fixed-price engagement and land in the contact form with that engagement named.
- Prepare a project brief. If `contactEmail` is set, the next step opens their email app with the note written. If it isn’t, they can copy the brief. The site does not store the note.

## Change the practice details

Edit `src/lib/site.ts`:

- `name` — the wordmark
- `legalName` — the name in the footer
- `contactEmail` — where briefs should be addressed
- `location`, `role`, and `description` — the lines used in the header, footer, and page metadata

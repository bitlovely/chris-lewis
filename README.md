# Keel

A site for an independent engineering practice: software development, cloud and infrastructure architecture, and the operations work that keeps a system reliable.

The name on the site is a stand-in. Put the LLC’s real name, and the inbox that should receive project briefs, in [`src/lib/site.ts`](src/lib/site.ts).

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

- Read the practice, the three service lines, and the full list of work.
- Start from a situation — a new business, a SaaS product, a modernization, infrastructure, a hard problem, or an AI-generated draft — and land in the contact form with that choice already selected.
- Prepare a project brief. If `contactEmail` is set, the next step opens their email app with the note written. If it isn’t, they can copy the brief. The site does not store the note.

## Change the practice details

Edit `src/lib/site.ts`:

- `name` — the wordmark
- `legalName` — the name in the footer
- `contactEmail` — where briefs should be addressed
- `location`, `role`, and `description` — the lines used in the header, footer, and page metadata

# COREOPS 2.0 Microsite

Static site plus one Vercel Function (`POST /api/inquiry`) that emails business inquiries through Resend.

## Deploy

Follow [docs/DEPLOYMENT.md](docs/DEPLOYMENT.md). The form cannot deliver email until the three required environment variables are set.

## Run locally

Requires Node.js 22 or later.

```bash
npm install
cp .env.example .env   # fill in real values to send real email
npm run dev            # http://localhost:3000
npm test               # API, content and simulator tests
```

Browser QA (five screen sizes, email provider stubbed):

```bash
npm install --no-save playwright axe-core
npx playwright install chromium
npm run test:e2e
```

## Where things are

| Path | Purpose |
|---|---|
| `src/index.html` | Page structure and fixed copy |
| `src/data/` | Content for industries, services, flows, layers, playbooks, KPIs, roadmap, commercial, form options |
| `src/js/` | Interaction code. `sim-model.js` holds the simulator parameters |
| `src/styles.css` | Tailwind entry and custom styles |
| `api/inquiry.js`, `lib/inquiry.js` | Inquiry endpoint, validation and email template |
| `scripts/build.mjs` | Builds `dist/` (generated, not committed) |
| `vercel.json` | Build settings, function limit and security headers |

To change wording, edit `src/data/` and push. Vercel rebuilds the site.

# CREAF-ICS Project Website

Website for **Cyber-Resilience Enhancing Authentication and Forensics for Industrial Control Systems**.
Built with Next.js (static export) + Tailwind CSS and deployed to GitHub Pages.

## Updating content

All content lives in `src/data/` — page code does not need to change.

| File | What it holds |
|---|---|
| `src/data/site.ts` | Title, abstract, funding, contacts, GitHub link |
| `src/data/news.ts` | News items (newest first) |
| `src/data/team.ts` | Team members, grouped |
| `src/data/publications.ts` | Publications (grouped by year automatically) |
| `src/data/resources.ts` | Code, datasets, testbeds |

Images go in `public/` (e.g. `public/img/team/name.jpg` → `photo: '/img/team/name.jpg'`),
PDFs in `public/papers/`. Search for `TODO` to find placeholders.

## Local preview

```bash
brew install node      # once
npm install
npm run dev            # http://localhost:3000
```

## Deploying to GitHub Pages

1. Create a repository and push this folder to its `main` branch.
   - Organization/user site: repository named `<name>.github.io` → served at `https://<name>.github.io/`
   - Project site: any repository name → served at `https://<user>.github.io/<repo>/`
2. Repository **Settings → Pages → Source: GitHub Actions**.
3. Every push to `main` builds and deploys via `.github/workflows/deploy.yml`.
   The base path for project sites is detected automatically.

## Moving to a university domain later

**Option A — keep hosting on GitHub (recommended).**
Ask IT for a DNS record `CNAME creaf-ics.<univ-domain> → <name>.github.io`, then enter the domain in
**Settings → Pages → Custom domain** and tick *Enforce HTTPS*. The old github.io URL redirects automatically.
No code change needed.

**Option B — host on a university web server.**
Run `npm run build` and upload the contents of `out/`. If served under a sub-path
(e.g. `https://www.<univ>/creaf-ics/`), build with `BASE_PATH=/creaf-ics npm run build`.

# Phaneendra Yeminedi · Portfolio

Business analyst portfolio, live at https://coldness-25.github.io. Built with React, Vite, TypeScript and WebGL.

## Run it

```bash
npm install
npm run dev
```

## Where things are

| What | Where |
|---|---|
| Career facts, case files, certificates | `src/data/profile.ts` |
| NHS Lanarkshire figures and their sources | `src/data/screening.ts` |
| Skills and the projects that use them | `src/data/toolkit.ts` |
| Page sections | `src/components/studio/` |
| Design experiments (not part of the built site) | `src/lab/`, `*-lab.html` |

## Deploy

Every push to `main` runs `.github/workflows/deploy.yml`, which builds the site and publishes it to GitHub Pages.
In the repository, **Settings > Pages > Source** must be set to **GitHub Actions**.

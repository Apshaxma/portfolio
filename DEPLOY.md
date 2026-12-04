# GitHub Pages deployment

The `Apshaxma/portfolio` project site URL is <https://apshaxma.github.io/portfolio/>. In the repository’s **Settings → Pages**, select **GitHub Actions** as the source. The existing workflow builds and publishes on pushes to `main` or a manual workflow run.

## Reproduce the Pages build

```bash
npm ci
npm test
npm run build:gh
npm run preview -- --config vite.gh.config.ts
```

Open the preview under `/portfolio/`. The build writes `dist/` as the artifact root. Vite and React Router use `/portfolio/` for the assets and route basename. A postbuild script emits HTML for `/resume`, each case study and the existing account routes, along with a sitemap. Deploying those files lets Pages serve known deep links normally. Unknown paths receive the SPA shell with HTTP 404 and React Router displays the missing-page view at the original URL.

`npm run dev` and `npm run build` keep the root-based standard Vite configuration.

## Convex

The workflow sets the public `VITE_CONVEX_URL` used by the existing deployment. The assistant matches common questions against the local project knowledge immediately. For optional cloud answers, deploy the matching `src/convex` code separately and configure `OPENAI_API_KEY` exclusively in Convex. The frontend sends a knowledge revision and falls back locally when the hosted action is absent, older, unreachable or unconfigured. Account and visitor-counter behavior depends on the existing Convex configuration.

The host-level `robots.txt` at `/robots.txt` is controlled by the root-domain site. This repository publishes its sitemap and a project-local robots file under `/portfolio/`, and emits page-level robots directives.

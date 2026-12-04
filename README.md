# Ashutosh Sharma | AI/ML Engineering Portfolio

The [portfolio](https://apshaxma.github.io/portfolio/) presents six AI/ML case studies, evidence-based skills, a printable résumé and a portfolio assistant. React, TypeScript, Vite, Tailwind, React Router and Framer Motion power the frontend. Convex supports the optional visitor counter and account routes. The browser assistant answers from the release’s portfolio data.

## Development

Use Node 22.18 or later. The build scripts use Node’s [built-in TypeScript support](https://nodejs.org/docs/latest-v22.x/api/typescript.html).

```bash
npm ci
npm run dev
npm test
npm run build
npm run build:gh
npm run lint
```

The public portfolio and curated assistant answers work without environment variables. When résumé content changes, print the updated `/resume` page to A4 without browser headers or footers and replace `public/ashutosh-sharma-resume.pdf`. If you use Convex locally, set `VITE_CONVEX_URL` in `.env.local`.

`src/portfolio/data.ts` contains the project evidence, source revisions and profile. Each preview image comes from the repository path recorded in its project entry. The resized previews in `public/projects/` contain UI captures. The portfolio distribution contains no project datasets or model weights. Typography uses Latin subsets of Inter and Space Grotesk under their bundled OFL notices.

See [GitHub Pages deployment](DEPLOY.md) for the build and release workflow.

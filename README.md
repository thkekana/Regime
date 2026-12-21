# Regime Phase 1 frontend demo

A frontend-only Vite and React demonstration of the Regime HR platform concept. The app runs entirely in the browser with local fixtures and local interaction state. It does not call an API, connect to a database, authenticate real users, or connect to Workday.

## Demonstration boundary

- Every person, organisation, workflow, metric, and audit event is synthetic.
- Do not enter real personal information or credentials.
- Access controls and audit evidence are simulated and not production-assured.
- The colour palette is a provisional FNB-inspired direction. The `R` mark is a labelled local placeholder, not an official FNB logo or brand asset.
- Demo approval does not grant production, security, compliance, migration, or operational approval.

## Local development

Requires Node.js 22.

```sh
npm install
npm run dev
```

Create a finite production build with:

```sh
npm run build
```

The Vite base path is `/Regime/`, and the app uses hash-based client routing so static GitHub Pages navigation remains reliable.

## GitHub Pages deployment

`.github/workflows/deploy-pages.yml` builds and deploys the static `dist` directory whenever `feature/regime-hr-platform` is pushed, or when the workflow is run manually.

For the first deployment, open **Repository settings → Pages** and set **Source** to **GitHub Actions**. The expected public URL is:

`https://thkekana.github.io/Regime/`

No backend endpoints, environment secrets, or live credentials are required by the workflow.

# mytho.software v0.4.6 — unreleased

**DEV · Portfolio and interface design** · [CommonWorks registry](https://github.com/jonesydotexe/commonworks/blob/dev/manifest.toml)

## Getting started

Run `python3 -m http.server 8000 --bind 127.0.0.1` from the repository root and open [the local preview](http://127.0.0.1:8000/). The [changelog generator](scripts/generate-portfolio.mjs) reads nlhe.poker’s `main` branch when refreshing the local snapshot.

## Verification

Run `node scripts/validate-portfolio.mjs` with Node.js 22. See Development below for browser requirements.

Keep changes on `dev`. Merging into `main` requires explicit approval.

Static HTML, CSS and JavaScript portfolio. Serve the repository root over HTTP; JSON loading requires HTTP rather than file URLs.

## Development

Use Node.js 22. Run `node scripts/validate-portfolio.mjs` for structural checks. Run `node scripts/generate-portfolio.mjs` to refresh the imported nlhe.poker changelog. Run `node scripts/generate-metrics.mjs` to collect bounded GitHub metadata. Browser checks require Playwright 1.56.1, axe-core 4.11.0 and Chromium; CI uses Ubuntu 24.04.

## Evidence

[Feature-branch validation](https://github.com/jonesydotexe/mythosoftware/actions/runs/47881082170) passed structural checks and five Chromium viewport checks, including scoped changelog axe analysis. This is not independent certification. Physical devices, full-site accessibility and production behaviour remain unverified.

## Release

Review the feature branch and require successful validation and explicit release approval before merging. Existing Pages publication is separate from generated workflow artifacts; metrics and refreshed snapshots are not automatically published. Retain previous source revision for rollback.

## Licence

No repository licence file was found in this revision. Reuse terms remain unresolved.

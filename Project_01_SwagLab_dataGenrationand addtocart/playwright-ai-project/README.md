# Playwright AI Project

This repository contains Playwright end-to-end tests with reusable helpers, page objects, and data-driven tests.

Run tests:

```
npm test
```

## Helpers & Fixtures

We provide reusable helpers and page objects to keep tests DRY:

- `tests/helpers/auth.ts` — `login(page, username?, password?)` and `logout(page)`.
- `tests/helpers/dataLoader.ts` — `loadJsonData`, `loadCsvData`, `loadUsers` (prefers `tests/data/users.json`, falls back to `tests/data/users.csv`).
- `tests/helpers/retryGoto.ts` — `retryGoto(page, url)` to retry navigation on transient network errors.

Page objects are under `tests/pages/`:

- `LoginPage`, `CartPage`, `CheckoutPage` — use these to encapsulate page actions and selectors.

Typed fixture:

- `tests/fixtures/testFixtures.ts` exports `test` and `expect` and injects a `user` fixture (first user from `tests/data`), so tests can receive `user` via `async ({ page, user }) => {}`.

Example usage in a test:

```ts
import { test, expect } from './fixtures/testFixtures';
import { LoginPage } from './pages/LoginPage';

test('example', async ({ page, user }) => {
  const login = new LoginPage(page);
  await login.goto();
  await login.login('standard_user', 'secret_sauce');
  // use `user` from data file
});
```

If you'd like CSV or Excel data support, place `users.csv` or `users.json` under `tests/data/`. The helper will load whichever exists.
# Playwright AI Demo

[![CI](https://github.com/NAANILJA/Demo/actions/workflows/ci.yml/badge.svg)](https://github.com/NAANILJA/Demo/actions)

Quick setup and run steps for this demo project.

Prerequisites
- Node.js (16+ recommended)

Setup
1. Install dependencies:

```bash
npm install
```

2. Create an `.env` file (copy from `.env.example`) and set your `OPENAI_API_KEY` if you want AI-generated data:

```bash
cp .env.example .env
# edit .env and set OPENAI_API_KEY
```

Running tests

```bash
npx tsc --noEmit   # type-check
npm test           # runs Playwright tests (npx playwright test)
```

Notes
- If `OPENAI_API_KEY` is not set, the tests will fall back to static demo data.
- Playwright report lives in `playwright-report/` (CI artifact upload configured).

Branch protection (recommended)

To require PR reviews and passing CI for `main`, enable branch protection in your repository settings:

- Web: Settings → Branches → Add rule → Branch name pattern `main` → select
  - `Require pull request reviews before merging`
  - `Require status checks to pass before merging` (select the CI workflow)

- GitHub CLI (example, repo admin required):

```bash
gh api --method PUT \
  -H "Accept: application/vnd.github+json" \
  /repos/NAANILJA/Demo/branches/main/protection \
  -F required_status_checks='{"strict":true,"contexts":["ci.yml"]}' \
  -F enforce_admins=true \
  -F required_pull_request_reviews='{"dismiss_stale_reviews":true}'
```

CI badge

- The CI badge at the top shows the status of `.github/workflows/ci.yml`.
- If you rename the workflow file, update the badge URL accordingly.

Recommended next steps
- Add `OPENAI_API_KEY` as a GitHub Actions secret (`Settings → Secrets → Actions → New repository secret`) to let CI exercise real AI scenarios.
- Expand tests and add cross-browser matrix in `ci.yml` if needed.
- Enable branch protection via the web UI or `gh` CLI (example above).

If you want, I can enable branch protection for you (you'll need to provide a GitHub PAT with admin repo scope or grant me temporary access). I can also add CI badges, create releases, or expand tests — tell me which and I'll continue.

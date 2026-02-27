# Branch protection recommendations

Apply these settings to the default branch (for example, `main`):

- Require a pull request before merging
- Require approvals: at least 1
- Dismiss stale approvals when new commits are pushed
- Require status checks to pass before merging:
  - `quality`
- Require branches to be up to date before merging
- Restrict force pushes
- Restrict branch deletions

## Why `quality`

The CI workflow in `.github/workflows/ci.yml` defines a single job named `quality` that runs:

- `npm run format:check`
- `npm run lint`
- `npm run build`

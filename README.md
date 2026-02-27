# Qognic

[![CI](https://github.com/PDinHD/Qognic/actions/workflows/ci.yml/badge.svg)](https://github.com/PDinHD/Qognic/actions/workflows/ci.yml)
[![Release](https://github.com/PDinHD/Qognic/actions/workflows/release.yml/badge.svg)](https://github.com/PDinHD/Qognic/actions/workflows/release.yml)
[![CodeQL](https://github.com/PDinHD/Qognic/actions/workflows/codeql.yml/badge.svg)](https://github.com/PDinHD/Qognic/actions/workflows/codeql.yml)

Minimal TypeScript Node.js starter project.

## Scripts

- `npm run clean` - Remove build output
- `npm run build` - Compile TypeScript to `dist/`
- `npm run start` - Run compiled JavaScript
- `npm run cli -- <name>` - Run CLI greeting command
- `npm run dev` - Compile in watch mode
- `npm run test` - Run unit tests once
- `npm run test:watch` - Run unit tests in watch mode
- `npm run lint` - Run ESLint
- `npm run format` - Format files with Prettier
- `npm run format:check` - Check formatting with Prettier

## Quick start

1. Install dependencies:

   ```bash
   npm install
   ```

2. Build:

   ```bash
   npm run build
   ```

3. Run:

   ```bash
   npm run start
   ```

4. Run CLI:

   ```bash
   npm run cli -- Team
   ```

## Runtime configuration

1. Copy environment template:

   ```bash
   cp .env.example .env
   ```

2. Configure variables:

- `NODE_ENV` (`development`, `test`, `production`)
- `GREET_TARGET` (name used by the greeting output)

## CI

GitHub Actions runs on every push and pull request and checks:

- `npm run format:check`
- `npm run lint`
- `npm run test`
- `npm run build`

## Release

A GitHub Actions release workflow runs when you push a tag matching `v*`.

Example:

```bash
git tag v1.0.0
git push origin v1.0.0
```

The workflow builds the project and attaches `dist.tar.gz` to the GitHub release.

Pre-release validation:

```bash
npm run verify
```

Release notes docs:

- Template: [RELEASE_NOTES_TEMPLATE.md](RELEASE_NOTES_TEMPLATE.md)
- First stable notes: [releases/v1.0.0.md](releases/v1.0.0.md)
- Publish checklist: [RELEASE_CHECKLIST.md](RELEASE_CHECKLIST.md)

## Changelog

Project history is tracked in [CHANGELOG.md](CHANGELOG.md).

## Roadmap

- Roadmap baseline completed for current starter scope

## Commit and versioning

- Use clear commit messages, preferably Conventional Commits (for example, `feat: add API client`).
- Create release tags using Semantic Versioning (for example, `v1.2.3`).

## Contribution templates

- Pull requests use [.github/PULL_REQUEST_TEMPLATE.md](.github/PULL_REQUEST_TEMPLATE.md).
- Issues use templates in [.github/ISSUE_TEMPLATE](.github/ISSUE_TEMPLATE).
- Contributor workflow is documented in [CONTRIBUTING.md](CONTRIBUTING.md).

## Governance

- Code ownership is defined in [.github/CODEOWNERS](.github/CODEOWNERS).
- Recommended repository protection settings are in [BRANCH_PROTECTION.md](BRANCH_PROTECTION.md).
- Security reporting guidance is in [SECURITY.md](SECURITY.md).
- Support and triage guidance is in [SUPPORT.md](SUPPORT.md).
- Automated dependency updates are configured in [.github/dependabot.yml](.github/dependabot.yml).
- Static security scanning is configured in [.github/workflows/codeql.yml](.github/workflows/codeql.yml).

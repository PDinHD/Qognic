# Contributing

Thanks for contributing to Qognic.

## Development setup

1. Install dependencies:

   ```bash
   npm install
   ```

2. Run local quality checks:

   ```bash
   npm run format:check
   npm run lint
   npm run build
   ```

3. Run the compiled app (optional):

   ```bash
   npm run start
   ```

## Branch and pull request workflow

- Create a feature branch from the default branch.
- Keep commits focused and use clear messages (Conventional Commits preferred).
- Open a pull request and complete [.github/PULL_REQUEST_TEMPLATE.md](.github/PULL_REQUEST_TEMPLATE.md).
- Ensure CI passes before requesting merge.

## Issue workflow

- Use issue templates in [.github/ISSUE_TEMPLATE](.github/ISSUE_TEMPLATE).
- Include reproduction steps, expected behavior, actual behavior, and environment details.

## Documentation and changelog

- Update docs when behavior or workflows change.
- Update [CHANGELOG.md](CHANGELOG.md) for user-visible changes.

## Security

For vulnerabilities, do not open a public issue. Follow [SECURITY.md](SECURITY.md).

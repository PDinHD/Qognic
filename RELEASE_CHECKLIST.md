# Release Checklist

Use this checklist before publishing a version tag.

## 1) Prepare release content

- [ ] Confirm [CHANGELOG.md](CHANGELOG.md) reflects user-visible changes
- [ ] Copy [RELEASE_NOTES_TEMPLATE.md](RELEASE_NOTES_TEMPLATE.md) into a versioned file under [releases](releases)
- [ ] Finalize the notes for the target version

## 2) Validate code quality

- [ ] Run:

  ```bash
  npm install
  npm run verify
  ```

- [ ] Optional runtime sanity check:

  ```bash
  npm run start
  npm run cli -- --name Team
  ```

## 3) Publish tag

- [ ] Create and push tag:

  ```bash
  git tag v1.0.0
  git push origin v1.0.0
  ```

## 4) Verify GitHub release

- [ ] Confirm workflow [.github/workflows/release.yml](.github/workflows/release.yml) completed successfully
- [ ] Confirm release notes text is correct
- [ ] Confirm `dist.tar.gz` artifact is attached

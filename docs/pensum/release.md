# Release

## Versioning

Pensum uses independent semantic versions, starting at `0.2.0`. Do not reuse
upstream versions. Two Pensum builds of the same upstream version must have
different Pensum versions so the desktop updater can offer the second build.

Tags use `pensum-v<version>`, for example `pensum-v0.2.0`.

## Checklist

- [ ] `main` is green and the working tree is clean.
- [ ] The upstream sync for this release is merged.
- [ ] `pensum/upstream.json` records the upstream tag and commit.
- [ ] Version fields are bumped in `apps/server`, `apps/desktop`, and
      `apps/mobile` when those surfaces are in scope.
- [ ] The release notes list the user-visible changes.
- [ ] The brand check passes in strict mode.
- [ ] The database upgrade from the previous release is tested.
- [ ] A backup and rollback plan exists.
- [ ] License, trademark notice, and third-party notices are intact.

## Build and test

```bash
vp i
vp run check:changed
vp run build
vp test run
node scripts/pensum/verify-brand.ts --strict
```

## Tag and publish

```bash
git switch main
git pull --ff-only origin main

# Bump the version fields in apps/server, apps/desktop, and apps/mobile.
# A version bump script is added with the release automation in Phase 2.

git add -A
git commit -m "pensum: release v0.2.1"
git tag -s pensum-v0.2.1 -m "Pensum v0.2.1"
git push origin main
git push origin pensum-v0.2.1
```

The release workflow builds and publishes the GitHub release. Desktop and
mobile artifacts use their own signing secrets and platform runners.

## Rollback

- Redeploy the previous container image or release artifact.
- Keep the previous `pensum-v*` tag and release assets.
- Restore the SQLite snapshot if the release changed the schema.
- Revert the release commit if the source must return to the previous state.

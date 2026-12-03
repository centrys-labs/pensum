# Upstream sync

## Policy

- Merge the latest upstream **stable tag** weekly.
- Merge a security fix within 72 hours of the upstream patch or advisory.
- Do not merge nightly or preview tags into `main`.
- Never rebase `main` after it is published. Merge upstream into Pensum.
- Never auto-merge or auto-deploy a sync. A human resolves conflicts and
  approves the pull request.

## Fetch and prepare

```bash
git switch main
git pull --ff-only origin main
git fetch upstream --tags --prune

LATEST_STABLE="$(git tag -l 'v*.*.*' --sort=-v:refname | grep -vE 'nightly|preview' | head -1)"
echo "$LATEST_STABLE"

git switch -c "sync/upstream-${LATEST_STABLE}" main
git merge --no-ff "$LATEST_STABLE" -m "pensum: sync upstream ${LATEST_STABLE}"
```

## Review

Check the upstream commits and release notes before resolving anything:

```bash
git log --oneline main..HEAD
git diff --stat main...HEAD
git diff main...HEAD | grep -E '^\+.*T3 Code' || true
```

Look for changes to the branding seams listed in
[conflicts.md](conflicts.md), new user-facing server strings, new environment
variables, and migration changes.

## Validate

```bash
vp i
vp run check:changed
vp run build
vp test run
node scripts/pensum/verify-brand.ts --strict
```

`verify-brand.ts` is warn-only by default. Use `--strict` for a sync pull
request once Phase 1 branding is complete.

## Pull request

```bash
git push -u origin "sync/upstream-${LATEST_STABLE}"
gh pr create --draft --base main --head "sync/upstream-${LATEST_STABLE}" \
  --title "pensum: sync upstream ${LATEST_STABLE}" \
  --body "Upstream stable sync. Complete the checklist in docs/pensum/sync.md."
```

Complete this checklist in the PR:

- [ ] Reviewed upstream release notes and breaking changes.
- [ ] Resolved conflicts using [conflicts.md](conflicts.md).
- [ ] Checked new user-facing strings for brand drift.
- [ ] Checked new or changed migrations.
- [ ] Ran the full validation commands.
- [ ] Smoke-tested the web app and server.
- [ ] Updated `pensum/upstream.json`.
- [ ] Confirmed the license, trademark notice, and third-party notices are intact.

## Record the sync

Update `pensum/upstream.json` in the sync branch:

```json
{
  "upstreamTag": "v0.1.14",
  "upstreamCommit": "<tag commit>",
  "upstreamMain": "<upstream main at sync time>",
  "syncedAt": "<UTC timestamp>",
  "pensumVersion": "<next Pensum version>"
}
```

## Security fast track

If the fix is in a stable tag, sync that tag. If it is only on upstream `main`,
cherry-pick the specific commit onto a `sync/security-*` branch, run the gate,
and release a patch version.

## Rollback

Revert the merge commit:

```bash
git revert -m 1 <merge-commit-sha>
git commit -m "pensum: revert upstream sync <tag>"
```

Keep the previous release artifact and database snapshot. Do not run an older
server against a newer schema without restoring the snapshot.

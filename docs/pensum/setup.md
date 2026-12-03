# Pensum setup

## Remotes

`origin` is the Pensum repository. `upstream` is the original T3 Code repository.

```bash
git remote add upstream https://github.com/pingdotgg/t3code.git
git fetch upstream --tags --prune
git remote -v
```

Verify the fork base:

```bash
git merge-base --is-ancestor HEAD upstream/main && echo "HEAD is upstream ancestry"
git rev-list --left-right --count HEAD...upstream/main
```

The left number is Pensum-only work. The right number is upstream work not yet
merged.

## Git settings

Enable conflict reuse and the binary merge driver for Pensum-owned artwork:

```bash
git config rerere.enabled true
git config rerere.autoupdate true
git config merge.pensum-ours.driver true
```

The merge driver is optional per clone. Without it, a conflicting icon is a
normal binary conflict, which is safe.

## Branch protection

`main` must require a pull request and block force pushes and deletion. An
administrator can apply this with the GitHub CLI:

```bash
gh api -X PUT repos/centrys-labs/pensum/branches/main/protection \
  --input - <<'JSON'
{
  "required_status_checks": null,
  "enforce_admins": false,
  "required_pull_request_reviews": {
    "required_approving_review_count": 1,
    "dismiss_stale_reviews": true
  },
  "restrictions": null,
  "allow_force_pushes": false,
  "allow_deletions": false,
  "required_conversation_resolution": true
}
JSON
```

Add the Pensum CI check to required status checks after the workflow has run
once. Administrators can bypass the review requirement while the fork has a
single maintainer.

## Environment

Local development does not need a `.env` or `.env.local` file. Those files are
only for optional cloud features: T3 Connect, the relay, Clerk, and mobile OTLP.
Do not copy `.env.example`; its values point at T3 infrastructure.

Use a separate home directory when testing Pensum beside an existing T3 Code
install:

```bash
T3CODE_HOME="$HOME/.pensum-dev" vp run dev
```

`PORT` and `HOST` are optional. The server reads `.env` and `.env.local` from the
repository root, then lets process environment variables win.

## Local development

```bash
vp i
vp run dev
```

Useful commands:

```bash
vp run dev:web
vp run dev:desktop
vp run dev:server
vp run build
vp run typecheck
vp run check:changed
vp test run <files>
vp run lint
vp run fmt
```

## Brand assets

Pensum artwork is prepared outside the repository until it is copied in.
Replace the existing files in `assets/{dev,nightly,prod}` and
`apps/web/public` in place; keep the filenames so the existing asset pipeline
continues to work.

Do not run `vp run icons:check` unless the Pensum Icon Composer projects are
installed and the exports come from them.

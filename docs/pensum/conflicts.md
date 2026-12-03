# Conflict resolution

## File classes

| Class          | Examples                                                                                                                  | Rule                                                             |
| -------------- | ------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------- |
| Fork-owned     | `packages/pensum-brand/`, `pensum/`, `docs/pensum/`, `.github/workflows/pensum-*.yml`, `NOTICE`                           | Keep Pensum's version. Upstream should not touch these.          |
| Branding seams | `apps/web/src/branding.ts`, `apps/desktop/src/app/DesktopEnvironment.ts`, `apps/mobile/app.config.ts`, i18n `messages.ts` | Take upstream's structure, keep Pensum's values.                 |
| Assets         | `assets/**`, `apps/web/public/*`                                                                                          | Keep Pensum bytes. Use the `pensum-ours` merge driver.           |
| Translations   | `apps/*/src/i18n/translations/*.json`                                                                                     | Keep upstream catalogs. The runtime transform handles the brand. |
| Lockfile       | `pnpm-lock.yaml`                                                                                                          | Prefer upstream, then regenerate.                                |
| Migrations     | `apps/server/src/persistence/Migrations/`                                                                                 | Keep upstream. Never renumber.                                   |
| Docs           | `docs/**` except `docs/pensum/`                                                                                           | Prefer upstream. Add Pensum notes in `docs/pensum/`.             |
| Workflows      | `.github/workflows/*` except `pensum-*`                                                                                   | Keep upstream logic. Keep Pensum runner and release changes.     |

## Resolve

```bash
git status --short
```

For code, keep upstream behavior and Pensum identity. If upstream renamed a
branding constant, update the import from `@pensum/brand`.

For the lockfile:

```bash
git checkout --theirs pnpm-lock.yaml
vp i --lockfile-only
git add pnpm-lock.yaml
```

For a wrong resolution:

```bash
git checkout --merge <file>
```

Then:

```bash
git add <files>
git merge --continue
vp run check:changed
```

## Prevention

- Keep the seam list small.
- Prefer new files over edits to upstream files.
- Do not edit translation catalogs or migrations.
- Enable `rerere`.
- Sync weekly, not quarterly.
- Run `node scripts/pensum/verify-brand.ts --strict` on every sync pull request.

// @effect-diagnostics nodeBuiltinImport:off - build-time CLI scans repository files.
// @effect-diagnostics globalConsole:off - build-time CLI reports findings to the terminal.
import * as NodeFS from "node:fs";

const root = new URL("../..", import.meta.url);
const strict = process.argv.includes("--strict");
const findings: string[] = [];

const scanFiles = [
  "apps/web/index.html",
  "apps/web/public/manifest.webmanifest",
  "apps/web/src/branding.ts",
  "apps/desktop/package.json",
  "apps/desktop/src/app/DesktopEnvironment.ts",
  "apps/mobile/app.config.ts",
  "apps/server/src/telemetry/AnalyticsService.ts",
] as const;

for (const relative of scanFiles) {
  const file = new URL(relative, root);
  if (!NodeFS.existsSync(file)) {
    findings.push(`${relative}: missing`);
    continue;
  }
  const text = NodeFS.readFileSync(file, "utf8");
  for (const token of ["T3 Code", "t3.codes"]) {
    const count = text.split(token).length - 1;
    if (count > 0) findings.push(`${relative}: ${count} x ${token}`);
  }
}

if (findings.length === 0) {
  console.log("No user-facing brand findings.");
} else {
  console.log("Brand findings (expected until Phase 1):");
  for (const finding of findings) console.log(`  ${finding}`);
  if (strict) {
    console.error("Brand findings are fatal in strict mode.");
    process.exitCode = 1;
  }
}

export const PRODUCT = {
  name: "Pensum",
  slug: "pensum",
  // Provisional: replace before the first public release.
  domain: "pensum.app",
  tagline: "Your agents, your machine, your product.",
  supportEmail: "support@pensum.app",
  securityEmail: "security@pensum.app",
  githubRepository: "centrys-labs/pensum",
  upstreamRepository: "pingdotgg/t3code",
} as const;

export const URLS = {
  marketing: `https://${PRODUCT.domain}`,
  download: `https://${PRODUCT.domain}/download`,
  mobile: `https://${PRODUCT.domain}/mobile`,
  privacy: `https://${PRODUCT.domain}/privacy-policy`,
  terms: `https://${PRODUCT.domain}/terms-of-service`,
  installScript: `https://${PRODUCT.domain}/install.sh`,
  installScriptWindows: `https://${PRODUCT.domain}/install.ps1`,
} as const;

export const DESKTOP = {
  appId: "app.pensum.desktop",
  appIdDev: "app.pensum.desktop.dev",
  userDataDir: "pensum",
  userDataDirDev: "pensum-dev",
  linuxMetainfo: "app.pensum.desktop.metainfo.xml",
  updateRepository: "centrys-labs/pensum",
} as const;

export const MOBILE = {
  slug: "pensum",
  scheme: "pensum",
  schemeDev: "pensum-dev",
  schemePreview: "pensum-preview",
  bundleId: "app.pensum.mobile",
  bundleIdDev: "app.pensum.mobile.dev",
  bundleIdPreview: "app.pensum.mobile.preview",
  hostedAppHost: "app.pensum.app",
  relyingParty: "clerk.pensum.app",
} as const;

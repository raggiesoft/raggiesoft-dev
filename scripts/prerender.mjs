#!/usr/bin/env node
/**
 * @license MIT
 * ============================================================================
 * scripts/prerender.mjs — Static Site Generator, OpenGraph, Labs & Umbrella llms.txt
 * Property: https://raggiesoft.dev
 * ============================================================================
 * PLAIN-ENGLISH OVERVIEW (100-LEVEL NODE.JS SSG BUILD SCRIPT):
 *   1. Pre-renders all 6 developer hub routes (`/`, `/labs`, `/labs/finsharp`,
 *      `/repositories`, `/ai-skills`, `/notes`) + `/404.html` into static HTML5,
 *      creating nested directories cleanly for `/labs/finsharp`.
 *   2. Enforces `<= 60` char `<title>` & `<= 155` char `<meta description>` SEO
 *      bounds and emits OpenGraph, Twitter Card, and Schema.org JSON-LD tags.
 *   3. Publishes `/labs/finsharp/llms-finsharp.txt` from `llms/llms-finsharp.txt`
 *      and writes the umbrella `dist/llms.txt` in 1:1 lockstep with
 *      `https://raggiesoftstudio.com`, plus `sitemap.xml`, `robots.txt`, & IndexNow.
 * ============================================================================
 */

import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const projectRoot = path.resolve(__dirname, '..');
const distDir = path.join(projectRoot, 'dist');
const buildSubdomainsDir = path.join(projectRoot, 'build');
const ssrDir = path.join(projectRoot, '.ssr-temp');
const workspaceLlmsDir = path.resolve(projectRoot, '../../../llms');
const desktopAppsDir = path.resolve(projectRoot, '../../../desktop-apps');
const commonAssetsDir = path.resolve(projectRoot, '../../raggiesoft-assets/common');

/**
 * Recursively mirrors a Help Studio `out/web` static portal directory into
 * `build/<subdomain>/` so `sarah-deploy.sh` can `rsync` `<subdomain>.raggiesoft.dev`
 * straight into `/var/www/<subdomain>.raggiesoft.dev` with zero extra Git repos!
 */
function syncCleanDirectory(srcDir, destDir) {
  if (!fs.existsSync(srcDir)) return false;
  fs.rmSync(destDir, { recursive: true, force: true });
  fs.mkdirSync(destDir, { recursive: true });
  for (const entry of fs.readdirSync(srcDir, { withFileTypes: true })) {
    const srcPath = path.join(srcDir, entry.name);
    const destPath = path.join(destDir, entry.name);
    if (entry.isDirectory()) {
      syncCleanDirectory(srcPath, destPath);
    } else {
      fs.copyFileSync(srcPath, destPath);
    }
  }
  return true;
}

const SITE_ORIGIN = 'https://raggiesoft.dev';
const OG_IMAGE = 'https://assets.raggiesoft.com/raggiesoft-studio/boxes/og-raggiesoft-studio-suite.jpg';
const FAVICON_SVG = 'https://assets.raggiesoft.com/raggiesoft-studio/logo/raggiesoft-studio-logo.svg';
const INDEXNOW_KEY = '726167676965736f6674696e6465786e';

/**
 * Escapes HTML special characters for safe attribute and `<title>` interpolation.
 */
function escapeHtml(value) {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

/**
 * Validates SEO bounds and emits `<head>` meta + Schema.org JSON-LD (zero JSON comments).
 */
function buildSeoHead({ seoTitle, seoDescription, canonicalUrl, noindex = false }) {
  if (seoTitle.length > 60) {
    throw new Error(`SEO Title exceeds 60 chars (${seoTitle.length}): "${seoTitle}"`);
  }
  if (seoDescription.length > 155) {
    throw new Error(`SEO Description exceeds 155 chars (${seoDescription.length}): "${seoDescription}"`);
  }

  const robots = noindex ? 'noindex,follow' : 'index,follow';
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: 'raggiesoft.dev — RaggieSoft Open-Source, Studio & Compiler Engineering Hub',
    url: `${SITE_ORIGIN}/`,
    author: {
      '@type': 'Person',
      name: 'Michael P. Ragsdale',
      url: 'https://michaelpragsdale.com'
    }
  };

  return [
    `<title>${escapeHtml(seoTitle)}</title>`,
    `<meta name="description" content="${escapeHtml(seoDescription)}" />`,
    `<meta name="robots" content="${robots}" />`,
    ...(noindex ? [] : [`<link rel="canonical" href="${escapeHtml(canonicalUrl)}" />`]),
    `<link rel="icon" type="image/svg+xml" href="${escapeHtml(FAVICON_SVG)}" />`,
    `<meta property="og:type" content="website" />`,
    `<meta property="og:locale" content="en_US" />`,
    `<meta property="og:site_name" content="raggiesoft.dev" />`,
    `<meta property="og:logo" content="https://assets.raggiesoft.com/raggiesoft-studio/logo/raggiesoft-studio-logo.png" />`,
    `<meta property="og:title" content="${escapeHtml(seoTitle)}" />`,
    `<meta property="og:description" content="${escapeHtml(seoDescription)}" />`,
    `<meta property="og:url" content="${escapeHtml(canonicalUrl)}" />`,
    `<meta property="og:image" content="${escapeHtml(OG_IMAGE)}" />`,
    `<meta property="og:image:secure_url" content="${escapeHtml(OG_IMAGE)}" />`,
    `<meta property="og:image:type" content="${String(OG_IMAGE).split(/[?#]/)[0].toLowerCase().endsWith('.png') ? 'image/png' : (String(OG_IMAGE).split(/[?#]/)[0].toLowerCase().endsWith('.webp') ? 'image/webp' : 'image/jpeg')}" />`,
    `<meta property="og:image:width" content="1200" />`,
    `<meta property="og:image:height" content="630" />`,
    `<meta property="og:image:alt" content="raggiesoft.dev — RaggieSoft Open-Source Compilers, 8-Tool Studio Ecosystem, Fin# Labs & AI Skills" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta name="twitter:title" content="${escapeHtml(seoTitle)}" />`,
    `<meta name="twitter:description" content="${escapeHtml(seoDescription)}" />`,
    `<meta name="twitter:image" content="${escapeHtml(OG_IMAGE)}" />`,
    `<meta name="twitter:image:alt" content="raggiesoft.dev — RaggieSoft Open-Source Compilers, 8-Tool Studio Ecosystem, Fin# Labs & AI Skills" />`,
    `<script type="application/ld+json">${JSON.stringify(jsonLd)}</script>`
  ].join('\n    ');
}

async function main() {
  // 0. Enforce 4-Platform UI Shell & Canonical Menu Bar Order (`RSG-MENU-ORDER` + `RSG-LINUX-WM-001`) at build time!
  const uiShellVerifier = path.resolve(projectRoot, '../../../raggiesoft-deployment-tools/verify-ui-shell-compliance.mjs');
  if (fs.existsSync(uiShellVerifier)) {
    execFileSync(process.execPath, [uiShellVerifier, '--target', projectRoot], { cwd: projectRoot, stdio: 'inherit' });
  }

  // 1. Compile SSR route entry via local Vite binary.
  const viteBin = path.join(projectRoot, 'node_modules', 'vite', 'bin', 'vite.js');
  execFileSync(
    process.execPath,
    [viteBin, 'build', '--ssr', 'src/entry-server.ts', '--outDir', '.ssr-temp'],
    { cwd: projectRoot, stdio: 'inherit' }
  );

  // 2. Render every route in `DEV_ROUTES` (`/`, `/labs`, `/labs/finsharp`, etc.) to static HTML5.
  const templateHtml = fs.readFileSync(path.join(distDir, 'index.html'), 'utf8');
  const ssrEntryUrl = pathToFileURL(path.join(ssrDir, 'entry-server.js')).href;
  const { renderDevPage, DEV_ROUTES } = await import(ssrEntryUrl);

  for (const route of DEV_ROUTES) {
    const { html } = renderDevPage(route.path);
    const canonicalUrl = route.path === '/' ? `${SITE_ORIGIN}/` : `${SITE_ORIGIN}${route.path}`;
    const headMarkup = buildSeoHead({
      seoTitle: route.seoTitle,
      seoDescription: route.seoDescription,
      canonicalUrl,
      noindex: false
    });

    const finalPage = templateHtml
      .replace('<!--SSR_HEAD-->', headMarkup)
      .replace('<!--SSR_OUTLET-->', html);

    if (route.path === '/') {
      fs.writeFileSync(path.join(distDir, 'index.html'), finalPage, 'utf8');
    } else {
      const subName = route.path.replace(/^\/+/, '').replace(/\/+$/, '');
      const routeFolder = path.join(distDir, subName);
      const htmlFilePath = path.join(distDir, `${subName}.html`);
      fs.mkdirSync(routeFolder, { recursive: true });
      fs.mkdirSync(path.dirname(htmlFilePath), { recursive: true });
      fs.writeFileSync(path.join(routeFolder, 'index.html'), finalPage, 'utf8');
      fs.writeFileSync(htmlFilePath, finalPage, 'utf8');
    }
  }

  // 3. Emit genuine `/404.html` (`noindex,follow`) for Nginx `error_page 404 /404.html`.
  const notFoundRender = renderDevPage('/404');
  const notFoundHead = buildSeoHead({
    seoTitle: '404 Not Found | raggiesoft.dev',
    seoDescription: 'The requested raggiesoft.dev developer resource could not be found.',
    canonicalUrl: `${SITE_ORIGIN}/404`,
    noindex: true
  });
  fs.writeFileSync(
    path.join(distDir, '404.html'),
    templateHtml.replace('<!--SSR_HEAD-->', notFoundHead).replace('<!--SSR_OUTLET-->', notFoundRender.html),
    'utf8'
  );

  // 4. Copy `llms/*.txt` & production `raggiesoft-ui-shell.{js,css}` into `dist/` for `/ui-shell` & cold-start AI sessions.
  const uiShellSpecSrc = path.join(workspaceLlmsDir, 'llms-studio-adaptive-ui-modes.txt');
  if (fs.existsSync(uiShellSpecSrc)) {
    const uiShellOutDir = path.join(distDir, 'ui-shell');
    fs.mkdirSync(uiShellOutDir, { recursive: true });
    fs.copyFileSync(uiShellSpecSrc, path.join(uiShellOutDir, 'llms-ui-shell.txt'));
  }

  const shellJsSrc = path.join(commonAssetsDir, 'js', 'raggiesoft-ui-shell.js');
  const shellCssSrc = path.join(commonAssetsDir, 'css', 'raggiesoft-ui-shell.css');
  if (fs.existsSync(shellJsSrc) && fs.existsSync(shellCssSrc)) {
    for (const targetRoot of [path.join(projectRoot, 'public', 'shell'), path.join(distDir, 'shell')]) {
      fs.mkdirSync(targetRoot, { recursive: true });
      fs.copyFileSync(shellJsSrc, path.join(targetRoot, 'raggiesoft-ui-shell.js'));
      fs.copyFileSync(shellCssSrc, path.join(targetRoot, 'raggiesoft-ui-shell.css'));
    }
  }

  const finSharpSpecSrc = path.join(workspaceLlmsDir, 'llms-finsharp.txt');
  if (fs.existsSync(finSharpSpecSrc)) {
    const finSharpOutDir = path.join(distDir, 'labs', 'finsharp');
    fs.mkdirSync(finSharpOutDir, { recursive: true });
    fs.copyFileSync(finSharpSpecSrc, path.join(finSharpOutDir, 'llms-finsharp.txt'));
  }

  const rsscSpecSrc = path.join(workspaceLlmsDir, 'llms-raggiescript.txt');
  if (fs.existsSync(rsscSpecSrc)) {
    const rsscOutDir = path.join(distDir, 'raggiescript');
    fs.mkdirSync(rsscOutDir, { recursive: true });
    fs.copyFileSync(rsscSpecSrc, path.join(rsscOutDir, 'llms-raggiescript.txt'));
  }

  // 4B. Stage Help Studio v0.1.0 standalone `*.raggiesoft.dev` portals into `build/{raggiescript,finsharp}`!
  const rsscWebSrc = path.join(desktopAppsDir, 'raggiescript', 'help', 'out', 'web');
  const rsscSubOut = path.join(buildSubdomainsDir, 'raggiescript');
  if (syncCleanDirectory(rsscWebSrc, rsscSubOut)) {
    const rsscVpat = path.join(desktopAppsDir, 'raggiescript', 'help', 'out', 'raggiescript-help-vpat-2.5.html');
    if (fs.existsSync(rsscVpat)) {
      fs.copyFileSync(rsscVpat, path.join(rsscSubOut, 'vpat-2.5.html'));
    }
  }

  const finWebSrc = path.join(desktopAppsDir, 'finsharp', 'help', 'out', 'web');
  const finSubOut = path.join(buildSubdomainsDir, 'finsharp');
  if (syncCleanDirectory(finWebSrc, finSubOut)) {
    const finVpat = path.join(desktopAppsDir, 'finsharp', 'help', 'out', 'fin-financial-sharp-help-vpat-2.5.html');
    if (fs.existsSync(finVpat)) {
      fs.copyFileSync(finVpat, path.join(finSubOut, 'vpat-2.5.html'));
    }
  }

  // 5. Emit umbrella `dist/llms.txt` in 1:1 lockstep with `raggiesoftstudio.com` & `*.raggiesoft.dev`.
  const devLlmsTxt = [
    '# RaggieSoft Open-Source Code, Compilers & Studio Engineering Hub (https://raggiesoft.dev)',
    '',
    '> Official engineering portal behind RaggieSoft open-source web frameworks, compilers (`Fin#`, `RaggieScript`), free MIT creator IDEs (`Publishing Studio`, `Audio Studio`), and CC BY 4.0 schemas/AI skills for the proprietary RaggieSoft Studio B2B platform.',
    '',
    '## Dedicated `*.raggiesoft.dev` RaggieSoft Reference Portals & Top-Level Showcases',
    '- [RaggieSoft Switchable UI Shell Showcase (`/ui-shell`)](https://raggiesoft.dev/ui-shell): Live interactive `<rs-ui-shell>` sandbox & architecture reference across Windows static `/MT` Win32 C++20 (`RaggieSoftStudioShell.hpp` + `RaggieSoftStudioIcons.hpp`), Web & Hybrid `WebView2` (`raggiesoft-ui-shell.{js,css}`), and macOS SwiftUI (`RaggieSoftUiShell.swift`) ([Cold-Start Spec](https://raggiesoft.dev/ui-shell/llms-ui-shell.txt)).',
    '- [RaggieScript v0.1.0 RaggieSoft Reference Portal](https://raggiescript.raggiesoft.dev): Complete three-column searchable reference documenting cross-platform Windows/macOS/Linux C++20, `.NET 11` (`RaggieScript.Core`), and `ES2022` execution, UFCS chaining, ranges/slicing, destructuring/spread/pipes, `T[]`/`map<K,V>` & `T?` flow narrowing, `RSW700`-`RSW716` enum exhaustiveness, `raggiescript test --watch` & `repl`, Tier 1 Studio Plugins (`use studio.plugin;` / `plugin.*`), **RaggieScript MSI** (`RsscMsiCa.dll`), 23-method `archive.*`, `Audio Studio` (`use audio;`), `Publishing Studio` (`use publishing;`), `StoreScript`, and `Story Crossroads` across all 35 namespaces ([Portal llms.txt](https://raggiescript.raggiesoft.dev/llms.txt) | [Full Reference llms-full.txt](https://raggiescript.raggiesoft.dev/llms-full.txt)).',
    '- [Fin# (Financial Sharp) RaggieSoft Reference Portal](https://finsharp.raggiesoft.dev): Linear-type double-entry financial language (`Capital<T>`, `FIN0001`-`FIN0005`) with bidirectional narrative links to *The Eleventh Child* (`https://books.raggiesoft.com/aubrie`) ([Portal llms.txt](https://finsharp.raggiesoft.dev/llms.txt) | [Full Reference llms-full.txt](https://finsharp.raggiesoft.dev/llms-full.txt)).',
    '',
    '## RaggieSoft Studio — 8-Product Ecosystem (6 Enterprise B2B Workstations under Common Paper SLA v1.1 + 2 Free MIT Creator IDEs)',
    '- [RaggieSoft Studio Ecosystem Overview](https://raggiesoftstudio.com): Unified 8-product Windows x64 & ARM64 software delivery, compile-time WCAG 2.2 AA / PDF/UA-1 compliance, offline F1 help, training, localization, and digital publishing suite.',
    '- [All 8 Studio Products & Comparison Matrix](https://raggiesoftstudio.com/products)',
    '- [Shared Static C++20, Blueprints (.rsbp), 3-Tier Plugins & UI Shell Architecture](https://raggiesoftstudio.com/platform)',
    '- [Suite Executive & Procurement Brief](https://raggiesoftstudio.com/why-switch)',
    '- [Trust, 7-Layer Plugin Security, ADMX Group Policy & VPAT 2.5 Center](https://raggiesoftstudio.com/trust)',
    '- [Suite & Per-Product Licensing + Path to v1.0 GA](https://raggiesoftstudio.com/licensing)',
    '- [1. RaggieSoft Delivery Studio v0.1.0 (Flagship Workstation — Open Technical Preview 1 Available Now)](https://raggiesoftstudio.com/delivery-studio): Signed Windows `x64` & `ARM64` public release unifying `.msi`/`.msm`/`.mst`/`.msp` packaging, ~380 KB `.ico`-only Stage 1 Web EXE (`RsWebStub.exe`) -> Stage 2 `SetupWizard.exe`, air-gapped `OfflineDistribution = embedded` runtime prerequisite bundling, multilingual `.rslang` installations (`[Localization]` + `[Locale.*]`), Collector DVD Hubs (`disc-manifest.json`), Kiosks, Static-CDN App Shelves, **RaggieScript MSI** (`RsscMsiCa.dll`), `RsPatch.exe`, turnkey bundled white-label `RsUpdate.exe` (`[Upgrade] BundleUpdater = true`), plus free `MPL-2.0` **RaggieSoft Prism (`msiprism.exe`)** & **RaggieSoft Capsule (`rswsfx.exe`)**.',
    '- [2–6. Enterprise Studio Workstations (In Active Development)](https://raggiesoftstudio.com/products): Help Studio (`/help-studio`), Accessibility Studio (`/accessibility-studio`), Document Studio (`/document-studio`, `.rsdoc` `PDF/UA-1`), Training Studio (`/training-studio`), and Localization Studio (`/localization-studio`).',
    '- [7–8. Free MIT Creator Workstations](https://raggiesoftstudio.com/products#line-creator): Publishing Studio (`/publishing-studio`) and Audio Studio (`/audio-studio`).',
    '',
    '## RaggieSoft Labs (`/labs` & `/labs/finsharp`)',
    '- [RaggieSoft Labs Overview](https://raggiesoft.dev/labs)',
    '- [Fin# (Financial Sharp) Compiler Lab](https://raggiesoft.dev/labs/finsharp): Linear-type double-entry financial programming language enforcing conservation of capital at compile time (`FIN0001`).',
    '- [Fin# Cold-Start Compiler Blueprint](https://raggiesoft.dev/labs/finsharp/llms-finsharp.txt)',
    '',
    '## AI Agent Skills & Machine-Readable Endpoints',
    '- [RaggieSoft Studio 8-Product Ecosystem Summary](https://raggiesoftstudio.com/llms.txt)',
    '- [RaggieSoft Studio Complete Suite CLI & Schema Spec](https://raggiesoftstudio.com/llms-full.txt)',
    '- [RaggieSoft Studio Ecosystem Agent Skill (SKILL.md)](https://raggiesoftstudio.com/SKILL.md)',
    '- [Delivery Studio Full Schema Reference](https://raggiesoftstudio.com/delivery-studio/llms-full.txt)',
    '- [Delivery Studio Agent Skill (SKILL.md)](https://raggiesoftstudio.com/delivery-studio/SKILL.md)',
    '- [Help Studio Full Schema Reference](https://raggiesoftstudio.com/help-studio/llms-full.txt)',
    '- [Help Studio Agent Skill (SKILL.md)](https://raggiesoftstudio.com/help-studio/SKILL.md)',
    '- [Document Studio Full Schema Reference](https://raggiesoftstudio.com/document-studio/llms-full.txt)',
    '- [Document Studio Agent Skill (SKILL.md)](https://raggiesoftstudio.com/document-studio/SKILL.md)',
    '- [Publishing Studio Full Schema Reference](https://raggiesoftstudio.com/publishing-studio/llms-full.txt)',
    '- [Publishing Studio Agent Skill (SKILL.md)](https://raggiesoftstudio.com/publishing-studio/SKILL.md)',
    '- [Training Studio Full Schema Reference](https://raggiesoftstudio.com/training-studio/llms-full.txt)',
    '',
    '## Public GitHub Repositories (@raggiesoft)',
    '- https://github.com/raggiesoft/stardust-engine-cms',
    '- https://github.com/raggiesoft/storetrainer',
    '- https://github.com/raggiesoft/raggiesoft-deployment-tools',
    ''
  ].join('\n');
  fs.writeFileSync(path.join(distDir, 'llms.txt'), devLlmsTxt, 'utf8');

  // 6. Emit `sitemap.xml`, `robots.txt`, and IndexNow verification file.
  const today = new Date().toISOString().slice(0, 10);
  const sitemapXml = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    ...DEV_ROUTES.map((r) => {
      const loc = r.path === '/' ? `${SITE_ORIGIN}/` : `${SITE_ORIGIN}${r.path}`;
      const priority = r.path === '/' ? '1.0' : r.path.startsWith('/labs') ? '0.9' : '0.8';
      return `  <url><loc>${loc}</loc><lastmod>${today}</lastmod><priority>${priority}</priority></url>`;
    }),
    '</urlset>',
    ''
  ].join('\n');
  fs.writeFileSync(path.join(distDir, 'sitemap.xml'), sitemapXml, 'utf8');
  fs.writeFileSync(path.join(distDir, 'robots.txt'), `User-agent: *\nAllow: /\n\nSitemap: ${SITE_ORIGIN}/sitemap.xml\n`, 'utf8');
  fs.writeFileSync(path.join(distDir, `${INDEXNOW_KEY}.txt`), `${INDEXNOW_KEY}\n`, 'utf8');

  fs.rmSync(ssrDir, { recursive: true, force: true });
  console.log(`[prerender] Pre-rendered ${DEV_ROUTES.length} routes + /labs/finsharp/llms-finsharp.txt + /llms.txt + sitemap.xml for ${SITE_ORIGIN}`);
}

main().catch((err) => {
  console.error('[prerender] Fatal error:', err);
  process.exit(1);
});

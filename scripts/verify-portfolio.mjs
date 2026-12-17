import fs from 'node:fs';
import net from 'node:net';
import path from 'node:path';
import assert from 'node:assert/strict';
import { spawn, execFileSync } from 'node:child_process';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT_DIR = path.resolve(__dirname, '..');
const DIST_DIR = path.join(ROOT_DIR, 'dist');
const SNAPSHOTS_DIR = path.join(ROOT_DIR, 'public', 'snapshots');

const require = createRequire(import.meta.url);

function loadPlaywright() {
  const candidates = [
    'playwright',
    'D:/Kerja/three-js/node_modules/playwright',
    'D:/Kerja/Paboi/paboi_fe/node_modules/playwright',
  ];
  for (const candidate of candidates) {
    try {
      return require(candidate);
    } catch {
      // try next candidate
    }
  }
  throw new Error(
    'Playwright could not be resolved from local node_modules or D:/Kerja/three-js/node_modules/playwright.'
  );
}

const FORBIDDEN_BACKEND_TERMS = [
  'pabaoi_be',
  'paboi_be',
  'stunting_be',
  'postgresql',
  'postgres',
  'mongodb',
  'sqlite',
  'redis',
  'nestjs',
  'elysia',
  'express',
  'fastapi',
  'drizzle',
  'prisma',
  'mongoose',
  'uvicorn',
  'ccxt',
  'node.js',
  'rest api',
  'websocket',
];

const SCANNED_FILES = [
  'data/works.ts',
  'data/htmlReplicas.ts',
  'data/githubContributions.ts',
  'components/Projects.tsx',
  'components/WorkCard.tsx',
  'components/WorkSnapshotModal.tsx',
  'components/GitHubContributions.tsx',
  'components/Recognition.tsx',
  'components/Hero.tsx',
  'components/About.tsx',
  'components/Contact.tsx',
  'components/Navigation.tsx',
];

const NO_GRADIENT_FILES = [
  'App.tsx',
  'index.css',
  'data/htmlReplicas.ts',
  'components/Hero.tsx',
  'components/About.tsx',
  'components/TechStack.tsx',
  'components/Projects.tsx',
  'components/WorkCard.tsx',
  'components/WorkSnapshotModal.tsx',
  'components/GitHubContributions.tsx',
  'components/Recognition.tsx',
  'components/Contact.tsx',
  'components/Navigation.tsx',
  'components/SectionHUD.tsx',
  'components/CodeBlock.tsx',
  'pages/Home.tsx',
  'pages/BlogList.tsx',
  'pages/BlogPost.tsx',
];

function escapeRegex(value) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

function killProcessTree(proc) {
  if (!proc || proc.killed || !proc.pid) return;
  try {
    if (process.platform === 'win32') {
      execFileSync('taskkill', ['/pid', String(proc.pid), '/T', '/F'], {
        stdio: 'ignore',
      });
    } else {
      proc.kill('SIGKILL');
    }
  } catch {
    // process already exited
  }
}

function isPortAvailable(port, host = '127.0.0.1') {
  return new Promise((resolve) => {
    const srv = net.createServer();
    srv.unref();
    srv.on('error', () => resolve(false));
    srv.listen(port, host, () => {
      srv.close(() => resolve(true));
    });
  });
}

async function resolvePreviewPort(preferredPort = 4173) {
  if (await isPortAvailable(preferredPort, '127.0.0.1')) {
    return preferredPort;
  }
  return new Promise((resolve, reject) => {
    const srv = net.createServer();
    srv.unref();
    srv.on('error', reject);
    srv.listen(0, '127.0.0.1', () => {
      const addr = srv.address();
      const freePort = typeof addr === 'object' && addr ? addr.port : 0;
      srv.close((err) => (err ? reject(err) : resolve(freePort)));
    });
  });
}

async function waitForServer(url, proc, timeoutMs = 20000) {
  const deadline = Date.now() + timeoutMs;
  while (Date.now() < deadline) {
    if (proc && proc.exitCode !== null) {
      throw new Error(`Preview server exited prematurely with code ${proc.exitCode}`);
    }
    try {
      const res = await fetch(url);
      if (res.status === 200) {
        const html = await res.text();
        if (html.includes('BayuuPermana')) {
          return true;
        }
      }
    } catch {
      // retry until timeout
    }
    await new Promise((resolve) => setTimeout(resolve, 300));
  }
  throw new Error(`Timed out waiting for preview server at ${url}`);
}

async function runStaticChecks() {
  const { WORKS } = await import('../data/works.ts');
  const { HTML_REPLICAS } = await import('../data/htmlReplicas.ts');

  assert.equal(WORKS.length, 34, `Expected 34 works, got ${WORKS.length}`);

  const capturedWorks = WORKS.filter((w) => w.snapshotMethod === 'captured_ui');
  const htmlPopupWorks = WORKS.filter((w) => w.snapshotMethod === 'html_popup');
  const featuredWorks = WORKS.filter((w) => Boolean(w.featured));

  assert.equal(
    capturedWorks.length,
    20,
    `Expected 20 captured_ui works, got ${capturedWorks.length}`
  );
  assert.equal(
    htmlPopupWorks.length,
    14,
    `Expected 14 html_popup works, got ${htmlPopupWorks.length}`
  );
  assert.equal(
    Object.keys(HTML_REPLICAS).length,
    14,
    `Expected 14 HTML_REPLICAS entries, got ${Object.keys(HTML_REPLICAS).length}`
  );
  assert.equal(
    featuredWorks.length,
    8,
    `Expected 8 featured works, got ${featuredWorks.length}`
  );

  assert.equal(
    WORKS.some((w) => w.id === 'gizisync' || w.id === 'survey-apps'),
    false,
    'gizisync and survey-apps must be removed from WORKS'
  );
  assert.equal(
    Object.prototype.hasOwnProperty.call(HTML_REPLICAS, 'gizisync') ||
      Object.prototype.hasOwnProperty.call(HTML_REPLICAS, 'survey-apps'),
    false,
    'gizisync and survey-apps must be removed from HTML_REPLICAS'
  );
  assert.equal(
    fs.existsSync(path.join(SNAPSHOTS_DIR, 'gizisync.webp')) ||
      fs.existsSync(path.join(SNAPSHOTS_DIR, 'survey-apps.webp')),
    false,
    'gizisync.webp and survey-apps.webp must be deleted'
  );
  assert.ok(
    fs.existsSync(path.join(SNAPSHOTS_DIR, 'github-contributions.webp')),
    'Missing public/snapshots/github-contributions.webp'
  );
  assert.ok(
    fs.existsSync(path.join(ROOT_DIR, 'public/recognition/gemini-arena-winner.jpg')),
    'Missing public/recognition/gemini-arena-winner.jpg'
  );
  assert.ok(
    fs.existsSync(path.join(ROOT_DIR, 'public/recognition/gemini-arena-entry.jpg')),
    'Missing public/recognition/gemini-arena-entry.jpg'
  );
  for (const brandAsset of [
    'public/favicon.svg',
    'public/favicon-32x32.png',
    'public/apple-touch-icon.png',
    'public/og-image.png',
  ]) {
    assert.ok(fs.existsSync(path.join(ROOT_DIR, brandAsset)), `Missing ${brandAsset}`);
  }

  const uniqueIds = new Set(WORKS.map((w) => w.id));
  assert.equal(uniqueIds.size, 34, 'Duplicate work IDs detected in WORKS');

  const snapshotSizes = [];
  for (const work of WORKS) {
    assert.equal(
      work.snapshotImage,
      `${work.id}.webp`,
      `Work ${work.id} snapshotImage mismatch: ${work.snapshotImage}`
    );
    const snapshotPath = path.join(SNAPSHOTS_DIR, work.snapshotImage);
    assert.ok(
      fs.existsSync(snapshotPath),
      `Missing snapshot file: ${snapshotPath}`
    );
    const sizeBytes = fs.statSync(snapshotPath).size;
    assert.ok(
      sizeBytes > 0 && sizeBytes <= 150 * 1024,
      `Snapshot ${work.snapshotImage} size out of range (0..150KB): ${sizeBytes} bytes`
    );
    snapshotSizes.push({ id: work.id, sizeBytes });

    if (work.snapshotMethod === 'html_popup') {
      const html = HTML_REPLICAS[work.id];
      assert.ok(
        typeof html === 'string' && html.trim().length > 0,
        `Missing HTML_REPLICAS entry for html_popup work "${work.id}"`
      );
      assert.ok(
        !/<script[^>]+src=/i.test(html),
        `External <script src> found in HTML_REPLICAS["${work.id}"]`
      );
      assert.ok(
        !/<link[^>]+href=["']https?:/i.test(html),
        `External <link> found in HTML_REPLICAS["${work.id}"]`
      );
      assert.ok(
        !/<img[^>]+src=["']https?:/i.test(html),
        `External <img> found in HTML_REPLICAS["${work.id}"]`
      );
      assert.ok(
        !/url\(\s*['"]?https?:/i.test(html),
        `External CSS url() found in HTML_REPLICAS["${work.id}"]`
      );
    }
  }

  const emojiRegex = /\p{Extended_Pictographic}/u;
  const forbiddenMatches = [];
  const emojiMatches = [];
  const dashMatches = [];
  const gradientMatches = [];

  for (const relPath of SCANNED_FILES) {
    const absPath = path.join(ROOT_DIR, relPath);
    const content = fs.readFileSync(absPath, 'utf8');

    for (const term of FORBIDDEN_BACKEND_TERMS) {
      const pattern = new RegExp(
        `(?<![a-z0-9_])${escapeRegex(term)}(?![a-z0-9_])`,
        'i'
      );
      if (pattern.test(content)) {
        forbiddenMatches.push({ file: relPath, term });
      }
    }

    const emojiMatch = content.match(emojiRegex);
    if (emojiMatch) {
      emojiMatches.push({ file: relPath, char: emojiMatch[0] });
    }

    if (/[—–]/.test(content)) {
      dashMatches.push(relPath);
    }
  }

  for (const relPath of NO_GRADIENT_FILES) {
    const absPath = path.join(ROOT_DIR, relPath);
    const content = fs.readFileSync(absPath, 'utf8');
    if (/bg-gradient-|linear-gradient|radial-gradient|conic-gradient/i.test(content)) {
      gradientMatches.push(relPath);
    }
  }

  const contactSrc = fs.readFileSync(path.join(ROOT_DIR, 'components/Contact.tsx'), 'utf8');
  assert.equal(
    /\bTwitter\b/.test(contactSrc),
    false,
    'Twitter icon reference still exists in components/Contact.tsx'
  );
  assert.ok(
    /\bXLogo\b/.test(contactSrc),
    'Expected XLogo from @phosphor-icons/react in components/Contact.tsx'
  );

  assert.equal(
    forbiddenMatches.length,
    0,
    `Forbidden backend terms found: ${JSON.stringify(forbiddenMatches)}`
  );
  assert.equal(
    emojiMatches.length,
    0,
    `Emojis found in scanned files: ${JSON.stringify(emojiMatches)}`
  );
  assert.equal(
    dashMatches.length,
    0,
    `Em-dashes or en-dashes found in scanned files: ${JSON.stringify(dashMatches)}`
  );
  assert.equal(
    gradientMatches.length,
    0,
    `Color gradients found in files: ${JSON.stringify(gradientMatches)}`
  );

  // Verify dist/ bundle & SSG outputs
  const indexHtmlPath = path.join(DIST_DIR, 'index.html');
  assert.ok(fs.existsSync(indexHtmlPath), 'dist/index.html is missing');
  const blogHtmlExists =
    fs.existsSync(path.join(DIST_DIR, 'blog.html')) ||
    fs.existsSync(path.join(DIST_DIR, 'blog', 'index.html'));
  assert.ok(blogHtmlExists, 'dist blog HTML page is missing');

  const indexHtml = fs.readFileSync(indexHtmlPath, 'utf8');
  assert.ok(
    indexHtml.includes('/Bayu/favicon.svg'),
    'dist/index.html is missing /Bayu/favicon.svg'
  );
  assert.equal(
    indexHtml.includes('vite.svg'),
    false,
    'dist/index.html still references vite.svg'
  );

  // Verify HTML_REPLICAS document markup is not embedded in dist/index.html or initial JS chunks
  const replicaDocMarkers = Object.values(HTML_REPLICAS).map((html) => {
    const titleMatch = html.match(/<title>([^<]+)<\/title>/i);
    return titleMatch ? `<title>${titleMatch[1]}</title>` : html.slice(0, 64);
  });

  const indexDoctypeCount = (indexHtml.match(/<!doctype\s+html>/gi) || []).length;
  assert.equal(
    indexDoctypeCount,
    1,
    `Expected exactly 1 <!doctype html> in dist/index.html, found ${indexDoctypeCount}`
  );

  for (const marker of replicaDocMarkers) {
    assert.ok(
      !indexHtml.includes(marker),
      `dist/index.html unexpectedly contains HTML_REPLICAS markup: ${marker}`
    );
  }

  const assetsDir = path.join(DIST_DIR, 'assets');
  assert.ok(fs.existsSync(assetsDir), 'dist/assets directory is missing');
  const assetFiles = fs.readdirSync(assetsDir);

  const forbiddenLegacyPngs = ['barito', 'fintrack', 'water'];
  const leakedLegacyAssets = assetFiles.filter((file) => {
    const lower = file.toLowerCase();
    return (
      lower.endsWith('.png') &&
      forbiddenLegacyPngs.some((prefix) => lower.startsWith(prefix))
    );
  });
  assert.equal(
    leakedLegacyAssets.length,
    0,
    `Unused legacy PNGs found in dist/assets/: ${leakedLegacyAssets.join(', ')}`
  );

  const htmlReplicasChunkFile = assetFiles.find((file) =>
    /^htmlReplicas-.*\.js$/i.test(file)
  );
  const modalChunkFile = assetFiles.find((file) =>
    /^WorkSnapshotModal-.*\.js$/i.test(file)
  );
  assert.ok(
    htmlReplicasChunkFile,
    'Expected code-split htmlReplicas-*.js chunk in dist/assets/'
  );
  assert.ok(
    modalChunkFile,
    'Expected code-split WorkSnapshotModal-*.js chunk in dist/assets/'
  );

  const splitReplicaChunkContent = fs.readFileSync(
    path.join(assetsDir, htmlReplicasChunkFile),
    'utf8'
  );
  assert.ok(
    /<!doctype\s+html>/i.test(splitReplicaChunkContent),
    `Expected ${htmlReplicasChunkFile} to contain HTML_REPLICAS document markup`
  );

  // Extract initial homepage script srcs from dist/index.html
  const initialScriptSrcs = [
    ...indexHtml.matchAll(/<script[^>]+src=["']([^"']+)["']/gi),
  ].map((m) => m[1]);

  assert.ok(
    initialScriptSrcs.length > 0,
    'No initial <script src> entries found in dist/index.html'
  );

  for (const src of initialScriptSrcs) {
    const fileName = path.basename(src.split('?')[0]);
    const chunkPath = path.join(assetsDir, fileName);
    if (fs.existsSync(chunkPath)) {
      const chunkContent = fs.readFileSync(chunkPath, 'utf8');
      assert.ok(
        !/<!doctype\s+html>/i.test(chunkContent),
        `Initial homepage JS bundle ${fileName} unexpectedly embeds <!doctype html> replica markup`
      );
      for (const marker of replicaDocMarkers) {
        assert.ok(
          !chunkContent.includes(marker),
          `Initial homepage JS bundle ${fileName} unexpectedly embeds HTML_REPLICAS markup: ${marker}`
        );
      }
    }
  }

  const maxSnapshotKb = (
    Math.max(...snapshotSizes.map((s) => s.sizeBytes)) / 1024
  ).toFixed(1);
  const minSnapshotKb = (
    Math.min(...snapshotSizes.map((s) => s.sizeBytes)) / 1024
  ).toFixed(1);
  const totalSnapshotKb = (
    snapshotSizes.reduce((acc, s) => acc + s.sizeBytes, 0) / 1024
  ).toFixed(1);

  return {
    WORKS,
    HTML_REPLICAS,
    totalWorks: WORKS.length,
    capturedCount: capturedWorks.length,
    htmlPopupCount: htmlPopupWorks.length,
    featuredCount: featuredWorks.length,
    snapshotStats: {
      count: snapshotSizes.length,
      minKb: Number(minSnapshotKb),
      maxKb: Number(maxSnapshotKb),
      totalKb: Number(totalSnapshotKb),
    },
    assetFiles,
    initialScriptSrcs,
  };
}

async function verifyViewport(browser, viewportSpec, WORKS, { origin, baseUrl }) {
  const context = await browser.newContext({
    viewport: { width: viewportSpec.width, height: viewportSpec.height },
  });
  const page = await context.newPage();

  const consoleErrors = [];
  const pageErrors = [];
  const failedLocalResponses = [];
  const failedExternalResponses = [];
  const failedRequests = [];

  page.on('console', (msg) => {
    if (msg.type() === 'error') {
      consoleErrors.push({
        text: msg.text(),
        url: msg.location()?.url || '',
      });
    }
  });
  page.on('pageerror', (err) => {
    pageErrors.push(err.message);
  });
  page.on('response', (res) => {
    const url = res.url();
    if (res.status() >= 400) {
      if (url.startsWith(origin)) {
        failedLocalResponses.push({ url, status: res.status() });
      } else {
        failedExternalResponses.push({ url, status: res.status() });
      }
    }
  });
  page.on('requestfailed', (req) => {
    const url = req.url();
    if (url.startsWith(origin)) {
      failedRequests.push({
        url,
        reason: req.failure()?.errorText || 'unknown',
      });
    }
  });

  await page.goto(baseUrl, { waitUntil: 'networkidle' });

  // 1. Zero horizontal overflow & zero iframes & 8 featured cards & navbar logo on initial load
  const initialMetrics = await page.evaluate(() => {
    const navLogo = document.querySelector('nav a img');
    return {
      scrollWidth: document.documentElement.scrollWidth,
      innerWidth: window.innerWidth,
      iframeCount: document.querySelectorAll('iframe').length,
      cardCount: document.querySelectorAll('#projects article').length,
      initialDark: document.documentElement.classList.contains('dark'),
      navLogoLoaded: Boolean(navLogo && navLogo.complete && navLogo.naturalWidth > 0),
    };
  });

  assert.ok(
    initialMetrics.navLogoLoaded,
    `[${viewportSpec.name}] Navbar brand logo failed to load`
  );

  assert.ok(
    initialMetrics.scrollWidth <= initialMetrics.innerWidth,
    `[${viewportSpec.name}] Initial horizontal overflow: scrollWidth=${initialMetrics.scrollWidth} > innerWidth=${initialMetrics.innerWidth}`
  );
  assert.equal(
    initialMetrics.iframeCount,
    0,
    `[${viewportSpec.name}] Expected 0 iframes on initial load, got ${initialMetrics.iframeCount}`
  );
  assert.equal(
    initialMetrics.cardCount,
    8,
    `[${viewportSpec.name}] Expected 8 featured cards on initial load, got ${initialMetrics.cardCount}`
  );

  // 2. Click "Show All 34 Visual Works" and verify all 34 cards + image loading
  const showAllBtn = page.locator('#projects button', {
    hasText: 'Show All 34 Visual Works',
  });
  await showAllBtn.scrollIntoViewIfNeeded();
  await showAllBtn.click();

  await page.waitForFunction(
    () => document.querySelectorAll('#projects article').length === 34
  );

  const cardCountAfterExpand = await page
    .locator('#projects article')
    .count();
  assert.equal(cardCountAfterExpand, 34);

  // Trigger lazy-loaded images by scrolling each card into view
  const totalImages = await page.locator('#projects article img').count();
  assert.equal(totalImages, 34);
  for (let i = 0; i < totalImages; i++) {
    await page
      .locator('#projects article img')
      .nth(i)
      .scrollIntoViewIfNeeded();
  }
  await page.waitForFunction(() => {
    const imgs = [...document.querySelectorAll('#projects article img')];
    return imgs.length === 34 && imgs.every((img) => img.complete && img.naturalWidth > 0);
  });

  const brokenGridImages = await page.evaluate(() => {
    return [...document.querySelectorAll('#projects article img')]
      .filter((img) => !img.complete || img.naturalWidth <= 0)
      .map((img) => img.getAttribute('src'));
  });
  assert.equal(
    brokenGridImages.length,
    0,
    `[${viewportSpec.name}] Broken grid images: ${JSON.stringify(brokenGridImages)}`
  );

  // 3. Category filter pills
  const categoryChecks = [
    { label: 'Web Apps', category: 'web' },
    { label: 'Dashboards', category: 'dashboard' },
    { label: 'Healthcare', category: 'healthcare' },
    { label: 'Mobile & Desktop', category: 'mobile_desktop' },
    { label: '3D & Creative', category: 'creative_3d' },
    { label: 'All', category: 'all' },
  ];

  for (const check of categoryChecks) {
    const expectedCount =
      check.category === 'all'
        ? WORKS.length
        : WORKS.filter((w) => w.category === check.category).length;

    const pill = page.locator('#projects [role="group"] button', {
      hasText: `${check.label} (${expectedCount})`,
    });
    await pill.click();
    const visibleCount = await page.locator('#projects article').count();
    assert.equal(
      visibleCount,
      expectedCount,
      `[${viewportSpec.name}] Category "${check.label}" expected ${expectedCount} cards, got ${visibleCount}`
    );
  }

  // 4. Search input: "PABOI"
  const searchInput = page.locator('input[aria-label="Search visual works"]');
  await searchInput.fill('PABOI');
  const paboiTitles = await page
    .locator('#projects article h3')
    .allTextContents();
  assert.deepEqual(
    paboiTitles,
    ['SATU PABOI Web Portal', 'SATU PABOI Mobile App'],
    `[${viewportSpec.name}] Search "PABOI" returned unexpected titles: ${JSON.stringify(paboiTitles)}`
  );

  const paboiText = await page.locator('#projects').innerText();
  assert.ok(
    !/pabaoi_be|paboi_be/i.test(paboiText),
    `[${viewportSpec.name}] Backend repo reference leaked in #projects text`
  );

  // Clear search
  await page.locator('button[aria-label="Clear search query"]').click();

  // 5. Open a captured_ui work (paboi-web)
  await page.locator('button[aria-label="Preview SATU PABOI Web Portal"]').click();
  const dialog = page.locator('[role="dialog"][aria-modal="true"]');
  await dialog.waitFor({ state: 'visible' });

  const capturedImgOk = await dialog.locator('img').evaluate((img) => {
    return img.complete && img.naturalWidth > 0;
  });
  assert.ok(
    capturedImgOk,
    `[${viewportSpec.name}] captured_ui modal image failed to load`
  );

  const modalOverflowCaptured = await page.evaluate(
    () => document.documentElement.scrollWidth <= window.innerWidth
  );
  assert.ok(
    modalOverflowCaptured,
    `[${viewportSpec.name}] Horizontal overflow while captured_ui modal open`
  );

  // Close via Escape
  await page.keyboard.press('Escape');
  await dialog.waitFor({ state: 'detached' });

  // 6. Open html_popup work (emp-dash) -> verify iframe[srcdoc], internal scrollWidth <= clientWidth,
  //    Snapshot View toggle, Next/Prev navigation, Escape + Close button
  await searchInput.fill('AttendTrack');
  await page.locator('button[aria-label="Preview AttendTrack Workforce"]').click();
  await dialog.waitFor({ state: 'visible' });

  const iframeLocator = dialog.locator('iframe[srcdoc]');
  await iframeLocator.waitFor({ state: 'visible' });
  const iframeHandle = await iframeLocator.elementHandle();
  const frame = await iframeHandle.contentFrame();
  assert.ok(frame, `[${viewportSpec.name}] Could not attach to emp-dash iframe contentFrame`);
  await frame.waitForLoadState('load');

  const empDashFrameMetrics = await frame.evaluate(() => ({
    scrollWidth: document.documentElement.scrollWidth,
    clientWidth: document.documentElement.clientWidth,
  }));
  assert.ok(
    empDashFrameMetrics.scrollWidth <= empDashFrameMetrics.clientWidth,
    `[${viewportSpec.name}] emp-dash iframe horizontal overflow: scrollWidth=${empDashFrameMetrics.scrollWidth} > clientWidth=${empDashFrameMetrics.clientWidth}`
  );

  // Toggle to Snapshot View
  await dialog.locator('button[role="tab"]', { hasText: 'Snapshot View' }).click();
  const snapshotTabImgOk = await dialog.locator('img').evaluate((img) => {
    return img.complete && img.naturalWidth > 0;
  });
  assert.ok(
    snapshotTabImgOk,
    `[${viewportSpec.name}] Snapshot View image in html_popup modal failed to load`
  );

  // Toggle back to HTML Popup Preview
  await dialog.locator('button[role="tab"]', { hasText: 'HTML Popup Preview' }).click();
  await iframeLocator.waitFor({ state: 'visible' });

  // Close via Close button
  await dialog.locator('button[aria-label="Close preview modal"]').click();
  await dialog.waitFor({ state: 'detached' });

  // Clear search, test diabot-vue + Next/Prev cycling across filtered works
  await page.locator('button[aria-label="Clear search query"]').click();
  await page.locator('button[aria-label="Preview Diabot Vue Care"]').click();
  await dialog.waitFor({ state: 'visible' });

  const diabotIframeHandle = await dialog
    .locator('iframe[srcdoc]')
    .elementHandle();
  const diabotFrame = await diabotIframeHandle.contentFrame();
  assert.ok(diabotFrame, `[${viewportSpec.name}] Could not attach to diabot-vue iframe contentFrame`);
  await diabotFrame.waitForLoadState('load');

  const diabotFrameMetrics = await diabotFrame.evaluate(() => ({
    scrollWidth: document.documentElement.scrollWidth,
    clientWidth: document.documentElement.clientWidth,
  }));
  assert.ok(
    diabotFrameMetrics.scrollWidth <= diabotFrameMetrics.clientWidth,
    `[${viewportSpec.name}] diabot-vue iframe horizontal overflow: scrollWidth=${diabotFrameMetrics.scrollWidth} > clientWidth=${diabotFrameMetrics.clientWidth}`
  );

  const titleBeforeNav = await dialog.locator('#snapshot-modal-title').textContent();
  assert.equal(titleBeforeNav, 'Diabot Vue Care');

  await dialog.locator('button[aria-label="Next work"]').click();
  const titleAfterNext = await dialog.locator('#snapshot-modal-title').textContent();
  assert.notEqual(
    titleAfterNext,
    titleBeforeNav,
    `[${viewportSpec.name}] Next button did not advance to another work`
  );

  await dialog.locator('button[aria-label="Previous work"]').click();
  const titleAfterPrev = await dialog.locator('#snapshot-modal-title').textContent();
  assert.equal(
    titleAfterPrev,
    titleBeforeNav,
    `[${viewportSpec.name}] Previous button did not return to Diabot Vue Care`
  );

  await page.keyboard.press('Escape');
  await dialog.waitFor({ state: 'detached' });

  // Regression check: trading-bot-ui opens as html_popup with >= 10 <rect> candles in <svg> and no DISCONNECTED text
  await page.locator('button[aria-label="Preview Trading Bot Chart UI"]').click();
  await dialog.waitFor({ state: 'visible' });

  const tradingIframeHandle = await dialog
    .locator('iframe[srcdoc]')
    .elementHandle();
  assert.ok(
    tradingIframeHandle,
    `[${viewportSpec.name}] Expected trading-bot-ui to render iframe[srcdoc]`
  );
  const tradingFrame = await tradingIframeHandle.contentFrame();
  assert.ok(
    tradingFrame,
    `[${viewportSpec.name}] Could not attach to trading-bot-ui iframe contentFrame`
  );
  await tradingFrame.waitForLoadState('load');

  const tradingFrameMetrics = await tradingFrame.evaluate(() => {
    const svgRects = document.querySelectorAll('svg rect').length;
    const bodyText = document.body?.innerText || '';
    return {
      scrollWidth: document.documentElement.scrollWidth,
      clientWidth: document.documentElement.clientWidth,
      svgRectCount: svgRects,
      hasDisconnectedText: /DISCONNECTED/i.test(bodyText),
    };
  });
  assert.ok(
    tradingFrameMetrics.scrollWidth <= tradingFrameMetrics.clientWidth,
    `[${viewportSpec.name}] trading-bot-ui iframe horizontal overflow: scrollWidth=${tradingFrameMetrics.scrollWidth} > clientWidth=${tradingFrameMetrics.clientWidth}`
  );
  assert.ok(
    tradingFrameMetrics.svgRectCount >= 10,
    `[${viewportSpec.name}] Expected >= 10 <rect> candles inside trading-bot-ui SVG, got ${tradingFrameMetrics.svgRectCount}`
  );
  assert.equal(
    tradingFrameMetrics.hasDisconnectedText,
    false,
    `[${viewportSpec.name}] Unexpected DISCONNECTED text found in trading-bot-ui replica`
  );

  await page.keyboard.press('Escape');
  await dialog.waitFor({ state: 'detached' });

  // 6b. Verify Recognition section (Google Indonesia Gemini Arena + local images)
  const recognitionSection = page.locator('#recognition');
  await recognitionSection.scrollIntoViewIfNeeded();
  const recognitionImgs = recognitionSection.locator('article img');
  const recognitionImgCount = await recognitionImgs.count();
  assert.equal(recognitionImgCount, 2, `[${viewportSpec.name}] Expected 2 recognition images`);
  for (let i = 0; i < recognitionImgCount; i++) {
    await recognitionImgs.nth(i).scrollIntoViewIfNeeded();
  }
  await page.waitForFunction(() => {
    const imgs = [...document.querySelectorAll('#recognition article img')];
    return imgs.length === 2 && imgs.every((img) => img.complete && img.naturalWidth > 0);
  });
  const recognitionText = await recognitionSection.innerText();
  assert.ok(recognitionText.includes('Gemini Arena'), `[${viewportSpec.name}] Missing Gemini Arena recognition heading`);
  assert.ok(
    (await recognitionSection.locator('a[href*="DV2VfFjEp2Z"]').count()) === 1 &&
      (await recognitionSection.locator('a[href*="DS90jT8ksRe"]').count()) === 1,
    `[${viewportSpec.name}] Missing Instagram post links in Recognition section`
  );

  // 6c. Verify GitHub Contributions section + Snapshot modal
  const contribSection = page.locator('#contributions');
  await contribSection.scrollIntoViewIfNeeded();
  const contribText = await contribSection.innerText();
  assert.ok(contribText.includes('2,981'), `[${viewportSpec.name}] Missing 2,981 contributions count`);
  const heatmapCells = await contribSection.locator('[role="grid"] button').count();
  assert.ok(heatmapCells >= 360, `[${viewportSpec.name}] Expected >= 360 heatmap day cells, got ${heatmapCells}`);

  await contribSection.locator('button', { hasText: 'View Snapshot' }).click();
  const ghDialog = page.locator('[role="dialog"][aria-labelledby="github-snapshot-title"]');
  await ghDialog.waitFor({ state: 'visible' });
  const ghSnapshotOk = await ghDialog.locator('img').evaluate((img) => img.complete && img.naturalWidth > 0);
  assert.ok(ghSnapshotOk, `[${viewportSpec.name}] GitHub contributions snapshot image failed to load`);
  await page.keyboard.press('Escape');
  await ghDialog.waitFor({ state: 'detached' });

  // 6d. Verify Contact X.com logo link
  const xLink = page.locator('#contact a[href="https://x.com/4beyu"][aria-label="X.com"]');
  assert.equal(await xLink.count(), 1, `[${viewportSpec.name}] Expected X.com link in Contact`);
  assert.equal(await xLink.locator('svg').count(), 1, `[${viewportSpec.name}] Expected X.com SVG logo in Contact`);

  // 7. Light/Dark mode toggle
  const themeToggle = page.locator('button[aria-label="Toggle theme"]');
  const wasDark = await page.evaluate(() =>
    document.documentElement.classList.contains('dark')
  );
  await themeToggle.click();
  const afterFirstToggle = await page.evaluate(() =>
    document.documentElement.classList.contains('dark')
  );
  assert.notEqual(
    afterFirstToggle,
    wasDark,
    `[${viewportSpec.name}] Theme toggle did not change dark class`
  );

  const lightModeOverflow = await page.evaluate(
    () => document.documentElement.scrollWidth <= window.innerWidth
  );
  assert.ok(
    lightModeOverflow,
    `[${viewportSpec.name}] Horizontal overflow after theme toggle`
  );

  await themeToggle.click();
  const afterSecondToggle = await page.evaluate(() =>
    document.documentElement.classList.contains('dark')
  );
  assert.equal(
    afterSecondToggle,
    wasDark,
    `[${viewportSpec.name}] Second theme toggle did not restore original theme`
  );

  await context.close();

  return {
    viewport: `${viewportSpec.width}x${viewportSpec.height}`,
    initialMetrics,
    expandedCardCount: cardCountAfterExpand,
    brokenGridImages: brokenGridImages.length,
    empDashFrameMetrics,
    diabotFrameMetrics,
    tradingFrameMetrics,
    themeToggleVerified: true,
    consoleErrors,
    pageErrors,
    failedLocalResponses,
    failedExternalResponses,
    failedRequests,
  };
}

async function verifyAllHtmlReplicasMobile(browser, HTML_REPLICAS) {
  const context = await browser.newContext({
    viewport: { width: 334, height: 340 },
  });
  const page = await context.newPage();
  const results = [];

  for (const [id, html] of Object.entries(HTML_REPLICAS)) {
    await page.setContent(html, { waitUntil: 'load' });
    const metrics = await page.evaluate(() => ({
      scrollWidth: document.documentElement.scrollWidth,
      clientWidth: document.documentElement.clientWidth,
    }));
    assert.ok(
      metrics.scrollWidth <= metrics.clientWidth,
      `HTML_REPLICAS["${id}"] overflowed mobile iframe width (334px): scrollWidth=${metrics.scrollWidth} > clientWidth=${metrics.clientWidth}`
    );
    results.push({ id, ...metrics });
  }

  await context.close();
  return results;
}

async function main() {
  const staticSummary = await runStaticChecks();
  const { chromium } = loadPlaywright();

  const previewPort = await resolvePreviewPort(4173);
  const origin = `http://127.0.0.1:${previewPort}`;
  const baseUrl = `${origin}/Bayu/`;
  const viteBin = path.join(ROOT_DIR, 'node_modules', 'vite', 'bin', 'vite.js');

  const previewProc = spawn(
    process.execPath,
    [
      viteBin,
      'preview',
      '--base=/Bayu/',
      '--host',
      '127.0.0.1',
      '--port',
      String(previewPort),
      '--strictPort',
    ],
    {
      cwd: ROOT_DIR,
      stdio: ['ignore', 'pipe', 'pipe'],
    }
  );

  let previewLogs = '';
  previewProc.stdout?.on('data', (chunk) => {
    previewLogs += chunk.toString();
  });
  previewProc.stderr?.on('data', (chunk) => {
    previewLogs += chunk.toString();
  });

  let browser;
  try {
    await waitForServer(baseUrl, previewProc);
    browser = await chromium.launch({ headless: true });

    const desktopReport = await verifyViewport(
      browser,
      { name: 'desktop', width: 1280, height: 800 },
      staticSummary.WORKS,
      { origin, baseUrl }
    );
    const mobileReport = await verifyViewport(
      browser,
      { name: 'mobile', width: 390, height: 844 },
      staticSummary.WORKS,
      { origin, baseUrl }
    );
    const replicaMobileChecks = await verifyAllHtmlReplicasMobile(
      browser,
      staticSummary.HTML_REPLICAS
    );

    const hasRuntimeErrors =
      desktopReport.consoleErrors.length > 0 ||
      desktopReport.pageErrors.length > 0 ||
      desktopReport.failedLocalResponses.length > 0 ||
      desktopReport.failedRequests.length > 0 ||
      mobileReport.consoleErrors.length > 0 ||
      mobileReport.pageErrors.length > 0 ||
      mobileReport.failedLocalResponses.length > 0 ||
      mobileReport.failedRequests.length > 0;

    const output = {
      status: hasRuntimeErrors ? 'FAIL' : 'PASS',
      previewUrl: baseUrl,
      previewPort,
      static: {
        totalWorks: staticSummary.totalWorks,
        capturedCount: staticSummary.capturedCount,
        htmlPopupCount: staticSummary.htmlPopupCount,
        featuredCount: staticSummary.featuredCount,
        snapshotStats: staticSummary.snapshotStats,
        distAssetCount: staticSummary.assetFiles.length,
        initialScriptSrcs: staticSummary.initialScriptSrcs,
        splitChunksPresent: true,
        forbiddenTermsMatches: 0,
        emojiMatches: 0,
        leakedLegacyPngs: 0,
      },
      browser: {
        desktop: desktopReport,
        mobile: mobileReport,
        allHtmlReplicasMobile334pxCount: replicaMobileChecks.length,
        allHtmlReplicasMobileOverflowCount: 0,
      },
    };

    console.log(JSON.stringify(output, null, 2));

    assert.equal(
      hasRuntimeErrors,
      false,
      'Runtime errors or failed local responses detected (see JSON report above).'
    );
  } catch (err) {
    console.error('Portfolio verification failed:', err);
    if (previewLogs.trim()) {
      console.error('Preview server logs:\n', previewLogs);
    }
    process.exitCode = 1;
  } finally {
    if (browser) {
      await browser.close();
    }
    killProcessTree(previewProc);
  }
}

main();

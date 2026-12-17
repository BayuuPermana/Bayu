import fs from 'node:fs';
import path from 'node:path';
import os from 'node:os';
import http from 'node:http';
import { spawn, execFileSync } from 'node:child_process';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT_DIR = path.resolve(__dirname, '..');
const OUTPUT_DIR = path.join(ROOT_DIR, 'public', 'snapshots');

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
  throw new Error('Playwright could not be resolved from local node_modules or D:/Kerja/three-js/node_modules/playwright.');
}

const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.mjs': 'application/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.json': 'application/json; charset=utf-8',
  '.woff2': 'font/woff2',
  '.woff': 'font/woff',
  '.ttf': 'font/ttf',
  '.ico': 'image/x-icon',
};

function startStaticServer(rootDir, { spaFallback = true } = {}) {
  return new Promise((resolve) => {
    const server = http.createServer((req, res) => {
      const reqUrl = decodeURIComponent((req.url || '/').split('?')[0]);
      const rel = reqUrl.replace(/^\/+/, '');
      let filePath = path.join(rootDir, rel === '' ? 'index.html' : rel);

      if (!fs.existsSync(filePath) || fs.statSync(filePath).isDirectory()) {
        if (fs.existsSync(filePath + '.html')) {
          filePath += '.html';
        } else if (fs.existsSync(path.join(filePath, 'index.html'))) {
          filePath = path.join(filePath, 'index.html');
        } else if (spaFallback && fs.existsSync(path.join(rootDir, 'index.html'))) {
          filePath = path.join(rootDir, 'index.html');
        } else {
          res.writeHead(404);
          res.end('Not found');
          return;
        }
      }

      const ext = path.extname(filePath).toLowerCase();
      res.writeHead(200, { 'Content-Type': MIME_TYPES[ext] || 'application/octet-stream' });
      fs.createReadStream(filePath).pipe(res);
    });

    server.listen(0, '127.0.0.1', () => {
      const address = server.address();
      resolve({ server, port: address.port });
    });
  });
}

function killProcessTree(proc) {
  if (!proc || proc.killed || !proc.pid) return;
  try {
    if (process.platform === 'win32') {
      execFileSync('taskkill', ['/pid', String(proc.pid), '/T', '/F'], { stdio: 'ignore' });
    } else {
      proc.kill('SIGKILL');
    }
  } catch {
    // ignore already-exited processes
  }
}

async function waitForServer(url, timeoutMs = 15000) {
  const deadline = Date.now() + timeoutMs;
  while (Date.now() < deadline) {
    try {
      const res = await fetch(url);
      if (res.status < 500) return true;
    } catch {
      // retry until timeout
    }
    await new Promise((r) => setTimeout(r, 350));
  }
  return false;
}

function fetchGitHubRaw(repoPath) {
  return execFileSync(
    'gh',
    ['api', '-H', 'Accept: application/vnd.github.raw', `repos/${repoPath}`],
    { encoding: 'buffer', maxBuffer: 25 * 1024 * 1024 }
  );
}

function convertPngsToWebpWithPillow(jobs, tmpDir) {
  const manifestPath = path.join(tmpDir, 'pillow_jobs.json');
  fs.writeFileSync(manifestPath, JSON.stringify(jobs, null, 2), 'utf8');

  const pyScript = `
import json
from pathlib import Path
from PIL import Image, ImageOps

jobs = json.loads(Path(r"""${manifestPath}""").read_text(encoding="utf-8"))
for job in jobs:
    src = Path(job["src"])
    dst = Path(job["dst"])
    mode = job.get("mode", "fit")
    centering = tuple(job.get("centering", [0.5, 0.5]))
    bg = tuple(job.get("bg", [255, 255, 255]))

    with Image.open(src) as im:
        rgb = im.convert("RGB")
        if rgb.size == (960, 600):
            out = rgb
        elif mode == "pad":
            out = ImageOps.pad(rgb, (960, 600), method=Image.Resampling.LANCZOS, color=bg)
        else:
            out = ImageOps.fit(rgb, (960, 600), method=Image.Resampling.LANCZOS, centering=centering)

        quality = 82
        out.save(dst, "WEBP", quality=quality, method=6)
        while dst.stat().st_size > 150 * 1024 and quality > 50:
            quality -= 6
            out.save(dst, "WEBP", quality=quality, method=6)
`;

  execFileSync('python', ['-c', pyScript], { stdio: 'inherit' });
}

async function main() {
  fs.mkdirSync(OUTPUT_DIR, { recursive: true });

  const { WORKS } = await import('../data/works.ts');
  const { HTML_REPLICAS } = await import('../data/htmlReplicas.ts');
  const { chromium } = loadPlaywright();

  const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), 'bayu-snapshots-'));
  const pillowJobs = [];
  const report = [];

  const EXISTING_LOCAL = {
    barito: { src: path.join(ROOT_DIR, 'components/img/barito.png'), mode: 'pad', bg: [11, 25, 54], source: 'local-png' },
    fintrack: { src: path.join(ROOT_DIR, 'components/img/fintrack.png'), mode: 'pad', bg: [248, 250, 252], source: 'local-png' },
    'water-monitoring': { src: path.join(ROOT_DIR, 'components/img/Water.png'), mode: 'pad', bg: [244, 246, 249], source: 'local-png' },
    'fajr-diorama': { src: 'D:/Kerja/three-js/screenshot_lowpoly_iso.png', mode: 'fit', centering: [0.5, 0.5], source: 'local-png' },
    'simrs-ui': { src: 'D:/Kerja/simrs/recordings/browser-audit/casemix_workspace-desktop.png', mode: 'fit', centering: [0.5, 0.0], source: 'local-png' },
  };

  const GITHUB_PNGS = {
    'seduh-senja': { repoPath: 'BayuuPermana/CafeApp/contents/docs/screenshots/02-step1-sugeng-rawuh.png', mode: 'fit', centering: [0.5, 0.5] },
    'valikes-jkn': { repoPath: 'BayuuPermana/healthAthon-bpjs/contents/qa-artifacts/01_bento_canvas.png', mode: 'pad', bg: [234, 237, 242] },
    'paper-todo': { repoPath: 'BayuuPermana/Paper-todo/contents/Todo-app.png', mode: 'fit', centering: [0.5, 0.5] },
    'family-tree': { repoPath: 'BayuuPermana/Family-tree/contents/screen.png', mode: 'pad', bg: [255, 255, 255] },
  };

  const LOCAL_STATIC_CAPTURE = {
    'knowledge-vault': { dir: 'D:/Kerja/SENIOR-DEVELOPER-KNOWLEDGE', urlPath: '/index.html', spaFallback: false, waitMs: 1200 },
    'return-to-sport': { dir: 'D:/Kerja/Return-ToSport/dist', urlPath: '/', spaFallback: true, waitMs: 1500 },
    jumedic: { dir: 'D:/Kerja/MedicalRecord-Assistant/frontend/dist', urlPath: '/', spaFallback: true, waitMs: 1500 },
    'med-finance': { dir: 'D:/Kerja/MedFinance/frontend/dist', urlPath: '/', spaFallback: true, waitMs: 1500 },
    'kemkes-hermes': { dir: 'D:/Kerja/RSSA/simulator', urlPath: '/index.html', spaFallback: false, waitMs: 1500 },
    'stunt-risk': { dir: 'D:/Kerja/StuntRisk/stunting_fe/dist', urlPath: '/', spaFallback: true, waitMs: 1500 },
  };

  const LOCAL_SERVER_CAPTURE = {
    'paboi-web': { cwd: 'D:/Kerja/Paboi/paboi_fe', cmd: 'node', args: ['.output/server/index.mjs'], env: { PORT: '4411', NITRO_PORT: '4411', HOST: '127.0.0.1' }, url: 'http://127.0.0.1:4411/', waitMs: 2000 },
    'slr-ai': { cwd: 'D:/Kerja/writing-assistant/frontend', cmd: 'npx', args: ['next', 'start', '-p', '4412', '-H', '127.0.0.1'], env: {}, url: 'http://127.0.0.1:4412/', waitMs: 2000 },
    'junaidi-academy': { cwd: 'D:/Kerja/JunaidiAcademy/apps/web', cmd: 'npx', args: ['vite', '--port', '4413', '--host', '127.0.0.1'], env: {}, url: 'http://127.0.0.1:4413/', waitMs: 2200 },
    wiztr: { cwd: 'D:/Kerja/Distro/wiztr', cmd: 'npx', args: ['next', 'start', '-p', '4415', '-H', '127.0.0.1'], env: {}, url: 'http://127.0.0.1:4415/', waitMs: 2200 },
  };

  const browser = await chromium.launch({ headless: true });

  try {
    for (const work of WORKS) {
      const id = work.id;
      const dstWebp = path.join(OUTPUT_DIR, `${id}.webp`);

      // Priority 1: Explicit HTML_REPLICAS entry (either html_popup or migrated fallback)
      if (work.snapshotMethod === 'html_popup' || HTML_REPLICAS[id]) {
        const html = HTML_REPLICAS[id];
        if (!html) {
          throw new Error(`Work "${id}" has snapshotMethod="${work.snapshotMethod}" but no entry in HTML_REPLICAS.`);
        }
        const pngPath = path.join(tmpDir, `${id}.png`);
        const context = await browser.newContext({ viewport: { width: 960, height: 600 }, deviceScaleFactor: 1 });
        const page = await context.newPage();
        try {
          await page.setContent(html, { waitUntil: 'load', timeout: 15000 });
          await page.waitForTimeout(200);
          await page.screenshot({ path: pngPath });
        } finally {
          await context.close();
        }
        pillowJobs.push({ id, src: pngPath, dst: dstWebp, mode: 'fit', centering: [0.5, 0.0] });
        report.push({ id, source: 'html_replica' });
        continue;
      }

      // Priority 2: Existing local PNG screenshots
      if (EXISTING_LOCAL[id]) {
        const cfg = EXISTING_LOCAL[id];
        if (!fs.existsSync(cfg.src)) {
          throw new Error(`Missing local source screenshot for "${id}": ${cfg.src}`);
        }
        pillowJobs.push({
          id,
          src: cfg.src,
          dst: dstWebp,
          mode: cfg.mode,
          centering: cfg.centering || [0.5, 0.5],
          bg: cfg.bg || [255, 255, 255],
        });
        report.push({ id, source: cfg.source });
        continue;
      }

      // Priority 3: GitHub repo PNG screenshots via gh api
      if (GITHUB_PNGS[id]) {
        const cfg = GITHUB_PNGS[id];
        const pngPath = path.join(tmpDir, `${id}.png`);
        fs.writeFileSync(pngPath, fetchGitHubRaw(cfg.repoPath));
        pillowJobs.push({
          id,
          src: pngPath,
          dst: dstWebp,
          mode: cfg.mode,
          centering: cfg.centering || [0.5, 0.5],
          bg: cfg.bg || [255, 255, 255],
        });
        report.push({ id, source: `github:${cfg.repoPath}` });
        continue;
      }

      // Priority 4: PABOI mobile interactive HTML prototype from GitHub
      if (id === 'paboi-mobile') {
        const htmlPath = path.join(tmpDir, 'paboi_proto.html');
        fs.writeFileSync(
          htmlPath,
          fetchGitHubRaw('BayuuPermana/PABOI-flutter/contents/satu_paboi_interactive_application_prototype.html')
        );
        const pngPath = path.join(tmpDir, `${id}.png`);
        const { server, port } = await startStaticServer(tmpDir, { spaFallback: false });
        const context = await browser.newContext({ viewport: { width: 1280, height: 800 }, deviceScaleFactor: 1 });
        const page = await context.newPage();
        try {
          await page.goto(`http://127.0.0.1:${port}/paboi_proto.html`, { waitUntil: 'load', timeout: 15000 });
          await page.waitForTimeout(800);
          await page.screenshot({ path: pngPath });
        } finally {
          await context.close();
          server.close();
        }
        pillowJobs.push({ id, src: pngPath, dst: dstWebp, mode: 'fit', centering: [0.5, 0.5] });
        report.push({ id, source: 'github-html:BayuuPermana/PABOI-flutter' });
        continue;
      }

      // Priority 5: Direct local static HTML / Vite dist captures
      if (LOCAL_STATIC_CAPTURE[id]) {
        const cfg = LOCAL_STATIC_CAPTURE[id];
        const pngPath = path.join(tmpDir, `${id}.png`);
        const { server, port } = await startStaticServer(cfg.dir, { spaFallback: cfg.spaFallback });
        const context = await browser.newContext({ viewport: { width: 1280, height: 800 }, deviceScaleFactor: 1 });
        const page = await context.newPage();
        try {
          await page.goto(`http://127.0.0.1:${port}${cfg.urlPath}`, { waitUntil: 'domcontentloaded', timeout: 15000 });
          await page.waitForTimeout(cfg.waitMs);
          await page.screenshot({ path: pngPath });
        } finally {
          await context.close();
          server.close();
        }
        pillowJobs.push({ id, src: pngPath, dst: dstWebp, mode: 'fit', centering: [0.5, 0.0] });
        report.push({ id, source: `local-static:${cfg.dir}` });
        continue;
      }

      // Priority 6: Local Nuxt / Next / Vite dev or start server captures
      if (LOCAL_SERVER_CAPTURE[id]) {
        const cfg = LOCAL_SERVER_CAPTURE[id];
        const pngPath = path.join(tmpDir, `${id}.png`);
        const proc = spawn(cfg.cmd, cfg.args, {
          cwd: cfg.cwd,
          shell: process.platform === 'win32',
          env: { ...process.env, ...cfg.env },
          stdio: 'ignore',
        });
        const context = await browser.newContext({ viewport: { width: 1280, height: 800 }, deviceScaleFactor: 1 });
        const page = await context.newPage();
        try {
          const ready = await waitForServer(cfg.url, 15000);
          if (!ready) {
            throw new Error(`Timed out waiting for local server for "${id}" at ${cfg.url}`);
          }
          await page.goto(cfg.url, { waitUntil: 'domcontentloaded', timeout: 15000 });
          await page.waitForTimeout(cfg.waitMs);
          await page.screenshot({ path: pngPath });
        } finally {
          await context.close();
          killProcessTree(proc);
        }
        pillowJobs.push({ id, src: pngPath, dst: dstWebp, mode: 'fit', centering: [0.5, 0.0] });
        report.push({ id, source: `local-server:${cfg.cwd}` });
        continue;
      }

      throw new Error(`No snapshot strategy configured for work "${id}".`);
    }

    await browser.close();
    convertPngsToWebpWithPillow(pillowJobs, tmpDir);

    // Verify all outputs
    console.log('\nGenerated Snapshots Summary:');
    let maxBytes = 0;
    let minBytes = Infinity;
    for (const item of report) {
      const filePath = path.join(OUTPUT_DIR, `${item.id}.webp`);
      if (!fs.existsSync(filePath)) {
        throw new Error(`Missing output snapshot: ${filePath}`);
      }
      const bytes = fs.statSync(filePath).size;
      if (bytes <= 0 || bytes > 150 * 1024) {
        throw new Error(`Snapshot "${item.id}.webp" size out of bounds (1..153600): ${bytes} bytes`);
      }
      maxBytes = Math.max(maxBytes, bytes);
      minBytes = Math.min(minBytes, bytes);
      console.log(`  - ${item.id.padEnd(18)} ${(bytes / 1024).toFixed(1).padStart(6)} KB  [${item.source}]`);
    }
    console.log(`\nTotal: ${report.length}/${WORKS.length} snapshots | Size range: ${(minBytes / 1024).toFixed(1)} KB .. ${(maxBytes / 1024).toFixed(1)} KB`);
  } finally {
    try {
      await browser.close();
    } catch {
      // ignore if already closed
    }
    fs.rmSync(tmpDir, { recursive: true, force: true });
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});

const BASE_CSS = `
  *, *::before, *::after { box-sizing: border-box; }
  html, body {
    margin: 0;
    padding: 0;
    width: 100%;
    max-width: 100%;
    overflow-x: hidden;
    font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Inter, sans-serif;
    line-height: 1.45;
    -webkit-font-smoothing: antialiased;
  }
  svg { display: block; max-width: 100%; }
  .table-wrap { width: 100%; max-width: 100%; overflow-x: auto; }
`;

function doc(title: string, css: string, body: string): string {
  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0" />
<title>${title}</title>
<style>${BASE_CSS}${css}</style>
</head>
<body>${body}</body>
</html>`;
}

export const HTML_REPLICAS: Record<string, string> = {
  'emp-dash': doc(
    'AttendTrack Workforce Dashboard',
    `
    body { background: #f8fafc; color: #0f172a; }
    .shell { display: flex; min-height: 100vh; width: 100%; }
    .sidebar {
      width: 210px; flex-shrink: 0; background: #ffffff; border-right: 1px solid #e2e8f0;
      padding: 20px 14px; display: flex; flex-direction: column; gap: 6px;
    }
    .brand { display: flex; align-items: center; gap: 10px; font-weight: 700; font-size: 15px; padding: 4px 8px 16px; color: #0f172a; }
    .brand-dot { width: 28px; height: 28px; border-radius: 8px; background: #4f46e5; color: #fff; display: grid; place-items: center; font-size: 13px; }
    .nav-item { padding: 9px 12px; border-radius: 8px; font-size: 13px; font-weight: 500; color: #475569; }
    .nav-item.active { background: #eef2ff; color: #4338ca; font-weight: 600; }
    .main { flex: 1; min-width: 0; display: flex; flex-direction: column; }
    .topbar {
      background: #ffffff; border-bottom: 1px solid #e2e8f0; padding: 14px 20px;
      display: flex; align-items: center; justify-content: space-between; gap: 12px; flex-wrap: wrap;
    }
    .topbar h1 { margin: 0; font-size: 20px; font-weight: 700; }
    .user-chip { display: flex; align-items: center; gap: 10px; }
    .avatar {
      width: 34px; height: 34px; border-radius: 999px; background: #e0e7ff; color: #3730a3;
      display: grid; place-items: center; font-weight: 700; font-size: 12px;
    }
    .user-meta { font-size: 12px; line-height: 1.2; }
    .user-meta strong { display: block; color: #0f172a; }
    .user-meta span { color: #64748b; }
    .content { padding: 18px 20px; display: flex; flex-direction: column; gap: 16px; }
    .kpis { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 12px; }
    .kpi {
      background: #ffffff; border: 1px solid #e2e8f0; border-radius: 12px; padding: 14px;
      display: flex; flex-direction: column; gap: 4px;
    }
    .kpi span { font-size: 12px; color: #64748b; font-weight: 500; }
    .kpi strong { font-size: 24px; font-weight: 700; color: #0f172a; }
    .panel { background: #ffffff; border: 1px solid #e2e8f0; border-radius: 12px; padding: 14px; }
    .toolbar { display: flex; justify-content: space-between; align-items: center; gap: 10px; flex-wrap: wrap; margin-bottom: 12px; }
    .filters { display: flex; gap: 6px; flex-wrap: wrap; }
    .pill { padding: 5px 11px; border-radius: 999px; font-size: 12px; font-weight: 600; background: #f1f5f9; color: #475569; }
    .pill.active { background: #4f46e5; color: #ffffff; }
    .btn-export { background: #0f172a; color: #ffffff; border-radius: 8px; padding: 7px 12px; font-size: 12px; font-weight: 600; }
    table { width: 100%; border-collapse: collapse; font-size: 12.5px; min-width: 460px; }
    th { text-align: left; font-size: 11px; text-transform: uppercase; letter-spacing: 0.04em; color: #64748b; padding: 9px 10px; border-bottom: 1px solid #e2e8f0; }
    td { padding: 10px; border-bottom: 1px solid #f1f5f9; color: #1e293b; }
    .badge { display: inline-block; padding: 3px 9px; border-radius: 999px; font-size: 11px; font-weight: 600; }
    .ok { background: #dcfce7; color: #166534; }
    .late { background: #fef3c7; color: #92400e; }
    .leave { background: #fee2e2; color: #991b1b; }
    @media (max-width: 720px) {
      .shell { flex-direction: column; }
      .sidebar { width: 100%; flex-direction: row; flex-wrap: wrap; padding: 10px 14px; border-right: 0; border-bottom: 1px solid #e2e8f0; align-items: center; }
      .brand { padding: 0 10px 0 0; }
      .kpis { grid-template-columns: repeat(2, minmax(0, 1fr)); }
    }
    @media (max-width: 420px) {
      .content { padding: 12px; }
      .kpis { grid-template-columns: 1fr; }
    }
    `,
    `<div class="shell">
      <aside class="sidebar">
        <div class="brand"><span class="brand-dot">AT</span> AttendTrack</div>
        <div class="nav-item active">Overview</div>
        <div class="nav-item">Employees</div>
        <div class="nav-item">Attendance Log</div>
        <div class="nav-item">Settings</div>
      </aside>
      <div class="main">
        <header class="topbar">
          <h1>Attendance Dashboard</h1>
          <div class="user-chip">
            <div class="avatar">JD</div>
            <div class="user-meta"><strong>John Doe</strong><span>HR Manager</span></div>
          </div>
        </header>
        <div class="content">
          <div class="kpis">
            <div class="kpi"><span>Total Employees</span><strong>128</strong></div>
            <div class="kpi"><span>Present Today</span><strong>114</strong></div>
            <div class="kpi"><span>Late Arrivals</span><strong>9</strong></div>
            <div class="kpi"><span>On Leave</span><strong>5</strong></div>
          </div>
          <div class="panel">
            <div class="toolbar">
              <div class="filters">
                <span class="pill active">All</span>
                <span class="pill">On Time</span>
                <span class="pill">Late</span>
                <span class="pill">Absent</span>
              </div>
              <div class="btn-export">Export CSV</div>
            </div>
            <div class="table-wrap">
              <table>
                <thead>
                  <tr><th>Employee</th><th>Clock In</th><th>Clock Out</th><th>Hours</th><th>Status</th></tr>
                </thead>
                <tbody>
                  <tr><td><strong>Alya Pratama</strong></td><td>08:02</td><td>17:04</td><td>9h 02m</td><td><span class="badge ok">On Time</span></td></tr>
                  <tr><td><strong>Dimas Wijaya</strong></td><td>08:27</td><td>17:15</td><td>8h 48m</td><td><span class="badge late">Late</span></td></tr>
                  <tr><td><strong>Nadia Putri</strong></td><td>07:55</td><td>17:00</td><td>9h 05m</td><td><span class="badge ok">On Time</span></td></tr>
                  <tr><td><strong>Raka Mahendra</strong></td><td>--:--</td><td>--:--</td><td>0h 00m</td><td><span class="badge leave">On Leave</span></td></tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </div>`
  ),

  'dr-plant': doc(
    'Dr. Plant - AI Agronomist',
    `
    body {
      background: #f4f7f4;
      color: #191c19; min-height: 100vh; display: flex; align-items: center; justify-content: center; padding: 18px;
    }
    .stage { width: 100%; max-width: 820px; display: grid; grid-template-columns: minmax(0, 320px) minmax(0, 1fr); gap: 20px; align-items: center; }
    .phone {
      background: #102414; border-radius: 28px; padding: 12px; border: 3px solid #2e7d32;
      box-shadow: 0 20px 44px rgba(16, 36, 20, 0.22); position: relative; overflow: hidden;
    }
    .viewfinder {
      position: relative; border-radius: 20px; background: #142c19;
      padding: 16px 14px 14px; color: #ffffff;
    }
    .cam-top { display: flex; justify-content: space-between; align-items: center; font-size: 11px; margin-bottom: 12px; }
    .cam-pill { background: rgba(165, 214, 167, 0.2); border: 1px solid #a5d6a7; color: #dcedc8; padding: 3px 9px; border-radius: 999px; font-weight: 600; }
    .reticle {
      border: 1.5px dashed rgba(165, 214, 167, 0.7); border-radius: 16px; padding: 14px;
      display: flex; flex-direction: column; align-items: center; gap: 8px; margin-bottom: 14px;
    }
    .result-sheet {
      background: #fbfdf9; color: #191c19; border-radius: 18px; padding: 14px;
      border-top: 4px solid #2e7d32;
    }
    .sheet-head { display: flex; justify-content: space-between; align-items: center; gap: 8px; margin-bottom: 8px; }
    .sheet-head strong { font-size: 13.5px; color: #003300; }
    .warn-tag { background: #ba1a1a; color: #ffffff; font-size: 10px; font-weight: 700; padding: 3px 8px; border-radius: 999px; }
    .sheet-row { font-size: 12px; color: #364538; margin-bottom: 6px; }
    .fab-row { display: flex; justify-content: center; margin-top: 12px; }
    .fab {
      background: #2e7d32; color: #ffffff; border-radius: 16px; padding: 9px 18px; font-size: 12px;
      font-weight: 700; display: inline-flex; align-items: center; gap: 7px; border: 1px solid #a5d6a7;
    }
    .side-info { display: flex; flex-direction: column; gap: 12px; }
    .m3-badge { display: inline-block; width: fit-content; background: #a5d6a7; color: #003300; font-size: 11px; font-weight: 700; padding: 4px 10px; border-radius: 999px; }
    .side-info h1 { margin: 0; font-size: 24px; color: #003300; }
    .side-info p { margin: 0; font-size: 13.5px; color: #374151; }
    .step-grid { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 10px; }
    .step-card { background: #ffffff; border: 1px solid #d7e7d8; border-radius: 12px; padding: 11px; }
    .step-card span { display: block; font-size: 10px; font-weight: 700; color: #2e7d32; letter-spacing: 0.05em; }
    .step-card strong { font-size: 13px; color: #191c19; }
    @media (max-width: 680px) {
      .stage { grid-template-columns: 1fr; }
      .phone { max-width: 340px; margin: 0 auto; width: 100%; }
    }
    @media (max-width: 400px) {
      .step-grid { grid-template-columns: 1fr; }
    }
    `,
    `<div class="stage">
      <div class="phone">
        <div class="viewfinder">
          <div class="cam-top">
            <span class="cam-pill">Offline Field Mode</span>
            <span>CameraX 16kHz</span>
          </div>
          <div class="reticle">
            <svg width="86" height="86" viewBox="0 0 86 86" fill="none" aria-hidden="true">
              <path d="M43 12C25 18 16 36 22 54C26 65 37 72 43 74C49 72 60 65 64 54C70 36 61 18 43 12Z" fill="#4caf50" fill-opacity="0.35" stroke="#a5d6a7" stroke-width="2.5"/>
              <path d="M43 18V72M43 36L29 28M43 48L57 38M43 57L31 50" stroke="#c8e6c9" stroke-width="2" stroke-linecap="round"/>
              <circle cx="53" cy="39" r="4.5" fill="#ffb74d"/>
            </svg>
            <span style="font-size:11px;color:#dcedc8;">Crop leaf centered in frame</span>
          </div>
          <div class="result-sheet">
            <div class="sheet-head">
              <strong>Dr. Plant: Analisa Selesai</strong>
              <span class="warn-tag">PERINGATAN</span>
            </div>
            <div class="sheet-row"><strong>Identify:</strong> Solanum lycopersicum (Tomato)</div>
            <div class="sheet-row"><strong>Stage:</strong> Vegetative (Week 4)</div>
            <div class="sheet-row"><strong>Anomaly:</strong> Early leaf spot lesion detected</div>
            <div class="sheet-row" style="margin-bottom:0;"><strong>Solution:</strong> Apply Neem &amp; Garlic organic spray</div>
          </div>
          <div class="fab-row">
            <div class="fab">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><circle cx="12" cy="12" r="4"/><path d="M4 8V6a2 2 0 0 1 2-2h2M20 8V6a2 2 0 0 0-2-2h-2M4 16v2a2 2 0 0 0 2 2h2M20 16v2a2 2 0 0 1-2 2h-2"/></svg>
              Scan Crop
            </div>
          </div>
        </div>
      </div>
      <div class="side-info">
        <span class="m3-badge">Material 3 Mobile UI</span>
        <h1>Field Visit Crop Diagnostic</h1>
        <p>Full-screen CameraX viewfinder paired with structured medical-grade plant triage cards and high-visibility anomaly warnings.</p>
        <div class="step-grid">
          <div class="step-card"><span>01 IDENTIFY</span><strong>Species Recognition</strong></div>
          <div class="step-card"><span>02 STAGE</span><strong>Growth Phase Estimate</strong></div>
          <div class="step-card"><span>03 ANOMALY</span><strong>Pest &amp; Nutrient Alert</strong></div>
          <div class="step-card"><span>04 REMEDY</span><strong>Organic Local Solutions</strong></div>
        </div>
      </div>
    </div>`
  ),

  'chrono-fasting': doc(
    'Chrono Fasting Visualizer',
    `
    body { background: #f8f7f4; color: #2d2d2d; min-height: 100vh; padding: 20px; display: flex; flex-direction: column; align-items: center; }
    .container { width: 100%; max-width: 780px; display: flex; flex-direction: column; gap: 18px; }
    .nav { display: flex; justify-content: center; gap: 8px; flex-wrap: wrap; }
    .nav-btn { padding: 8px 18px; border-radius: 999px; font-size: 13px; font-weight: 600; background: #eceae4; color: #555; }
    .nav-btn.active { background: #1a1a2e; color: #ffffff; }
    .card {
      background: #ffffff; border: 1px solid #e7e4dc; border-radius: 22px; padding: 24px;
      display: grid; grid-template-columns: minmax(0, 260px) minmax(0, 1fr); gap: 22px; align-items: center;
      box-shadow: 0 10px 30px rgba(26, 26, 46, 0.05);
    }
    .ring-wrap { position: relative; display: grid; place-items: center; margin: 0 auto; width: 210px; max-width: 100%; }
    .ring-center { position: absolute; text-align: center; }
    .ring-center span { display: block; font-size: 11px; text-transform: uppercase; letter-spacing: 0.08em; color: #71717a; }
    .ring-center strong { display: block; font-size: 28px; font-weight: 700; color: #1a1a2e; margin: 2px 0; }
    .ring-center small { font-size: 12px; color: #0d9488; font-weight: 600; }
    .milestones { display: flex; flex-direction: column; gap: 10px; }
    .milestones h2 { margin: 0 0 4px; font-size: 18px; color: #1a1a2e; }
    .ms-item {
      border: 1px solid #ebe8df; border-radius: 14px; padding: 11px 14px;
      display: flex; justify-content: space-between; align-items: center; gap: 10px;
    }
    .ms-item.done { background: #f0fdfa; border-color: #99f6e4; }
    .ms-item strong { display: block; font-size: 13.5px; color: #1a1a2e; }
    .ms-item span { font-size: 12px; color: #64748b; }
    .ms-tag { font-size: 11px; font-weight: 700; padding: 3px 9px; border-radius: 999px; background: #e2e8f0; color: #334155; white-space: nowrap; }
    .ms-item.done .ms-tag { background: #0d9488; color: #ffffff; }
    @media (max-width: 640px) {
      .card { grid-template-columns: 1fr; padding: 18px; }
    }
    `,
    `<div class="container">
      <nav class="nav">
        <span class="nav-btn active">Timer</span>
        <span class="nav-btn">History</span>
        <span class="nav-btn">Dopamine Fast</span>
      </nav>
      <section class="card">
        <div class="ring-wrap">
          <svg width="210" height="210" viewBox="0 0 210 210" aria-hidden="true">
            <circle cx="105" cy="105" r="88" fill="none" stroke="#ebe8df" stroke-width="14"/>
            <circle cx="105" cy="105" r="88" fill="none" stroke="#0d9488" stroke-width="14" stroke-linecap="round"
              stroke-dasharray="553" stroke-dashoffset="398" transform="rotate(-90 105 105)"/>
          </svg>
          <div class="ring-center">
            <span>72h Goal</span>
            <strong>18:42:15</strong>
            <small>Autophagy Active</small>
          </div>
        </div>
        <div class="milestones">
          <h2>Physiological Milestones</h2>
          <div class="ms-item done">
            <div><strong>12h - Ketosis Transition</strong><span>Glycogen stores tap down cleanly</span></div>
            <span class="ms-tag">Reached</span>
          </div>
          <div class="ms-item done">
            <div><strong>18h - Autophagy Initiation</strong><span>Cellular cleanup pathways accelerate</span></div>
            <span class="ms-tag">Active</span>
          </div>
          <div class="ms-item">
            <div><strong>48h - Immune Reset</strong><span>Deep metabolic and focus clarity</span></div>
            <span class="ms-tag">29h left</span>
          </div>
        </div>
      </section>
    </div>`
  ),

  'manga-store': doc(
    'Manga Store E-Commerce',
    `
    body { background: #ffffff; color: #000000; padding: 18px; }
    .wrap { max-width: 880px; margin: 0 auto; display: flex; flex-direction: column; gap: 16px; }
    .header {
      border: 2px solid #000; border-radius: 10px; padding: 12px 16px;
      box-shadow: 4px 4px 0 #000; display: flex; justify-content: space-between; align-items: center; gap: 10px; flex-wrap: wrap;
    }
    .logo { font-size: 20px; font-weight: 900; letter-spacing: -0.03em; text-transform: uppercase; }
    .cats { display: flex; gap: 8px; flex-wrap: wrap; }
    .cat { border: 2px solid #000; padding: 4px 10px; border-radius: 6px; font-size: 12px; font-weight: 700; background: #fff; }
    .cat.active { background: #000; color: #fff; }
    .cart { background: #000; color: #fff; padding: 7px 14px; border-radius: 8px; font-size: 12.5px; font-weight: 700; }
    .grid { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 16px; }
    .card { border: 2px solid #000; border-radius: 10px; padding: 12px; background: #fff; box-shadow: 4px 4px 0 #000; display: flex; flex-direction: column; gap: 10px; }
    .art { border: 2px solid #000; border-radius: 8px; background: #f4f4f5; aspect-ratio: 4 / 3; display: grid; place-items: center; overflow: hidden; }
    .card h3 { margin: 0; font-size: 15px; font-weight: 800; }
    .card p { margin: 0; font-size: 12px; color: #3f3f46; }
    .foot { margin-top: auto; display: flex; justify-content: space-between; align-items: center; gap: 8px; }
    .price { font-size: 17px; font-weight: 900; }
    .btn { background: #000; color: #fff; padding: 7px 11px; border-radius: 7px; font-size: 11.5px; font-weight: 700; }
    @media (max-width: 720px) { .grid { grid-template-columns: repeat(2, minmax(0, 1fr)); } }
    @media (max-width: 460px) { .grid { grid-template-columns: 1fr; } }
    `,
    `<div class="wrap">
      <header class="header">
        <div class="logo">MANGA.INK STORE</div>
        <div class="cats">
          <span class="cat active">All Volumes</span>
          <span class="cat">Manga</span>
          <span class="cat">Figures</span>
          <span class="cat">Art Books</span>
        </div>
        <div class="cart">Cart (2)</div>
      </header>
      <div class="grid">
        <article class="card">
          <div class="art">
            <svg width="140" height="95" viewBox="0 0 140 95" fill="none" aria-hidden="true">
              <rect x="16" y="10" width="48" height="74" fill="#fff" stroke="#000" stroke-width="2.5"/>
              <rect x="36" y="16" width="48" height="74" fill="#e4e4e7" stroke="#000" stroke-width="2.5"/>
              <rect x="56" y="8" width="54" height="76" fill="#000"/>
              <path d="M66 24H98M66 36H90M66 52L96 70" stroke="#fff" stroke-width="2.5"/>
            </svg>
          </div>
          <h3>Naruto Complete Box Set</h3>
          <p>Collector monochrome slipcase featuring all core volumes and booklet.</p>
          <div class="foot"><span class="price">$199.99</span><span class="btn">Add to Cart</span></div>
        </article>
        <article class="card">
          <div class="art">
            <svg width="140" height="95" viewBox="0 0 140 95" fill="none" aria-hidden="true">
              <line x1="10" y1="20" x2="130" y2="20" stroke="#000" stroke-width="2"/>
              <rect x="26" y="14" width="88" height="66" fill="#fff" stroke="#000" stroke-width="2.5"/>
              <polygon points="44,64 70,26 96,64" fill="#000"/>
              <circle cx="98" cy="30" r="8" stroke="#000" stroke-width="2.5" fill="#fff"/>
            </svg>
          </div>
          <h3>One Piece Volume Bundle</h3>
          <p>First 20 volumes printed in crisp black-and-white edition.</p>
          <div class="foot"><span class="price">$149.99</span><span class="btn">Add to Cart</span></div>
        </article>
        <article class="card">
          <div class="art">
            <svg width="140" height="95" viewBox="0 0 140 95" fill="none" aria-hidden="true">
              <rect x="20" y="14" width="100" height="68" fill="#fff" stroke="#000" stroke-width="2.5"/>
              <path d="M20 48H120M70 14V82" stroke="#000" stroke-width="2.5"/>
              <circle cx="45" cy="31" r="9" fill="#000"/>
              <rect x="82" y="56" width="26" height="16" fill="#000"/>
            </svg>
          </div>
          <h3>Attack on Titan Collection</h3>
          <p>Complete boxed anthology with bonus inked panel art prints.</p>
          <div class="foot"><span class="price">$129.99</span><span class="btn">Add to Cart</span></div>
        </article>
      </div>
    </div>`
  ),

  'web-berkah': doc(
    'Berkah Furnitur - Custom Catalog',
    `
    body { background: #fafafa; color: #18181b; }
    .nav {
      background: #ffffff; border-bottom: 1px solid #e4e4e7; padding: 12px 20px;
      display: flex; justify-content: space-between; align-items: center; gap: 10px; flex-wrap: wrap;
    }
    .brand { font-weight: 800; font-size: 16px; letter-spacing: -0.02em; }
    .links { display: flex; gap: 14px; font-size: 12.5px; color: #52525b; font-weight: 500; }
    .hero {
      padding: 26px 20px 22px; text-align: center;
      background: #f4f4f5;
    }
    .badge {
      display: inline-block; background: #e4e4e7; color: #27272a; border: 1px solid #d4d4d8;
      border-radius: 999px; padding: 4px 12px; font-size: 11px; font-weight: 600; margin-bottom: 12px;
    }
    .hero h1 { margin: 0 auto 10px; max-width: 620px; font-size: 26px; line-height: 1.15; }
    .hero h1 span { color: #71717a; }
    .hero p { margin: 0 auto 16px; max-width: 540px; font-size: 13px; color: #52525b; }
    .trust { max-width: 780px; margin: 0 auto; display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 10px; }
    .trust-card { background: #ffffff; border: 1px solid #e4e4e7; border-radius: 10px; padding: 10px; font-size: 12px; font-weight: 600; text-align: center; }
    .catalog { max-width: 860px; margin: 0 auto; padding: 16px 20px 24px; display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 14px; }
    .prod { background: #ffffff; border: 1px solid #e4e4e7; border-radius: 12px; overflow: hidden; display: flex; flex-direction: column; }
    .thumb { background: #f4f4f5; padding: 16px; display: grid; place-items: center; position: relative; }
    .po-badge { position: absolute; top: 8px; left: 8px; background: #ffffff; border: 1px solid #e4e4e7; font-size: 10px; font-weight: 700; padding: 2px 8px; border-radius: 999px; }
    .prod-body { padding: 12px; display: flex; flex-direction: column; gap: 6px; flex: 1; }
    .prod-body h3 { margin: 0; font-size: 14px; }
    .prod-body .price { font-size: 12px; font-weight: 700; color: #52525b; }
    .prod-body p { margin: 0; font-size: 11.5px; color: #71717a; }
    .wa-btn { margin-top: auto; background: #18181b; color: #ffffff; text-align: center; padding: 8px; border-radius: 8px; font-size: 12px; font-weight: 600; }
    @media (max-width: 680px) {
      .trust { grid-template-columns: repeat(2, minmax(0, 1fr)); }
      .catalog { grid-template-columns: 1fr; }
    }
    `,
    `<nav class="nav">
      <div class="brand">Berkah Furnitur</div>
      <div class="links"><span>Katalog Model</span><span>Galeri Proyek</span><span>Area Jabodetabek</span></div>
    </nav>
    <section class="hero">
      <span class="badge">Tanpa Toko Offline = Harga Lebih Hemat</span>
      <h1>Wujudkan Furnitur Impian, Langsung dari <span>Tangan Pengrajin.</span></h1>
      <p>Spesialis Pre-Order &amp; Custom Furnitur Jabodetabek dengan material pilihan dan pengerjaan rapi langsung dari workshop.</p>
      <div class="trust">
        <div class="trust-card">Material Premium</div>
        <div class="trust-card">Armada Sendiri</div>
        <div class="trust-card">Garansi Konstruksi</div>
        <div class="trust-card">Area Jabodetabek</div>
      </div>
    </section>
    <section class="catalog">
      <article class="prod">
        <div class="thumb">
          <span class="po-badge">Best Seller</span>
          <svg width="110" height="72" viewBox="0 0 110 72" fill="none" aria-hidden="true">
            <rect x="10" y="10" width="90" height="22" rx="3" fill="#d4d4d8" stroke="#3f3f46" stroke-width="2"/>
            <line x1="40" y1="10" x2="40" y2="32" stroke="#3f3f46" stroke-width="1.5"/>
            <line x1="70" y1="10" x2="70" y2="32" stroke="#3f3f46" stroke-width="1.5"/>
            <rect x="10" y="42" width="90" height="24" rx="3" fill="#e4e4e7" stroke="#3f3f46" stroke-width="2"/>
            <line x1="55" y1="42" x2="55" y2="66" stroke="#3f3f46" stroke-width="1.5"/>
          </svg>
        </div>
        <div class="prod-body">
          <h3>Kitchen Set Minimalis HPL</h3>
          <div class="price">Mulai Rp 1.8jt / meter</div>
          <p>Finishing HPL Taco, anti rayap, engsel slow motion.</p>
          <div class="wa-btn">Tanya via WA</div>
        </div>
      </article>
      <article class="prod">
        <div class="thumb">
          <span class="po-badge">Custom</span>
          <svg width="110" height="72" viewBox="0 0 110 72" fill="none" aria-hidden="true">
            <rect x="24" y="6" width="62" height="60" rx="3" fill="#e4e4e7" stroke="#3f3f46" stroke-width="2"/>
            <line x1="55" y1="6" x2="55" y2="66" stroke="#3f3f46" stroke-width="2"/>
            <circle cx="49" cy="36" r="2.2" fill="#3f3f46"/><circle cx="61" cy="36" r="2.2" fill="#3f3f46"/>
          </svg>
        </div>
        <div class="prod-body">
          <h3>Lemari Pakaian Full Plafon</h3>
          <div class="price">Mulai Rp 2.2jt / meter</div>
          <p>Maksimalkan penyimpanan hingga langit-langit, sliding atau swing.</p>
          <div class="wa-btn">Tanya via WA</div>
        </div>
      </article>
      <article class="prod">
        <div class="thumb">
          <span class="po-badge">PO 14 Hari</span>
          <svg width="110" height="72" viewBox="0 0 110 72" fill="none" aria-hidden="true">
            <rect x="14" y="20" width="82" height="16" rx="4" fill="#d4d4d8" stroke="#3f3f46" stroke-width="2"/>
            <rect x="10" y="34" width="90" height="24" rx="3" fill="#e4e4e7" stroke="#3f3f46" stroke-width="2"/>
            <rect x="20" y="42" width="30" height="10" rx="2" fill="#ffffff" stroke="#52525b" stroke-width="1.5"/>
            <rect x="60" y="42" width="30" height="10" rx="2" fill="#ffffff" stroke="#52525b" stroke-width="1.5"/>
          </svg>
        </div>
        <div class="prod-body">
          <h3>Dipan Laci Penyimpanan</h3>
          <div class="price">Rp 3.500.000 (Queen)</div>
          <p>Rangka kayu solid mahoni dilengkapi 2 laci besar di samping.</p>
          <div class="wa-btn">Tanya via WA</div>
        </div>
      </article>
    </section>`
  ),

  'employee-mgmt': doc(
    'Employee Directory Workspace',
    `
    body { background: #f1f5f9; color: #0f172a; }
    .shell { display: flex; min-height: 100vh; width: 100%; }
    .sidebar { width: 200px; flex-shrink: 0; background: #ffffff; border-right: 1px solid #e2e8f0; padding: 18px 12px; display: flex; flex-direction: column; gap: 6px; }
    .logo { font-size: 15px; font-weight: 800; padding: 4px 10px 14px; color: #1d4ed8; }
    .nav { padding: 8px 10px; border-radius: 8px; font-size: 13px; color: #475569; font-weight: 500; }
    .nav.active { background: #eff6ff; color: #1d4ed8; font-weight: 600; }
    .main { flex: 1; min-width: 0; padding: 20px; display: flex; flex-direction: column; gap: 16px; }
    .top { display: flex; justify-content: space-between; align-items: center; gap: 10px; flex-wrap: wrap; }
    .top h1 { margin: 0; font-size: 20px; }
    .cta { background: #2563eb; color: #fff; padding: 8px 14px; border-radius: 8px; font-size: 12.5px; font-weight: 600; }
    .cards { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 14px; }
    .stat { background: #ffffff; border-radius: 12px; padding: 16px; border: 1px solid #e2e8f0; display: flex; align-items: center; gap: 14px; }
    .circle { width: 44px; height: 44px; border-radius: 999px; display: grid; place-items: center; flex-shrink: 0; }
    .c-blue { background: #dbeafe; color: #2563eb; }
    .c-green { background: #dcfce7; color: #16a34a; }
    .stat small { display: block; color: #64748b; font-size: 12px; }
    .stat strong { font-size: 24px; }
    .panel { background: #ffffff; border: 1px solid #e2e8f0; border-radius: 12px; padding: 16px; }
    .panel h2 { margin: 0 0 12px; font-size: 14.5px; }
    table { width: 100%; border-collapse: collapse; font-size: 12.5px; min-width: 420px; }
    th { text-align: left; font-size: 11px; color: #64748b; text-transform: uppercase; padding: 8px; border-bottom: 1px solid #e2e8f0; }
    td { padding: 10px 8px; border-bottom: 1px solid #f1f5f9; }
    .dept { background: #eff6ff; color: #1d4ed8; padding: 3px 9px; border-radius: 999px; font-size: 11px; font-weight: 600; }
    @media (max-width: 680px) {
      .shell { flex-direction: column; }
      .sidebar { width: 100%; flex-direction: row; flex-wrap: wrap; align-items: center; border-right: 0; border-bottom: 1px solid #e2e8f0; padding: 10px 14px; }
      .logo { padding: 0 10px 0 0; }
      .cards { grid-template-columns: 1fr; }
    }
    `,
    `<div class="shell">
      <aside class="sidebar">
        <div class="logo">TeamDir</div>
        <div class="nav active">Directory</div>
        <div class="nav">Departments</div>
        <div class="nav">Recent Activity</div>
        <div class="nav">Quick Actions</div>
      </aside>
      <main class="main">
        <div class="top">
          <h1>Employee Directory</h1>
          <span class="cta">+ Add Employee</span>
        </div>
        <div class="cards">
          <div class="stat">
            <div class="circle c-blue"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg></div>
            <div><small>Total Employees</small><strong>248</strong></div>
          </div>
          <div class="stat">
            <div class="circle c-green"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="18" height="18" rx="2"/><path d="M9 3v18M15 3v18M3 9h18M3 15h18"/></svg></div>
            <div><small>Total Departments</small><strong>12</strong></div>
          </div>
        </div>
        <div class="panel">
          <h2>Team Roster</h2>
          <div class="table-wrap">
            <table>
              <thead><tr><th>Name</th><th>Position</th><th>Department</th><th>Actions</th></tr></thead>
              <tbody>
                <tr><td><strong>Rina Kusuma</strong></td><td>Product Designer</td><td><span class="dept">Design</span></td><td>Edit / View</td></tr>
                <tr><td><strong>Budi Santoso</strong></td><td>Frontend Lead</td><td><span class="dept">Engineering</span></td><td>Edit / View</td></tr>
                <tr><td><strong>Sari Dewi</strong></td><td>People Partner</td><td><span class="dept">Operations</span></td><td>Edit / View</td></tr>
              </tbody>
            </table>
          </div>
        </div>
      </main>
    </div>`
  ),

  'emp-mng': doc(
    'Emp-Mng Attendance Portal',
    `
    body { background: #f8fafc; color: #111418; }
    .layout { display: flex; min-height: 100vh; width: 100%; }
    .side { width: 210px; flex-shrink: 0; background: #ffffff; border-right: 1px solid #e5e7eb; padding: 16px; display: flex; flex-direction: column; gap: 6px; }
    .org { display: flex; align-items: center; gap: 10px; padding-bottom: 14px; border-bottom: 1px solid #f1f5f9; margin-bottom: 6px; }
    .org-mark { width: 34px; height: 34px; border-radius: 999px; background: #0284c7; color: #fff; display: grid; place-items: center; font-weight: 800; font-size: 13px; }
    .org strong { display: block; font-size: 14px; }
    .org span { font-size: 11px; color: #6b7280; }
    .item { padding: 8px 10px; border-radius: 8px; font-size: 13px; color: #374151; font-weight: 500; }
    .item.active { background: #e0f2fe; color: #0369a1; font-weight: 600; }
    .main { flex: 1; min-width: 0; padding: 20px; display: flex; flex-direction: column; gap: 14px; }
    .hrow { display: flex; justify-content: space-between; align-items: center; gap: 10px; flex-wrap: wrap; }
    .hrow h1 { margin: 0; font-size: 24px; font-weight: 800; letter-spacing: -0.02em; }
    .filter-box { background: #ffffff; border: 1px solid #e5e7eb; border-radius: 12px; padding: 14px; display: flex; flex-direction: column; gap: 12px; }
    .controls { display: flex; justify-content: space-between; gap: 10px; flex-wrap: wrap; align-items: center; }
    .inputs { display: flex; gap: 8px; flex-wrap: wrap; }
    .fake-input { border: 1px solid #d1d5db; border-radius: 8px; padding: 7px 12px; font-size: 12.5px; color: #6b7280; background: #f9fafb; }
    .exp-btn { background: #0284c7; color: #fff; padding: 8px 14px; border-radius: 8px; font-size: 12.5px; font-weight: 700; }
    .chips { display: flex; gap: 8px; flex-wrap: wrap; }
    .chip { padding: 5px 14px; border-radius: 999px; font-size: 12px; font-weight: 600; background: #f3f4f6; color: #374151; }
    .chip.active { background: #e0f2fe; color: #0369a1; }
    .tbl-card { background: #ffffff; border: 1px solid #e5e7eb; border-radius: 12px; overflow: hidden; }
    table { width: 100%; border-collapse: collapse; font-size: 12.5px; min-width: 440px; }
    th { background: #f9fafb; text-align: left; font-size: 11px; color: #6b7280; text-transform: uppercase; padding: 10px 12px; }
    td { padding: 10px 12px; border-top: 1px solid #f3f4f6; }
    .st-ok { background: #dcfce7; color: #166534; padding: 3px 9px; border-radius: 999px; font-size: 11px; font-weight: 600; }
    .st-lt { background: #ffedd5; color: #9a3412; padding: 3px 9px; border-radius: 999px; font-size: 11px; font-weight: 600; }
    @media (max-width: 680px) {
      .layout { flex-direction: column; }
      .side { width: 100%; flex-direction: row; flex-wrap: wrap; align-items: center; border-right: 0; border-bottom: 1px solid #e5e7eb; padding: 10px 14px; }
      .org { border-bottom: 0; padding-bottom: 0; margin-bottom: 0; margin-right: 8px; }
    }
    `,
    `<div class="layout">
      <aside class="side">
        <div class="org"><div class="org-mark">AT</div><div><strong>AttendTrack</strong><span>HR Management</span></div></div>
        <div class="item active">Dashboard</div>
        <div class="item">Reports</div>
        <div class="item">User Management</div>
        <div class="item">Settings</div>
      </aside>
      <main class="main">
        <div class="hrow"><h1>Attendance Dashboard</h1></div>
        <div class="filter-box">
          <div class="controls">
            <div class="inputs">
              <div class="fake-input">Search employee...</div>
              <div class="fake-input">2026-12-17</div>
            </div>
            <div class="exp-btn">Export Data</div>
          </div>
          <div class="chips">
            <span class="chip active">All</span>
            <span class="chip">On Time</span>
            <span class="chip">Late</span>
            <span class="chip">Absent</span>
          </div>
        </div>
        <div class="tbl-card">
          <div class="table-wrap">
            <table>
              <thead><tr><th>Employee Name</th><th>Role</th><th>Check-In</th><th>Status</th></tr></thead>
              <tbody>
                <tr><td><strong>Fajar Nugroho</strong></td><td>Site Supervisor</td><td>07:58 AM</td><td><span class="st-ok">On Time</span></td></tr>
                <tr><td><strong>Intan Permata</strong></td><td>HR Specialist</td><td>08:01 AM</td><td><span class="st-ok">On Time</span></td></tr>
                <tr><td><strong>Bagas Prakoso</strong></td><td>Payroll Officer</td><td>08:34 AM</td><td><span class="st-lt">Late</span></td></tr>
              </tbody>
            </table>
          </div>
        </div>
      </main>
    </div>`
  ),

  'farm-manager': doc(
    'Farm Manager Operations Dashboard',
    `
    body { background: #f3f4f6; color: #111827; }
    .shell { display: flex; min-height: 100vh; width: 100%; }
    .sidebar { width: 205px; flex-shrink: 0; background: #14532d; color: #ecfdf5; padding: 18px 12px; display: flex; flex-direction: column; gap: 6px; }
    .brand { font-size: 16px; font-weight: 800; padding: 4px 10px 14px; color: #ffffff; }
    .nav { padding: 8px 10px; border-radius: 8px; font-size: 13px; color: #bbf7d0; }
    .nav.active { background: #166534; color: #ffffff; font-weight: 600; }
    .main { flex: 1; min-width: 0; padding: 20px; display: flex; flex-direction: column; gap: 16px; }
    .main h1 { margin: 0; font-size: 20px; }
    .metrics { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 12px; }
    .mcard { background: #ffffff; border-radius: 10px; padding: 14px; box-shadow: 0 1px 2px rgba(0,0,0,0.06); display: flex; justify-content: space-between; align-items: flex-start; gap: 8px; }
    .mcard small { display: block; font-size: 11.5px; color: #6b7280; }
    .mcard strong { display: block; font-size: 20px; margin: 3px 0; }
    .mcard span { font-size: 11px; font-weight: 600; }
    .pos { color: #16a34a; }
    .neg { color: #dc2626; }
    .dot { width: 32px; height: 32px; border-radius: 999px; flex-shrink: 0; display: grid; place-items: center; color: #fff; font-size: 12px; font-weight: 700; }
    .b { background: #3b82f6; } .g { background: #22c55e; } .p { background: #a855f7; } .r { background: #ef4444; }
    .grid2 { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 12px; }
    .panel { background: #ffffff; border-radius: 10px; padding: 14px; box-shadow: 0 1px 2px rgba(0,0,0,0.06); }
    .panel h2 { margin: 0 0 10px; font-size: 14px; }
    .row { display: flex; justify-content: space-between; padding: 8px 0; border-bottom: 1px solid #f3f4f6; font-size: 12.5px; gap: 8px; }
    .row:last-child { border-bottom: 0; }
    @media (max-width: 760px) {
      .shell { flex-direction: column; }
      .sidebar { width: 100%; flex-direction: row; flex-wrap: wrap; align-items: center; padding: 10px 14px; }
      .brand { padding: 0 10px 0 0; }
      .metrics { grid-template-columns: repeat(2, minmax(0, 1fr)); }
      .grid2 { grid-template-columns: 1fr; }
    }
    @media (max-width: 420px) { .metrics { grid-template-columns: 1fr; } }
    `,
    `<div class="shell">
      <aside class="sidebar">
        <div class="brand">Farm Manager</div>
        <div class="nav active">Dashboard</div>
        <div class="nav">Livestock</div>
        <div class="nav">Feed Inventory</div>
        <div class="nav">Staff Schedule</div>
      </aside>
      <main class="main">
        <h1>Operations Overview</h1>
        <div class="metrics">
          <div class="mcard"><div><small>Total Livestock</small><strong>2,345</strong><span class="pos">+12% month</span></div><div class="dot b">LV</div></div>
          <div class="mcard"><div><small>Feed Stock</small><strong>12.5 tons</strong><span class="neg">-8% month</span></div><div class="dot g">FS</div></div>
          <div class="mcard"><div><small>Active Staff</small><strong>48</strong><span class="pos">+3% month</span></div><div class="dot p">ST</div></div>
          <div class="mcard"><div><small>Alerts</small><strong>5</strong><span class="neg">+2 open</span></div><div class="dot r">AL</div></div>
        </div>
        <div class="grid2">
          <div class="panel">
            <h2>Feeding Schedule</h2>
            <div class="row"><span>Barn A - Dairy Cattle</span><strong>06:30 Completed</strong></div>
            <div class="row"><span>Barn B - Grazing Herd</span><strong>12:00 Scheduled</strong></div>
            <div class="row"><span>Poultry Wing C</span><strong>16:30 Pending</strong></div>
          </div>
          <div class="panel">
            <h2>Inventory Watchlist</h2>
            <div class="row"><span>Silage Grain Mix</span><strong>8.4 tons</strong></div>
            <div class="row"><span>Mineral Supplement</span><strong>1.2 tons</strong></div>
            <div class="row"><span>Starter Feed Pellets</span><strong>2.9 tons</strong></div>
          </div>
        </div>
      </main>
    </div>`
  ),

  'flashcard-app': doc(
    'FlashCard Study App',
    `
    body { background: #f1f5f9; color: #0f172a; padding: 20px; }
    .container { max-width: 840px; margin: 0 auto; display: flex; flex-direction: column; gap: 16px; }
    h1 { margin: 0; text-align: center; font-size: 26px; font-weight: 800; color: #1e293b; }
    .composer {
      background: #ffffff; border: 1px solid #cbd5e1; border-radius: 12px; padding: 14px;
      display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 1fr) auto; gap: 10px; align-items: center;
    }
    .field { border: 1px solid #cbd5e1; border-radius: 8px; padding: 8px 12px; font-size: 12.5px; color: #64748b; background: #f8fafc; }
    .add-btn { background: #2563eb; color: #ffffff; border-radius: 8px; padding: 9px 16px; font-size: 12.5px; font-weight: 700; text-align: center; }
    .grid { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 14px; }
    .card {
      background: #ffffff; border-radius: 12px; padding: 16px; box-shadow: 0 4px 10px rgba(15, 23, 42, 0.06);
      display: flex; flex-direction: column; justify-content: space-between; gap: 14px; border: 1px solid #e2e8f0;
    }
    .card h2 { margin: 0 0 6px; font-size: 16px; color: #0f172a; }
    .card p { margin: 0; font-size: 13px; color: #475569; }
    .actions { display: flex; justify-content: flex-end; gap: 8px; }
    .btn-edit { background: #3b82f6; color: #fff; padding: 6px 12px; border-radius: 6px; font-size: 12px; font-weight: 700; }
    .btn-del { background: #ef4444; color: #fff; padding: 6px 12px; border-radius: 6px; font-size: 12px; font-weight: 700; }
    @media (max-width: 680px) {
      .composer { grid-template-columns: 1fr; }
      .grid { grid-template-columns: repeat(2, minmax(0, 1fr)); }
    }
    @media (max-width: 440px) { .grid { grid-template-columns: 1fr; } }
    `,
    `<div class="container">
      <h1>Flashcard Study App</h1>
      <div class="composer">
        <div class="field">Question: What does CSS box-sizing: border-box do?</div>
        <div class="field">Answer: Includes padding and border inside width</div>
        <div class="add-btn">Add Card</div>
      </div>
      <div class="grid">
        <article class="card">
          <div>
            <h2>React useMemo Hook</h2>
            <p>Caches derived calculations between renders until dependencies change.</p>
          </div>
          <div class="actions"><span class="btn-edit">Edit</span><span class="btn-del">Delete</span></div>
        </article>
        <article class="card">
          <div>
            <h2>SVG viewBox Attribute</h2>
            <p>Defines internal coordinate bounds so vector artwork scales cleanly.</p>
          </div>
          <div class="actions"><span class="btn-edit">Edit</span><span class="btn-del">Delete</span></div>
        </article>
        <article class="card">
          <div>
            <h2>WCAG AA Contrast</h2>
            <p>Requires at least 4.5:1 luminance ratio for standard body typography.</p>
          </div>
          <div class="actions"><span class="btn-edit">Edit</span><span class="btn-del">Delete</span></div>
        </article>
      </div>
    </div>`
  ),

  'money-printer-ui': doc(
    'MoneyPrinterTurbo Studio UI',
    `
    body { background: #09090b; color: #f4f4f5; }
    .studio { display: flex; min-height: 100vh; width: 100%; }
    .nav { width: 195px; flex-shrink: 0; background: #111114; border-right: 1px solid #27272a; padding: 18px 12px; display: flex; flex-direction: column; gap: 6px; }
    .brand { font-size: 15px; font-weight: 800; color: #ffffff; padding: 4px 8px 14px; display: flex; align-items: center; gap: 8px; }
    .spark { width: 24px; height: 24px; border-radius: 7px; background: #059669; display: grid; place-items: center; font-size: 12px; color: #ffffff; }
    .tab { padding: 8px 10px; border-radius: 8px; font-size: 12.5px; color: #a1a1aa; }
    .tab.active { background: #27272a; color: #ffffff; font-weight: 600; }
    .workspace { flex: 1; min-width: 0; padding: 18px; display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 230px); gap: 16px; align-items: start; }
    .panel { background: #18181b; border: 1px solid #27272a; border-radius: 14px; padding: 16px; display: flex; flex-direction: column; gap: 12px; }
    .panel h1 { margin: 0; font-size: 18px; }
    .label { font-size: 11px; text-transform: uppercase; letter-spacing: 0.05em; color: #a1a1aa; margin-bottom: 4px; display: block; }
    .box { background: #09090b; border: 1px solid #27272a; border-radius: 9px; padding: 10px; font-size: 12.5px; color: #e4e4e7; }
    .row2 { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 10px; }
    .gen-btn { background: #059669; color: #ffffff; text-align: center; padding: 10px; border-radius: 10px; font-size: 13px; font-weight: 700; }
    .preview-card { background: #18181b; border: 1px solid #27272a; border-radius: 14px; padding: 14px; display: flex; flex-direction: column; gap: 10px; }
    .reel {
      aspect-ratio: 9 / 16; max-height: 310px; width: 100%; border-radius: 12px;
      background: #141418;
      border: 1px solid #3f3f46; padding: 14px; display: flex; flex-direction: column; justify-content: space-between;
    }
    .reel-cap { background: rgba(9, 9, 11, 0.72); border-radius: 8px; padding: 8px; font-size: 11.5px; text-align: center; font-weight: 700; }
    .bar { height: 6px; border-radius: 999px; background: #27272a; overflow: hidden; }
    .bar > div { width: 76%; height: 100%; background: #10b981; }
    @media (max-width: 720px) {
      .studio { flex-direction: column; }
      .nav { width: 100%; flex-direction: row; flex-wrap: wrap; align-items: center; border-right: 0; border-bottom: 1px solid #27272a; padding: 10px 14px; }
      .brand { padding: 0 10px 0 0; }
      .workspace { grid-template-columns: 1fr; }
    }
    @media (max-width: 440px) { .row2 { grid-template-columns: 1fr; } }
    `,
    `<div class="studio">
      <aside class="nav">
        <div class="brand"><span class="spark">MP</span> MoneyPrinter</div>
        <div class="tab">Dashboard</div>
        <div class="tab active">Create Video</div>
        <div class="tab">Tasks Queue</div>
        <div class="tab">Media Library</div>
        <div class="tab">Settings</div>
      </aside>
      <main class="workspace">
        <section class="panel">
          <h1>Short-Video Generator</h1>
          <div>
            <span class="label">Video Subject &amp; Prompt</span>
            <div class="box">Deep ocean bioluminescence and unexplored Mariana Trench facts</div>
          </div>
          <div class="row2">
            <div><span class="label">Narrator Voice</span><div class="box">en-US-GuyNeural</div></div>
            <div><span class="label">Aspect Ratio</span><div class="box">9:16 Vertical Short</div></div>
          </div>
          <div class="row2">
            <div><span class="label">Visual Preset</span><div class="box">Steps: 20 / CFG: 7.5</div></div>
            <div><span class="label">Language</span><div class="box">English (2 Paragraphs)</div></div>
          </div>
          <div class="gen-btn">Render Video Timeline</div>
        </section>
        <aside class="preview-card">
          <span class="label" style="margin:0;">9:16 Render Preview</span>
          <div class="reel">
            <span style="font-size:10px;color:#a7f3d0;font-weight:700;">SCENE 02 / 04</span>
            <svg width="120" height="70" viewBox="0 0 120 70" fill="none" style="margin:auto;" aria-hidden="true">
              <circle cx="60" cy="35" r="24" fill="#10b981" fill-opacity="0.2" stroke="#34d399" stroke-width="2"/>
              <polygon points="54,25 74,35 54,45" fill="#ffffff"/>
            </svg>
            <div class="reel-cap">"Creatures glow in pitch-black depths"</div>
          </div>
          <div style="font-size:11.5px;color:#a1a1aa;display:flex;justify-content:space-between;"><span>Compositing</span><span>76%</span></div>
          <div class="bar"><div></div></div>
        </aside>
      </main>
    </div>`
  ),

  'valorant-skins': doc(
    'Valorant Skin Viewer',
    `
    body { background: #cbd5e1; color: #0f172a; padding: 18px; display: flex; justify-content: center; }
    .app { width: 100%; max-width: 780px; background: #e2e8f0; border-radius: 20px; border: 1px solid #94a3b8; overflow: hidden; }
    .appbar { background: #ffffff; padding: 14px 18px 0; border-bottom: 1px solid #cbd5e1; }
    .appbar h1 { margin: 0 0 12px; text-align: center; font-size: 19px; font-weight: 800; }
    .tabs { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); text-align: center; font-size: 12.5px; font-weight: 600; }
    .tab { padding: 10px 6px; color: #64748b; border-bottom: 3px solid transparent; }
    .tab.active { color: #0f172a; border-bottom-color: #0f172a; }
    .cards { padding: 16px; display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 14px; }
    .skin-card { background: #ffffff; border: 1.5px solid #0f172a; border-radius: 12px; overflow: hidden; display: flex; flex-direction: column; }
    .visual { padding: 18px 12px; background: #f8fafc; display: grid; place-items: center; }
    .meta { background: #94a3b8; color: #0f172a; padding: 10px 12px; display: flex; justify-content: space-between; align-items: center; gap: 6px; font-size: 13px; font-weight: 700; }
    .vp { font-size: 12px; font-weight: 600; background: #ffffff; padding: 2px 8px; border-radius: 999px; }
    @media (max-width: 640px) { .cards { grid-template-columns: 1fr; } }
    `,
    `<div class="app">
      <header class="appbar">
        <h1>Valorant Shop</h1>
        <div class="tabs">
          <div class="tab active">Daily Shop</div>
          <div class="tab">Bundle</div>
          <div class="tab">Night Market</div>
        </div>
      </header>
      <div class="cards">
        <article class="skin-card">
          <div class="visual">
            <svg width="160" height="58" viewBox="0 0 160 58" fill="none" aria-hidden="true">
              <path d="M12 24H118L134 18H148V28H126L114 34H72L62 46H50L56 34H32L24 44H12V24Z" fill="#1e293b" stroke="#f59e0b" stroke-width="2"/>
              <rect x="44" y="16" width="32" height="6" rx="2" fill="#f59e0b"/>
            </svg>
          </div>
          <div class="meta"><span>Prime Vandal</span><span class="vp">1,775 VP</span></div>
        </article>
        <article class="skin-card">
          <div class="visual">
            <svg width="160" height="58" viewBox="0 0 160 58" fill="none" aria-hidden="true">
              <path d="M18 24H110L128 19H146V27H116L104 34H68L58 46H46L52 34H22L18 24Z" fill="#312e81" stroke="#a855f7" stroke-width="2"/>
              <circle cx="80" cy="28" r="4" fill="#c084fc"/>
            </svg>
          </div>
          <div class="meta"><span>Reaver Phantom</span><span class="vp">1,775 VP</span></div>
        </article>
        <article class="skin-card">
          <div class="visual">
            <svg width="160" height="58" viewBox="0 0 160 58" fill="none" aria-hidden="true">
              <path d="M36 22H116V30H94L84 44H70L76 30H42L34 42H24L36 22Z" fill="#0f766e" stroke="#2dd4bf" stroke-width="2"/>
            </svg>
          </div>
          <div class="meta"><span>Oni Guardian</span><span class="vp">1,775 VP</span></div>
        </article>
      </div>
    </div>`
  ),

  'diabot-vue': doc(
    'INADIA - Diabot Vue Care',
    `
    body { background: #f9fafb; color: #111827; }
    .shell { display: flex; min-height: 100vh; width: 100%; }
    .sidebar {
      width: 215px; flex-shrink: 0;
      background: #b91c1c;
      color: #ffffff; padding: 20px 14px; display: flex; flex-direction: column; gap: 6px;
    }
    .brand-box {
      background: #ffffff; color: #AE0404; border-radius: 10px; padding: 8px 12px;
      font-weight: 900; font-size: 16px; letter-spacing: 0.04em; text-align: center; margin-bottom: 14px;
    }
    .nav-item { padding: 9px 12px; border-radius: 9px; font-size: 12.5px; font-weight: 600; color: rgba(255,255,255,0.88); }
    .nav-item.active { background: rgba(255,255,255,0.2); color: #ffffff; }
    .main { flex: 1; min-width: 0; padding: 20px; display: flex; flex-direction: column; gap: 16px; }
    .hdr { display: flex; justify-content: space-between; align-items: center; gap: 10px; flex-wrap: wrap; }
    .hdr h1 { margin: 0; font-size: 20px; font-weight: 800; color: #111827; }
    .ranges { display: flex; gap: 6px; flex-wrap: wrap; }
    .rpill { padding: 5px 12px; border-radius: 999px; font-size: 11.5px; font-weight: 600; background: #ffffff; border: 1px solid #e5e7eb; color: #4b5563; }
    .rpill.active { background: #dc2626; border-color: #dc2626; color: #ffffff; }
    .card { background: #ffffff; border: 1px solid #e5e7eb; border-radius: 16px; padding: 16px; }
    .card-top { display: flex; justify-content: space-between; align-items: center; gap: 10px; flex-wrap: wrap; margin-bottom: 12px; }
    .card-top h2 { margin: 0; font-size: 15px; font-weight: 700; }
    .legend { display: flex; gap: 14px; flex-wrap: wrap; font-size: 12px; color: #4b5563; }
    .leg-item { display: inline-flex; align-items: center; gap: 6px; font-weight: 600; }
    .dot-red { width: 10px; height: 10px; border-radius: 999px; background: #ef4444; display: inline-block; }
    .dot-org { width: 10px; height: 10px; border-radius: 999px; background: #f97316; display: inline-block; }
    .chart-box { width: 100%; overflow: hidden; }
    .bottom-grid { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 14px; }
    .stat-row { display: flex; justify-content: space-between; align-items: center; padding: 8px 0; border-bottom: 1px solid #f3f4f6; font-size: 12.5px; }
    .stat-row:last-child { border-bottom: 0; }
    .care-bubble { background: #fef2f2; border: 1px solid #fecaca; border-radius: 12px; padding: 12px; font-size: 12.5px; color: #7f1d1d; }
    @media (max-width: 720px) {
      .shell { flex-direction: column; }
      .sidebar { width: 100%; flex-direction: row; flex-wrap: wrap; align-items: center; padding: 12px 14px; }
      .brand-box { margin-bottom: 0; margin-right: 6px; padding: 6px 10px; font-size: 14px; }
      .bottom-grid { grid-template-columns: 1fr; }
    }
    `,
    `<div class="shell">
      <aside class="sidebar">
        <div class="brand-box">INADIA</div>
        <div class="nav-item">Beranda</div>
        <div class="nav-item active">Statistik Kesehatan</div>
        <div class="nav-item">Statistik Kalori</div>
        <div class="nav-item">Jadwal Obat</div>
        <div class="nav-item">Konsultasi Care</div>
      </aside>
      <main class="main">
        <div class="hdr">
          <h1>Pemantauan Glukosa Harian</h1>
          <div class="ranges">
            <span class="rpill active">10 Terakhir</span>
            <span class="rpill">30 Terakhir</span>
            <span class="rpill">Semua</span>
          </div>
        </div>
        <section class="card">
          <div class="card-top">
            <h2>Grafik Gula Darah (mg/dL)</h2>
            <div class="legend">
              <span class="leg-item"><span class="dot-red"></span>Gula Darah Puasa</span>
              <span class="leg-item"><span class="dot-org"></span>Gula Darah 2 Jam PP</span>
            </div>
          </div>
          <div class="chart-box">
            <svg viewBox="0 0 640 175" width="100%" height="175" aria-hidden="true">
              <line x1="36" y1="20" x2="620" y2="20" stroke="#f3f4f6" stroke-width="1"/>
              <line x1="36" y1="62" x2="620" y2="62" stroke="#f3f4f6" stroke-width="1"/>
              <line x1="36" y1="104" x2="620" y2="104" stroke="#f3f4f6" stroke-width="1"/>
              <line x1="36" y1="146" x2="620" y2="146" stroke="#e5e7eb" stroke-width="1"/>
              <text x="4" y="24" font-size="10" fill="#6b7280">180</text>
              <text x="4" y="66" font-size="10" fill="#6b7280">140</text>
              <text x="4" y="108" font-size="10" fill="#6b7280">100</text>
              <text x="10" y="150" font-size="10" fill="#6b7280">60</text>
              <polyline fill="none" stroke="#f97316" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"
                points="50,52 120,44 190,64 260,38 330,56 400,48 470,60 540,42 605,50"/>
              <polyline fill="none" stroke="#ef4444" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"
                points="50,104 120,98 190,110 260,94 330,100 400,92 470,98 540,90 605,94"/>
              <circle cx="260" cy="38" r="4.5" fill="#f97316" stroke="#fff" stroke-width="1.5"/>
              <circle cx="540" cy="90" r="4.5" fill="#ef4444" stroke="#fff" stroke-width="1.5"/>
              <circle cx="605" cy="50" r="4.5" fill="#f97316" stroke="#fff" stroke-width="1.5"/>
              <circle cx="605" cy="94" r="4.5" fill="#ef4444" stroke="#fff" stroke-width="1.5"/>
            </svg>
          </div>
        </section>
        <div class="bottom-grid">
          <div class="card">
            <h2 style="margin:0 0 8px;font-size:14px;">Catatan Pengukuran Terakhir</h2>
            <div class="stat-row"><span>Puasa Pagi (06:45)</span><strong>104 mg/dL</strong></div>
            <div class="stat-row"><span>2 Jam Setelah Makan</span><strong>138 mg/dL</strong></div>
            <div class="stat-row"><span>Asupan Kalori Harian</span><strong>1,640 kkal</strong></div>
          </div>
          <div class="card">
            <h2 style="margin:0 0 8px;font-size:14px;">Panduan Perawatan Harian</h2>
            <div class="care-bubble">
              <strong>Saran Konsultasi Care:</strong> Rata-rata gula darah puasa stabil di rentang aman. Pertahankan jalan santai 20 menit setelah makan malam dan catat jadwal obat sore.
            </div>
          </div>
        </div>
      </main>
    </div>`
  ),

  'nexus-saas': doc(
    'NexusSaaS Enterprise UI',
    `
    body { background: #030712; color: #f8fafc; }
    .shell { display: flex; min-height: 100vh; width: 100%; }
    .sidebar {
      width: 225px; flex-shrink: 0; background: #090d16; border-right: 1px solid #1e293b;
      padding: 18px 12px; display: flex; flex-direction: column; gap: 6px;
    }
    .tenant {
      background: #0b1120; border: 1px solid #1e293b; border-radius: 10px;
      padding: 10px 12px; margin-bottom: 12px;
    }
    .tenant strong { display: block; font-size: 13px; color: #f8fafc; }
    .tenant span { font-size: 11px; color: #94a3b8; }
    .nav { padding: 8px 11px; border-radius: 8px; font-size: 12.5px; color: #94a3b8; font-weight: 500; }
    .nav.active { background: #172554; color: #93c5fd; font-weight: 600; border: 1px solid #1d4ed8; }
    .main { flex: 1; min-width: 0; padding: 20px; display: flex; flex-direction: column; gap: 16px; }
    .top { display: flex; justify-content: space-between; align-items: center; gap: 10px; flex-wrap: wrap; }
    .top h1 { margin: 0; font-size: 20px; font-weight: 700; color: #f8fafc; }
    .btn-primary { background: #2563eb; color: #ffffff; padding: 8px 14px; border-radius: 8px; font-size: 12px; font-weight: 600; }
    .kpis { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 12px; }
    .kpi { background: #0b1120; border: 1px solid #1e293b; border-radius: 12px; padding: 14px; }
    .kpi small { display: block; font-size: 11.5px; color: #94a3b8; margin-bottom: 4px; }
    .kpi strong { font-size: 19px; color: #f8fafc; }
    .kpi span { display: block; margin-top: 4px; font-size: 11px; color: #60a5fa; font-weight: 600; }
    .panel { background: #0b1120; border: 1px solid #1e293b; border-radius: 12px; padding: 16px; }
    .panel h2 { margin: 0 0 12px; font-size: 14.5px; color: #f8fafc; }
    table { width: 100%; border-collapse: collapse; font-size: 12.5px; min-width: 460px; }
    th { text-align: left; font-size: 11px; text-transform: uppercase; letter-spacing: 0.04em; color: #94a3b8; padding: 8px 10px; border-bottom: 1px solid #1e293b; }
    td { padding: 10px; border-bottom: 1px solid #1e293b; color: #e2e8f0; }
    .role { display: inline-block; padding: 3px 9px; border-radius: 999px; font-size: 11px; font-weight: 600; border: 1px solid #334155; background: #0f172a; }
    .owner { color: #fbbf24; border-color: #78350f; }
    .admin { color: #93c5fd; border-color: #1e3a8a; }
    .member { color: #cbd5e1; border-color: #334155; }
    @media (max-width: 740px) {
      .shell { flex-direction: column; }
      .sidebar { width: 100%; flex-direction: row; flex-wrap: wrap; align-items: center; border-right: 0; border-bottom: 1px solid #1e293b; padding: 10px 14px; }
      .tenant { margin-bottom: 0; margin-right: 8px; padding: 7px 10px; }
      .kpis { grid-template-columns: repeat(2, minmax(0, 1fr)); }
    }
    @media (max-width: 430px) {
      .kpis { grid-template-columns: 1fr; }
    }
    `,
    `<div class="shell">
      <aside class="sidebar">
        <div class="tenant">
          <strong>Acme Corp</strong>
          <span>Enterprise Tenant</span>
        </div>
        <div class="nav active">Overview</div>
        <div class="nav">Team Members</div>
        <div class="nav">Audit Logs</div>
        <div class="nav">Access Policies</div>
        <div class="nav">Billing &amp; Plans</div>
      </aside>
      <main class="main">
        <div class="top">
          <h1>Workspace Control Center</h1>
          <div class="btn-primary">Invite Member</div>
        </div>
        <div class="kpis">
          <div class="kpi"><small>Active Members</small><strong>4 / 10</strong><span>Seats assigned</span></div>
          <div class="kpi"><small>Monthly Events</small><strong>1,248,900</strong><span>Within plan quota</span></div>
          <div class="kpi"><small>Active Policies</small><strong>12 Rules</strong><span>SSO enforced</span></div>
          <div class="kpi"><small>Audit Retention</small><strong>90 Days</strong><span>Export ready</span></div>
        </div>
        <section class="panel">
          <h2>Recent Workspace Activity</h2>
          <div class="table-wrap">
            <table>
              <thead><tr><th>Member</th><th>Role</th><th>Action</th><th>Timestamp</th></tr></thead>
              <tbody>
                <tr><td><strong>Nadia Rahma</strong></td><td><span class="role owner">Owner</span></td><td>Updated SSO enforcement policy</td><td>2 mins ago</td></tr>
                <tr><td><strong>Bima Sakti</strong></td><td><span class="role admin">Admin</span></td><td>Invited Design Ops team seat</td><td>18 mins ago</td></tr>
                <tr><td><strong>Dina Kartika</strong></td><td><span class="role member">Member</span></td><td>Exported Q4 workspace audit log</td><td>1 hr ago</td></tr>
              </tbody>
            </table>
          </div>
        </section>
      </main>
    </div>`
  ),

  'trading-bot-ui': doc(
    'Trading Bot Chart UI',
    `
    body { background: #0b0f17; color: #f8fafc; }
    .app { min-height: 100vh; width: 100%; padding: 14px; display: flex; flex-direction: column; gap: 12px; }
    .navbar {
      background: #111827; border: 1px solid #1f2937; border-radius: 12px; padding: 10px 14px;
      display: flex; justify-content: space-between; align-items: center; gap: 10px; flex-wrap: wrap;
    }
    .brand { display: flex; align-items: center; gap: 8px; font-weight: 800; font-size: 13.5px; letter-spacing: 0.02em; }
    .ver { background: #1e293b; border: 1px solid #334155; color: #93c5fd; font-size: 10.5px; padding: 2px 8px; border-radius: 999px; font-family: monospace; }
    .tabs { display: flex; gap: 6px; flex-wrap: wrap; }
    .tab { padding: 6px 11px; border-radius: 8px; font-size: 12px; font-weight: 600; color: #9ca3af; background: #0b0f17; border: 1px solid #1f2937; }
    .tab.active { background: #1d4ed8; border-color: #2563eb; color: #ffffff; }
    .status-pill {
      display: inline-flex; align-items: center; gap: 6px; background: #0f172a; border: 1px solid #334155;
      color: #e2e8f0; border-radius: 999px; padding: 4px 10px; font-size: 11px; font-weight: 600;
    }
    .dot-live { width: 7px; height: 7px; border-radius: 999px; background: #3b82f6; display: inline-block; }
    .grid { display: grid; grid-template-columns: 235px minmax(0, 1fr); gap: 12px; flex: 1; }
    .panel { background: #111827; border: 1px solid #1f2937; border-radius: 12px; padding: 14px; display: flex; flex-direction: column; gap: 12px; }
    .panel h2 { margin: 0; font-size: 12px; text-transform: uppercase; letter-spacing: 0.06em; color: #9ca3af; }
    .ctrl-row { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 8px; }
    .btn { text-align: center; padding: 8px; border-radius: 8px; font-size: 12px; font-weight: 700; }
    .btn-blue { background: #2563eb; color: #ffffff; }
    .btn-muted { background: #1f2937; color: #cbd5e1; border: 1px solid #374151; }
    .field { background: #0b0f17; border: 1px solid #1f2937; border-radius: 8px; padding: 8px 10px; }
    .field small { display: block; font-size: 10.5px; color: #9ca3af; margin-bottom: 2px; }
    .field strong { font-size: 12.5px; color: #f8fafc; }
    .strat-pills { display: flex; gap: 6px; flex-wrap: wrap; }
    .sp { padding: 4px 9px; border-radius: 6px; font-size: 11px; font-weight: 600; background: #1e293b; color: #cbd5e1; border: 1px solid #334155; }
    .sp.on { border-color: #3b82f6; color: #93c5fd; background: #172554; }
    .right { display: flex; flex-direction: column; gap: 12px; min-width: 0; }
    .kpis { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 10px; }
    .kpi { background: #111827; border: 1px solid #1f2937; border-radius: 10px; padding: 11px 13px; }
    .kpi small { display: block; font-size: 11px; color: #9ca3af; }
    .kpi strong { font-size: 17px; font-family: ui-monospace, SFMono-Regular, Menlo, monospace; color: #f8fafc; }
    .chart-head { display: flex; justify-content: space-between; align-items: center; gap: 8px; flex-wrap: wrap; }
    .pair { font-size: 14px; font-weight: 700; display: flex; align-items: center; gap: 8px; }
    .price-up { color: #10b981; font-family: monospace; font-size: 13px; font-weight: 700; }
    .chart-svg { width: 100%; background: #0b0f17; border: 1px solid #1f2937; border-radius: 10px; padding: 8px; }
    table { width: 100%; border-collapse: collapse; font-size: 12px; min-width: 420px; }
    th { text-align: left; font-size: 10.5px; text-transform: uppercase; color: #9ca3af; padding: 7px 8px; border-bottom: 1px solid #1f2937; }
    td { padding: 8px; border-bottom: 1px solid #1f2937; color: #e2e8f0; font-family: ui-monospace, SFMono-Regular, Menlo, monospace; }
    .buy { color: #34d399; font-weight: 700; }
    .sell { color: #fb7185; font-weight: 700; }
    @media (max-width: 740px) {
      .grid { grid-template-columns: 1fr; }
      .kpis { grid-template-columns: 1fr; }
    }
    `,
    `<div class="app">
      <header class="navbar">
        <div class="brand">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#60a5fa" stroke-width="2.2" aria-hidden="true">
            <circle cx="12" cy="12" r="3"/><path d="M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M2 12h4M18 12h4"/>
          </svg>
          ANTIPOVERTY QUANT ENGINE <span class="ver">v1.0</span>
        </div>
        <div class="tabs">
          <span class="tab active">Live Dashboard</span>
          <span class="tab">Historical Backtesting</span>
        </div>
        <span class="status-pill"><span class="dot-live"></span>Paper Mode &middot; Live Chart</span>
      </header>
      <div class="grid">
        <aside class="panel">
          <h2>Engine Control</h2>
          <div class="ctrl-row">
            <div class="btn btn-blue">Simulation On</div>
            <div class="btn btn-muted">Pause</div>
          </div>
          <div class="field"><small>Market Pair &amp; Timeframe</small><strong>BTC / USDT &middot; 1M</strong></div>
          <div class="field"><small>Active Strategy</small><strong>EMA + RSI Confluence</strong></div>
          <div>
            <h2 style="margin-bottom:8px;">Strategy Controls</h2>
            <div class="strat-pills">
              <span class="sp on">EMA Cross</span>
              <span class="sp on">RSI Momentum</span>
              <span class="sp">VWAP Filter</span>
            </div>
          </div>
          <div class="field"><small>Risk Allocation</small><strong>2.0% Max Drawdown</strong></div>
        </aside>
        <main class="right">
          <div class="kpis">
            <div class="kpi"><small>Simulated Equity</small><strong>$12,480.50</strong></div>
            <div class="kpi"><small>Win Rate</small><strong>64.2%</strong></div>
            <div class="kpi"><small>Active Strategy</small><strong style="font-size:14px;">EMA + RSI</strong></div>
          </div>
          <section class="panel">
            <div class="chart-head">
              <div class="pair">BTC/USDT CHART (1M) <span class="price-up">$94,280.40 (+2.14%)</span></div>
              <span style="font-size:11px;color:#9ca3af;">EMA(9) / EMA(21) Overlay</span>
            </div>
            <div class="chart-svg">
              <svg viewBox="0 0 640 210" width="100%" height="210" aria-hidden="true">
                <line x1="10" y1="32" x2="585" y2="32" stroke="#1f2937" stroke-dasharray="3 3"/>
                <line x1="10" y1="76" x2="585" y2="76" stroke="#1f2937" stroke-dasharray="3 3"/>
                <line x1="10" y1="120" x2="585" y2="120" stroke="#1f2937" stroke-dasharray="3 3"/>
                <line x1="10" y1="164" x2="585" y2="164" stroke="#1f2937"/>
                <text x="592" y="36" font-size="10" fill="#9ca3af">94.8k</text>
                <text x="592" y="80" font-size="10" fill="#9ca3af">94.3k</text>
                <text x="592" y="124" font-size="10" fill="#9ca3af">93.8k</text>
                <text x="592" y="168" font-size="10" fill="#9ca3af">93.3k</text>
                <!-- Volume Bars -->
                <g opacity="0.35">
                  <rect x="20" y="180" width="12" height="22" fill="#10b981"/><rect x="46" y="186" width="12" height="16" fill="#f43f5e"/>
                  <rect x="72" y="176" width="12" height="26" fill="#10b981"/><rect x="98" y="182" width="12" height="20" fill="#10b981"/>
                  <rect x="124" y="188" width="12" height="14" fill="#f43f5e"/><rect x="150" y="179" width="12" height="23" fill="#f43f5e"/>
                  <rect x="176" y="174" width="12" height="28" fill="#10b981"/><rect x="202" y="181" width="12" height="21" fill="#10b981"/>
                  <rect x="228" y="184" width="12" height="18" fill="#f43f5e"/><rect x="254" y="175" width="12" height="27" fill="#10b981"/>
                  <rect x="280" y="170" width="12" height="32" fill="#10b981"/><rect x="306" y="183" width="12" height="19" fill="#f43f5e"/>
                  <rect x="332" y="186" width="12" height="16" fill="#f43f5e"/><rect x="358" y="176" width="12" height="26" fill="#10b981"/>
                  <rect x="384" y="173" width="12" height="29" fill="#10b981"/><rect x="410" y="182" width="12" height="20" fill="#f43f5e"/>
                  <rect x="436" y="178" width="12" height="24" fill="#10b981"/><rect x="462" y="172" width="12" height="30" fill="#10b981"/>
                  <rect x="488" y="180" width="12" height="22" fill="#f43f5e"/><rect x="514" y="169" width="12" height="33" fill="#10b981"/>
                  <rect x="540" y="174" width="12" height="28" fill="#10b981"/><rect x="566" y="171" width="12" height="31" fill="#10b981"/>
                </g>
                <!-- 22 Candlesticks -->
                <line x1="26" y1="118" x2="26" y2="152" stroke="#10b981" stroke-width="1.5"/><rect x="20" y="126" width="12" height="20" rx="1" fill="#10b981"/>
                <line x1="52" y1="122" x2="52" y2="148" stroke="#f43f5e" stroke-width="1.5"/><rect x="46" y="128" width="12" height="14" rx="1" fill="#f43f5e"/>
                <line x1="78" y1="108" x2="78" y2="142" stroke="#10b981" stroke-width="1.5"/><rect x="72" y="114" width="12" height="22" rx="1" fill="#10b981"/>
                <line x1="104" y1="96" x2="104" y2="124" stroke="#10b981" stroke-width="1.5"/><rect x="98" y="102" width="12" height="16" rx="1" fill="#10b981"/>
                <line x1="130" y1="100" x2="130" y2="128" stroke="#f43f5e" stroke-width="1.5"/><rect x="124" y="104" width="12" height="18" rx="1" fill="#f43f5e"/>
                <line x1="156" y1="110" x2="156" y2="138" stroke="#f43f5e" stroke-width="1.5"/><rect x="150" y="116" width="12" height="15" rx="1" fill="#f43f5e"/>
                <line x1="182" y1="94" x2="182" y2="132" stroke="#10b981" stroke-width="1.5"/><rect x="176" y="102" width="12" height="24" rx="1" fill="#10b981"/>
                <line x1="208" y1="84" x2="208" y2="112" stroke="#10b981" stroke-width="1.5"/><rect x="202" y="90" width="12" height="16" rx="1" fill="#10b981"/>
                <line x1="234" y1="88" x2="234" y2="116" stroke="#f43f5e" stroke-width="1.5"/><rect x="228" y="92" width="12" height="15" rx="1" fill="#f43f5e"/>
                <line x1="260" y1="74" x2="260" y2="108" stroke="#10b981" stroke-width="1.5"/><rect x="254" y="80" width="12" height="22" rx="1" fill="#10b981"/>
                <line x1="286" y1="60" x2="286" y2="92" stroke="#10b981" stroke-width="1.5"/><rect x="280" y="66" width="12" height="20" rx="1" fill="#10b981"/>
                <line x1="312" y1="64" x2="312" y2="94" stroke="#f43f5e" stroke-width="1.5"/><rect x="306" y="68" width="12" height="18" rx="1" fill="#f43f5e"/>
                <line x1="338" y1="76" x2="338" y2="104" stroke="#f43f5e" stroke-width="1.5"/><rect x="332" y="82" width="12" height="16" rx="1" fill="#f43f5e"/>
                <line x1="364" y1="68" x2="364" y2="98" stroke="#10b981" stroke-width="1.5"/><rect x="358" y="72" width="12" height="20" rx="1" fill="#10b981"/>
                <line x1="390" y1="54" x2="390" y2="82" stroke="#10b981" stroke-width="1.5"/><rect x="384" y="58" width="12" height="18" rx="1" fill="#10b981"/>
                <line x1="416" y1="58" x2="416" y2="86" stroke="#f43f5e" stroke-width="1.5"/><rect x="410" y="62" width="12" height="16" rx="1" fill="#f43f5e"/>
                <line x1="442" y1="48" x2="442" y2="78" stroke="#10b981" stroke-width="1.5"/><rect x="436" y="54" width="12" height="18" rx="1" fill="#10b981"/>
                <line x1="468" y1="38" x2="468" y2="68" stroke="#10b981" stroke-width="1.5"/><rect x="462" y="44" width="12" height="18" rx="1" fill="#10b981"/>
                <line x1="494" y1="42" x2="494" y2="72" stroke="#f43f5e" stroke-width="1.5"/><rect x="488" y="48" width="12" height="16" rx="1" fill="#f43f5e"/>
                <line x1="520" y1="30" x2="520" y2="64" stroke="#10b981" stroke-width="1.5"/><rect x="514" y="36" width="12" height="20" rx="1" fill="#10b981"/>
                <line x1="546" y1="24" x2="546" y2="54" stroke="#10b981" stroke-width="1.5"/><rect x="540" y="30" width="12" height="16" rx="1" fill="#10b981"/>
                <line x1="572" y1="20" x2="572" y2="48" stroke="#10b981" stroke-width="1.5"/><rect x="566" y="26" width="12" height="14" rx="1" fill="#10b981"/>
                <!-- EMA Curve -->
                <polyline fill="none" stroke="#3b82f6" stroke-width="2" stroke-linecap="round"
                  points="26,136 52,135 78,125 104,114 130,113 156,120 182,112 208,100 234,99 260,91 286,79 312,78 338,86 364,81 390,70 416,70 442,63 468,54 494,55 520,46 546,39 572,33"/>
              </svg>
            </div>
          </section>
          <section class="panel">
            <h2>Recent Simulated Orders</h2>
            <div class="table-wrap">
              <table>
                <thead><tr><th>Time</th><th>Side</th><th>Signal</th><th>Fill Price</th><th>PnL</th></tr></thead>
                <tbody>
                  <tr><td>14:22:10</td><td class="buy">LONG</td><td>EMA Cross + RSI 54</td><td>$93,840.00</td><td class="buy">+$246.20</td></tr>
                  <tr><td>14:08:45</td><td class="sell">EXIT</td><td>Take Profit Target</td><td>$94,120.50</td><td class="buy">+$184.00</td></tr>
                  <tr><td>13:41:02</td><td class="buy">LONG</td><td>RSI Momentum Bounce</td><td>$93,510.00</td><td class="sell">-$42.10</td></tr>
                </tbody>
              </table>
            </div>
          </section>
        </main>
      </div>
    </div>`
  ),
};

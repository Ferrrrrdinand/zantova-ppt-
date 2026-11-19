const fs = require('fs');
const path = require('path');
const { ALL_100_NAVBARS, DOMAINS } = require('./all-navbar-themes-data.js');

const BASE_DIR = path.resolve(__dirname);

// 1. Generate Master Bagan HTML (index.html)
function buildMasterNavbarBaganHTML() {
  return `<!DOCTYPE html>
<html lang="id">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Master Bagan 100 Modul Navigation Bar - Showcase & Live Preview</title>
    <!-- Google Fonts -->
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&family=Space+Grotesk:wght@600;700&display=swap" rel="stylesheet">
    <link rel="stylesheet" href="catalog.css">
</head>
<body>
    <!-- Top Master Header -->
    <header class="master-header">
        <div class="header-container">
            <div class="brand-group">
                <div class="brand-badge">
                    <span class="badge-icon">🧭</span>
                    <span class="badge-tag">100 IN 1 BAGAN</span>
                </div>
                <div class="brand-text">
                    <h1>Master Bagan 100 Modul Navigation Bar</h1>
                    <p>Koleksi Modul Navbar Mandiri Berdasarkan Fungsi Bisnis Nyata • 100% Plug & Play</p>
                </div>
            </div>

            <div class="header-actions">
                <button type="button" class="btn-bagan-toggle active" id="view-mode-toggle">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect width="7" height="7" x="3" y="3" rx="1"/><rect width="7" height="7" x="14" y="3" rx="1"/><rect width="7" height="7" x="14" y="14" rx="1"/><rect width="7" height="7" x="3" y="14" rx="1"/></svg>
                    <span>Mode Tampilan Bagan</span>
                </button>
                <a href="PANDUAN_MODUL_NAVBAR_FUNGSIONAL.md" target="_blank" class="btn-guide-link">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1-2.5-2.5Z"/><path d="M6 6h10"/><path d="M6 10h10"/></svg>
                    <span>Buku Panduan & Jual</span>
                </a>
            </div>
        </div>
    </header>

    <!-- Summary Metrics Bar -->
    <section class="metrics-bar">
        <div class="metrics-inner">
            <div class="metric-item">
                <span class="m-val">100</span>
                <span class="m-lbl">Total Modul Navbar</span>
            </div>
            <div class="metric-sep"></div>
            <div class="metric-item">
                <span class="m-val">10</span>
                <span class="m-lbl">Bagan Fungsional</span>
            </div>
            <div class="metric-sep"></div>
            <div class="metric-item">
                <span class="m-val">100</span>
                <span class="m-lbl">Efek Khusus Berbeda</span>
            </div>
            <div class="metric-sep"></div>
            <div class="metric-item">
                <span class="m-val">100%</span>
                <span class="m-lbl">Pure Vanilla • 0 Errors</span>
            </div>
        </div>
    </section>

    <!-- Interactive Navigation Tabs per Bagan -->
    <nav class="bagan-tabs-wrapper">
        <div class="bagan-tabs-scroll" id="bagan-filter-tabs">
            <button class="tab-pill active" data-domain="all">
                <span class="tab-icon">🌐</span>
                <span>Semua Bagan (100)</span>
            </button>
            <button class="tab-pill" data-domain="Bagan Jualan & E-Commerce">
                <span class="tab-icon">🛒</span>
                <span>Bagan Jualan (001-010)</span>
            </button>
            <button class="tab-pill" data-domain="Bagan Portofolio & Creative">
                <span class="tab-icon">🎨</span>
                <span>Bagan Portofolio (011-020)</span>
            </button>
            <button class="tab-pill" data-domain="Bagan SaaS & Web Application">
                <span class="tab-icon">☁️</span>
                <span>Bagan SaaS (021-030)</span>
            </button>
            <button class="tab-pill" data-domain="Bagan Fintech & Banking">
                <span class="tab-icon">💳</span>
                <span>Bagan Fintech (031-040)</span>
            </button>
            <button class="tab-pill" data-domain="Bagan Edukasi & LMS">
                <span class="tab-icon">🎓</span>
                <span>Bagan Edukasi (041-050)</span>
            </button>
            <button class="tab-pill" data-domain="Bagan Gaming & Esports">
                <span class="tab-icon">🎮</span>
                <span>Bagan Gaming (051-060)</span>
            </button>
            <button class="tab-pill" data-domain="Bagan Corporate & Enterprise">
                <span class="tab-icon">🏛️</span>
                <span>Bagan Corporate (061-070)</span>
            </button>
            <button class="tab-pill" data-domain="Bagan Kesehatan & Medis">
                <span class="tab-icon">🩺</span>
                <span>Bagan Kesehatan (071-080)</span>
            </button>
            <button class="tab-pill" data-domain="Bagan Travel & Hospitality">
                <span class="tab-icon">✈️</span>
                <span>Bagan Travel (081-090)</span>
            </button>
            <button class="tab-pill" data-domain="Bagan Media & Entertainment">
                <span class="tab-icon">🎬</span>
                <span>Bagan Media (091-100)</span>
            </button>
        </div>
    </nav>

    <!-- Search & Quick Filter Bar -->
    <div class="search-filter-bar">
        <div class="search-input-wrap">
            <span class="search-icon">🔍</span>
            <input type="text" id="catalog-search" placeholder="Cari modul navbar (contoh: Flash Sale, Portofolio 3D, Terminal, Finansial, 042)..." autocomplete="off">
            <button type="button" id="clear-search-btn" class="btn-clear-search" style="display:none;">✕</button>
        </div>
        <div class="results-count" id="results-count">Menampilkan 100 dari 100 modul</div>
    </div>

    <!-- Main Workspace: Split Stage (Live Preview + Bagan Grid) -->
    <main class="main-workspace" id="main-workspace">
        
        <!-- Kolom Kiri: Live Preview Iframe Stage -->
        <section class="preview-stage-container">
            <div class="stage-control-bar">
                <div class="stage-now-info">
                    <span class="live-pill">LIVE PREVIEW</span>
                    <h3 id="stage-active-title">Module 001 - Flash Sale Live Countdown Topbar Navbar</h3>
                </div>

                <!-- Viewport Switcher -->
                <div class="viewport-buttons">
                    <button class="vp-btn active" data-width="100%" title="Desktop (100%)">
                        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect width="20" height="14" x="2" y="3" rx="2"/><line x1="8" x2="16" y1="21" y2="21"/><line x1="12" x2="12" y1="17" y2="21"/></svg>
                        <span>Desktop</span>
                    </button>
                    <button class="vp-btn" data-width="768px" title="Tablet (768px)">
                        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect width="16" height="20" x="4" y="2" rx="2"/><line x1="12" x2="12.01" y1="18" y2="18"/></svg>
                        <span>Tablet</span>
                    </button>
                    <button class="vp-btn" data-width="390px" title="Mobile (390px)">
                        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect width="14" height="20" x="5" y="2" rx="2"/><line x1="12" x2="12.01" y1="18" y2="18"/></svg>
                        <span>Mobile</span>
                    </button>
                </div>

                <!-- Open Tab / Copy Code Actions -->
                <div class="stage-action-btns">
                    <button type="button" class="btn-copy-code" id="open-code-modal-btn" title="Salin Kode Lengkap Modul Ini">
                        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect width="14" height="14" x="8" y="8" rx="2" ry="2"/><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/></svg>
                        <span>Salin Kode</span>
                    </button>
                    <a id="btn-open-tab" href="Module%20001%20-%20Flash%20Sale%20Live%20Countdown%20Topbar%20Navbar/index.html" target="_blank" class="btn-open-standalone" title="Buka di tab baru mandiri">
                        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" x2="21" y1="14" y2="3"/></svg>
                        <span>Buka Tab Baru</span>
                    </a>
                </div>
            </div>

            <!-- Iframe Container Frame -->
            <div class="iframe-viewport-wrapper" id="iframe-wrapper">
                <iframe id="master-preview-iframe" src="Module%20001%20-%20Flash%20Sale%20Live%20Countdown%20Topbar%20Navbar/index.html" title="Modul Navbar Live Preview"></iframe>
            </div>

            <!-- Quick Tips Bar -->
            <div class="quick-tips-bar">
                <span>📁 Folder: <code id="stage-folder-path">Module 001 - Flash Sale Live Countdown Topbar Navbar/</code></span>
                <span>Status: <b>Komponen Plug & Play Siap Pakai</b></span>
            </div>
        </section>

        <!-- Kolom Kanan: Bagan Cards Matrix Grid -->
        <section class="bagan-matrix-container">
            <div class="bagan-tree-banner">
                <div class="tree-badge">BAGAN SISTEMATIS</div>
                <h2>Struktur Klasifikasi 100 Modul Navbar</h2>
                <p>Pilih modul di bawah untuk langsung menguji interaksi navbar dan melihat efek khususnya.</p>
            </div>

            <!-- Grid Kartu Modul -->
            <div class="module-cards-grid" id="module-cards-grid">
                <!-- Diisi secara dinamis oleh catalog.js -->
            </div>
        </section>
    </main>

    <!-- Modal Ekspor / Salin Kode -->
    <div class="code-modal-backdrop" id="code-modal">
        <div class="code-modal-card">
            <div class="code-modal-header">
                <div class="modal-title-group">
                    <span class="modal-badge" id="modal-mod-code">MOD-001</span>
                    <h3 id="modal-mod-title">Kode Lengkap Modul</h3>
                </div>
                <button type="button" class="btn-close-modal" id="close-modal-btn">✕</button>
            </div>

            <div class="code-modal-tabs">
                <button class="code-tab active" data-file="html">HTML (index.html)</button>
                <button class="code-tab" data-file="css">CSS (style.css)</button>
                <button class="code-tab" data-file="js">JavaScript (script.js)</button>
            </div>

            <div class="code-content-wrap">
                <pre><code id="modal-code-display">Memuat kode modul...</code></pre>
            </div>

            <div class="code-modal-footer">
                <span class="copy-status" id="copy-status-text">Siap disalin ke clipboard</span>
                <button type="button" class="btn-do-copy" id="btn-do-copy">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect width="14" height="14" x="8" y="8" rx="2" ry="2"/><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/></svg>
                    <span>Salin Kode ke Clipboard</span>
                </button>
            </div>
        </div>
    </div>

    <script src="catalog.js"></script>
</body>
</html>`;
}

// 2. Generate Master Bagan CSS (catalog.css)
function buildMasterNavbarBaganCSS() {
  return `:root {
    --bg-main: #07090e;
    --bg-card: rgba(18, 22, 34, 0.85);
    --bg-header: rgba(11, 14, 22, 0.92);
    --border-color: rgba(255, 255, 255, 0.1);
    --accent: #6366f1;
    --accent-glow: rgba(99, 102, 241, 0.35);
    --text-primary: #ffffff;
    --text-muted: #94a3b8;
    --font-sans: 'Plus Jakarta Sans', sans-serif;
    --font-heading: 'Space Grotesk', sans-serif;
}

* {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
}

body {
    font-family: var(--font-sans);
    background-color: var(--bg-main);
    color: var(--text-primary);
    min-height: 100vh;
    overflow-x: hidden;
}

/* Master Header */
.master-header {
    background: var(--bg-header);
    border-bottom: 1px solid var(--border-color);
    position: sticky;
    top: 0;
    z-index: 100;
    backdrop-filter: blur(16px);
    -webkit-backdrop-filter: blur(16px);
    padding: 16px 24px;
}

.header-container {
    max-width: 1720px;
    margin: 0 auto;
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 20px;
}

.brand-group {
    display: flex;
    align-items: center;
    gap: 16px;
}

.brand-badge {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    width: 54px;
    height: 54px;
    background: linear-gradient(135deg, rgba(99, 102, 241, 0.2), rgba(168, 85, 247, 0.2));
    border: 1px solid var(--accent);
    border-radius: 14px;
    box-shadow: 0 0 20px var(--accent-glow);
}

.badge-icon {
    font-size: 22px;
}

.badge-tag {
    font-size: 8px;
    font-weight: 800;
    color: var(--accent);
    letter-spacing: 0.5px;
}

.brand-text h1 {
    font-size: 20px;
    font-weight: 800;
    font-family: var(--font-heading);
    letter-spacing: -0.5px;
    background: linear-gradient(90deg, #ffffff, #cbd5e1);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
}

.brand-text p {
    font-size: 13px;
    color: var(--text-muted);
}

.header-actions {
    display: flex;
    align-items: center;
    gap: 12px;
}

.btn-bagan-toggle, .btn-guide-link {
    display: flex;
    align-items: center;
    gap: 8px;
    padding: 10px 18px;
    border-radius: 10px;
    font-size: 13px;
    font-weight: 700;
    text-decoration: none;
    cursor: pointer;
    transition: all 0.2s ease;
}

.btn-bagan-toggle {
    background: rgba(255, 255, 255, 0.06);
    border: 1px solid var(--border-color);
    color: var(--text-primary);
}

.btn-bagan-toggle:hover {
    background: rgba(255, 255, 255, 0.12);
}

.btn-guide-link {
    background: var(--accent);
    border: none;
    color: #ffffff;
    box-shadow: 0 6px 20px var(--accent-glow);
}

.btn-guide-link:hover {
    transform: translateY(-1px);
    box-shadow: 0 8px 24px var(--accent-glow);
}

/* Metrics Bar */
.metrics-bar {
    background: rgba(0, 0, 0, 0.3);
    border-bottom: 1px solid var(--border-color);
    padding: 12px 24px;
}

.metrics-inner {
    max-width: 1720px;
    margin: 0 auto;
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 36px;
}

.metric-item {
    display: flex;
    align-items: center;
    gap: 10px;
}

.m-val {
    font-size: 20px;
    font-weight: 800;
    font-family: monospace;
    color: var(--accent);
}

.m-lbl {
    font-size: 12.5px;
    color: var(--text-muted);
    font-weight: 600;
}

.metric-sep {
    width: 1px;
    height: 20px;
    background: var(--border-color);
}

/* Bagan Tabs Filter */
.bagan-tabs-wrapper {
    background: rgba(18, 22, 34, 0.4);
    border-bottom: 1px solid var(--border-color);
    padding: 12px 24px;
}

.bagan-tabs-scroll {
    max-width: 1720px;
    margin: 0 auto;
    display: flex;
    gap: 8px;
    overflow-x: auto;
    scrollbar-width: thin;
    padding-bottom: 4px;
}

.tab-pill {
    display: flex;
    align-items: center;
    gap: 8px;
    padding: 8px 16px;
    background: rgba(255, 255, 255, 0.04);
    border: 1px solid var(--border-color);
    border-radius: 24px;
    color: var(--text-muted);
    font-size: 12.5px;
    font-weight: 600;
    white-space: nowrap;
    cursor: pointer;
    transition: all 0.2s ease;
}

.tab-pill:hover {
    background: rgba(255, 255, 255, 0.08);
    color: #ffffff;
    border-color: rgba(255, 255, 255, 0.25);
}

.tab-pill.active {
    background: var(--accent);
    color: #ffffff;
    border-color: var(--accent);
    box-shadow: 0 4px 15px var(--accent-glow);
}

/* Search Bar */
.search-filter-bar {
    max-width: 1720px;
    margin: 18px auto 0;
    padding: 0 24px;
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 16px;
}

.search-input-wrap {
    position: relative;
    width: 100%;
    max-width: 520px;
    display: flex;
    align-items: center;
}

.search-icon {
    position: absolute;
    left: 14px;
    color: var(--text-muted);
    pointer-events: none;
}

#catalog-search {
    width: 100%;
    height: 44px;
    padding: 0 40px 0 42px;
    background: rgba(255, 255, 255, 0.05);
    border: 1px solid var(--border-color);
    border-radius: 12px;
    color: #ffffff;
    font-family: inherit;
    font-size: 13.5px;
    outline: none;
    transition: all 0.2s ease;
}

#catalog-search:focus {
    border-color: var(--accent);
    box-shadow: 0 0 0 3px var(--accent-glow);
    background: rgba(255, 255, 255, 0.08);
}

.btn-clear-search {
    position: absolute;
    right: 12px;
    background: none;
    border: none;
    color: var(--text-muted);
    cursor: pointer;
    font-size: 14px;
}

.results-count {
    font-size: 13px;
    color: var(--text-muted);
    font-weight: 600;
}

/* Main Workspace Split Layout */
.main-workspace {
    max-width: 1720px;
    margin: 20px auto 40px;
    padding: 0 24px;
    display: grid;
    grid-template-columns: 1.15fr 1fr;
    gap: 24px;
    align-items: start;
}

/* Live Preview Stage (Sticky Left) */
.preview-stage-container {
    position: sticky;
    top: 90px;
    background: var(--bg-card);
    border: 1px solid var(--border-color);
    border-radius: 20px;
    box-shadow: 0 20px 45px rgba(0, 0, 0, 0.5);
    display: flex;
    flex-direction: column;
    overflow: hidden;
    height: calc(100vh - 120px);
}

.stage-control-bar {
    padding: 14px 20px;
    background: rgba(0, 0, 0, 0.4);
    border-bottom: 1px solid var(--border-color);
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 14px;
    flex-wrap: wrap;
}

.stage-now-info {
    display: flex;
    flex-direction: column;
    gap: 3px;
}

.live-pill {
    font-size: 9px;
    font-weight: 800;
    color: #10b981;
    letter-spacing: 1.5px;
}

#stage-active-title {
    font-size: 15px;
    font-weight: 700;
    color: #ffffff;
    max-width: 320px;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
}

.viewport-buttons {
    display: flex;
    background: rgba(255, 255, 255, 0.05);
    border: 1px solid var(--border-color);
    border-radius: 10px;
    padding: 3px;
    gap: 2px;
}

.vp-btn {
    display: flex;
    align-items: center;
    gap: 6px;
    padding: 6px 12px;
    background: none;
    border: none;
    border-radius: 7px;
    color: var(--text-muted);
    font-size: 12px;
    font-weight: 600;
    cursor: pointer;
    transition: all 0.2s ease;
}

.vp-btn:hover {
    color: #ffffff;
}

.vp-btn.active {
    background: rgba(255, 255, 255, 0.14);
    color: #ffffff;
}

.stage-action-btns {
    display: flex;
    gap: 8px;
}

.btn-copy-code, .btn-open-standalone {
    display: flex;
    align-items: center;
    gap: 6px;
    padding: 7px 14px;
    border-radius: 9px;
    font-size: 12.5px;
    font-weight: 700;
    cursor: pointer;
    text-decoration: none;
    transition: all 0.2s ease;
}

.btn-copy-code {
    background: rgba(99, 102, 241, 0.2);
    border: 1px solid var(--accent);
    color: #ffffff;
}

.btn-copy-code:hover {
    background: var(--accent);
}

.btn-open-standalone {
    background: rgba(255, 255, 255, 0.08);
    border: 1px solid var(--border-color);
    color: var(--text-primary);
}

.btn-open-standalone:hover {
    background: rgba(255, 255, 255, 0.16);
}

.iframe-viewport-wrapper {
    flex: 1;
    background: #000000;
    display: flex;
    align-items: center;
    justify-content: center;
    overflow: hidden;
    position: relative;
    padding: 8px;
}

#master-preview-iframe {
    width: 100%;
    height: 100%;
    border: none;
    border-radius: 12px;
    background: #0f172a;
    transition: width 0.3s cubic-bezier(0.16, 1, 0.3, 1);
}

.quick-tips-bar {
    padding: 10px 18px;
    background: rgba(0, 0, 0, 0.4);
    border-top: 1px solid var(--border-color);
    display: flex;
    justify-content: space-between;
    font-size: 11.5px;
    color: var(--text-muted);
}

.quick-tips-bar b {
    color: var(--accent);
}

/* Bagan Cards Container */
.bagan-matrix-container {
    display: flex;
    flex-direction: column;
    gap: 16px;
}

.bagan-tree-banner {
    background: linear-gradient(135deg, rgba(99, 102, 241, 0.12), rgba(168, 85, 247, 0.08));
    border: 1px solid rgba(99, 102, 241, 0.3);
    border-radius: 16px;
    padding: 20px;
    display: flex;
    flex-direction: column;
    gap: 6px;
}

.tree-badge {
    align-self: flex-start;
    font-size: 10px;
    font-weight: 800;
    color: var(--accent);
    letter-spacing: 1.5px;
}

.bagan-tree-banner h2 {
    font-size: 20px;
    font-weight: 800;
    font-family: var(--font-heading);
}

.bagan-tree-banner p {
    font-size: 13px;
    color: var(--text-muted);
}

/* Cards Grid */
.module-cards-grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
    gap: 14px;
}

.mod-card {
    background: var(--bg-card);
    border: 1px solid var(--border-color);
    border-radius: 16px;
    padding: 16px;
    display: flex;
    flex-direction: column;
    gap: 12px;
    cursor: pointer;
    transition: all 0.25s cubic-bezier(0.16, 1, 0.3, 1);
    position: relative;
    overflow: hidden;
}

.mod-card:hover {
    transform: translateY(-3px);
    border-color: var(--accent);
    box-shadow: 0 12px 30px rgba(0, 0, 0, 0.4), 0 0 20px var(--accent-glow);
}

.mod-card.active {
    border-color: var(--accent);
    background: linear-gradient(145deg, rgba(99, 102, 241, 0.15), rgba(18, 22, 34, 0.95));
    box-shadow: 0 0 25px var(--accent-glow);
}

.mod-card-top {
    display: flex;
    justify-content: space-between;
    align-items: center;
}

.mod-code-tag {
    font-size: 10.5px;
    font-weight: 800;
    font-family: monospace;
    color: var(--text-muted);
    background: rgba(255, 255, 255, 0.06);
    padding: 3px 8px;
    border-radius: 6px;
}

.mod-badge-pill {
    font-size: 10.5px;
    font-weight: 700;
    padding: 3px 8px;
    border-radius: 6px;
}

.mod-card-body {
    display: flex;
    gap: 12px;
    align-items: flex-start;
}

.mod-icon-box {
    width: 44px;
    height: 44px;
    border-radius: 12px;
    background: rgba(255, 255, 255, 0.05);
    border: 1px solid var(--border-color);
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 22px;
    flex-shrink: 0;
}

.mod-info {
    display: flex;
    flex-direction: column;
    gap: 4px;
}

.mod-info h4 {
    font-size: 14.5px;
    font-weight: 700;
    color: #ffffff;
    line-height: 1.3;
}

.mod-domain-name {
    font-size: 11px;
    color: var(--text-muted);
}

.mod-card-footer {
    display: flex;
    justify-content: space-between;
    align-items: center;
    border-top: 1px solid rgba(255, 255, 255, 0.06);
    padding-top: 10px;
    font-size: 11px;
}

.mod-effect-tag {
    color: var(--accent);
    font-weight: 700;
    display: flex;
    align-items: center;
    gap: 4px;
}

.mod-btn-preview {
    color: #cbd5e1;
    font-weight: 600;
}

/* Modal Styling */
.code-modal-backdrop {
    display: none;
    position: fixed;
    inset: 0;
    background: rgba(0, 0, 0, 0.85);
    backdrop-filter: blur(10px);
    z-index: 1000;
    align-items: center;
    justify-content: center;
    padding: 24px;
}

.code-modal-backdrop.show {
    display: flex;
}

.code-modal-card {
    background: #0d111a;
    border: 1px solid rgba(255, 255, 255, 0.15);
    border-radius: 20px;
    width: 100%;
    max-width: 860px;
    max-height: 85vh;
    display: flex;
    flex-direction: column;
    overflow: hidden;
    box-shadow: 0 25px 60px rgba(0, 0, 0, 0.8);
}

.code-modal-header {
    padding: 18px 24px;
    background: rgba(0, 0, 0, 0.4);
    border-bottom: 1px solid var(--border-color);
    display: flex;
    justify-content: space-between;
    align-items: center;
}

.modal-title-group {
    display: flex;
    align-items: center;
    gap: 12px;
}

.modal-badge {
    font-family: monospace;
    font-weight: 800;
    font-size: 11px;
    color: var(--accent);
    background: var(--accent-glow);
    padding: 4px 10px;
    border-radius: 6px;
}

.modal-title-group h3 {
    font-size: 16px;
    font-weight: 700;
}

.btn-close-modal {
    background: none;
    border: none;
    color: var(--text-muted);
    font-size: 18px;
    cursor: pointer;
}

.code-modal-tabs {
    display: flex;
    background: rgba(0, 0, 0, 0.3);
    border-bottom: 1px solid var(--border-color);
    padding: 0 24px;
}

.code-tab {
    padding: 12px 20px;
    background: none;
    border: none;
    border-bottom: 2px solid transparent;
    color: var(--text-muted);
    font-size: 13px;
    font-weight: 700;
    cursor: pointer;
}

.code-tab.active {
    color: #ffffff;
    border-bottom-color: var(--accent);
}

.code-content-wrap {
    flex: 1;
    overflow-y: auto;
    padding: 20px 24px;
    background: #080b11;
}

.code-content-wrap pre {
    margin: 0;
    font-family: monospace;
    font-size: 12.5px;
    line-height: 1.55;
    color: #cbd5e1;
    white-space: pre-wrap;
    word-break: break-word;
}

.code-modal-footer {
    padding: 14px 24px;
    background: rgba(0, 0, 0, 0.4);
    border-top: 1px solid var(--border-color);
    display: flex;
    justify-content: space-between;
    align-items: center;
}

.copy-status {
    font-size: 13px;
    color: #10b981;
    font-weight: 600;
}

.btn-do-copy {
    display: flex;
    align-items: center;
    gap: 8px;
    padding: 10px 20px;
    background: var(--accent);
    border: none;
    border-radius: 10px;
    color: #ffffff;
    font-size: 13.5px;
    font-weight: 700;
    cursor: pointer;
    box-shadow: 0 6px 20px var(--accent-glow);
}

.btn-do-copy:hover {
    filter: brightness(1.1);
}

@media (max-width: 1180px) {
    .main-workspace {
        grid-template-columns: 1fr;
    }
    .preview-stage-container {
        position: static;
        height: 600px;
    }
}
`;
}

// 3. Generate Master Bagan JS (catalog.js)
function buildMasterNavbarBaganJS() {
  return `document.addEventListener('DOMContentLoaded', async () => {
    let allThemes = [];
    let currentTheme = null;
    let currentCodeFile = 'html';
    let currentDomain = 'all';

    const gridEl = document.getElementById('module-cards-grid');
    const iframe = document.getElementById('master-preview-iframe');
    const stageTitle = document.getElementById('stage-active-title');
    const stageFolderPath = document.getElementById('stage-folder-path');
    const btnOpenTab = document.getElementById('btn-open-tab');
    const searchInput = document.getElementById('catalog-search');
    const clearSearchBtn = document.getElementById('clear-search-btn');
    const resultsCount = document.getElementById('results-count');
    const tabPills = document.querySelectorAll('.tab-pill');
    const vpBtns = document.querySelectorAll('.vp-btn');
    
    // Modal elements
    const codeModal = document.getElementById('code-modal');
    const openModalBtn = document.getElementById('open-code-modal-btn');
    const closeModalBtn = document.getElementById('close-modal-btn');
    const modalModCode = document.getElementById('modal-mod-code');
    const modalModTitle = document.getElementById('modal-mod-title');
    const codeTabs = document.querySelectorAll('.code-tab');
    const modalCodeDisplay = document.getElementById('modal-code-display');
    const btnDoCopy = document.getElementById('btn-do-copy');
    const copyStatusText = document.getElementById('copy-status-text');

    // Load Themes Data
    try {
        const res = await fetch('themes.json');
        allThemes = await res.json();
    } catch (e) {
        console.error('Gagal memuat themes.json:', e);
    }

    if (!allThemes || allThemes.length === 0) {
        gridEl.innerHTML = '<p style="color:#ef4444; padding:20px;">Gagal memuat data tema.</p>';
        return;
    }

    // Set initial theme
    selectTheme(allThemes[0]);

    // Render Cards Grid
    function renderCards(list) {
        if (!gridEl) return;
        gridEl.innerHTML = '';

        if (list.length === 0) {
            gridEl.innerHTML = '<div style="grid-column: 1/-1; padding: 40px; text-align: center; color: #94a3b8;">Tidak ada modul navbar yang cocok dengan pencarian Anda.</div>';
            resultsCount.textContent = 'Menampilkan 0 modul';
            return;
        }

        resultsCount.textContent = \`Menampilkan \${list.length} dari \${allThemes.length} modul\`;

        list.forEach(t => {
            const card = document.createElement('div');
            card.className = 'mod-card' + (currentTheme && currentTheme.id === t.id ? ' active' : '');
            card.dataset.id = t.id;

            card.innerHTML = \`
                <div class="mod-card-top">
                    <span class="mod-code-tag">MOD-\${t.id}</span>
                    <span class="mod-badge-pill" style="background: \${t.accent}20; color: \${t.accent}; border: 1px solid \${t.accent}40;">\${t.badge}</span>
                </div>
                <div class="mod-card-body">
                    <div class="mod-icon-box" style="border-color: \${t.accent}40; box-shadow: 0 0 12px \${t.accent}20;">
                        <span>\${t.icon}</span>
                    </div>
                    <div class="mod-info">
                        <h4>\${t.name}</h4>
                        <span class="mod-domain-name">\${t.domain}</span>
                    </div>
                </div>
                <div class="mod-card-footer">
                    <span class="mod-effect-tag">✨ \${t.effectKey}</span>
                    <span class="mod-btn-preview">Pratinjau ➔</span>
                </div>
            \`;

            card.onclick = () => {
                selectTheme(t);
                document.querySelectorAll('.mod-card').forEach(c => c.classList.remove('active'));
                card.classList.add('active');
            };

            gridEl.appendChild(card);
        });
    }

    function selectTheme(t) {
        currentTheme = t;
        const folderName = \`Module \${t.id} - \${t.name}\`;
        const encodedPath = encodeURIComponent(folderName) + '/index.html';

        if (iframe) iframe.src = encodedPath;
        if (stageTitle) stageTitle.textContent = \`Module \${t.id} - \${t.name}\`;
        if (stageFolderPath) stageFolderPath.textContent = folderName + '/';
        if (btnOpenTab) btnOpenTab.href = encodedPath;
    }

    // Filter by Domain Tab
    tabPills.forEach(tab => {
        tab.onclick = () => {
            tabPills.forEach(p => p.classList.remove('active'));
            tab.classList.add('active');
            currentDomain = tab.dataset.domain;
            applyFilter();
        };
    });

    // Search Input
    if (searchInput) {
        searchInput.oninput = () => {
            const val = searchInput.value.trim();
            if (clearSearchBtn) clearSearchBtn.style.display = val ? 'block' : 'none';
            applyFilter();
        };
    }

    if (clearSearchBtn) {
        clearSearchBtn.onclick = () => {
            searchInput.value = '';
            clearSearchBtn.style.display = 'none';
            applyFilter();
            searchInput.focus();
        };
    }

    function applyFilter() {
        const query = searchInput ? searchInput.value.toLowerCase().trim() : '';
        let filtered = allThemes;

        if (currentDomain !== 'all') {
            filtered = filtered.filter(t => t.domain === currentDomain);
        }

        if (query) {
            filtered = filtered.filter(t => 
                t.name.toLowerCase().includes(query) ||
                t.id.includes(query) ||
                t.badge.toLowerCase().includes(query) ||
                t.domain.toLowerCase().includes(query) ||
                t.effectKey.toLowerCase().includes(query)
            );
        }

        renderCards(filtered);
    }

    // Viewport resize controls
    vpBtns.forEach(btn => {
        btn.onclick = () => {
            vpBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            if (iframe) iframe.style.width = btn.dataset.width;
        };
    });

    // Code Modal Functions
    async function loadModuleCode(fileType) {
        if (!currentTheme) return;
        currentCodeFile = fileType;
        modalCodeDisplay.textContent = 'Memuat kode ' + fileType + '...';

        const folderName = \`Module \${currentTheme.id} - \${currentTheme.name}\`;
        const fileName = fileType === 'html' ? 'index.html' : (fileType === 'css' ? 'style.css' : 'script.js');
        const url = encodeURIComponent(folderName) + '/' + fileName;

        try {
            const res = await fetch(url);
            if (!res.ok) throw new Error('File tidak ditemukan');
            const code = await res.text();
            modalCodeDisplay.textContent = code;
        } catch (e) {
            modalCodeDisplay.textContent = 'Gagal memuat file: ' + e.message;
        }
    }

    if (openModalBtn) {
        openModalBtn.onclick = () => {
            if (!currentTheme) return;
            modalModCode.textContent = 'MOD-' + currentTheme.id;
            modalModTitle.textContent = currentTheme.name;
            copyStatusText.textContent = 'Siap disalin ke clipboard';
            codeModal.classList.add('show');
            loadModuleCode('html');
        };
    }

    if (closeModalBtn) {
        closeModalBtn.onclick = () => {
            codeModal.classList.remove('show');
        };
    }

    codeModal.onclick = (e) => {
        if (e.target === codeModal) codeModal.classList.remove('show');
    };

    codeTabs.forEach(ct => {
        ct.onclick = () => {
            codeTabs.forEach(t => t.classList.remove('active'));
            ct.classList.add('active');
            loadModuleCode(ct.dataset.file);
        };
    });

    if (btnDoCopy) {
        btnDoCopy.onclick = () => {
            const textToCopy = modalCodeDisplay.textContent;
            navigator.clipboard.writeText(textToCopy).then(() => {
                copyStatusText.textContent = '✓ Berhasil disalin ke clipboard!';
                setTimeout(() => { copyStatusText.textContent = 'Siap disalin ke clipboard'; }, 3000);
            }).catch(err => {
                copyStatusText.textContent = 'Gagal menyalin: ' + err;
            });
        };
    }

    // Initial render
    renderCards(allThemes);
});`;
}

// Eksekusi Generate File Master Bagan Navigation Bar
fs.writeFileSync(path.join(BASE_DIR, 'index.html'), buildMasterNavbarBaganHTML(), 'utf8');
fs.writeFileSync(path.join(BASE_DIR, 'catalog.css'), buildMasterNavbarBaganCSS(), 'utf8');
fs.writeFileSync(path.join(BASE_DIR, 'catalog.js'), buildMasterNavbarBaganJS(), 'utf8');

console.log('Master Bagan Navigation Bar Dashboard (index.html, catalog.css, catalog.js) berhasil dibuat 100%!');

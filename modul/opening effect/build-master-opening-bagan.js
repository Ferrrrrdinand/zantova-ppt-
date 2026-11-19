const fs = require('fs');
const path = require('path');
const { DOMAINS, OPENING_THEMES } = require('./all-opening-themes-data');

const BASE_DIR = __dirname;

console.log("=== MEMBANGUN MASTER BAGAN DASHBOARD OPENING EFFECT ===");

// 1. Master index.html
const masterHtmlContent = `<!DOCTYPE html>
<html lang="id">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Master Bagan 100 Modul Opening Effect — Bisnis & Komersial Terpadu</title>
  <meta name="description" content="Katalog Master 1 Bagan Terpadu untuk 100 Modul Opening Effect interaktif berdasarkan 10 domain fungsi bisnis nyata. Siap pakai, plug & play, dan bebas error.">
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800;900&family=JetBrains+Mono:wght@400;600;700&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="catalog.css">
</head>
<body class="dashboard-body">

  <!-- TOP HEADER -->
  <header class="master-header">
    <div class="header-left">
      <div class="logo-mark">
        <span class="logo-spark">✨</span>
      </div>
      <div class="logo-text">
        <div class="brand-title">MASTER BAGAN OPENING EFFECT</div>
        <div class="brand-sub">100 Modul Berbasis 10 Bagan Fungsi Bisnis Nyata • 100% Efek Berbeda & Bebas Error</div>
      </div>
    </div>

    <div class="header-center">
      <div class="search-wrap">
        <span class="search-icon">🔍</span>
        <input type="text" id="module-search" placeholder="Cari modul (contoh: 001, unbox, vault, crt, kuis, klinik)..." aria-label="Pencarian Modul">
        <button class="clear-search" id="clear-search" aria-label="Hapus Pencarian">&times;</button>
      </div>
    </div>

    <div class="header-right">
      <div class="stat-pill">
        <span class="dot-live"></span>
        <span class="stat-text">100 / 100 AKTIF</span>
      </div>
      <button class="btn-guide" id="btn-guide" onclick="openGuideModal()">
        <span>📖</span> Panduan Pemakaian
      </button>
    </div>
  </header>

  <!-- BAGAN FILTER TABS (10 BAGAN BISNIS NYATA) -->
  <nav class="bagan-nav" id="bagan-nav" aria-label="Navigasi Bagan Bisnis">
    <button class="bagan-tab active" data-domain="all">
      <span class="tab-icon">🌐</span>
      <span class="tab-name">Semua Bagan (100)</span>
    </button>
    <!-- Dynamic Tabs Injected by JS -->
  </nav>

  <!-- MAIN WORKSPACE -->
  <div class="workspace-layout">
    
    <!-- LEFT SIDEBAR: LIST OF MODULES -->
    <aside class="sidebar-modules">
      <div class="sidebar-header">
        <div class="sidebar-title" id="active-category-title">Semua Modul Opening Effect</div>
        <div class="sidebar-counter" id="active-category-count">100 Tema</div>
      </div>
      <div class="module-list" id="module-list">
        <!-- Module Items Injected by JS -->
      </div>
    </aside>

    <!-- RIGHT STAGE: LIVE PREVIEW & CONTROLS -->
    <main class="preview-stage">
      
      <!-- STAGE TOOLBAR -->
      <div class="stage-toolbar">
        <div class="toolbar-left">
          <div class="current-badge" id="current-badge">Bagan Jualan & E-Commerce</div>
          <div class="current-title-wrap">
            <h2 class="current-title" id="current-title">Module 001 - Golden Ribbon Silk Unbox & Gift Box Burst</h2>
            <div class="current-tagline" id="current-tagline">Unboxing eksklusif dengan pita sutra emas dan letupan debu berkilau</div>
          </div>
        </div>

        <div class="toolbar-right">
          <!-- VIEWPORT CONTROLS -->
          <div class="viewport-switch">
            <button class="vp-btn active" data-vp="desktop" title="Desktop View (100%)">🖥️ Desktop</button>
            <button class="vp-btn" data-vp="tablet" title="Tablet View (768px)">📱 Tablet</button>
            <button class="vp-btn" data-vp="mobile" title="Mobile View (390px)">📱 Mobile</button>
          </div>

          <!-- ACTION BUTTONS -->
          <button class="btn-stage-action" id="btn-stage-replay" title="Putar Ulang Efek Opening">
            <span>↺</span> Putar Ulang
          </button>
          <button class="btn-stage-action primary" id="btn-copy-code">
            <span>📋</span> Salin Kode
          </button>
          <a class="btn-stage-action" id="btn-open-tab" href="#" target="_blank" rel="noopener noreferrer" title="Buka Tab Penuh">
            <span>↗</span> Tab Baru
          </a>
        </div>
      </div>

      <!-- IFRAME CONTAINER -->
      <div class="iframe-canvas-wrap">
        <div class="iframe-canvas-box" id="iframe-canvas-box">
          <iframe id="preview-iframe" title="Pratinjau Modul Opening" sandbox="allow-scripts allow-same-origin allow-modals"></iframe>
        </div>
      </div>

      <!-- STAGE FOOTER INFO -->
      <footer class="stage-footer">
        <div class="footer-meta">
          <span class="meta-tag" id="meta-folder">Folder: Module 001 - Golden Ribbon Silk Unbox & Gift Box Burst</span>
          <span class="meta-tag" id="meta-effect">Effect: golden_ribbon_unbox</span>
          <span class="meta-tag highlight">Status: 100% Zero-Error Plug & Play</span>
        </div>
      </footer>
    </main>

  </div>

  <!-- MODAL: SALIN KODE -->
  <div class="code-modal-overlay" id="code-modal">
    <div class="code-modal-card">
      <div class="modal-header">
        <div class="modal-title-wrap">
          <h3 id="modal-module-title">Salin Kode Modul</h3>
          <p class="modal-sub">Pilih bahasa dan salin ke proyek website Anda</p>
        </div>
        <button class="modal-close" id="modal-close">&times;</button>
      </div>

      <div class="modal-tabs">
        <button class="code-tab active" data-lang="html">HTML (index.html)</button>
        <button class="code-tab" data-lang="css">CSS (style.css)</button>
        <button class="code-tab" data-lang="js">JavaScript (script.js)</button>
      </div>

      <div class="modal-code-body">
        <pre><code id="code-viewer">// Memuat kode...</code></pre>
      </div>

      <div class="modal-footer">
        <button class="btn-clipboard" id="btn-clipboard">
          <span class="clip-icon">📋</span> Salin ke Clipboard
        </button>
      </div>
    </div>
  </div>

  <!-- MODAL: PANDUAN PENGGUNAAN -->
  <div class="code-modal-overlay" id="guide-modal">
    <div class="code-modal-card guide-card">
      <div class="modal-header">
        <div class="modal-title-wrap">
          <h3>Panduan Integrasi 100 Modul Opening Effect</h3>
          <p class="modal-sub">Standarisasi Penggunaan dan Komersialisasi</p>
        </div>
        <button class="modal-close" onclick="closeGuideModal()">&times;</button>
      </div>
      <div class="guide-modal-body">
        <div class="guide-step">
          <div class="step-num">1</div>
          <div class="step-info">
            <h4>Struktur Plug & Play Mandiri</h4>
            <p>Setiap modul dibungkus dalam kontainer <code>&lt;div class="opening-effect-wrapper" id="opening-root"&gt;</code>. Kontainer ini beroperasi sebagai overlay fixed layar penuh di atas konten utama situs Anda.</p>
          </div>
        </div>

        <div class="guide-step">
          <div class="step-num">2</div>
          <div class="step-info">
            <h4>API Global Sederhana</h4>
            <p>Gunakan fungsi bawaan <code>window.triggerOpening()</code> untuk memutar animasi intro pembuka, atau <code>window.dismissOpening()</code> untuk menutup overlay dan langsung menampilkan konten utama.</p>
          </div>
        </div>

        <div class="guide-step">
          <div class="step-num">3</div>
          <div class="step-info">
            <h4>Kustomisasi Token Warna CSS</h4>
            <p>Ubah variabel warna di blok <code>:root</code> pada file <code>style.css</code> (seperti <code>--bg-color</code>, <code>--accent-color</code>, <code>--text-color</code>) sesuai dengan identitas merek Anda tanpa perlu mengubah struktur HTML.</p>
          </div>
        </div>

        <div class="guide-step">
          <div class="step-num">4</div>
          <div class="step-info">
            <h4>Nilai Jual & Komersialisasi</h4>
            <p>Paket 100 modul ini memiliki harga pasar tinggi. Anda dapat menjualnya sebagai paket lengkap (All-Access License), bundel per fungsi bisnis (misal Bagan Jualan 10 modul seharga $49), atau lisensi tunggal kustom per klien.</p>
          </div>
        </div>
      </div>
    </div>
  </div>

  <script src="catalog.js"></script>
</body>
</html>`;

// 2. Master catalog.css
const masterCssContent = `/* Master Bagan Opening Effect Catalog Styling */
:root {
  --bg-dark: #07090e;
  --bg-surface: #0e131f;
  --bg-surface-elevated: #161e31;
  --border-color: rgba(255, 255, 255, 0.08);
  --border-highlight: rgba(99, 102, 241, 0.35);
  --primary-accent: #6366f1;
  --primary-glow: rgba(99, 102, 241, 0.45);
  --text-main: #f8fafc;
  --text-muted: #94a3b8;
  --font-main: 'Plus Jakarta Sans', -apple-system, BlinkMacSystemFont, sans-serif;
  --font-mono: 'JetBrains Mono', monospace;
}

* {
  box-sizing: border-box;
  margin: 0;
  padding: 0;
}

body.dashboard-body {
  background-color: var(--bg-dark);
  color: var(--text-main);
  font-family: var(--font-main);
  height: 100vh;
  display: flex;
  flex-direction: column;
  overflow: hidden;
}

/* HEADER */
.master-header {
  height: 70px;
  background: rgba(14, 19, 31, 0.95);
  border-bottom: 1px solid var(--border-color);
  backdrop-filter: blur(20px);
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 24px;
  z-index: 100;
  flex-shrink: 0;
}

.header-left {
  display: flex;
  align-items: center;
  gap: 14px;
}

.logo-mark {
  width: 44px;
  height: 44px;
  border-radius: 12px;
  background: linear-gradient(135deg, #6366f1, #a855f7);
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow: 0 0 25px var(--primary-glow);
}

.logo-spark {
  font-size: 22px;
}

.brand-title {
  font-size: 15px;
  font-weight: 800;
  letter-spacing: 1.5px;
  color: #ffffff;
}

.brand-sub {
  font-size: 11px;
  color: var(--text-muted);
  margin-top: 2px;
}

.header-center {
  flex: 1;
  max-width: 520px;
  margin: 0 20px;
}

.search-wrap {
  position: relative;
  width: 100%;
}

.search-icon {
  position: absolute;
  left: 14px;
  top: 50%;
  transform: translateY(-50%);
  font-size: 14px;
  color: var(--text-muted);
}

.search-wrap input {
  width: 100%;
  height: 42px;
  background: rgba(255, 255, 255, 0.04);
  border: 1px solid var(--border-color);
  border-radius: 24px;
  padding: 0 40px 0 38px;
  color: #fff;
  font-size: 13px;
  outline: none;
  transition: all 0.3s ease;
}

.search-wrap input:focus {
  background: rgba(255, 255, 255, 0.08);
  border-color: var(--primary-accent);
  box-shadow: 0 0 20px var(--primary-glow);
}

.clear-search {
  position: absolute;
  right: 12px;
  top: 50%;
  transform: translateY(-50%);
  background: none;
  border: none;
  color: var(--text-muted);
  font-size: 18px;
  cursor: pointer;
  display: none;
}

.header-right {
  display: flex;
  align-items: center;
  gap: 16px;
}

.stat-pill {
  display: flex;
  align-items: center;
  gap: 8px;
  background: rgba(16, 185, 129, 0.12);
  border: 1px solid rgba(16, 185, 129, 0.3);
  padding: 8px 14px;
  border-radius: 20px;
  font-size: 11px;
  font-weight: 700;
  color: #34d399;
}

.dot-live {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: #10b981;
  box-shadow: 0 0 10px #10b981;
  animation: pulseLive 1.5s infinite;
}

@keyframes pulseLive {
  0%, 100% { opacity: 1; transform: scale(1); }
  50% { opacity: 0.4; transform: scale(0.8); }
}

.btn-guide {
  background: rgba(255, 255, 255, 0.06);
  border: 1px solid var(--border-color);
  color: #fff;
  font-size: 12px;
  font-weight: 700;
  padding: 9px 16px;
  border-radius: 20px;
  cursor: pointer;
  display: flex;
  align-items: center;
  gap: 6px;
  transition: all 0.3s ease;
}

.btn-guide:hover {
  background: var(--bg-surface-elevated);
  border-color: var(--primary-accent);
}

/* BAGAN FILTER NAVIGATION */
.bagan-nav {
  height: 52px;
  background: var(--bg-surface);
  border-bottom: 1px solid var(--border-color);
  display: flex;
  align-items: center;
  padding: 0 16px;
  gap: 8px;
  overflow-x: auto;
  white-space: nowrap;
  scrollbar-width: none;
  flex-shrink: 0;
}

.bagan-nav::-webkit-scrollbar {
  display: none;
}

.bagan-tab {
  background: transparent;
  border: 1px solid transparent;
  color: var(--text-muted);
  font-size: 12px;
  font-weight: 600;
  padding: 8px 14px;
  border-radius: 20px;
  cursor: pointer;
  display: flex;
  align-items: center;
  gap: 8px;
  transition: all 0.2s ease;
  flex-shrink: 0;
}

.bagan-tab:hover {
  color: #fff;
  background: rgba(255, 255, 255, 0.04);
}

.bagan-tab.active {
  color: #fff;
  background: var(--primary-accent);
  box-shadow: 0 4px 15px var(--primary-glow);
}

/* WORKSPACE LAYOUT */
.workspace-layout {
  flex: 1;
  display: flex;
  overflow: hidden;
}

/* SIDEBAR MODULES */
.sidebar-modules {
  width: 380px;
  background: var(--bg-surface);
  border-right: 1px solid var(--border-color);
  display: flex;
  flex-direction: column;
  flex-shrink: 0;
}

.sidebar-header {
  padding: 16px 20px;
  border-bottom: 1px solid var(--border-color);
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.sidebar-title {
  font-size: 13px;
  font-weight: 700;
  color: #fff;
}

.sidebar-counter {
  font-size: 11px;
  font-weight: 600;
  color: var(--text-muted);
  background: rgba(255, 255, 255, 0.05);
  padding: 4px 10px;
  border-radius: 12px;
}

.module-list {
  flex: 1;
  overflow-y: auto;
  padding: 12px;
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.module-card {
  padding: 14px;
  border-radius: 12px;
  background: rgba(255, 255, 255, 0.02);
  border: 1px solid var(--border-color);
  cursor: pointer;
  transition: all 0.25s ease;
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.module-card:hover {
  background: rgba(255, 255, 255, 0.05);
  border-color: rgba(99, 102, 241, 0.4);
  transform: translateX(3px);
}

.module-card.active {
  background: var(--bg-surface-elevated);
  border-color: var(--primary-accent);
  box-shadow: inset 3px 0 0 var(--primary-accent), 0 8px 20px rgba(0, 0, 0, 0.4);
}

.card-top-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.card-num-pill {
  font-family: var(--font-mono);
  font-size: 10px;
  font-weight: 700;
  background: rgba(99, 102, 241, 0.15);
  color: #818cf8;
  padding: 3px 8px;
  border-radius: 6px;
}

.card-domain-pill {
  font-size: 10px;
  font-weight: 600;
  color: var(--text-muted);
}

.card-item-title {
  font-size: 13px;
  font-weight: 700;
  color: #fff;
  line-height: 1.35;
}

.card-item-desc {
  font-size: 11px;
  color: var(--text-muted);
  line-height: 1.4;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

/* PREVIEW STAGE */
.preview-stage {
  flex: 1;
  background: var(--bg-dark);
  display: flex;
  flex-direction: column;
  overflow: hidden;
}

.stage-toolbar {
  padding: 16px 24px;
  background: var(--bg-surface);
  border-bottom: 1px solid var(--border-color);
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-shrink: 0;
  gap: 20px;
}

.toolbar-left {
  flex: 1;
}

.current-badge {
  font-size: 11px;
  font-weight: 800;
  letter-spacing: 1px;
  color: #818cf8;
  text-transform: uppercase;
  margin-bottom: 4px;
}

.current-title {
  font-size: 16px;
  font-weight: 800;
  color: #fff;
  line-height: 1.2;
}

.current-tagline {
  font-size: 12px;
  color: var(--text-muted);
  margin-top: 4px;
}

.toolbar-right {
  display: flex;
  align-items: center;
  gap: 12px;
}

.viewport-switch {
  display: flex;
  background: rgba(255, 255, 255, 0.04);
  border: 1px solid var(--border-color);
  border-radius: 20px;
  padding: 3px;
}

.vp-btn {
  background: transparent;
  border: none;
  color: var(--text-muted);
  font-size: 11px;
  font-weight: 700;
  padding: 6px 12px;
  border-radius: 16px;
  cursor: pointer;
  transition: all 0.2s ease;
}

.vp-btn.active {
  background: var(--bg-surface-elevated);
  color: #fff;
}

.btn-stage-action {
  background: rgba(255, 255, 255, 0.06);
  border: 1px solid var(--border-color);
  color: #fff;
  font-size: 12px;
  font-weight: 700;
  padding: 8px 16px;
  border-radius: 20px;
  cursor: pointer;
  display: inline-flex;
  align-items: center;
  gap: 6px;
  text-decoration: none;
  transition: all 0.2s ease;
}

.btn-stage-action:hover {
  background: rgba(255, 255, 255, 0.1);
  border-color: rgba(255, 255, 255, 0.2);
}

.btn-stage-action.primary {
  background: var(--primary-accent);
  border-color: var(--primary-accent);
  box-shadow: 0 4px 15px var(--primary-glow);
}

.btn-stage-action.primary:hover {
  filter: brightness(1.1);
}

/* IFRAME CANVAS */
.iframe-canvas-wrap {
  flex: 1;
  padding: 20px;
  display: flex;
  align-items: center;
  justify-content: center;
  overflow: hidden;
  background: radial-gradient(circle at center, rgba(99, 102, 241, 0.04) 0%, transparent 70%), var(--bg-dark);
}

.iframe-canvas-box {
  width: 100%;
  height: 100%;
  border-radius: 14px;
  border: 1px solid var(--border-color);
  overflow: hidden;
  background: #000;
  box-shadow: 0 25px 60px rgba(0, 0, 0, 0.8);
  transition: width 0.4s cubic-bezier(0.16, 1, 0.3, 1);
}

.iframe-canvas-box.vp-tablet {
  width: 768px;
}

.iframe-canvas-box.vp-mobile {
  width: 390px;
}

#preview-iframe {
  width: 100%;
  height: 100%;
  border: none;
  display: block;
}

/* STAGE FOOTER */
.stage-footer {
  height: 44px;
  background: var(--bg-surface);
  border-top: 1px solid var(--border-color);
  display: flex;
  align-items: center;
  padding: 0 24px;
  flex-shrink: 0;
}

.footer-meta {
  display: flex;
  align-items: center;
  gap: 16px;
  font-family: var(--font-mono);
  font-size: 11px;
}

.meta-tag {
  color: var(--text-muted);
}

.meta-tag.highlight {
  color: #34d399;
  font-weight: 700;
}

/* MODAL STYLES */
.code-modal-overlay {
  position: fixed;
  inset: 0;
  background: rgba(0, 0, 0, 0.8);
  backdrop-filter: blur(12px);
  z-index: 1000;
  display: none;
  align-items: center;
  justify-content: center;
  padding: 24px;
}

.code-modal-overlay.active {
  display: flex;
}

.code-modal-card {
  width: 100%;
  max-width: 840px;
  max-height: 85vh;
  background: var(--bg-surface);
  border: 1px solid var(--border-highlight);
  border-radius: 16px;
  display: flex;
  flex-direction: column;
  overflow: hidden;
  box-shadow: 0 30px 80px rgba(0, 0, 0, 0.9);
}

.guide-card {
  max-width: 680px;
}

.modal-header {
  padding: 20px 24px;
  border-bottom: 1px solid var(--border-color);
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.modal-header h3 {
  font-size: 16px;
  font-weight: 800;
  color: #fff;
}

.modal-sub {
  font-size: 12px;
  color: var(--text-muted);
  margin-top: 3px;
}

.modal-close {
  background: none;
  border: none;
  color: var(--text-muted);
  font-size: 24px;
  cursor: pointer;
  line-height: 1;
}

.modal-close:hover {
  color: #fff;
}

.modal-tabs {
  display: flex;
  background: rgba(0, 0, 0, 0.2);
  border-bottom: 1px solid var(--border-color);
  padding: 0 24px;
  gap: 8px;
}

.code-tab {
  background: transparent;
  border: none;
  border-bottom: 2px solid transparent;
  color: var(--text-muted);
  font-size: 12px;
  font-weight: 700;
  padding: 12px 16px;
  cursor: pointer;
}

.code-tab.active {
  color: #fff;
  border-bottom-color: var(--primary-accent);
}

.modal-code-body {
  flex: 1;
  overflow-y: auto;
  padding: 20px 24px;
  background: #020617;
}

.modal-code-body pre {
  font-family: var(--font-mono);
  font-size: 12px;
  line-height: 1.6;
  color: #e2e8f0;
  white-space: pre-wrap;
  word-break: break-all;
}

.modal-footer {
  padding: 16px 24px;
  border-top: 1px solid var(--border-color);
  display: flex;
  justify-content: flex-end;
}

.btn-clipboard {
  background: var(--primary-accent);
  color: #fff;
  border: none;
  font-size: 12px;
  font-weight: 700;
  padding: 10px 20px;
  border-radius: 20px;
  cursor: pointer;
  display: inline-flex;
  align-items: center;
  gap: 8px;
  box-shadow: 0 4px 15px var(--primary-glow);
}

.btn-clipboard:hover {
  filter: brightness(1.1);
}

/* GUIDE MODAL BODY */
.guide-modal-body {
  padding: 24px;
  overflow-y: auto;
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.guide-step {
  display: flex;
  gap: 16px;
  align-items: flex-start;
}

.step-num {
  width: 32px;
  height: 32px;
  border-radius: 50%;
  background: var(--primary-accent);
  color: #fff;
  font-weight: 800;
  font-size: 13px;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

.step-info h4 {
  font-size: 14px;
  font-weight: 700;
  color: #fff;
  margin-bottom: 6px;
}

.step-info p {
  font-size: 12px;
  line-height: 1.6;
  color: var(--text-muted);
}

.step-info code {
  font-family: var(--font-mono);
  background: rgba(255, 255, 255, 0.08);
  color: #818cf8;
  padding: 2px 6px;
  border-radius: 4px;
}
`;

// 3. Master catalog.js
const masterJsContent = `// Master Bagan Opening Effect Catalog Controller
(function () {
  'use strict';

  let allThemes = [];
  let allDomains = [];
  let currentTheme = null;
  let currentFilter = 'all';
  let searchQuery = '';
  let activeCodeLang = 'html';

  // DOM Elements
  const baganNav = document.getElementById('bagan-nav');
  const moduleList = document.getElementById('module-list');
  const moduleSearch = document.getElementById('module-search');
  const clearSearch = document.getElementById('clear-search');
  const categoryTitle = document.getElementById('active-category-title');
  const categoryCount = document.getElementById('active-category-count');

  // Preview elements
  const previewIframe = document.getElementById('preview-iframe');
  const iframeBox = document.getElementById('iframe-canvas-box');
  const currentBadge = document.getElementById('current-badge');
  const currentTitle = document.getElementById('current-title');
  const currentTagline = document.getElementById('current-tagline');
  const metaFolder = document.getElementById('meta-folder');
  const metaEffect = document.getElementById('meta-effect');
  const btnOpenTab = document.getElementById('btn-open-tab');
  const btnStageReplay = document.getElementById('btn-stage-replay');

  // Modal elements
  const codeModal = document.getElementById('code-modal');
  const btnCopyCode = document.getElementById('btn-copy-code');
  const modalClose = document.getElementById('modal-close');
  const codeViewer = document.getElementById('code-viewer');
  const btnClipboard = document.getElementById('btn-clipboard');
  const modalModuleTitle = document.getElementById('modal-module-title');

  // Load Data
  fetch('themes.json')
    .then(res => res.json())
    .then(data => {
      allDomains = data.domains || [];
      allThemes = data.themes || [];
      initApp();
    })
    .catch(err => {
      console.error('Gagal memuat themes.json:', err);
    });

  function initApp() {
    renderBaganNav();
    renderModuleList();
    if (allThemes.length > 0) {
      selectModule(allThemes[0]);
    }
    setupEvents();
  }

  // Render Bagan Navigation Tabs
  function renderBaganNav() {
    allDomains.forEach(domain => {
      const btn = document.createElement('button');
      btn.className = 'bagan-tab';
      btn.dataset.domain = domain.name;
      btn.innerHTML = \`<span class="tab-icon">💼</span><span class="tab-name">\${domain.name} (10)</span>\`;
      btn.addEventListener('click', () => {
        document.querySelectorAll('.bagan-tab').forEach(t => t.classList.remove('active'));
        btn.classList.add('active');
        currentFilter = domain.name;
        categoryTitle.textContent = domain.name;
        renderModuleList();
      });
      baganNav.appendChild(btn);
    });

    // Reset All tab listener
    const allTab = baganNav.querySelector('[data-domain="all"]');
    if (allTab) {
      allTab.addEventListener('click', () => {
        document.querySelectorAll('.bagan-tab').forEach(t => t.classList.remove('active'));
        allTab.classList.add('active');
        currentFilter = 'all';
        categoryTitle.textContent = 'Semua Modul Opening Effect';
        renderModuleList();
      });
    }
  }

  // Render Filtered Module List
  function renderModuleList() {
    moduleList.innerHTML = '';
    
    const filtered = allThemes.filter(theme => {
      const matchFilter = (currentFilter === 'all' || theme.domain === currentFilter);
      const q = searchQuery.toLowerCase().trim();
      const matchSearch = !q || (
        theme.num.includes(q) ||
        theme.title.toLowerCase().includes(q) ||
        theme.domain.toLowerCase().includes(q) ||
        theme.desc.toLowerCase().includes(q) ||
        theme.effectKey.toLowerCase().includes(q)
      );
      return matchFilter && matchSearch;
    });

    categoryCount.textContent = \`\${filtered.length} Tema\`;

    if (filtered.length === 0) {
      moduleList.innerHTML = '<div style="padding: 24px; text-align: center; color: #94a3b8; font-size: 12px;">Tidak ada modul yang cocok dengan pencarian.</div>';
      return;
    }

    filtered.forEach(theme => {
      const card = document.createElement('div');
      card.className = 'module-card';
      if (currentTheme && currentTheme.id === theme.id) {
        card.classList.add('active');
      }

      card.innerHTML = \`
        <div class="card-top-row">
          <span class="card-num-pill">MOD-\${theme.num}</span>
          <span class="card-domain-pill">\${theme.badge}</span>
        </div>
        <div class="card-item-title">\${theme.title}</div>
        <div class="card-item-desc">\${theme.tagline}</div>
      \`;

      card.addEventListener('click', () => {
        selectModule(theme);
      });

      moduleList.appendChild(card);
    });
  }

  // Select and Preview Module
  function selectModule(theme) {
    currentTheme = theme;

    // Highlight active card
    document.querySelectorAll('.module-card').forEach(card => {
      card.classList.remove('active');
    });
    const activeCards = Array.from(document.querySelectorAll('.module-card'));
    const target = activeCards.find(c => c.querySelector('.card-num-pill') && c.querySelector('.card-num-pill').textContent === \`MOD-\${theme.num}\`);
    if (target) target.classList.add('active');

    // Update Toolbar Meta
    currentBadge.textContent = \`\${theme.domain} • \${theme.badge}\`;
    currentTitle.textContent = \`Module \${theme.num} - \${theme.title}\`;
    currentTagline.textContent = theme.tagline;
    metaFolder.textContent = \`Folder: \${theme.folderName}\`;
    metaEffect.textContent = \`Effect: \${theme.effectKey}\`;

    const folderEncoded = encodeURIComponent(theme.folderName);
    const targetUrl = \`\${folderEncoded}/index.html\`;
    previewIframe.src = targetUrl;
    btnOpenTab.href = targetUrl;
  }

  // Setup Event Listeners
  function setupEvents() {
    // Search
    moduleSearch.addEventListener('input', (e) => {
      searchQuery = e.target.value;
      clearSearch.style.display = searchQuery ? 'block' : 'none';
      renderModuleList();
    });

    clearSearch.addEventListener('click', () => {
      moduleSearch.value = '';
      searchQuery = '';
      clearSearch.style.display = 'none';
      renderModuleList();
    });

    // Viewport switch
    document.querySelectorAll('.vp-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        document.querySelectorAll('.vp-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        const vp = btn.dataset.vp;
        iframeBox.className = 'iframe-canvas-box';
        if (vp === 'tablet') iframeBox.classList.add('vp-tablet');
        if (vp === 'mobile') iframeBox.classList.add('vp-mobile');
      });
    });

    // Replay Stage
    btnStageReplay.addEventListener('click', () => {
      if (previewIframe && previewIframe.contentWindow) {
        if (typeof previewIframe.contentWindow.triggerOpening === 'function') {
          previewIframe.contentWindow.triggerOpening();
        } else {
          previewIframe.src = previewIframe.src;
        }
      }
    });

    // Salin Kode Modal
    btnCopyCode.addEventListener('click', openCodeModal);
    modalClose.addEventListener('click', closeCodeModal);
    codeModal.addEventListener('click', (e) => {
      if (e.target === codeModal) closeCodeModal();
    });

    // Code Tabs
    document.querySelectorAll('.code-tab').forEach(tab => {
      tab.addEventListener('click', () => {
        document.querySelectorAll('.code-tab').forEach(t => t.classList.remove('active'));
        tab.classList.add('active');
        activeCodeLang = tab.dataset.lang;
        loadModuleCode();
      });
    });

    // Clipboard Copy
    btnClipboard.addEventListener('click', () => {
      const code = codeViewer.textContent;
      navigator.clipboard.writeText(code).then(() => {
        const origText = btnClipboard.innerHTML;
        btnClipboard.innerHTML = '<span>✓</span> Berhasil Disalin!';
        btnClipboard.style.background = '#10b981';
        setTimeout(() => {
          btnClipboard.innerHTML = origText;
          btnClipboard.style.background = '';
        }, 2000);
      });
    });
  }

  function openCodeModal() {
    if (!currentTheme) return;
    modalModuleTitle.textContent = \`Kode: Module \${currentTheme.num} - \${currentTheme.title}\`;
    codeModal.classList.add('active');
    loadModuleCode();
  }

  function closeCodeModal() {
    codeModal.classList.remove('active');
  }

  function loadModuleCode() {
    if (!currentTheme) return;
    codeViewer.textContent = 'Memuat kode modul...';

    let fileName = 'index.html';
    if (activeCodeLang === 'css') fileName = 'style.css';
    if (activeCodeLang === 'js') fileName = 'script.js';

    const fileUrl = \`\${encodeURIComponent(currentTheme.folderName)}/\${fileName}\`;
    fetch(fileUrl)
      .then(res => res.text())
      .then(text => {
        codeViewer.textContent = text;
      })
      .catch(err => {
        codeViewer.textContent = \`Gagal memuat file \${fileName}: \${err.message}\`;
      });
  }

  // Global Guide Modal Helpers
  window.openGuideModal = function () {
    document.getElementById('guide-modal').classList.add('active');
  };

  window.closeGuideModal = function () {
    document.getElementById('guide-modal').classList.remove('active');
  };
})();
`;

// Write master files
fs.writeFileSync(path.join(BASE_DIR, 'index.html'), masterHtmlContent, 'utf-8');
console.log("[OK] Master index.html berhasil dibuat");

fs.writeFileSync(path.join(BASE_DIR, 'catalog.css'), masterCssContent, 'utf-8');
console.log("[OK] Master catalog.css berhasil dibuat");

fs.writeFileSync(path.join(BASE_DIR, 'catalog.js'), masterJsContent, 'utf-8');
console.log("[OK] Master catalog.js berhasil dibuat");

console.log("\nMaster Bagan Dashboard Opening Effect telah siap digunakan!");

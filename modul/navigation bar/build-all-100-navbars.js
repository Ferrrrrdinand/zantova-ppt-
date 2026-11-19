const fs = require('fs');
const path = require('path');
const { ALL_100_NAVBARS, FONTS } = require('./all-navbar-themes-data.js');
const NAVBAR_WIDGET_REGISTRY = require('./navbar-widgets-registry.js');

const BASE_DIR = path.resolve(__dirname);

// Helper Generator HTML Tiap Modul Navbar
function generateNavbarHTML(m) {
  const fDef = FONTS[m.font] || FONTS['Inter'];
  const widget = NAVBAR_WIDGET_REGISTRY[m.effectKey] || { html: '' };

  return `<!DOCTYPE html>
<html lang="id">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>${m.name} - Navigation Bar</title>
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="${fDef.url}" rel="stylesheet">
    <link rel="stylesheet" href="style.css">
</head>
<body>
    <div class="ambient-glow"></div>

    <!-- DEDICATED NAVBAR PLUG & PLAY WRAPPER -->
    <header class="navbar-wrapper" id="navbar-root">
        <div class="nav-container">
            <!-- Brand Logo & Domain Tag -->
            <div class="nav-brand">
                <span class="brand-avatar">${m.icon}</span>
                <div class="brand-info">
                    <span class="brand-name">${m.title}</span>
                    <span class="brand-domain-tag">${m.domain}</span>
                </div>
            </div>

            <!-- Desktop Menu Links -->
            <nav class="nav-links" id="nav-menu">
                <a href="#beranda" class="nav-link active">Beranda</a>
                <a href="#fitur" class="nav-link">Fitur Utama</a>
                <a href="#katalog" class="nav-link">Katalog Produk</a>
                <a href="#testimoni" class="nav-link">Testimoni</a>
                <a href="#kontak" class="nav-link">Hubungi Kami</a>
            </nav>

            <!-- Widget Interaktif Khusus Sesuai Fungsi Bisnis Nyata -->
            <div class="nav-extra-widget">
                ${widget.html}
            </div>

            <!-- Action Button & Mobile Toggle -->
            <div class="nav-actions">
                <button type="button" class="btn-nav-action" id="nav-cta-btn">${m.badge}</button>
                <button type="button" class="nav-toggle-btn" id="mobile-menu-toggle" aria-label="Toggle Menu">
                    <span></span><span></span><span></span>
                </button>
            </div>
        </div>

        <!-- Mobile Drawer Menu -->
        <div class="mobile-drawer" id="mobile-drawer">
            <a href="#beranda" class="drawer-link active">Beranda</a>
            <a href="#fitur" class="drawer-link">Fitur Utama</a>
            <a href="#katalog" class="drawer-link">Katalog Produk</a>
            <a href="#testimoni" class="drawer-link">Testimoni</a>
            <a href="#kontak" class="drawer-link">Hubungi Kami</a>
            <div class="drawer-widget-wrap">
                ${widget.html}
            </div>
        </div>
    </header>

    <!-- Showcase Container / Area Uji Coba Navbar -->
    <main class="showcase-content">
        <div class="hero-card">
            <div class="hero-badge-pill">
                <span>${m.domain}</span>
                <span class="code-pill">MOD-${m.id}</span>
            </div>
            <h1>${m.name}</h1>
            <p class="hero-desc">${m.desc}</p>

            <div class="telemetry-grid">
                <div class="telem-box">
                    <span class="telem-num">100%</span>
                    <span class="telem-lbl">Responsif Mobile & Desktop</span>
                </div>
                <div class="telem-box">
                    <span class="telem-num">0 KB</span>
                    <span class="telem-lbl">Tanpa Dependensi Luar</span>
                </div>
                <div class="telem-box">
                    <span class="telem-num">PLUG & PLAY</span>
                    <span class="telem-lbl">Format Standar Komersial</span>
                </div>
            </div>

            <div class="demo-testing-panel">
                <span class="testing-title">Panel Simulasi Interaksi Navbar:</span>
                <div class="testing-actions">
                    <button type="button" class="btn-test-action" id="btn-toggle-demo-cart">Simulasi Klik Aksi (${m.badge})</button>
                    <button type="button" class="btn-test-action" id="btn-toggle-mobile-demo">Simulasi Menu Mobile</button>
                </div>
                <div class="testing-status-msg" id="testing-status-msg">Navbar siap digunakan dalam proyek Anda.</div>
            </div>
        </div>
    </main>

    <script src="script.js"></script>
</body>
</html>`;
}

// Helper Generator CSS Tiap Modul Navbar
function generateNavbarCSS(m) {
  const fDef = FONTS[m.font] || FONTS['Inter'];
  const widget = NAVBAR_WIDGET_REGISTRY[m.effectKey] || { css: '' };
  const r = parseInt(m.bgNav.slice(1, 3), 16);
  const g = parseInt(m.bgNav.slice(3, 5), 16);
  const b = parseInt(m.bgNav.slice(5, 7), 16);
  const bgGlass = `rgba(${Math.min(255, r + 10)}, ${Math.min(255, g + 10)}, ${Math.min(255, b + 16)}, 0.92)`;

  return `:root {
    --bg-page: ${m.bgNav};
    --bg-nav: ${bgGlass};
    --accent: ${m.accent};
    --accent-glow: ${m.accent}35;
    --font-family: ${fDef.family};
    --text-main: #ffffff;
    --text-muted: #94a3b8;
    --border-nav: rgba(255, 255, 255, 0.12);
}

* {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
}

body {
    font-family: var(--font-family);
    background-color: var(--bg-page);
    color: var(--text-main);
    min-height: 100vh;
    overflow-x: hidden;
    position: relative;
}

.ambient-glow {
    position: fixed;
    top: 0;
    left: 50%;
    transform: translateX(-50%);
    width: 80vw;
    height: 380px;
    background: radial-gradient(ellipse at top, var(--accent-glow) 0%, transparent 70%);
    pointer-events: none;
    z-index: 0;
}

/* ==================== NAVBAR COMPONENT ==================== */
.navbar-wrapper {
    position: sticky;
    top: 0;
    z-index: 1000;
    width: 100%;
    background: var(--bg-nav);
    backdrop-filter: blur(20px);
    -webkit-backdrop-filter: blur(20px);
    border-bottom: 1px solid var(--border-nav);
    transition: all 0.3s ease;
}

.navbar-wrapper.is-scrolled {
    background: rgba(8, 10, 15, 0.96);
    box-shadow: 0 10px 30px rgba(0, 0, 0, 0.6), 0 0 20px var(--accent-glow);
}

.nav-container {
    max-width: 1440px;
    margin: 0 auto;
    padding: 14px 24px;
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 16px;
}

/* Brand */
.nav-brand {
    display: flex;
    align-items: center;
    gap: 12px;
    text-decoration: none;
    cursor: pointer;
}

.brand-avatar {
    width: 42px;
    height: 42px;
    border-radius: 12px;
    background: rgba(255, 255, 255, 0.08);
    border: 1px solid var(--accent);
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 20px;
    box-shadow: 0 0 15px var(--accent-glow);
}

.brand-info {
    display: flex;
    flex-direction: column;
}

.brand-name {
    font-size: 15px;
    font-weight: 800;
    color: var(--text-main);
    letter-spacing: -0.3px;
    line-height: 1.2;
}

.brand-domain-tag {
    font-size: 10.5px;
    color: var(--accent);
    font-weight: 700;
    letter-spacing: 0.5px;
}

/* Nav Menu Links */
.nav-links {
    display: flex;
    align-items: center;
    gap: 6px;
}

.nav-link {
    padding: 8px 14px;
    color: var(--text-muted);
    font-size: 13.5px;
    font-weight: 600;
    text-decoration: none;
    border-radius: 8px;
    transition: all 0.2s ease;
}

.nav-link:hover {
    color: #ffffff;
    background: rgba(255, 255, 255, 0.06);
}

.nav-link.active {
    color: var(--accent);
    background: var(--accent-glow);
    font-weight: 700;
}

/* Extra Widget Container */
.nav-extra-widget {
    display: flex;
    align-items: center;
}

/* Nav Actions */
.nav-actions {
    display: flex;
    align-items: center;
    gap: 10px;
}

.btn-nav-action {
    padding: 8px 18px;
    background: var(--accent);
    color: #ffffff;
    border: none;
    border-radius: 10px;
    font-family: inherit;
    font-size: 13px;
    font-weight: 700;
    cursor: pointer;
    transition: all 0.25s ease;
    box-shadow: 0 4px 15px var(--accent-glow);
}

.btn-nav-action:hover {
    transform: translateY(-2px);
    box-shadow: 0 8px 25px var(--accent-glow);
    filter: brightness(1.1);
}

.nav-toggle-btn {
    display: none;
    flex-direction: column;
    justify-content: center;
    gap: 4px;
    width: 36px;
    height: 36px;
    background: rgba(255, 255, 255, 0.08);
    border: 1px solid var(--border-nav);
    border-radius: 8px;
    cursor: pointer;
    padding: 8px;
}

.nav-toggle-btn span {
    display: block;
    height: 2px;
    background: #ffffff;
    border-radius: 2px;
    transition: all 0.25s ease;
}

/* Mobile Drawer */
.mobile-drawer {
    display: none;
    flex-direction: column;
    padding: 18px 24px;
    background: rgba(10, 12, 18, 0.98);
    border-top: 1px solid var(--border-nav);
    gap: 10px;
}

.mobile-drawer.open {
    display: flex;
}

.drawer-link {
    color: var(--text-muted);
    font-size: 14px;
    font-weight: 600;
    text-decoration: none;
    padding: 8px 12px;
    border-radius: 8px;
}

.drawer-link:hover, .drawer-link.active {
    color: #ffffff;
    background: rgba(255, 255, 255, 0.08);
}

.drawer-widget-wrap {
    margin-top: 10px;
    padding-top: 10px;
    border-top: 1px solid var(--border-nav);
}

/* ==================== SHOWCASE HERO SECTION ==================== */
.showcase-content {
    max-width: 1100px;
    margin: 60px auto;
    padding: 0 24px;
    position: relative;
    z-index: 10;
}

.hero-card {
    background: rgba(255, 255, 255, 0.03);
    border: 1px solid var(--border-nav);
    border-radius: 24px;
    padding: 48px;
    display: flex;
    flex-direction: column;
    align-items: center;
    text-align: center;
    gap: 20px;
    box-shadow: 0 25px 60px rgba(0,0,0,0.5);
}

.hero-badge-pill {
    display: flex;
    align-items: center;
    gap: 10px;
    font-size: 11px;
    font-weight: 800;
    text-transform: uppercase;
    color: var(--accent);
    background: var(--accent-glow);
    padding: 6px 14px;
    border-radius: 20px;
    border: 1px solid var(--accent);
}

.code-pill {
    color: var(--text-muted);
    font-family: monospace;
}

.hero-card h1 {
    font-size: 36px;
    font-weight: 800;
    line-height: 1.25;
    letter-spacing: -0.5px;
}

.hero-desc {
    max-width: 680px;
    font-size: 15.5px;
    color: var(--text-muted);
    line-height: 1.6;
}

.telemetry-grid {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 16px;
    width: 100%;
    max-width: 780px;
    margin-top: 10px;
}

.telem-box {
    background: rgba(255, 255, 255, 0.04);
    border: 1px solid var(--border-nav);
    border-radius: 14px;
    padding: 16px;
    display: flex;
    flex-direction: column;
    gap: 4px;
}

.telem-num {
    font-size: 18px;
    font-weight: 800;
    color: var(--accent);
    font-family: monospace;
}

.telem-lbl {
    font-size: 11.5px;
    color: var(--text-muted);
}

.demo-testing-panel {
    margin-top: 20px;
    padding: 20px;
    background: rgba(0, 0, 0, 0.4);
    border: 1px dashed var(--border-nav);
    border-radius: 16px;
    width: 100%;
    max-width: 780px;
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 14px;
}

.testing-title {
    font-size: 13px;
    font-weight: 700;
    color: #e2e8f0;
}

.testing-actions {
    display: flex;
    gap: 12px;
    flex-wrap: wrap;
    justify-content: center;
}

.btn-test-action {
    padding: 8px 16px;
    background: rgba(255, 255, 255, 0.08);
    border: 1px solid var(--border-nav);
    border-radius: 8px;
    color: #ffffff;
    font-size: 12.5px;
    font-weight: 600;
    cursor: pointer;
    transition: all 0.2s;
}

.btn-test-action:hover {
    background: rgba(255, 255, 255, 0.16);
    border-color: var(--accent);
}

.testing-status-msg {
    font-size: 12px;
    color: var(--accent);
    font-family: monospace;
}

/* Responsive Rules */
@media (max-width: 960px) {
    .nav-links {
        display: none;
    }
    .nav-extra-widget {
        display: none;
    }
    .nav-toggle-btn {
        display: flex;
    }
    .hero-card {
        padding: 32px 20px;
    }
    .hero-card h1 {
        font-size: 26px;
    }
    .telemetry-grid {
        grid-template-columns: 1fr;
    }
}

/* Custom Widget Styles */
${widget.css}
`;
}

// Helper Generator JS Tiap Modul Navbar
function generateNavbarJS(m) {
  const widget = NAVBAR_WIDGET_REGISTRY[m.effectKey] || { js: '' };

  return `document.addEventListener('DOMContentLoaded', () => {
    const navbarRoot = document.getElementById('navbar-root');
    const mobileToggle = document.getElementById('mobile-menu-toggle');
    const mobileDrawer = document.getElementById('mobile-drawer');
    const navCtaBtn = document.getElementById('nav-cta-btn');
    const statusMsg = document.getElementById('testing-status-msg');
    const btnDemoAction = document.getElementById('btn-toggle-demo-cart');
    const btnMobileDemo = document.getElementById('btn-toggle-mobile-demo');

    // Sticky Scroll Effect
    window.addEventListener('scroll', () => {
        if (window.scrollY > 20) {
            navbarRoot.classList.add('is-scrolled');
        } else {
            navbarRoot.classList.remove('is-scrolled');
        }
    });

    // Mobile Hamburger Toggle
    if (mobileToggle && mobileDrawer) {
        mobileToggle.addEventListener('click', () => {
            mobileDrawer.classList.toggle('open');
            if (statusMsg) {
                statusMsg.textContent = mobileDrawer.classList.contains('open') ? 'Drawer menu mobile terbuka.' : 'Drawer menu mobile ditutup.';
            }
        });
    }

    // CTA Button Click Simulation
    if (navCtaBtn) {
        navCtaBtn.addEventListener('click', () => {
            if (statusMsg) statusMsg.textContent = 'Tombol aksi navbar (${m.badge}) diklik!';
            navCtaBtn.style.transform = 'scale(0.95)';
            setTimeout(() => { navCtaBtn.style.transform = 'none'; }, 150);
        });
    }

    if (btnDemoAction && navCtaBtn) {
        btnDemoAction.addEventListener('click', () => {
            navCtaBtn.click();
        });
    }

    if (btnMobileDemo && mobileToggle) {
        btnMobileDemo.addEventListener('click', () => {
            mobileToggle.click();
        });
    }

    // Dynamic Effect Specific Logic
    ${widget.js}
});`;
}

// Eksekusi Generate 100 Modul Navbar
console.log('Memulai pembuatan 100 Modul Navigation Bar Berbasis Fungsi Nyata...');

ALL_100_NAVBARS.forEach((m) => {
  const folderName = `Module ${m.id} - ${m.name}`;
  const folderPath = path.join(BASE_DIR, folderName);

  if (!fs.existsSync(folderPath)) {
    fs.mkdirSync(folderPath, { recursive: true });
  }

  fs.writeFileSync(path.join(folderPath, 'index.html'), generateNavbarHTML(m), 'utf8');
  fs.writeFileSync(path.join(folderPath, 'style.css'), generateNavbarCSS(m), 'utf8');
  fs.writeFileSync(path.join(folderPath, 'script.js'), generateNavbarJS(m), 'utf8');
});

console.log('Semua 100 folder Modul Navbar berhasil dibuat 100%!');

// Simpan themes.json lengkap untuk Navigation Bar
fs.writeFileSync(path.join(BASE_DIR, 'themes.json'), JSON.stringify(ALL_100_NAVBARS, null, 2), 'utf8');
console.log('themes.json untuk Navigation Bar berhasil disimpan!');

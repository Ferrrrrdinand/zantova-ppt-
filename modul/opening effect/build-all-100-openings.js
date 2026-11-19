const fs = require('fs');
const path = require('path');
const { DOMAINS, OPENING_THEMES } = require('./all-opening-themes-data');
const { OPENING_WIDGETS_REGISTRY } = require('./opening-widgets-registry');

const BASE_DIR = __dirname;

console.log("=== MEMULAI GENERASI 100 MODUL OPENING EFFECT LENGKAP ===");

// 1. Simpan themes.json di root
const themesJsonPath = path.join(BASE_DIR, 'themes.json');
fs.writeFileSync(themesJsonPath, JSON.stringify({ domains: DOMAINS, themes: OPENING_THEMES }, null, 2), 'utf-8');
console.log(`[OK] themes.json berhasil disimpan (${OPENING_THEMES.length} tema)`);

// 2. Generate setiap folder dan 3 file (index.html, style.css, script.js)
let createdCount = 0;

OPENING_THEMES.forEach((theme) => {
  const folderPath = path.join(BASE_DIR, theme.folderName);
  if (!fs.existsSync(folderPath)) {
    fs.mkdirSync(folderPath, { recursive: true });
  }

  const widget = OPENING_WIDGETS_REGISTRY[theme.effectKey] || {
    html: `<div class="default-stage"><div class="default-emblem">✨</div><div class="default-title">${theme.title}</div></div>`,
    css: `.default-stage { display: flex; flex-direction: column; align-items: center; justify-content: center; } .default-emblem { font-size: 48px; animation: bounce 1s infinite alternate; } .default-title { margin-top: 20px; font-family: var(--font-family); font-size: 14px; font-weight: 800; color: var(--accent-color); letter-spacing: 3px; } @keyframes bounce { 0% { transform: translateY(0); } 100% { transform: translateY(-15px); } }`,
    js: `// Default animation fallback`
  };

  // HTML Content
  const htmlContent = `<!DOCTYPE html>
<html lang="id">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Module ${theme.num} - ${theme.title}</title>
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Cinzel:wght@500;700;900&family=Cinzel+Decorative:wght@700;900&family=Cormorant+Garamond:wght@600;700&family=Fira+Code:wght@400;600;700&family=Great+Vibes&family=Inter:wght@400;600;700;800&family=JetBrains+Mono:wght@400;600;700&family=Marcellus&family=MedievalSharp&family=Orbitron:wght@600;800;900&family=Outfit:wght@400;600;700;800&family=Patrick+Hand&family=Playfair+Display:ital,wght@0,600;0,800;1,600&family=Plus+Jakarta+Sans:wght@500;700;800&family=Press+Start+2P&family=Rajdhani:wght@600;700&family=Roboto+Mono:wght@500;700&family=Rubik:wght@500;700;800&family=Share+Tech+Mono&family=Shojumaru&family=Space+Grotesk:wght@600;700&family=Space+Mono:wght@400;700&family=Special+Elite&family=Syne:wght@700;800&family=Teko:wght@600;700&family=VT323&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="style.css">
</head>
<body>

  <!-- OPENING EFFECT OVERLAY -->
  <div class="opening-effect-wrapper" id="opening-root" role="region" aria-label="Opening Effect">
    <button class="opening-skip-btn" id="opening-skip-btn" aria-label="Skip Opening">
      Lewati Intro (Skip) ➔
    </button>
    <div class="opening-container">
      ${widget.html.trim()}
    </div>
  </div>

  <!-- MAIN REVEALED WEBSITE CONTENT -->
  <main class="main-content" id="main-content">
    <div class="hero-card">
      <div class="card-badge">${theme.domain} • ${theme.badge}</div>
      <h1 class="card-title">${theme.title}</h1>
      <p class="card-tagline">${theme.tagline}</p>
      <p class="card-desc">${theme.desc}</p>
      
      <div class="card-features">
        <div class="feature-item">
          <span class="feat-icon">⚡</span>
          <div class="feat-text">
            <strong>High-Power Animation</strong>
            <small>Efek kinetik berdaya tinggi dan teroptimasi GPU</small>
          </div>
        </div>
        <div class="feature-item">
          <span class="feat-icon">🧩</span>
          <div class="feat-text">
            <strong>Plug & Play Ready</strong>
            <small>Tinggal salin blok kontainer dan panggil trigger API</small>
          </div>
        </div>
        <div class="feature-item">
          <span class="feat-icon">🎯</span>
          <div class="feat-text">
            <strong>Bisnis Terverifikasi</strong>
            <small>Didesain selaras untuk konversi dan daya pikat audiens</small>
          </div>
        </div>
      </div>

      <div class="action-bar">
        <button class="replay-btn" id="replay-btn">
          <span class="replay-icon">↺</span> Putar Ulang Opening
        </button>
        <div class="module-code-pill">
          <code>MOD-${theme.num}</code>
        </div>
      </div>
    </div>
  </main>

  <script src="script.js"></script>
</body>
</html>`;

  // CSS Content
  const cssContent = `:root {
  --bg-color: ${theme.colors.bg};
  --accent-color: ${theme.colors.accent};
  --text-color: ${theme.colors.text};
  --secondary-color: ${theme.colors.secondary};
  --glow-color: ${theme.colors.glow};
  --font-family: ${theme.font};
}

* {
  box-sizing: border-box;
  margin: 0;
  padding: 0;
}

body {
  background-color: var(--bg-color);
  color: var(--text-color);
  font-family: var(--font-family), -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
  min-height: 100vh;
  overflow-x: hidden;
  position: relative;
}

/* ===================================================
   OPENING EFFECT OVERLAY STYLES
   =================================================== */
.opening-effect-wrapper {
  position: fixed;
  inset: 0;
  z-index: 9999;
  background-color: var(--bg-color);
  display: flex;
  align-items: center;
  justify-content: center;
  overflow: hidden;
  transition: opacity 0.8s cubic-bezier(0.77, 0, 0.175, 1), visibility 0.8s cubic-bezier(0.77, 0, 0.175, 1);
}

.opening-effect-wrapper.dismissed {
  opacity: 0;
  visibility: hidden;
  pointer-events: none;
}

.opening-container {
  width: 100%;
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  position: relative;
}

.opening-skip-btn {
  position: absolute;
  top: 24px;
  right: 24px;
  z-index: 10000;
  background: rgba(255, 255, 255, 0.08);
  border: 1px solid rgba(255, 255, 255, 0.2);
  color: #fff;
  padding: 10px 18px;
  border-radius: 30px;
  font-size: 12px;
  font-weight: 700;
  letter-spacing: 1px;
  cursor: pointer;
  backdrop-filter: blur(10px);
  transition: all 0.3s ease;
}

.opening-skip-btn:hover {
  background: var(--accent-color);
  color: #000;
  border-color: var(--accent-color);
  transform: translateY(-2px);
  box-shadow: 0 0 20px var(--glow-color);
}

/* ===================================================
   THEME SPECIFIC WIDGET ANIMATIONS
   =================================================== */
${widget.css.trim()}

/* ===================================================
   MAIN REVEALED WEBSITE CONTENT STYLES
   =================================================== */
.main-content {
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 40px 20px;
  background: radial-gradient(circle at 50% 30%, rgba(255,255,255,0.03) 0%, transparent 70%), var(--bg-color);
  opacity: 0;
  transform: translateY(20px);
  transition: opacity 0.8s ease 0.3s, transform 0.8s ease 0.3s;
}

.main-content.revealed {
  opacity: 1;
  transform: translateY(0);
}

.hero-card {
  max-width: 680px;
  width: 100%;
  background: rgba(255, 255, 255, 0.03);
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: 20px;
  padding: 45px;
  backdrop-filter: blur(16px);
  box-shadow: 0 25px 50px rgba(0, 0, 0, 0.6), 0 0 40px var(--glow-color);
  position: relative;
}

.card-badge {
  display: inline-block;
  padding: 6px 14px;
  border-radius: 30px;
  background: rgba(255, 255, 255, 0.06);
  border: 1px solid var(--accent-color);
  color: var(--accent-color);
  font-size: 11px;
  font-weight: 800;
  letter-spacing: 2px;
  text-transform: uppercase;
  margin-bottom: 20px;
}

.card-title {
  font-family: var(--font-family);
  font-size: 32px;
  font-weight: 900;
  color: #ffffff;
  line-height: 1.25;
  margin-bottom: 12px;
  text-shadow: 0 0 25px var(--glow-color);
}

.card-tagline {
  font-size: 16px;
  font-weight: 600;
  color: var(--accent-color);
  margin-bottom: 18px;
  line-height: 1.4;
}

.card-desc {
  font-size: 14px;
  line-height: 1.6;
  color: rgba(255, 255, 255, 0.75);
  margin-bottom: 30px;
}

.card-features {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(180px, 1fr));
  gap: 16px;
  margin-bottom: 35px;
  padding: 20px;
  background: rgba(0, 0, 0, 0.25);
  border-radius: 14px;
  border: 1px solid rgba(255, 255, 255, 0.05);
}

.feature-item {
  display: flex;
  gap: 12px;
  align-items: flex-start;
}

.feat-icon {
  font-size: 20px;
  line-height: 1;
}

.feat-text strong {
  display: block;
  font-size: 12px;
  font-weight: 700;
  color: #ffffff;
  margin-bottom: 4px;
}

.feat-text small {
  display: block;
  font-size: 11px;
  color: rgba(255, 255, 255, 0.6);
  line-height: 1.3;
}

.action-bar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  border-top: 1px solid rgba(255, 255, 255, 0.08);
  padding-top: 25px;
}

.replay-btn {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  background: linear-gradient(135deg, var(--accent-color), var(--secondary-color));
  color: #000;
  font-weight: 800;
  font-size: 13px;
  letter-spacing: 1px;
  padding: 14px 28px;
  border: none;
  border-radius: 30px;
  cursor: pointer;
  box-shadow: 0 10px 25px var(--glow-color);
  transition: all 0.3s cubic-bezier(0.16, 1, 0.3, 1);
}

.replay-btn:hover {
  transform: translateY(-3px) scale(1.03);
  box-shadow: 0 15px 35px var(--glow-color);
  filter: brightness(1.1);
}

.replay-icon {
  font-size: 16px;
  transition: transform 0.4s ease;
}

.replay-btn:hover .replay-icon {
  transform: rotate(180deg);
}

.module-code-pill code {
  font-family: monospace;
  font-size: 13px;
  font-weight: 800;
  color: rgba(255, 255, 255, 0.6);
  background: rgba(255, 255, 255, 0.06);
  padding: 8px 16px;
  border-radius: 20px;
  border: 1px solid rgba(255, 255, 255, 0.1);
}

@media (max-width: 768px) {
  .hero-card {
    padding: 28px 20px;
  }
  .card-title {
    font-size: 24px;
  }
  .card-features {
    grid-template-columns: 1fr;
  }
  .action-bar {
    flex-direction: column;
    gap: 15px;
  }
  .replay-btn {
    width: 100%;
    justify-content: center;
  }
}
`;

  // Script Content
  const scriptContent = `// Module ${theme.num} - ${theme.title}
// Business Function Domain: ${theme.domain}

(function () {
  'use strict';

  const openingRoot = document.getElementById('opening-root');
  const mainContent = document.getElementById('main-content');
  const skipBtn = document.getElementById('opening-skip-btn');
  const replayBtn = document.getElementById('replay-btn');

  let autoDismissTimer = null;
  const ANIMATION_DURATION_MS = 2800;

  // Trigger Opening Animation
  function triggerOpening() {
    if (!openingRoot || !mainContent) return;

    if (autoDismissTimer) clearTimeout(autoDismissTimer);

    // Reset states
    openingRoot.classList.remove('dismissed');
    openingRoot.classList.add('opening-active');
    mainContent.classList.remove('revealed');

    // Run theme-specific widget logic if any
    ${widget.js.trim()}

    // Auto dismiss after animation duration
    autoDismissTimer = setTimeout(() => {
      dismissOpening();
    }, ANIMATION_DURATION_MS);
  }

  // Dismiss Opening and Reveal Main Content
  function dismissOpening() {
    if (!openingRoot || !mainContent) return;
    if (autoDismissTimer) clearTimeout(autoDismissTimer);

    openingRoot.classList.add('dismissed');
    mainContent.classList.add('revealed');

    // Dispatch Custom Event for external listeners
    document.dispatchEvent(new CustomEvent('openingCompleted', {
      detail: {
        moduleId: '${theme.num}',
        title: '${theme.title}',
        domain: '${theme.domain}'
      }
    }));
  }

  // Attach Event Listeners
  if (skipBtn) {
    skipBtn.addEventListener('click', function (e) {
      e.stopPropagation();
      dismissOpening();
    });
  }

  if (replayBtn) {
    replayBtn.addEventListener('click', function () {
      triggerOpening();
    });
  }

  // Expose Global APIs for plug-and-play integration
  window.triggerOpening = triggerOpening;
  window.dismissOpening = dismissOpening;

  // Auto-run on load
  document.addEventListener('DOMContentLoaded', () => {
    triggerOpening();
  });
})();
`;

  // Write files
  fs.writeFileSync(path.join(folderPath, 'index.html'), htmlContent, 'utf-8');
  fs.writeFileSync(path.join(folderPath, 'style.css'), cssContent, 'utf-8');
  fs.writeFileSync(path.join(folderPath, 'script.js'), scriptContent, 'utf-8');

  createdCount++;
  if (createdCount % 10 === 0) {
    console.log(`[OK] Telah selesai membuat ${createdCount} / 100 folder modul...`);
  }
});

console.log(`\nSELESAI! Berhasil membuat ${createdCount} modul Opening Effect dengan 100% struktur valid.`);

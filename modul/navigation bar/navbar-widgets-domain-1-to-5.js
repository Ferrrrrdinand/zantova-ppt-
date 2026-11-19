// Navbar Widget Definitions for Domain 1 - Domain 5 (Modules 001 - 050)

module.exports = {
  // ==================== DOMAIN 1: E-COMMERCE & JUALAN (001 - 010) ====================
  'nav-flash-sale-ticker': {
    html: `
      <div class="nav-widget-box flash-sale-box">
        <span class="nav-pulse-dot"></span>
        <span class="nav-ticker-label">FLASH SALE:</span>
        <span class="nav-countdown" id="nav-cd-val">03:45:20</span>
        <div class="nav-cart-chip" id="nav-cart-btn">
          <span>🛒</span><span class="nav-cart-badge">3</span>
        </div>
      </div>`,
    css: `
      .flash-sale-box { display: flex; align-items: center; gap: 8px; background: rgba(239, 68, 68, 0.12); border: 1px solid rgba(239, 68, 68, 0.35); padding: 5px 12px; border-radius: 20px; font-size: 12px; }
      .nav-pulse-dot { width: 7px; height: 7px; border-radius: 50%; background: #ef4444; box-shadow: 0 0 8px #ef4444; animation: navPulse 1.5s infinite; }
      @keyframes navPulse { 0%, 100% { opacity: 1; transform: scale(1); } 50% { opacity: 0.4; transform: scale(1.3); } }
      .nav-ticker-label { font-weight: 800; color: #f87171; font-size: 10.5px; letter-spacing: 0.5px; }
      .nav-countdown { font-family: monospace; font-weight: 800; color: #ffffff; }
      .nav-cart-chip { position: relative; cursor: pointer; padding: 3px 6px; background: rgba(0,0,0,0.3); border-radius: 8px; }
      .nav-cart-badge { position: absolute; top: -5px; right: -5px; background: #ef4444; color: #fff; font-size: 9px; font-weight: 800; padding: 1px 5px; border-radius: 10px; }`,
    js: `
      const cdEl = document.getElementById('nav-cd-val');
      let totalSec = 3 * 3600 + 45 * 60 + 20;
      setInterval(() => {
        if (totalSec > 0) totalSec--;
        const h = Math.floor(totalSec / 3600);
        const m = Math.floor((totalSec % 3600) / 60);
        const s = totalSec % 60;
        if (cdEl) cdEl.textContent = \`\${String(h).padStart(2,'0')}:\${String(m).padStart(2,'0')}:\${String(s).padStart(2,'0')}\`;
      }, 1000);`
  },

  'nav-luxury-gold-shimmer': {
    html: `
      <div class="nav-widget-box gold-vip-box">
        <span class="nav-vip-crown">👑</span>
        <span class="nav-vip-text">VIP PRIVILEGE</span>
        <div class="nav-currency-toggle" id="nav-curr-btn">USD ($)</div>
      </div>`,
    css: `
      .gold-vip-box { display: flex; align-items: center; gap: 8px; background: linear-gradient(135deg, rgba(212, 175, 55, 0.15), rgba(0,0,0,0.4)); border: 1px solid rgba(212, 175, 55, 0.4); padding: 5px 14px; border-radius: 20px; font-size: 11px; font-weight: 700; color: #d4af37; }
      .nav-vip-crown { filter: drop-shadow(0 0 6px rgba(212, 175, 55, 0.6)); }
      .nav-vip-text { letter-spacing: 1px; }
      .nav-currency-toggle { background: rgba(0,0,0,0.4); border: 1px solid rgba(212,175,55,0.3); border-radius: 6px; padding: 2px 6px; cursor: pointer; color: #fff; }`,
    js: `
      const curBtn = document.getElementById('nav-curr-btn');
      const currs = ['USD ($)', 'IDR (Rp)', 'EUR (€)'];
      let cIdx = 0;
      if (curBtn) {
        curBtn.onclick = () => {
          cIdx = (cIdx + 1) % currs.length;
          curBtn.textContent = currs[cIdx];
        };
      }`
  },

  'nav-search-suggest-mega': {
    html: `
      <div class="nav-widget-box search-mega-box">
        <span class="nav-search-ico">🔍</span>
        <input type="text" class="nav-search-mini" placeholder="Cari 50.000+ aset..." id="nav-search-input">
        <span class="nav-license-pill">KOMERSIAL</span>
      </div>`,
    css: `
      .search-mega-box { display: flex; align-items: center; gap: 6px; background: rgba(0, 0, 0, 0.4); border: 1px solid rgba(56, 189, 248, 0.35); padding: 4px 10px; border-radius: 12px; }
      .nav-search-mini { background: none; border: none; color: #fff; font-size: 11.5px; outline: none; width: 140px; }
      .nav-search-mini::placeholder { color: #64748b; }
      .nav-license-pill { font-size: 8.5px; font-weight: 800; background: #38bdf8; color: #000; padding: 2px 6px; border-radius: 6px; }`,
    js: `// Search mega active`
  },

  'nav-raffle-barcode-beam': {
    html: `
      <div class="nav-widget-box raffle-beam-box">
        <div class="nav-barcode-lines"><span></span><span></span><span></span><span></span><span></span></div>
        <span class="nav-ticket-num">#SNKRS-094</span>
        <span class="nav-drop-tag">LIVE DROP</span>
      </div>`,
    css: `
      .raffle-beam-box { display: flex; align-items: center; gap: 8px; background: rgba(249, 115, 22, 0.12); border: 1px solid rgba(249, 115, 22, 0.4); padding: 4px 10px; border-radius: 10px; }
      .nav-barcode-lines { display: flex; gap: 2px; height: 16px; align-items: center; }
      .nav-barcode-lines span { width: 2px; height: 100%; background: #f97316; }
      .nav-barcode-lines span:nth-child(even) { width: 3px; background: #fff; }
      .nav-ticket-num { font-family: monospace; font-size: 11px; font-weight: 700; color: #fff; }
      .nav-drop-tag { font-size: 9px; font-weight: 800; color: #f97316; background: rgba(249,115,22,0.2); padding: 2px 6px; border-radius: 4px; }`,
    js: `// Raffle beam active`
  },

  'nav-cart-drawer-stepper': {
    html: `
      <div class="nav-widget-box cart-stepper-box">
        <span>🎒 <b>Rp 850K</b></span>
        <span class="nav-free-ship">Gratis Ongkir ✓</span>
      </div>`,
    css: `
      .cart-stepper-box { display: flex; align-items: center; gap: 8px; background: rgba(16, 185, 129, 0.12); border: 1px solid rgba(16, 185, 129, 0.4); padding: 5px 12px; border-radius: 12px; font-size: 11.5px; color: #fff; }
      .nav-free-ship { font-size: 9.5px; font-weight: 800; color: #10b981; }`,
    js: `// Cart stepper active`
  },

  'nav-vendor-store-switcher': {
    html: `
      <div class="nav-widget-box vendor-switch-box">
        <span class="nav-store-name">🏪 Official Store</span>
        <span class="nav-order-pill">+12 Order</span>
      </div>`,
    css: `
      .vendor-switch-box { display: flex; align-items: center; gap: 6px; background: rgba(99, 102, 241, 0.12); border: 1px solid rgba(99, 102, 241, 0.4); padding: 5px 12px; border-radius: 12px; font-size: 11.5px; }
      .nav-store-name { color: #fff; font-weight: 700; }
      .nav-order-pill { font-size: 9.5px; font-weight: 800; background: #6366f1; color: #fff; padding: 2px 6px; border-radius: 6px; }`,
    js: `// Vendor switcher active`
  },

  'nav-coupon-scratch-confetti': {
    html: `
      <div class="nav-widget-box coupon-copy-box" id="nav-coupon-pill">
        <span>🎟️ KODE: <b>SALE250K</b></span>
        <span class="nav-copy-chip">Salin</span>
      </div>`,
    css: `
      .coupon-copy-box { display: flex; align-items: center; gap: 6px; background: rgba(236, 72, 153, 0.12); border: 1px dashed rgba(236, 72, 153, 0.4); padding: 4px 10px; border-radius: 10px; font-size: 11px; color: #fff; cursor: pointer; }
      .nav-copy-chip { font-size: 9px; font-weight: 800; background: #ec4899; padding: 2px 6px; border-radius: 4px; }`,
    js: `
      const cpPill = document.getElementById('nav-coupon-pill');
      if (cpPill) {
        cpPill.onclick = () => {
          navigator.clipboard.writeText('SALE250K');
          cpPill.querySelector('.nav-copy-chip').textContent = 'Tersalin! ✓';
          setTimeout(() => { cpPill.querySelector('.nav-copy-chip').textContent = 'Salin'; }, 2000);
        };
      }`
  },

  'nav-grocery-eta-tracker': {
    html: `
      <div class="nav-widget-box grocery-eta-box">
        <span>🛵 <b>18 Mnt Tiba</b></span>
        <span class="nav-zip-pill">Jakarta Pusat</span>
      </div>`,
    css: `
      .grocery-eta-box { display: flex; align-items: center; gap: 6px; background: rgba(34, 197, 94, 0.12); border: 1px solid rgba(34, 197, 94, 0.4); padding: 5px 12px; border-radius: 12px; font-size: 11px; color: #fff; }
      .nav-zip-pill { font-size: 9.5px; font-weight: 700; color: #86efac; }`,
    js: `// Grocery ETA active`
  },

  'nav-preorder-priority-dial': {
    html: `
      <div class="nav-widget-box queue-dial-box">
        <span class="nav-q-circle">#042</span>
        <span class="nav-q-text">VIP Tech Queue</span>
      </div>`,
    css: `
      .queue-dial-box { display: flex; align-items: center; gap: 6px; background: rgba(6, 182, 212, 0.12); border: 1px solid rgba(6, 182, 212, 0.4); padding: 4px 10px; border-radius: 12px; font-size: 11px; }
      .nav-q-circle { font-family: monospace; font-weight: 800; color: #06b6d4; }
      .nav-q-text { font-size: 10px; font-weight: 700; color: #cbd5e1; }`,
    js: `// Preorder dial active`
  },

  'nav-b2b-tier-dropdown': {
    html: `
      <div class="nav-widget-box b2b-tier-box">
        <span>📦 <b>Grosir Kontainer</b></span>
        <span class="nav-tier-badge">Tier 2 (-35%)</span>
      </div>`,
    css: `
      .b2b-tier-box { display: flex; align-items: center; gap: 6px; background: rgba(245, 158, 11, 0.12); border: 1px solid rgba(245, 158, 11, 0.4); padding: 5px 12px; border-radius: 12px; font-size: 11px; color: #fff; }
      .nav-tier-badge { font-size: 9px; font-weight: 800; background: #f59e0b; color: #000; padding: 2px 6px; border-radius: 4px; }`,
    js: `// B2B tier active`
  },

  // ==================== DOMAIN 2: PORTOFOLIO & CREATIVE (011 - 020) ====================
  'nav-camera-iris-flash': {
    html: `
      <div class="nav-widget-box camera-iris-box" id="nav-shutter-btn">
        <span class="nav-iris-ring">◎</span>
        <span class="nav-iris-hud">f/1.4 • 1/8000s</span>
        <span class="nav-raw-tag">RAW</span>
      </div>`,
    css: `
      .camera-iris-box { display: flex; align-items: center; gap: 6px; background: rgba(0,0,0,0.5); border: 1px solid rgba(255,255,255,0.2); padding: 4px 10px; border-radius: 12px; font-family: monospace; font-size: 11px; cursor: pointer; }
      .nav-iris-ring { font-size: 14px; color: #fff; animation: navPulse 2s infinite; }
      .nav-iris-hud { color: #cbd5e1; }
      .nav-raw-tag { font-size: 9px; font-weight: 800; color: #ef4444; }`,
    js: `
      const shutBtn = document.getElementById('nav-shutter-btn');
      if (shutBtn) {
        shutBtn.onclick = () => {
          document.body.style.filter = 'brightness(2)';
          setTimeout(() => { document.body.style.filter = 'none'; }, 100);
        };
      }`
  },

  'nav-poly-mesh-canvas': {
    html: `
      <div class="nav-widget-box poly-mesh-box">
        <canvas id="nav-poly-cv" width="36" height="22"></canvas>
        <span class="nav-mesh-text">3D Poly Canvas</span>
      </div>`,
    css: `
      .poly-mesh-box { display: flex; align-items: center; gap: 6px; background: rgba(168, 85, 247, 0.12); border: 1px solid rgba(168, 85, 247, 0.4); padding: 3px 8px; border-radius: 10px; font-size: 11px; font-family: monospace; }
      .nav-mesh-text { color: #c084fc; font-weight: 700; }`,
    js: `
      const cv = document.getElementById('nav-poly-cv');
      if (cv) {
        const ctx = cv.getContext('2d');
        let a = 0;
        function draw() {
          ctx.clearRect(0,0,cv.width,cv.height);
          ctx.strokeStyle = '#a855f7';
          ctx.strokeRect(6 + Math.sin(a)*4, 4, 16, 14);
          a += 0.05;
          requestAnimationFrame(draw);
        }
        draw();
      }`
  },

  'nav-cad-crosshair-coords': {
    html: `
      <div class="nav-widget-box cad-coords-box">
        <span class="nav-cad-grid-icon">⌖</span>
        <span class="nav-coords-text" id="nav-cad-val">X: 142.4mm  Y: 88.2mm</span>
      </div>`,
    css: `
      .cad-coords-box { display: flex; align-items: center; gap: 6px; background: rgba(56, 189, 248, 0.12); border: 1px solid rgba(56, 189, 248, 0.4); padding: 4px 10px; border-radius: 10px; font-family: monospace; font-size: 10.5px; }
      .nav-cad-grid-icon { color: #38bdf8; font-weight: 800; }
      .nav-coords-text { color: #cbd5e1; }`,
    js: `
      window.addEventListener('mousemove', (e) => {
        const cEl = document.getElementById('nav-cad-val');
        if (cEl) cEl.textContent = \`X: \${(e.clientX*0.3).toFixed(1)}mm  Y: \${(e.clientY*0.3).toFixed(1)}mm\`;
      });`
  },

  'nav-kinetic-type-stretch': {
    html: `
      <div class="nav-widget-box kinetic-type-box">
        <span class="nav-kword">TYPOGRAPHY</span>
        <span class="nav-kweight">W:900</span>
      </div>`,
    css: `
      .kinetic-type-box { display: flex; align-items: center; gap: 6px; background: rgba(255, 0, 85, 0.12); border: 1px solid rgba(255, 0, 85, 0.4); padding: 4px 10px; border-radius: 10px; font-size: 11px; }
      .nav-kword { font-weight: 900; color: #ff0055; letter-spacing: 1px; }
      .nav-kweight { font-family: monospace; font-size: 9px; color: #94a3b8; }`,
    js: `// Kinetic type active`
  },

  'nav-dynamic-island-morph': {
    html: `
      <div class="nav-widget-box dynamic-island-box">
        <span class="nav-island-dot"></span>
        <span class="nav-island-state">UI/UX Prototype Live</span>
      </div>`,
    css: `
      .dynamic-island-box { display: flex; align-items: center; gap: 6px; background: rgba(99, 102, 241, 0.14); border: 1px solid rgba(99, 102, 241, 0.4); padding: 5px 12px; border-radius: 20px; font-size: 11px; transition: all 0.3s; }
      .dynamic-island-box:hover { transform: scale(1.05); background: rgba(99, 102, 241, 0.25); }
      .nav-island-dot { width: 6px; height: 6px; border-radius: 50%; background: #6366f1; box-shadow: 0 0 8px #6366f1; }
      .nav-island-state { font-weight: 700; color: #fff; }`,
    js: `// Dynamic island active`
  },

  'nav-film-smpte-rec': {
    html: `
      <div class="nav-widget-box film-rec-box">
        <span class="nav-rec-dot">● REC</span>
        <span class="nav-smpte-time" id="nav-smpte-clock">01:24:19:08</span>
      </div>`,
    css: `
      .film-rec-box { display: flex; align-items: center; gap: 8px; background: rgba(225, 29, 72, 0.12); border: 1px solid rgba(225, 29, 72, 0.4); padding: 4px 10px; border-radius: 10px; font-family: monospace; font-size: 11px; }
      .nav-rec-dot { color: #ef4444; font-weight: 800; animation: navPulse 1s infinite; }
      .nav-smpte-time { color: #fff; font-weight: 700; }`,
    js: `
      const sc = document.getElementById('nav-smpte-clock');
      let fr = 8;
      setInterval(() => {
        fr = fr >= 59 ? 0 : fr + 1;
        if (sc) sc.textContent = \`01:24:19:\${String(fr).padStart(2,'0')}\`;
      }, 33);`
  },

  'nav-dev-terminal-prompt': {
    html: `
      <div class="nav-widget-box term-prompt-box">
        <span class="nav-prompt-sym">$</span>
        <span class="nav-term-cmd">git:(main)</span>
        <span class="nav-cursor-blk">█</span>
      </div>`,
    css: `
      .term-prompt-box { display: flex; align-items: center; gap: 4px; background: rgba(0,0,0,0.6); border: 1px solid rgba(0, 255, 136, 0.35); padding: 4px 10px; border-radius: 8px; font-family: monospace; font-size: 11px; }
      .nav-prompt-sym { color: #00ff88; font-weight: 800; }
      .nav-term-cmd { color: #cbd5e1; }
      .nav-cursor-blk { color: #00ff88; animation: navPulse 0.8s infinite; }`,
    js: `// Terminal prompt active`
  },

  'nav-particle-constellation': {
    html: `
      <div class="nav-widget-box part-const-box">
        <span class="nav-const-icon">✨</span>
        <span class="nav-const-text">Partikel 60 FPS</span>
      </div>`,
    css: `
      .part-const-box { display: flex; align-items: center; gap: 6px; background: rgba(45, 212, 191, 0.12); border: 1px solid rgba(45, 212, 191, 0.4); padding: 4px 10px; border-radius: 10px; font-size: 11px; color: #2dd4bf; font-weight: 700; }`,
    js: `// Constellation active`
  },

  'nav-editorial-curtain-reveal': {
    html: `
      <div class="nav-widget-box edit-look-box">
        <span class="nav-ed-season">MILAN SS26</span>
        <span class="nav-ed-divider">|</span>
        <span class="nav-ed-cat">LOOKBOOK</span>
      </div>`,
    css: `
      .edit-look-box { display: flex; align-items: center; gap: 6px; background: rgba(224, 168, 153, 0.12); border: 1px solid rgba(224, 168, 153, 0.4); padding: 4px 10px; border-radius: 10px; font-size: 10px; font-weight: 800; letter-spacing: 1px; color: #e0a899; }
      .nav-ed-divider { color: rgba(255,255,255,0.2); }`,
    js: `// Editorial active`
  },

  'nav-audio-eq-visualizer': {
    html: `
      <div class="nav-widget-box audio-eq-box" id="nav-eq-bars">
        <span></span><span></span><span></span><span></span><span></span><span></span>
      </div>`,
    css: `
      .audio-eq-box { display: flex; align-items: flex-end; gap: 3px; height: 18px; background: rgba(245, 158, 11, 0.12); border: 1px solid rgba(245, 158, 11, 0.4); padding: 3px 6px; border-radius: 6px; }
      .audio-eq-box span { width: 3px; background: #f59e0b; border-radius: 1px; height: 50%; transition: height 0.15s ease; }`,
    js: `
      const eqSpans = document.querySelectorAll('#nav-eq-bars span');
      setInterval(() => {
        eqSpans.forEach(s => { s.style.height = (20 + Math.random()*75) + '%'; });
      }, 150);`
  },

  // ==================== DOMAIN 3: SAAS & APPS (021 - 030) ====================
  'nav-sparkline-kpi-stream': {
    html: `
      <div class="nav-widget-box kpi-spark-box">
        <span class="nav-kpi-lbl">SERVER:</span>
        <span class="nav-kpi-val">4.82M req/m</span>
      </div>`,
    css: `
      .kpi-spark-box { display: flex; align-items: center; gap: 6px; background: rgba(99, 102, 241, 0.12); border: 1px solid rgba(99, 102, 241, 0.4); padding: 4px 10px; border-radius: 10px; font-family: monospace; font-size: 11px; }
      .nav-kpi-lbl { color: #818cf8; font-weight: 700; }
      .nav-kpi-val { color: #fff; font-weight: 800; }`,
    js: `// KPI spark active`
  },

  'nav-kanban-sprint-ring': {
    html: `
      <div class="nav-widget-box kanban-sprint-box">
        <span class="nav-sprint-tag">Sprint 14</span>
        <span class="nav-sprint-pct">82% ✓</span>
      </div>`,
    css: `
      .kanban-sprint-box { display: flex; align-items: center; gap: 6px; background: rgba(14, 165, 233, 0.12); border: 1px solid rgba(14, 165, 233, 0.4); padding: 4px 10px; border-radius: 10px; font-size: 11px; }
      .nav-sprint-tag { color: #cbd5e1; font-weight: 600; }
      .nav-sprint-pct { color: #38bdf8; font-weight: 800; }`,
    js: `// Kanban sprint active`
  },

  'nav-ai-model-selector': {
    html: `
      <div class="nav-widget-box ai-model-box">
        <span class="nav-ai-name">🤖 Claude 3.5</span>
        <span class="nav-tps-chip">88 tps</span>
      </div>`,
    css: `
      .ai-model-box { display: flex; align-items: center; gap: 6px; background: rgba(139, 92, 246, 0.12); border: 1px solid rgba(139, 92, 246, 0.4); padding: 4px 10px; border-radius: 10px; font-size: 11px; }
      .nav-ai-name { color: #fff; font-weight: 700; }
      .nav-tps-chip { font-size: 9px; font-weight: 800; color: #a78bfa; background: rgba(139,92,246,0.2); padding: 2px 6px; border-radius: 4px; }`,
    js: `// AI model active`
  },

  'nav-sales-funnel-stages': {
    html: `
      <div class="nav-widget-box funnel-stages-box">
        <span>📈 Pipeline: <b>$1.2M</b></span>
      </div>`,
    css: `
      .funnel-stages-box { background: rgba(16, 185, 129, 0.12); border: 1px solid rgba(16, 185, 129, 0.4); padding: 4px 10px; border-radius: 10px; font-size: 11px; color: #10b981; }`,
    js: `// Funnel stage active`
  },

  'nav-server-ping-ticker': {
    html: `
      <div class="nav-widget-box srv-ping-box">
        <span class="nav-ping-dot"></span>
        <span>SG: 14ms • US: 38ms</span>
      </div>`,
    css: `
      .srv-ping-box { display: flex; align-items: center; gap: 6px; background: rgba(20, 184, 166, 0.12); border: 1px solid rgba(20, 184, 166, 0.4); padding: 4px 10px; border-radius: 10px; font-family: monospace; font-size: 10.5px; color: #5eead4; }
      .nav-ping-dot { width: 6px; height: 6px; border-radius: 50%; background: #14b8a6; box-shadow: 0 0 6px #14b8a6; }`,
    js: `// Server ping active`
  },

  'nav-git-branch-selector': {
    html: `
      <div class="nav-widget-box git-branch-box">
        <span class="nav-branch-ico">🌿</span>
        <span>main</span>
        <span class="nav-sha-tag">#7f8c2e</span>
      </div>`,
    css: `
      .git-branch-box { display: flex; align-items: center; gap: 6px; background: rgba(249, 115, 22, 0.12); border: 1px solid rgba(249, 115, 22, 0.4); padding: 4px 10px; border-radius: 10px; font-family: monospace; font-size: 11px; color: #fed7aa; }
      .nav-sha-tag { color: #f97316; font-weight: 700; }`,
    js: `// Git branch active`
  },

  'nav-email-node-pulser': {
    html: `
      <div class="nav-widget-box email-pulse-box">
        <span>✉️ Antrean: <b>14.2K</b></span>
      </div>`,
    css: `
      .email-pulse-box { background: rgba(6, 182, 212, 0.12); border: 1px solid rgba(6, 182, 212, 0.4); padding: 4px 10px; border-radius: 10px; font-size: 11px; color: #67e8f9; }`,
    js: `// Email pulse active`
  },

  'nav-sla-urgent-clock': {
    html: `
      <div class="nav-widget-box sla-urgent-box">
        <span class="nav-sla-p1">P1 SLA:</span>
        <span class="nav-sla-time" id="nav-sla-timer">00:14:59</span>
      </div>`,
    css: `
      .sla-urgent-box { display: flex; align-items: center; gap: 6px; background: rgba(59, 130, 246, 0.12); border: 1px solid rgba(59, 130, 246, 0.4); padding: 4px 10px; border-radius: 10px; font-family: monospace; font-size: 11px; }
      .nav-sla-p1 { color: #93c5fd; font-weight: 800; }
      .nav-sla-time { color: #fff; }`,
    js: `
      const nst = document.getElementById('nav-sla-timer');
      let nSec = 14*60 + 59;
      setInterval(() => {
        if (nSec > 0) nSec--;
        const m = Math.floor(nSec/60);
        const s = nSec%60;
        if (nst) nst.textContent = \`00:\${String(m).padStart(2,'0')}:\${String(s).padStart(2,'0')}\`;
      }, 1000);`
  },

  'nav-app-sync-pulser': {
    html: `
      <div class="nav-widget-box app-sync-box">
        <span>💬 ➔ 💳 ➔ 📝</span>
        <span class="nav-sync-ok">Sinkron ✓</span>
      </div>`,
    css: `
      .app-sync-box { display: flex; align-items: center; gap: 6px; background: rgba(225, 29, 72, 0.12); border: 1px solid rgba(225, 29, 72, 0.4); padding: 4px 10px; border-radius: 10px; font-size: 11px; }
      .nav-sync-ok { color: #fda4af; font-weight: 800; font-size: 10px; }`,
    js: `// App sync active`
  },

  'nav-artboard-breakpoint': {
    html: `
      <div class="nav-widget-box bp-switch-box">
        <span class="nav-bp active">1440</span>
        <span class="nav-bp">768</span>
        <span class="nav-bp">390</span>
      </div>`,
    css: `
      .bp-switch-box { display: flex; gap: 4px; background: rgba(162, 28, 175, 0.12); border: 1px solid rgba(162, 28, 175, 0.4); padding: 3px 6px; border-radius: 8px; font-family: monospace; font-size: 10px; }
      .nav-bp { padding: 2px 6px; border-radius: 4px; color: #94a3b8; cursor: pointer; }
      .nav-bp.active { background: #a21caf; color: #fff; font-weight: 800; }`,
    js: `// Breakpoint active`
  },

  // ==================== DOMAIN 4: FINTECH & BANK (031 - 040) ====================
  'nav-gold-chip-card': {
    html: `
      <div class="nav-widget-box gold-chip-box">
        <span class="nav-mini-chip"></span>
        <span class="nav-chip-num">•••• 8892</span>
        <span class="nav-chip-brand">INFINITE</span>
      </div>`,
    css: `
      .gold-chip-box { display: flex; align-items: center; gap: 6px; background: linear-gradient(135deg, rgba(234, 179, 8, 0.15), rgba(0,0,0,0.4)); border: 1px solid rgba(234, 179, 8, 0.4); padding: 4px 10px; border-radius: 10px; font-family: monospace; font-size: 11px; }
      .nav-mini-chip { width: 14px; height: 10px; background: #eab308; border-radius: 2px; }
      .nav-chip-num { color: #fff; }
      .nav-chip-brand { color: #eab308; font-weight: 800; font-size: 9px; }`,
    js: `// Gold chip active`
  },

  'nav-stock-candlestick-live': {
    html: `
      <div class="nav-widget-box stock-tick-box">
        <span class="nav-stk-symbol">NASDAQ:</span>
        <span class="nav-stk-val" id="nav-stk-p">$198.42 ▲</span>
      </div>`,
    css: `
      .stock-tick-box { display: flex; align-items: center; gap: 6px; background: rgba(34, 197, 94, 0.12); border: 1px solid rgba(34, 197, 94, 0.4); padding: 4px 10px; border-radius: 10px; font-family: monospace; font-size: 11px; }
      .nav-stk-symbol { color: #94a3b8; font-weight: 700; }
      .nav-stk-val { color: #4ade80; font-weight: 800; }`,
    js: `
      const nsp = document.getElementById('nav-stk-p');
      let base = 198.42;
      setInterval(() => {
        base += (Math.random()-0.48)*0.3;
        if (nsp) nsp.textContent = \`$\${base.toFixed(2)} ▲\`;
      }, 1000);`
  },

  'nav-web3-wallet-connect': {
    html: `
      <div class="nav-widget-box web3-conn-box">
        <span class="nav-eth-ico">🪙</span>
        <span>4.82 ETH</span>
        <span class="nav-gas-chip">18 Gwei</span>
      </div>`,
    css: `
      .web3-conn-box { display: flex; align-items: center; gap: 6px; background: rgba(99, 102, 241, 0.12); border: 1px solid rgba(99, 102, 241, 0.4); padding: 4px 10px; border-radius: 10px; font-family: monospace; font-size: 11px; color: #fff; }
      .nav-gas-chip { font-size: 9px; color: #4ade80; font-weight: 800; background: rgba(34,197,94,0.15); padding: 2px 5px; border-radius: 4px; }`,
    js: `// Web3 active`
  },

  'nav-expense-ring-gauge': {
    html: `
      <div class="nav-widget-box exp-gauge-box">
        <span>🍩 <b>Rp 14.5M</b></span>
        <span class="nav-budget-ok">Sesuai Anggaran</span>
      </div>`,
    css: `
      .exp-gauge-box { display: flex; align-items: center; gap: 6px; background: rgba(6, 182, 212, 0.12); border: 1px solid rgba(6, 182, 212, 0.4); padding: 4px 10px; border-radius: 10px; font-size: 11px; color: #fff; }
      .nav-budget-ok { font-size: 9.5px; color: #22d3ee; font-weight: 700; }`,
    js: `// Expense active`
  },

  'nav-invoice-paid-stamp': {
    html: `
      <div class="nav-widget-box inv-stamp-box">
        <span>🧾 #INV-9042</span>
        <span class="nav-paid-chip">LUNAS ✓</span>
      </div>`,
    css: `
      .inv-stamp-box { display: flex; align-items: center; gap: 6px; background: rgba(16, 185, 129, 0.12); border: 1px solid rgba(16, 185, 129, 0.4); padding: 4px 10px; border-radius: 10px; font-size: 11px; color: #fff; }
      .nav-paid-chip { font-size: 9.5px; font-weight: 800; color: #10b981; }`,
    js: `// Invoice active`
  },

  'nav-biometric-laser-scan': {
    html: `
      <div class="nav-widget-box bio-laser-box" id="nav-bio-btn">
        <span class="nav-finger-ico">🖂</span>
        <span class="nav-bio-txt">Pindai Sidik Jari</span>
      </div>`,
    css: `
      .bio-laser-box { display: flex; align-items: center; gap: 6px; background: rgba(0, 255, 200, 0.12); border: 1px solid rgba(0, 255, 200, 0.4); padding: 4px 10px; border-radius: 10px; font-size: 11px; color: #00ffc8; cursor: pointer; font-family: monospace; }
      .nav-finger-ico { font-size: 14px; }`,
    js: `
      const bBtn = document.getElementById('nav-bio-btn');
      if (bBtn) {
        bBtn.onclick = () => {
          const txt = bBtn.querySelector('.nav-bio-txt');
          txt.textContent = 'Memverifikasi...';
          setTimeout(() => { txt.textContent = 'Cocok: 99.8% ✓'; }, 600);
          setTimeout(() => { txt.textContent = 'Pindai Sidik Jari'; }, 2600);
        };
      }`
  },

  'nav-compound-growth-dial': {
    html: `
      <div class="nav-widget-box comp-grow-box">
        <span>📈 Imbal Hasil: <b>+14.8%</b></span>
      </div>`,
    css: `
      .comp-grow-box { background: rgba(59, 130, 246, 0.12); border: 1px solid rgba(59, 130, 246, 0.4); padding: 4px 10px; border-radius: 10px; font-size: 11px; color: #93c5fd; font-weight: 700; }`,
    js: `// Compound active`
  },

  'nav-credit-speedometer': {
    html: `
      <div class="nav-widget-box credit-speed-box">
        <span>🎯 Skor: <b style="color:#84cc16;">785</b></span>
        <span class="nav-cred-tier">EXCELLENT</span>
      </div>`,
    css: `
      .credit-speed-box { display: flex; align-items: center; gap: 6px; background: rgba(132, 204, 22, 0.12); border: 1px solid rgba(132, 204, 22, 0.4); padding: 4px 10px; border-radius: 10px; font-size: 11px; color: #fff; }
      .nav-cred-tier { font-size: 9px; font-weight: 800; color: #84cc16; }`,
    js: `// Credit active`
  },

  'nav-lending-tenure-pills': {
    html: `
      <div class="nav-widget-box lending-tenure-box">
        <span>💰 Cicilan: <b>Rp 1.4M/bln</b></span>
      </div>`,
    css: `
      .lending-tenure-box { background: rgba(245, 158, 11, 0.12); border: 1px solid rgba(245, 158, 11, 0.4); padding: 4px 10px; border-radius: 10px; font-size: 11px; color: #fde68a; }`,
    js: `// Lending active`
  },

  'nav-forex-rolling-ticker': {
    html: `
      <div class="nav-widget-box forex-roll-box">
        <span>USD/IDR: 15.680 ▲</span>
      </div>`,
    css: `
      .forex-roll-box { background: rgba(236, 72, 153, 0.12); border: 1px solid rgba(236, 72, 153, 0.4); padding: 4px 10px; border-radius: 10px; font-family: monospace; font-size: 10.5px; color: #f472b6; font-weight: 700; }`,
    js: `// Forex active`
  },

  // ==================== DOMAIN 5: EDUKASI & LMS (041 - 050) ====================
  'nav-university-gpa-meter': {
    html: `
      <div class="nav-widget-box gpa-meter-box">
        <span>🎓 IPK: <b style="color:#3b82f6;">3.94</b></span>
        <span class="nav-sks-tag">134 SKS</span>
      </div>`,
    css: `
      .gpa-meter-box { display: flex; align-items: center; gap: 6px; background: rgba(59, 130, 246, 0.12); border: 1px solid rgba(59, 130, 246, 0.4); padding: 4px 10px; border-radius: 10px; font-size: 11px; color: #fff; }
      .nav-sks-tag { font-size: 9px; font-weight: 700; color: #93c5fd; }`,
    js: `// GPA active`
  },

  'nav-code-runner-eval': {
    html: `
      <div class="nav-widget-box code-eval-box" id="nav-eval-btn">
        <span class="nav-eval-play">▶</span>
        <span>Run Tests</span>
        <span class="nav-test-pass">7/7 ✓</span>
      </div>`,
    css: `
      .code-eval-box { display: flex; align-items: center; gap: 6px; background: rgba(16, 185, 129, 0.12); border: 1px solid rgba(16, 185, 129, 0.4); padding: 4px 10px; border-radius: 10px; font-family: monospace; font-size: 11px; color: #fff; cursor: pointer; }
      .nav-eval-play { color: #10b981; }
      .nav-test-pass { font-weight: 800; color: #34d399; }`,
    js: `// Code runner active`
  },

  'nav-streak-flame-tracker': {
    html: `
      <div class="nav-widget-box streak-box">
        <span class="nav-flame-ico">🔥</span>
        <span>48 Hari</span>
        <span class="nav-xp-tag">2X XP</span>
      </div>`,
    css: `
      .streak-box { display: flex; align-items: center; gap: 6px; background: rgba(249, 115, 22, 0.12); border: 1px solid rgba(249, 115, 22, 0.4); padding: 4px 10px; border-radius: 10px; font-size: 11px; color: #fff; }
      .nav-flame-ico { animation: navPulse 1.5s infinite; }
      .nav-xp-tag { font-size: 9px; font-weight: 800; background: #f97316; color: #000; padding: 2px 5px; border-radius: 4px; }`,
    js: `// Streak active`
  },

  'nav-anatomy-organ-tabs': {
    html: `
      <div class="nav-widget-box anatomy-tabs-box">
        <span>🫀 Atlas Anatomi 3D</span>
      </div>`,
    css: `
      .anatomy-tabs-box { background: rgba(239, 68, 68, 0.12); border: 1px solid rgba(239, 68, 68, 0.4); padding: 4px 10px; border-radius: 10px; font-size: 11px; color: #fca5a5; font-weight: 700; }`,
    js: `// Anatomy active`
  },

  'nav-gamified-xp-trophy': {
    html: `
      <div class="nav-widget-box xp-trophy-box">
        <span>⭐ Level 14</span>
        <span class="nav-xp-stat">3.450 XP</span>
      </div>`,
    css: `
      .xp-trophy-box { display: flex; align-items: center; gap: 6px; background: rgba(234, 179, 8, 0.12); border: 1px solid rgba(234, 179, 8, 0.4); padding: 4px 10px; border-radius: 10px; font-size: 11px; color: #fde047; font-weight: 700; }
      .nav-xp-stat { font-family: monospace; font-size: 10px; color: #fff; }`,
    js: `// XP trophy active`
  },

  'nav-piano-keys-octave': {
    html: `
      <div class="nav-widget-box piano-octave-box">
        <span>🎹 C D E F G A B</span>
      </div>`,
    css: `
      .piano-octave-box { background: rgba(203, 213, 225, 0.12); border: 1px solid rgba(203, 213, 225, 0.4); padding: 4px 10px; border-radius: 10px; font-family: monospace; font-size: 10.5px; color: #fff; }`,
    js: `// Piano active`
  },

  'nav-proctor-ai-shield': {
    html: `
      <div class="nav-widget-box proctor-shield-box">
        <span>🛡️ Pengawasan AI: AMAN</span>
      </div>`,
    css: `
      .proctor-shield-box { background: rgba(6, 182, 212, 0.12); border: 1px solid rgba(6, 182, 212, 0.4); padding: 4px 10px; border-radius: 10px; font-size: 10.5px; color: #22d3ee; font-weight: 700; }`,
    js: `// Proctor active`
  },

  'nav-book-chapter-progress': {
    html: `
      <div class="nav-widget-box book-ch-box">
        <span>📖 Bab 8 • 68%</span>
      </div>`,
    css: `
      .book-ch-box { background: rgba(139, 92, 246, 0.12); border: 1px solid rgba(139, 92, 246, 0.4); padding: 4px 10px; border-radius: 10px; font-size: 11px; color: #c4b5fd; }`,
    js: `// Book active`
  },

  'nav-doi-citation-counter': {
    html: `
      <div class="nav-widget-box doi-cit-box">
        <span>🔬 Scopus Q1: <b>1.482 Sitasi</b></span>
      </div>`,
    css: `
      .doi-cit-box { background: rgba(20, 184, 166, 0.12); border: 1px solid rgba(20, 184, 166, 0.4); padding: 4px 10px; border-radius: 10px; font-size: 11px; color: #5eead4; }`,
    js: `// DOI active`
  },

  'nav-classroom-live-feed': {
    html: `
      <div class="nav-widget-box class-live-box">
        <span class="nav-class-dot">●</span>
        <span>Kelas Live: 1.248 Siswa</span>
      </div>`,
    css: `
      .class-live-box { display: flex; align-items: center; gap: 6px; background: rgba(225, 29, 72, 0.12); border: 1px solid rgba(225, 29, 72, 0.4); padding: 4px 10px; border-radius: 10px; font-size: 11px; color: #fff; }
      .nav-class-dot { color: #ef4444; animation: navPulse 1.2s infinite; }`,
    js: `// Class live active`
  }
};

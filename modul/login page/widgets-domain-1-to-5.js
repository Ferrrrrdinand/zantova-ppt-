// Widgets Definition for Domain 1 - Domain 5 (Modules 001 - 050)

module.exports = {
  // ==================== DOMAIN 1: E-COMMERCE & JUALAN (001 - 010) ====================
  'flash-sale-countdown': {
    html: `
      <div class="fx-flash-sale">
        <div class="fx-timer-header">
          <span class="fx-pulse-dot"></span>
          <span class="fx-timer-label">BERAKHIR DALAM:</span>
        </div>
        <div class="fx-countdown-grid" id="fx-countdown">
          <div class="fx-time-card"><span class="fx-num" id="cd-hours">03</span><span class="fx-unit">Jam</span></div>
          <span class="fx-colon">:</span>
          <div class="fx-time-card"><span class="fx-num" id="cd-mins">45</span><span class="fx-unit">Menit</span></div>
          <span class="fx-colon">:</span>
          <div class="fx-time-card"><span class="fx-num" id="cd-secs">20</span><span class="fx-unit">Detik</span></div>
          <span class="fx-colon">:</span>
          <div class="fx-time-card fx-ms"><span class="fx-num" id="cd-ms">84</span><span class="fx-unit">Ms</span></div>
        </div>
        <div class="fx-progress-wrap">
          <div class="fx-progress-info">
            <span>Tersisa 14 Kupon Diskon 85%</span>
            <span class="fx-highlight">98% Terklaim</span>
          </div>
          <div class="fx-bar-track"><div class="fx-bar-fill" style="width: 98%;"></div></div>
        </div>
      </div>`,
    css: `
      .fx-flash-sale { background: rgba(239, 68, 68, 0.08); border: 1px solid rgba(239, 68, 68, 0.3); border-radius: 16px; padding: 18px; display: flex; flex-direction: column; gap: 14px; }
      .fx-timer-header { display: flex; align-items: center; gap: 8px; font-size: 11px; font-weight: 800; color: #f87171; letter-spacing: 1px; }
      .fx-pulse-dot { width: 8px; height: 8px; border-radius: 50%; background: #ef4444; box-shadow: 0 0 10px #ef4444; animation: fxPulse 1.5s infinite; }
      @keyframes fxPulse { 0%, 100% { transform: scale(1); opacity: 1; } 50% { transform: scale(1.3); opacity: 0.5; } }
      .fx-countdown-grid { display: flex; align-items: center; justify-content: center; gap: 6px; }
      .fx-time-card { background: rgba(0, 0, 0, 0.5); border: 1px solid rgba(239, 68, 68, 0.3); border-radius: 10px; padding: 8px 10px; text-align: center; min-width: 52px; }
      .fx-time-card.fx-ms { border-color: rgba(239, 68, 68, 0.5); }
      .fx-num { font-size: 22px; font-weight: 800; color: #ffffff; font-family: monospace; display: block; line-height: 1; }
      .fx-unit { font-size: 9px; color: #94a3b8; text-transform: uppercase; font-weight: 700; margin-top: 3px; display: block; }
      .fx-colon { font-size: 20px; font-weight: 800; color: #ef4444; }
      .fx-progress-wrap { display: flex; flex-direction: column; gap: 6px; }
      .fx-progress-info { display: flex; justify-content: space-between; font-size: 11.5px; color: #cbd5e1; }
      .fx-highlight { color: #f87171; font-weight: 800; }
      .fx-bar-track { height: 6px; background: rgba(255, 255, 255, 0.1); border-radius: 4px; overflow: hidden; }
      .fx-bar-fill { height: 100%; background: linear-gradient(90deg, #ef4444, #f97316); border-radius: 4px; transition: width 0.3s; }`,
    js: `
      const hEl = document.getElementById('cd-hours');
      const mEl = document.getElementById('cd-mins');
      const sEl = document.getElementById('cd-secs');
      const msEl = document.getElementById('cd-ms');
      let totalMs = (3 * 3600 + 45 * 60 + 20) * 1000;
      setInterval(() => {
        if (totalMs > 0) totalMs -= 37;
        const h = Math.floor(totalMs / 3600000);
        const m = Math.floor((totalMs % 3600000) / 60000);
        const s = Math.floor((totalMs % 60000) / 1000);
        const ms = Math.floor((totalMs % 1000) / 10);
        if (hEl) hEl.textContent = String(h).padStart(2, '0');
        if (mEl) mEl.textContent = String(m).padStart(2, '0');
        if (sEl) sEl.textContent = String(s).padStart(2, '0');
        if (msEl) msEl.textContent = String(ms).padStart(2, '0');
      }, 37);`
  },

  'luxury-gold-card': {
    html: `
      <div class="fx-luxury-wrap" id="fx-vip-card">
        <div class="fx-vip-sheen"></div>
        <div class="fx-card-top">
          <span class="fx-crown-icon">👑</span>
          <span class="fx-vip-status">HAUTE MEMBER VIP</span>
        </div>
        <div class="fx-card-mid">
          <div class="fx-chip-gold"></div>
          <span class="fx-tier-code">BLACK EDITION • NO. 0089</span>
        </div>
        <div class="fx-card-bottom">
          <span class="fx-card-holder">PRIVILEGED GUEST</span>
          <span class="fx-card-expiry">VAL: PERPETUAL</span>
        </div>
      </div>`,
    css: `
      .fx-luxury-wrap { position: relative; background: linear-gradient(135deg, #1c1913 0%, #2a2315 50%, #16130e 100%); border: 1px solid rgba(212, 175, 55, 0.5); border-radius: 18px; padding: 22px; box-shadow: 0 15px 35px rgba(0,0,0,0.7), inset 0 0 20px rgba(212, 175, 55, 0.15); overflow: hidden; transition: transform 0.2s ease-out; }
      .fx-vip-sheen { position: absolute; top: -50%; left: -50%; width: 200%; height: 200%; background: linear-gradient(45deg, transparent 45%, rgba(212, 175, 55, 0.2) 50%, transparent 55%); transform: rotate(25deg); pointer-events: none; animation: fxSheenMove 4s infinite linear; }
      @keyframes fxSheenMove { 0% { transform: translateY(-100%) rotate(25deg); } 100% { transform: translateY(100%) rotate(25deg); } }
      .fx-card-top { display: flex; justify-content: space-between; align-items: center; margin-bottom: 20px; }
      .fx-crown-icon { font-size: 22px; filter: drop-shadow(0 0 8px rgba(212,175,55,0.6)); }
      .fx-vip-status { font-size: 10px; font-weight: 800; letter-spacing: 2px; color: #d4af37; border: 1px solid #d4af37; padding: 3px 8px; border-radius: 12px; }
      .fx-card-mid { display: flex; align-items: center; justify-content: space-between; margin-bottom: 24px; }
      .fx-chip-gold { width: 38px; height: 28px; background: linear-gradient(135deg, #e5c05b, #b38728); border-radius: 6px; box-shadow: inset 0 0 4px rgba(0,0,0,0.5); }
      .fx-tier-code { font-family: monospace; font-size: 11px; letter-spacing: 1px; color: rgba(255,255,255,0.7); }
      .fx-card-bottom { display: flex; justify-content: space-between; font-size: 11px; color: #d4af37; font-weight: 700; letter-spacing: 1.5px; }`,
    js: `
      const card = document.getElementById('fx-vip-card');
      if (card) {
        card.addEventListener('mousemove', (e) => {
          const rect = card.getBoundingClientRect();
          const x = (e.clientX - rect.left) / rect.width - 0.5;
          const y = (e.clientY - rect.top) / rect.height - 0.5;
          card.style.transform = \`perspective(600px) rotateY(\${x * 16}deg) rotateX(\${-y * 16}deg) scale(1.02)\`;
        });
        card.addEventListener('mouseleave', () => {
          card.style.transform = 'perspective(600px) rotateY(0deg) rotateX(0deg) scale(1)';
        });
      }`
  },

  'download-speed-bar': {
    html: `
      <div class="fx-dl-container">
        <div class="fx-dl-header">
          <span class="fx-dl-icon">⚡</span>
          <div class="fx-dl-title-box">
            <span class="fx-dl-filename">Design-System-Ultimate-v4.zip</span>
            <span class="fx-dl-size">Ukuran: 1.48 GB • Lisensi Komersial</span>
          </div>
        </div>
        <div class="fx-dl-track">
          <div class="fx-dl-bar" id="fx-dl-progress" style="width: 76%;"></div>
        </div>
        <div class="fx-dl-meta">
          <span>Kecepatan: <b id="fx-speed-val">52.4 MB/s</b></span>
          <span class="fx-dl-pct" id="fx-dl-pct">76%</span>
        </div>
      </div>`,
    css: `
      .fx-dl-container { background: rgba(56, 189, 248, 0.08); border: 1px solid rgba(56, 189, 248, 0.3); border-radius: 16px; padding: 18px; display: flex; flex-direction: column; gap: 12px; }
      .fx-dl-header { display: flex; align-items: center; gap: 12px; }
      .fx-dl-icon { font-size: 24px; background: rgba(56,189,248,0.2); border-radius: 10px; width: 40px; height: 40px; display: flex; align-items: center; justify-content: center; }
      .fx-dl-title-box { display: flex; flex-direction: column; }
      .fx-dl-filename { font-size: 13px; font-weight: 700; color: #ffffff; }
      .fx-dl-size { font-size: 11px; color: #94a3b8; }
      .fx-dl-track { height: 8px; background: rgba(255, 255, 255, 0.1); border-radius: 4px; overflow: hidden; position: relative; }
      .fx-dl-bar { height: 100%; background: linear-gradient(90deg, #38bdf8, #818cf8); border-radius: 4px; transition: width 0.4s ease; box-shadow: 0 0 12px #38bdf8; }
      .fx-dl-meta { display: flex; justify-content: space-between; font-size: 12px; color: #cbd5e1; }
      .fx-dl-pct { font-weight: 800; color: #38bdf8; }`,
    js: `
      const bar = document.getElementById('fx-dl-progress');
      const pct = document.getElementById('fx-dl-pct');
      const spd = document.getElementById('fx-speed-val');
      let p = 76;
      setInterval(() => {
        p = p >= 99 ? 42 : p + 1;
        if (bar) bar.style.width = p + '%';
        if (pct) pct.textContent = p + '%';
        if (spd) spd.textContent = (45 + (Math.sin(p) * 12)).toFixed(1) + ' MB/s';
      }, 350);`
  },

  'raffle-ticket-beam': {
    html: `
      <div class="fx-raffle-ticket">
        <div class="fx-laser-scanner"></div>
        <div class="fx-ticket-left">
          <span class="fx-drop-title">SNKRS VIP RAFFLE</span>
          <span class="fx-drop-shoe">Air Jordan 1 High Retro OG</span>
          <span class="fx-drop-hash">HASH: #0928-XA-9921</span>
        </div>
        <div class="fx-ticket-line"></div>
        <div class="fx-ticket-right">
          <div class="fx-barcode-lines">
            <span></span><span></span><span></span><span></span><span></span><span></span><span></span><span></span><span></span><span></span>
          </div>
          <span class="fx-ticket-status">VERIFIED</span>
        </div>
      </div>`,
    css: `
      .fx-raffle-ticket { position: relative; background: linear-gradient(135deg, #1c0f07 0%, #2b1408 100%); border: 1px dashed rgba(249, 115, 22, 0.5); border-radius: 14px; padding: 16px 20px; display: flex; align-items: center; justify-content: space-between; overflow: hidden; }
      .fx-laser-scanner { position: absolute; left: 0; right: 0; height: 2px; background: #f97316; box-shadow: 0 0 10px #f97316, 0 0 20px #f97316; animation: fxLaserMove 2.5s infinite alternate ease-in-out; pointer-events: none; }
      @keyframes fxLaserMove { 0% { top: 10%; } 100% { top: 90%; } }
      .fx-ticket-left { display: flex; flex-direction: column; gap: 4px; }
      .fx-drop-title { font-size: 10px; font-weight: 800; letter-spacing: 2px; color: #f97316; }
      .fx-drop-shoe { font-size: 14px; font-weight: 800; color: #ffffff; }
      .fx-drop-hash { font-family: monospace; font-size: 10px; color: #94a3b8; }
      .fx-ticket-line { width: 1px; height: 48px; border-left: 2px dashed rgba(255,255,255,0.2); margin: 0 14px; }
      .fx-ticket-right { display: flex; flex-direction: column; align-items: center; gap: 6px; }
      .fx-barcode-lines { display: flex; gap: 3px; height: 32px; align-items: flex-end; }
      .fx-barcode-lines span { width: 2.5px; background: #cbd5e1; height: 100%; }
      .fx-barcode-lines span:nth-child(even) { width: 4px; background: #f97316; }
      .fx-ticket-status { font-size: 9px; font-weight: 800; color: #22c55e; letter-spacing: 1px; }`,
    js: `// Raffle ticket scanner active`
  },

  'cart-drawer-stepper': {
    html: `
      <div class="fx-cart-stepper">
        <div class="fx-cart-item-row">
          <span class="fx-cart-emoji">🎒</span>
          <div class="fx-cart-info">
            <span class="fx-cart-name">Urban Waterproof Backpack</span>
            <span class="fx-cart-price">Rp 850.000</span>
          </div>
          <div class="fx-qty-ctrl">
            <button type="button" class="fx-btn-q" id="qty-minus">-</button>
            <span class="fx-qty-num" id="qty-val">1</span>
            <button type="button" class="fx-btn-q" id="qty-plus">+</button>
          </div>
        </div>
        <div class="fx-cart-summary">
          <span>Total Keranjang: <b id="cart-total" style="color: #10b981;">Rp 850.000</b></span>
          <span class="fx-free-shipping">✓ Gratis Ongkir Aktif</span>
        </div>
      </div>`,
    css: `
      .fx-cart-stepper { background: rgba(16, 185, 129, 0.08); border: 1px solid rgba(16, 185, 129, 0.3); border-radius: 16px; padding: 16px; display: flex; flex-direction: column; gap: 12px; }
      .fx-cart-item-row { display: flex; align-items: center; gap: 12px; }
      .fx-cart-emoji { font-size: 26px; }
      .fx-cart-info { display: flex; flex-direction: column; flex: 1; }
      .fx-cart-name { font-size: 13px; font-weight: 700; color: #ffffff; }
      .fx-cart-price { font-size: 12px; color: #94a3b8; }
      .fx-qty-ctrl { display: flex; align-items: center; gap: 6px; background: rgba(0,0,0,0.4); border-radius: 8px; padding: 3px 6px; }
      .fx-btn-q { width: 24px; height: 24px; background: rgba(255,255,255,0.1); border: none; color: #fff; border-radius: 4px; cursor: pointer; font-weight: 800; }
      .fx-btn-q:hover { background: #10b981; }
      .fx-qty-num { font-size: 13px; font-weight: 800; min-width: 16px; text-align: center; color: #fff; }
      .fx-cart-summary { display: flex; justify-content: space-between; align-items: center; font-size: 12px; border-top: 1px solid rgba(255,255,255,0.08); padding-top: 10px; }
      .fx-free-shipping { font-size: 11px; color: #10b981; font-weight: 700; }`,
    js: `
      let qty = 1;
      const qVal = document.getElementById('qty-val');
      const cTotal = document.getElementById('cart-total');
      const pBtn = document.getElementById('qty-plus');
      const mBtn = document.getElementById('qty-minus');
      function updateCart() {
        if (qVal) qVal.textContent = qty;
        if (cTotal) cTotal.textContent = 'Rp ' + (qty * 850000).toLocaleString('id-ID');
      }
      if (pBtn) pBtn.onclick = () => { qty++; updateCart(); };
      if (mBtn) mBtn.onclick = () => { if (qty > 1) { qty--; updateCart(); } };`
  },

  'vendor-order-feed': {
    html: `
      <div class="fx-vendor-feed">
        <div class="fx-feed-header">
          <span class="fx-live-ping"></span>
          <span class="fx-feed-title">LIVE TRANSAKSI TOKO</span>
        </div>
        <div class="fx-order-stream" id="fx-order-box">
          <div class="fx-order-row">
            <span class="fx-order-time">Baru saja</span>
            <span class="fx-order-buyer">Budi S. • Jakarta</span>
            <span class="fx-order-sum">+Rp 420.000</span>
          </div>
        </div>
      </div>`,
    css: `
      .fx-vendor-feed { background: rgba(99, 102, 241, 0.08); border: 1px solid rgba(99, 102, 241, 0.3); border-radius: 16px; padding: 16px; display: flex; flex-direction: column; gap: 10px; }
      .fx-feed-header { display: flex; align-items: center; gap: 8px; font-size: 11px; font-weight: 800; color: #818cf8; letter-spacing: 1px; }
      .fx-live-ping { width: 8px; height: 8px; border-radius: 50%; background: #6366f1; box-shadow: 0 0 10px #6366f1; animation: fxPulse 1.5s infinite; }
      .fx-order-stream { display: flex; flex-direction: column; gap: 8px; }
      .fx-order-row { display: flex; justify-content: space-between; align-items: center; background: rgba(0,0,0,0.4); border-radius: 8px; padding: 8px 12px; font-size: 12px; animation: fxSlideDown 0.3s ease; }
      @keyframes fxSlideDown { from { opacity: 0; transform: translateY(-8px); } to { opacity: 1; transform: translateY(0); } }
      .fx-order-time { font-size: 10.5px; color: #94a3b8; }
      .fx-order-buyer { font-weight: 600; color: #fff; }
      .fx-order-sum { font-weight: 800; color: #22c55e; }`,
    js: `
      const box = document.getElementById('fx-order-box');
      const buyers = ['Siti A. • Surabaya', 'Reza P. • Bandung', 'Dian K. • Medan', 'Aris M. • Bali', 'Nadia W. • Jogja'];
      const sums = ['+Rp 280.000', '+Rp 750.000', '+Rp 1.150.000', '+Rp 320.000', '+Rp 890.000'];
      setInterval(() => {
        if (!box) return;
        const b = buyers[Math.floor(Math.random() * buyers.length)];
        const s = sums[Math.floor(Math.random() * sums.length)];
        box.innerHTML = \`<div class="fx-order-row"><span class="fx-order-time">1 detik lalu</span><span class="fx-order-buyer">\${b}</span><span class="fx-order-sum">\${s}</span></div>\`;
      }, 3000);`
  },

  'coupon-unlock-reveal': {
    html: `
      <div class="fx-coupon-card" id="fx-coupon-trigger">
        <div class="fx-coupon-badge">VOUCHER EKSKLUSIF</div>
        <div class="fx-code-box" id="fx-code-display">
          <span>KLIK UNTUK BUKA KODE VOUCHER</span>
        </div>
        <div class="fx-coupon-sub">Diskon Rp 250.000 • Minimal Belanja Rp 500.000</div>
      </div>`,
    css: `
      .fx-coupon-card { background: rgba(236, 72, 153, 0.08); border: 2px dashed rgba(236, 72, 153, 0.4); border-radius: 16px; padding: 18px; text-align: center; cursor: pointer; transition: all 0.25s; }
      .fx-coupon-card:hover { border-color: #ec4899; background: rgba(236, 72, 153, 0.14); }
      .fx-coupon-badge { font-size: 11px; font-weight: 800; color: #ec4899; letter-spacing: 1.5px; margin-bottom: 8px; }
      .fx-code-box { background: rgba(0,0,0,0.5); border: 1px solid rgba(256,256,256,0.1); border-radius: 8px; padding: 12px; font-family: monospace; font-size: 13px; font-weight: 800; color: #fff; letter-spacing: 2px; }
      .fx-code-box.revealed { color: #f472b6; border-color: #ec4899; box-shadow: 0 0 15px rgba(236,72,153,0.3); }
      .fx-coupon-sub { font-size: 11px; color: #94a3b8; margin-top: 8px; }`,
    js: `
      const cTrig = document.getElementById('fx-coupon-trigger');
      const cDisp = document.getElementById('fx-code-display');
      if (cTrig && cDisp) {
        cTrig.onclick = () => {
          cDisp.textContent = 'PROMO-VIP-250K (TERSALIN!)';
          cDisp.classList.add('revealed');
        };
      }`
  },

  'grocery-delivery-gps': {
    html: `
      <div class="fx-grocery-gps">
        <div class="fx-gps-track">
          <div class="fx-gps-point start"><span>Gudang Segar</span></div>
          <div class="fx-gps-path"><div class="fx-courier-icon" id="fx-scooter">🛵</div></div>
          <div class="fx-gps-point end"><span>Rumah Anda</span></div>
        </div>
        <div class="fx-eta-row">
          <span>Estimasi Tiba: <b style="color: #22c55e;">18 Menit</b></span>
          <span class="fx-temp-badge">❄️ Suhu 4°C Terjaga</span>
        </div>
      </div>`,
    css: `
      .fx-grocery-gps { background: rgba(34, 197, 94, 0.08); border: 1px solid rgba(34, 197, 94, 0.3); border-radius: 16px; padding: 18px; display: flex; flex-direction: column; gap: 14px; }
      .fx-gps-track { display: flex; align-items: center; justify-content: space-between; gap: 12px; }
      .fx-gps-point { font-size: 11px; font-weight: 700; color: #cbd5e1; }
      .fx-gps-path { flex: 1; height: 4px; background: rgba(255,255,255,0.15); border-radius: 2px; position: relative; }
      .fx-courier-icon { position: absolute; top: -14px; left: 10%; font-size: 18px; transition: left 0.8s ease; filter: drop-shadow(0 0 8px #22c55e); }
      .fx-eta-row { display: flex; justify-content: space-between; font-size: 12px; color: #cbd5e1; }
      .fx-temp-badge { font-size: 11px; color: #38bdf8; font-weight: 700; }`,
    js: `
      const sc = document.getElementById('fx-scooter');
      let pos = 10;
      setInterval(() => {
        pos = pos >= 85 ? 10 : pos + 15;
        if (sc) sc.style.left = pos + '%';
      }, 1500);`
  },

  'preorder-queue-counter': {
    html: `
      <div class="fx-queue-dial">
        <div class="fx-dial-circle">
          <span class="fx-queue-rank">#042</span>
          <span class="fx-queue-label">DARI 5.000 VIP</span>
        </div>
        <div class="fx-queue-details">
          <span class="fx-alloc-title">Alokasi Unit Diamankan</span>
          <span class="fx-alloc-sub">Waktu tunggu tersisa: ~4 Menit</span>
        </div>
      </div>`,
    css: `
      .fx-queue-dial { background: rgba(6, 182, 212, 0.08); border: 1px solid rgba(6, 182, 212, 0.3); border-radius: 16px; padding: 16px; display: flex; align-items: center; gap: 18px; }
      .fx-dial-circle { width: 78px; height: 78px; border-radius: 50%; border: 3px solid #06b6d4; box-shadow: 0 0 15px rgba(6, 182, 212, 0.4); display: flex; flex-direction: column; align-items: center; justify-content: center; }
      .fx-queue-rank { font-size: 20px; font-weight: 800; color: #ffffff; font-family: monospace; }
      .fx-queue-label { font-size: 8px; font-weight: 800; color: #06b6d4; letter-spacing: 0.5px; }
      .fx-queue-details { display: flex; flex-direction: column; gap: 4px; }
      .fx-alloc-title { font-size: 13.5px; font-weight: 800; color: #fff; }
      .fx-alloc-sub { font-size: 12px; color: #94a3b8; }`,
    js: `// Pre-order VIP dial verified`
  },

  'b2b-tier-calculator': {
    html: `
      <div class="fx-b2b-calc">
        <div class="fx-b2b-row">
          <span>Kuantitas Grosir: <b id="fx-qty-display" style="color: #f59e0b;">500 Pcs</b></span>
          <span class="fx-tier-pill" id="fx-tier-pill">Tier 2 (Hemat 35%)</span>
        </div>
        <input type="range" min="100" max="3000" step="100" value="500" class="fx-range-slider" id="fx-vol-slider">
        <div class="fx-b2b-result">
          <span>Harga Satuan: <b id="fx-unit-price">Rp 55.000</b>/pc</span>
          <span>Total: <b id="fx-b2b-total" style="color: #f59e0b;">Rp 27.500.000</b></span>
        </div>
      </div>`,
    css: `
      .fx-b2b-calc { background: rgba(245, 158, 11, 0.08); border: 1px solid rgba(245, 158, 11, 0.3); border-radius: 16px; padding: 18px; display: flex; flex-direction: column; gap: 12px; }
      .fx-b2b-row { display: flex; justify-content: space-between; font-size: 12px; color: #cbd5e1; }
      .fx-tier-pill { font-size: 10px; font-weight: 800; color: #f59e0b; background: rgba(245,158,11,0.2); padding: 2px 8px; border-radius: 10px; }
      .fx-range-slider { width: 100%; accent-color: #f59e0b; cursor: pointer; }
      .fx-b2b-result { display: flex; justify-content: space-between; font-size: 12.5px; border-top: 1px solid rgba(255,255,255,0.08); padding-top: 8px; }`,
    js: `
      const sl = document.getElementById('fx-vol-slider');
      const qd = document.getElementById('fx-qty-display');
      const up = document.getElementById('fx-unit-price');
      const tot = document.getElementById('fx-b2b-total');
      if (sl) {
        sl.oninput = () => {
          const v = parseInt(sl.value);
          const price = v >= 2000 ? 42000 : (v >= 1000 ? 48000 : 55000);
          if (qd) qd.textContent = v.toLocaleString('id-ID') + ' Pcs';
          if (up) up.textContent = 'Rp ' + price.toLocaleString('id-ID');
          if (tot) tot.textContent = 'Rp ' + (v * price).toLocaleString('id-ID');
        };
      }`
  },

  // ==================== DOMAIN 2: PORTOFOLIO & CREATIVE (011 - 020) ====================
  'camera-lens-iris': {
    html: `
      <div class="fx-camera-hud">
        <div class="fx-hud-crosshairs">
          <div class="fx-iris-circle" id="fx-iris"></div>
          <span class="fx-bracket tl">[</span><span class="fx-bracket tr">]</span>
          <span class="fx-bracket bl">[</span><span class="fx-bracket br">]</span>
        </div>
        <div class="fx-camera-specs">
          <span>f/1.4</span>
          <span>1/8000s</span>
          <span>ISO 100</span>
          <span style="color: #ef4444; font-weight: 800;">● RAW 14-BIT</span>
        </div>
      </div>`,
    css: `
      .fx-camera-hud { background: rgba(0, 0, 0, 0.6); border: 1px solid rgba(255, 255, 255, 0.2); border-radius: 16px; padding: 18px; display: flex; flex-direction: column; align-items: center; gap: 14px; position: relative; }
      .fx-hud-crosshairs { position: relative; width: 120px; height: 80px; display: flex; align-items: center; justify-content: center; }
      .fx-iris-circle { width: 44px; height: 44px; border-radius: 50%; border: 2px dashed #ffffff; animation: fxIrisSpin 8s infinite linear; }
      @keyframes fxIrisSpin { 100% { transform: rotate(360deg); } }
      .fx-bracket { position: absolute; font-size: 16px; font-weight: 800; color: #ffffff; }
      .fx-bracket.tl { top: 0; left: 0; }
      .fx-bracket.tr { top: 0; right: 0; }
      .fx-bracket.bl { bottom: 0; left: 0; }
      .fx-bracket.br { bottom: 0; right: 0; }
      .fx-camera-specs { display: flex; justify-content: space-between; width: 100%; font-family: monospace; font-size: 11.5px; color: #cbd5e1; }`,
    js: `// Camera shutter HUD active`
  },

  'poly-wireframe-3d': {
    html: `
      <div class="fx-poly-wrap">
        <div class="fx-poly-canvas-box">
          <canvas id="fx-wire-canvas" width="160" height="90"></canvas>
        </div>
        <div class="fx-poly-meta">
          <span>Shader: Wireframe Neon</span>
          <span style="color: #a855f7; font-weight: 800;">48.2K Vertices</span>
        </div>
      </div>`,
    css: `
      .fx-poly-wrap { background: rgba(168, 85, 247, 0.08); border: 1px solid rgba(168, 85, 247, 0.3); border-radius: 16px; padding: 14px; display: flex; flex-direction: column; align-items: center; gap: 8px; }
      .fx-poly-canvas-box { width: 100%; height: 90px; display: flex; justify-content: center; }
      .fx-poly-meta { display: flex; justify-content: space-between; width: 100%; font-size: 11px; color: #cbd5e1; font-family: monospace; }`,
    js: `
      const cv = document.getElementById('fx-wire-canvas');
      if (cv) {
        const ctx = cv.getContext('2d');
        let ang = 0;
        function draw() {
          ctx.clearRect(0,0,cv.width,cv.height);
          ctx.strokeStyle = '#a855f7';
          ctx.lineWidth = 1.5;
          const cx = cv.width/2, cy = cv.height/2, r = 32;
          ctx.beginPath();
          for(let i=0; i<6; i++) {
            const a = ang + (i * Math.PI / 3);
            const x = cx + Math.cos(a) * r;
            const y = cy + Math.sin(a) * (r * 0.55);
            if (i === 0) ctx.moveTo(x,y); else ctx.lineTo(x,y);
          }
          ctx.closePath();
          ctx.stroke();
          ang += 0.03;
          requestAnimationFrame(draw);
        }
        draw();
      }`
  },

  'architect-cad-crosshair': {
    html: `
      <div class="fx-cad-container" id="fx-cad-box">
        <div class="fx-cad-grid"></div>
        <div class="fx-cad-cursor" id="fx-cad-cross"></div>
        <div class="fx-cad-status">
          <span>GRID: 1:100 SCALE</span>
          <span id="fx-cad-coords">X: 142.4mm  Y: 88.6mm</span>
        </div>
      </div>`,
    css: `
      .fx-cad-container { position: relative; height: 110px; background: rgba(56, 189, 248, 0.08); border: 1px solid rgba(56, 189, 248, 0.4); border-radius: 14px; overflow: hidden; padding: 10px; }
      .fx-cad-grid { position: absolute; inset: 0; background-image: radial-gradient(rgba(56, 189, 248, 0.3) 1px, transparent 1px); background-size: 16px 16px; }
      .fx-cad-cursor { position: absolute; width: 14px; height: 14px; border: 1px solid #38bdf8; border-radius: 50%; transform: translate(-50%, -50%); top: 50%; left: 50%; pointer-events: none; }
      .fx-cad-cursor::before { content: ''; position: absolute; top: 50%; left: -8px; width: 30px; height: 1px; background: #38bdf8; }
      .fx-cad-cursor::after { content: ''; position: absolute; left: 50%; top: -8px; height: 30px; width: 1px; background: #38bdf8; }
      .fx-cad-status { position: absolute; bottom: 8px; left: 10px; right: 10px; display: flex; justify-content: space-between; font-family: monospace; font-size: 10.5px; color: #38bdf8; }`,
    js: `
      const cBox = document.getElementById('fx-cad-box');
      const cross = document.getElementById('fx-cad-cross');
      const coo = document.getElementById('fx-cad-coords');
      if (cBox && cross) {
        cBox.addEventListener('mousemove', (e) => {
          const r = cBox.getBoundingClientRect();
          const x = e.clientX - r.left;
          const y = e.clientY - r.top;
          cross.style.left = x + 'px';
          cross.style.top = y + 'px';
          if (coo) coo.textContent = \`X: \${(x * 1.5).toFixed(1)}mm  Y: \${(y * 1.5).toFixed(1)}mm\`;
        });
      }`
  },

  'kinetic-type-stage': {
    html: `
      <div class="fx-kinetic-stage">
        <span class="fx-k-word w1">DESIGN</span>
        <span class="fx-k-word w2">VISION</span>
        <span class="fx-k-word w3">DIRECT</span>
      </div>`,
    css: `
      .fx-kinetic-stage { background: rgba(255, 0, 85, 0.08); border: 1px solid rgba(255, 0, 85, 0.3); border-radius: 14px; padding: 18px; display: flex; justify-content: space-between; font-weight: 800; font-size: 24px; letter-spacing: -1px; }
      .fx-k-word { transition: all 0.3s cubic-bezier(0.16, 1, 0.3, 1); cursor: default; }
      .fx-k-word.w1 { color: #ff0055; animation: fxKinetic 2s infinite alternate; }
      .fx-k-word.w2 { color: #ffffff; animation: fxKinetic 2s infinite alternate 0.5s; }
      .fx-k-word.w3 { color: #f43f5e; animation: fxKinetic 2s infinite alternate 1s; }
      @keyframes fxKinetic { 0% { letter-spacing: -1px; font-weight: 400; } 100% { letter-spacing: 4px; font-weight: 900; } }`,
    js: `// Kinetic stage active`
  },

  'mobile-app-artboard': {
    html: `
      <div class="fx-phone-frame">
        <div class="fx-phone-top"><div class="fx-notch"></div></div>
        <div class="fx-screen-tabs">
          <button type="button" class="fx-scr-tab active" data-scr="Home">Home</button>
          <button type="button" class="fx-scr-tab" data-scr="Stats">Stats</button>
          <button type="button" class="fx-scr-tab" data-scr="Profile">Profile</button>
        </div>
        <div class="fx-screen-content" id="fx-screen-text">E-Commerce Mobile UI v2.4</div>
      </div>`,
    css: `
      .fx-phone-frame { background: rgba(99, 102, 241, 0.08); border: 1px solid rgba(99, 102, 241, 0.3); border-radius: 16px; padding: 14px; display: flex; flex-direction: column; align-items: center; gap: 8px; }
      .fx-notch { width: 42px; height: 4px; background: rgba(255,255,255,0.2); border-radius: 4px; margin-bottom: 6px; }
      .fx-screen-tabs { display: flex; gap: 6px; }
      .fx-scr-tab { background: rgba(0,0,0,0.4); border: 1px solid rgba(255,255,255,0.1); color: #94a3b8; border-radius: 8px; padding: 4px 10px; font-size: 11px; cursor: pointer; }
      .fx-scr-tab.active { background: #6366f1; color: #fff; }
      .fx-screen-content { font-size: 12px; color: #cbd5e1; font-weight: 700; margin-top: 4px; }`,
    js: `
      const scrTabs = document.querySelectorAll('.fx-scr-tab');
      const scrTxt = document.getElementById('fx-screen-text');
      scrTabs.forEach(tab => {
        tab.onclick = () => {
          scrTabs.forEach(t => t.classList.remove('active'));
          tab.classList.add('active');
          if (scrTxt) scrTxt.textContent = \`Layar: \${tab.dataset.scr} (Aktif)\`;
        };
      });`
  },

  'smpte-film-timecode': {
    html: `
      <div class="fx-film-reel">
        <div class="fx-film-header">
          <span class="fx-rec-blink">● REC</span>
          <span class="fx-fps">4K ProRes • 60 FPS</span>
        </div>
        <div class="fx-smpte-code" id="fx-timecode">01:24:19:08</div>
        <div class="fx-film-sprockets">
          <span></span><span></span><span></span><span></span><span></span><span></span><span></span><span></span>
        </div>
      </div>`,
    css: `
      .fx-film-reel { background: rgba(225, 29, 72, 0.08); border: 1px solid rgba(225, 29, 72, 0.3); border-radius: 14px; padding: 14px; display: flex; flex-direction: column; gap: 8px; }
      .fx-film-header { display: flex; justify-content: space-between; font-size: 11px; }
      .fx-rec-blink { color: #ef4444; font-weight: 800; animation: fxRec 1s infinite; }
      @keyframes fxRec { 0%, 100% { opacity: 1; } 50% { opacity: 0.2; } }
      .fx-fps { color: #94a3b8; font-family: monospace; }
      .fx-smpte-code { font-family: monospace; font-size: 26px; font-weight: 800; color: #ffffff; text-align: center; letter-spacing: 2px; }
      .fx-film-sprockets { display: flex; justify-content: space-between; }
      .fx-film-sprockets span { width: 8px; height: 6px; background: rgba(255,255,255,0.15); border-radius: 2px; }`,
    js: `
      const tc = document.getElementById('fx-timecode');
      let fr = 8;
      setInterval(() => {
        fr = fr >= 59 ? 0 : fr + 1;
        if (tc) tc.textContent = \`01:24:19:\${String(fr).padStart(2,'0')}\`;
      }, 33);`
  },

  'interactive-linux-terminal': {
    html: `
      <div class="fx-dev-term">
        <div class="fx-term-top">
          <span class="fx-tdot red"></span><span class="fx-tdot yel"></span><span class="fx-tdot grn"></span>
          <span class="fx-term-title">user@cloud: ~/portfolio</span>
        </div>
        <div class="fx-term-body">
          <div class="fx-term-line"><span class="fx-prompt">$</span> git status</div>
          <div class="fx-term-out">On branch main • 0 uncommitted changes</div>
          <div class="fx-term-line"><span class="fx-prompt">$</span> node deploy.js<span class="fx-term-cursor">█</span></div>
        </div>
      </div>`,
    css: `
      .fx-dev-term { background: rgba(0, 0, 0, 0.7); border: 1px solid rgba(0, 255, 136, 0.3); border-radius: 12px; overflow: hidden; font-family: monospace; font-size: 11px; }
      .fx-term-top { background: rgba(255, 255, 255, 0.05); padding: 6px 10px; display: flex; align-items: center; gap: 6px; }
      .fx-tdot { width: 8px; height: 8px; border-radius: 50%; }
      .fx-tdot.red { background: #ef4444; }
      .fx-tdot.yel { background: #f59e0b; }
      .fx-tdot.grn { background: #10b981; }
      .fx-term-title { margin-left: 6px; font-size: 10px; color: #94a3b8; }
      .fx-term-body { padding: 12px; display: flex; flex-direction: column; gap: 4px; }
      .fx-prompt { color: #00ff88; font-weight: 800; }
      .fx-term-out { color: #38bdf8; }
      .fx-term-cursor { color: #00ff88; animation: fxRec 0.8s infinite; }`,
    js: `// Dev terminal initialized`
  },

  'particle-swarm-constellation': {
    html: `
      <div class="fx-particles-wrap">
        <canvas id="fx-part-cv" width="220" height="90"></canvas>
        <div class="fx-part-meta"><span>Matematis Partikel Fluida</span><span style="color: #2dd4bf;">60 FPS</span></div>
      </div>`,
    css: `
      .fx-particles-wrap { background: rgba(45, 212, 191, 0.08); border: 1px solid rgba(45, 212, 191, 0.3); border-radius: 14px; padding: 10px; display: flex; flex-direction: column; align-items: center; gap: 6px; }
      .fx-part-meta { display: flex; justify-content: space-between; width: 100%; font-size: 11px; color: #cbd5e1; }`,
    js: `
      const pCv = document.getElementById('fx-part-cv');
      if (pCv) {
        const pCtx = pCv.getContext('2d');
        const pts = Array.from({length: 22}, () => ({
          x: Math.random()*pCv.width, y: Math.random()*pCv.height,
          vx: (Math.random()-0.5)*1.2, vy: (Math.random()-0.5)*1.2
        }));
        function loop() {
          pCtx.clearRect(0,0,pCv.width,pCv.height);
          pCtx.fillStyle = '#2dd4bf';
          pts.forEach(p => {
            p.x += p.vx; p.y += p.vy;
            if (p.x<0 || p.x>pCv.width) p.vx*=-1;
            if (p.y<0 || p.y>pCv.height) p.vy*=-1;
            pCtx.beginPath(); pCtx.arc(p.x,p.y,2,0,Math.PI*2); pCtx.fill();
          });
          requestAnimationFrame(loop);
        }
        loop();
      }`
  },

  'editorial-curtain-split': {
    html: `
      <div class="fx-editorial-box">
        <div class="fx-mag-header">
          <span>PARIS RUNWAY VOGUE</span>
          <span style="color: #e0a899;">EDISI KHUSUS</span>
        </div>
        <div class="fx-mag-headline">L'ÉLÉGANCE INTEMPORELLE</div>
      </div>`,
    css: `
      .fx-editorial-box { background: rgba(224, 168, 153, 0.08); border: 1px solid rgba(224, 168, 153, 0.3); border-radius: 14px; padding: 18px; display: flex; flex-direction: column; gap: 8px; }
      .fx-mag-header { display: flex; justify-content: space-between; font-size: 10px; font-weight: 800; letter-spacing: 2px; }
      .fx-mag-headline { font-size: 18px; font-weight: 800; color: #e0a899; font-style: italic; letter-spacing: 0.5px; }`,
    js: `// Editorial cover active`
  },

  'studio-equalizer-meters': {
    html: `
      <div class="fx-eq-board">
        <div class="fx-eq-bars" id="fx-eq-container">
          <span></span><span></span><span></span><span></span><span></span><span></span><span></span><span></span><span></span><span></span>
        </div>
        <div class="fx-eq-meta">
          <span>DOLBY MASTERING</span>
          <span style="color: #f59e0b; font-weight: 800;">-0.2 dB PEAK</span>
        </div>
      </div>`,
    css: `
      .fx-eq-board { background: rgba(245, 158, 11, 0.08); border: 1px solid rgba(245, 158, 11, 0.3); border-radius: 14px; padding: 14px; display: flex; flex-direction: column; gap: 8px; }
      .fx-eq-bars { display: flex; justify-content: space-between; align-items: flex-end; height: 42px; }
      .fx-eq-bars span { width: 8px; background: linear-gradient(180deg, #ef4444, #f59e0b, #10b981); border-radius: 2px; height: 50%; transition: height 0.1s ease; }
      .fx-eq-meta { display: flex; justify-content: space-between; font-size: 11px; font-family: monospace; color: #cbd5e1; }`,
    js: `
      const eqSpans = document.querySelectorAll('#fx-eq-container span');
      setInterval(() => {
        eqSpans.forEach(s => {
          s.style.height = (20 + Math.random() * 75) + '%';
        });
      }, 120);`
  },

  // ==================== DOMAIN 3: SAAS & APPS (021 - 030) ====================
  'kpi-sparkline-stream': {
    html: `
      <div class="fx-kpi-panel">
        <div class="fx-kpi-top">
          <span class="fx-kpi-title">SERVER THROUGHPUT</span>
          <span class="fx-kpi-val" id="fx-req-num">4.82M req/m</span>
        </div>
        <div class="fx-kpi-bars" id="fx-kpi-graph">
          <span></span><span></span><span></span><span></span><span></span><span></span><span></span><span></span><span></span><span></span><span></span><span></span>
        </div>
      </div>`,
    css: `
      .fx-kpi-panel { background: rgba(99, 102, 241, 0.08); border: 1px solid rgba(99, 102, 241, 0.3); border-radius: 14px; padding: 14px; display: flex; flex-direction: column; gap: 10px; }
      .fx-kpi-top { display: flex; justify-content: space-between; align-items: center; }
      .fx-kpi-title { font-size: 11px; font-weight: 800; color: #818cf8; letter-spacing: 1px; }
      .fx-kpi-val { font-size: 16px; font-weight: 800; color: #fff; font-family: monospace; }
      .fx-kpi-bars { display: flex; gap: 4px; align-items: flex-end; height: 36px; }
      .fx-kpi-bars span { flex: 1; background: #6366f1; border-radius: 2px; height: 40%; transition: height 0.3s; }`,
    js: `
      const kb = document.querySelectorAll('#fx-kpi-graph span');
      setInterval(() => {
        kb.forEach(b => { b.style.height = (30 + Math.random() * 65) + '%'; });
      }, 400);`
  },

  'mini-kanban-board': {
    html: `
      <div class="fx-kanban-prev">
        <div class="fx-kb-col">
          <span class="fx-kb-header">TO-DO</span>
          <div class="fx-kb-card">OAuth 2.0 Hook</div>
        </div>
        <div class="fx-kb-col">
          <span class="fx-kb-header in-prog">IN PROGRESS</span>
          <div class="fx-kb-card active">Session Auth</div>
        </div>
        <div class="fx-kb-col">
          <span class="fx-kb-header done">DONE</span>
          <div class="fx-kb-card done">UI Layout ✓</div>
        </div>
      </div>`,
    css: `
      .fx-kanban-prev { display: grid; grid-template-columns: repeat(3, 1fr); gap: 8px; background: rgba(14, 165, 233, 0.08); border: 1px solid rgba(14, 165, 233, 0.3); border-radius: 14px; padding: 12px; }
      .fx-kb-col { display: flex; flex-direction: column; gap: 6px; }
      .fx-kb-header { font-size: 9.5px; font-weight: 800; color: #94a3b8; }
      .fx-kb-header.in-prog { color: #38bdf8; }
      .fx-kb-header.done { color: #10b981; }
      .fx-kb-card { background: rgba(0,0,0,0.5); border: 1px solid rgba(255,255,255,0.1); border-radius: 6px; padding: 6px 8px; font-size: 11px; color: #cbd5e1; font-weight: 600; }
      .fx-kb-card.active { border-color: #0ea5e9; }
      .fx-kb-card.done { border-color: #10b981; color: #10b981; }`,
    js: `// Mini Kanban active`
  },

  'ai-token-streamer': {
    html: `
      <div class="fx-ai-streamer">
        <div class="fx-ai-top">
          <span class="fx-ai-badge">LLM: CLAUDE 3.5 SONNET</span>
          <span class="fx-tps" id="fx-tps-val">88 tokens/s</span>
        </div>
        <div class="fx-ai-output" id="fx-ai-text">
          Sistem autentikasi terhubung dengan model AI cerdas...
        </div>
      </div>`,
    css: `
      .fx-ai-streamer { background: rgba(139, 92, 246, 0.08); border: 1px solid rgba(139, 92, 246, 0.3); border-radius: 14px; padding: 14px; display: flex; flex-direction: column; gap: 8px; }
      .fx-ai-top { display: flex; justify-content: space-between; font-size: 10.5px; font-weight: 800; color: #a78bfa; }
      .fx-ai-output { font-family: monospace; font-size: 11.5px; color: #cbd5e1; line-height: 1.5; min-height: 38px; }`,
    js: `
      const aiTxt = document.getElementById('fx-ai-text');
      const phrases = [
        'Memverifikasi integritas enkripsi SSL 256-Bit...',
        'Model AI menganalisis token sesi pengguna...',
        'Jalur otentikasi biometrik berhasil diverifikasi.'
      ];
      let phIdx = 0;
      setInterval(() => {
        phIdx = (phIdx + 1) % phrases.length;
        if (aiTxt) aiTxt.textContent = phrases[phIdx];
      }, 2500);`
  },

  'sales-funnel-pipeline': {
    html: `
      <div class="fx-funnel-box">
        <div class="fx-f-tier t1"><span>Leads: 12.4K</span><span>100%</span></div>
        <div class="fx-f-tier t2"><span>Qualified: 4.8K</span><span>38%</span></div>
        <div class="fx-f-tier t3"><span>Deal Won: 1.2K</span><span>10%</span></div>
      </div>`,
    css: `
      .fx-funnel-box { display: flex; flex-direction: column; gap: 6px; background: rgba(16, 185, 129, 0.08); border: 1px solid rgba(16, 185, 129, 0.3); border-radius: 14px; padding: 14px; }
      .fx-f-tier { display: flex; justify-content: space-between; padding: 6px 10px; border-radius: 6px; font-size: 11.5px; font-weight: 700; color: #fff; }
      .fx-f-tier.t1 { background: rgba(16, 185, 129, 0.4); width: 100%; }
      .fx-f-tier.t2 { background: rgba(16, 185, 129, 0.6); width: 75%; margin: 0 auto; }
      .fx-f-tier.t3 { background: #10b981; width: 50%; margin: 0 auto; }`,
    js: `// Funnel active`
  },

  'global-server-ping': {
    html: `
      <div class="fx-server-grid">
        <div class="fx-srv-node"><span class="fx-dot grn"></span><span>SG-1: 14ms</span></div>
        <div class="fx-srv-node"><span class="fx-dot grn"></span><span>US-East: 38ms</span></div>
        <div class="fx-srv-node"><span class="fx-dot grn"></span><span>EU-West: 42ms</span></div>
        <div class="fx-srv-node"><span class="fx-dot grn"></span><span>JP-Tokyo: 22ms</span></div>
      </div>`,
    css: `
      .fx-server-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 8px; background: rgba(20, 184, 166, 0.08); border: 1px solid rgba(20, 184, 166, 0.3); border-radius: 14px; padding: 12px; }
      .fx-srv-node { display: flex; align-items: center; gap: 6px; background: rgba(0,0,0,0.4); padding: 6px 8px; border-radius: 6px; font-size: 11px; font-family: monospace; color: #cbd5e1; }
      .fx-dot { width: 6px; height: 6px; border-radius: 50%; background: #14b8a6; box-shadow: 0 0 8px #14b8a6; }`,
    js: `// Server ping active`
  },

  'git-commit-tree': {
    html: `
      <div class="fx-git-tree">
        <div class="fx-commit-row">
          <span class="fx-git-node"></span>
          <span class="fx-git-sha">7f8c2e</span>
          <span class="fx-git-msg">feat(auth): add 2fa login hook</span>
        </div>
        <div class="fx-commit-row">
          <span class="fx-git-node active"></span>
          <span class="fx-git-sha">9a31b4</span>
          <span class="fx-git-msg">fix(ui): responsive split layout</span>
        </div>
      </div>`,
    css: `
      .fx-git-tree { background: rgba(249, 115, 22, 0.08); border: 1px solid rgba(249, 115, 22, 0.3); border-radius: 14px; padding: 12px; display: flex; flex-direction: column; gap: 8px; }
      .fx-commit-row { display: flex; align-items: center; gap: 8px; font-family: monospace; font-size: 11px; }
      .fx-git-node { width: 8px; height: 8px; border-radius: 50%; background: #64748b; }
      .fx-git-node.active { background: #f97316; box-shadow: 0 0 8px #f97316; }
      .fx-git-sha { color: #f97316; font-weight: 700; }
      .fx-git-msg { color: #cbd5e1; }`,
    js: `// Git tree active`
  },

  'email-node-workflow': {
    html: `
      <div class="fx-node-flow">
        <div class="fx-wf-node"><span>Trigger: User Login</span></div>
        <span class="fx-wf-arrow">↓</span>
        <div class="fx-wf-node active"><span>Action: Kirim OTP Keamanan</span></div>
      </div>`,
    css: `
      .fx-node-flow { display: flex; flex-direction: column; align-items: center; gap: 4px; background: rgba(6, 182, 212, 0.08); border: 1px solid rgba(6, 182, 212, 0.3); border-radius: 14px; padding: 12px; }
      .fx-wf-node { background: rgba(0,0,0,0.5); border: 1px solid rgba(255,255,255,0.1); border-radius: 8px; padding: 6px 12px; font-size: 11px; color: #cbd5e1; font-weight: 600; }
      .fx-wf-node.active { border-color: #06b6d4; color: #06b6d4; }
      .fx-wf-arrow { font-size: 12px; color: #06b6d4; font-weight: 800; }`,
    js: `// Workflow active`
  },

  'sla-urgent-countdown': {
    html: `
      <div class="fx-sla-box">
        <div class="fx-sla-header">
          <span class="fx-sla-badge">URGENT TICKET #P1-904</span>
          <span class="fx-sla-timer" id="fx-sla-time">00:14:59</span>
        </div>
        <div class="fx-sla-bar"><div class="fx-sla-fill" style="width: 82%;"></div></div>
      </div>`,
    css: `
      .fx-sla-box { background: rgba(59, 130, 246, 0.08); border: 1px solid rgba(59, 130, 246, 0.3); border-radius: 14px; padding: 14px; display: flex; flex-direction: column; gap: 8px; }
      .fx-sla-header { display: flex; justify-content: space-between; align-items: center; }
      .fx-sla-badge { font-size: 10px; font-weight: 800; color: #3b82f6; letter-spacing: 1px; }
      .fx-sla-timer { font-family: monospace; font-size: 18px; font-weight: 800; color: #fff; }
      .fx-sla-bar { height: 5px; background: rgba(255,255,255,0.1); border-radius: 3px; overflow: hidden; }
      .fx-sla-fill { height: 100%; background: #3b82f6; }`,
    js: `
      const st = document.getElementById('fx-sla-time');
      let sSec = 14 * 60 + 59;
      setInterval(() => {
        if (sSec > 0) sSec--;
        const m = Math.floor(sSec / 60);
        const s = sSec % 60;
        if (st) st.textContent = \`00:\${String(m).padStart(2,'0')}:\${String(s).padStart(2,'0')}\`;
      }, 1000);`
  },

  'app-sync-pulser': {
    html: `
      <div class="fx-app-sync">
        <div class="fx-sync-icons">
          <span class="fx-sync-icon">💬 Slack</span>
          <span class="fx-pulse-arrow">⚡</span>
          <span class="fx-sync-icon">💳 Stripe</span>
          <span class="fx-pulse-arrow">⚡</span>
          <span class="fx-sync-icon">📝 Notion</span>
        </div>
        <span class="fx-sync-status">14,290 Sinkronisasi Berhasil Bulan Ini</span>
      </div>`,
    css: `
      .fx-app-sync { background: rgba(225, 29, 72, 0.08); border: 1px solid rgba(225, 29, 72, 0.3); border-radius: 14px; padding: 14px; display: flex; flex-direction: column; align-items: center; gap: 8px; }
      .fx-sync-icons { display: flex; align-items: center; gap: 8px; }
      .fx-sync-icon { background: rgba(0,0,0,0.5); border: 1px solid rgba(255,255,255,0.1); border-radius: 6px; padding: 4px 8px; font-size: 11px; font-weight: 700; color: #fff; }
      .fx-pulse-arrow { color: #e11d48; font-size: 14px; animation: fxPulse 1s infinite; }
      .fx-sync-status { font-size: 10.5px; color: #cbd5e1; }`,
    js: `// App sync active`
  },

  'artboard-breakpoint-scaler': {
    html: `
      <div class="fx-artboard-prev">
        <div class="fx-bp-buttons">
          <span class="fx-bp-pill active">Desktop 1440px</span>
          <span class="fx-bp-pill">Tablet 768px</span>
          <span class="fx-bp-pill">Mobile 390px</span>
        </div>
        <div class="fx-artboard-meta">Auto-Layout Vektor: Aktif (Flex CSS)</div>
      </div>`,
    css: `
      .fx-artboard-prev { background: rgba(162, 28, 175, 0.08); border: 1px solid rgba(162, 28, 175, 0.3); border-radius: 14px; padding: 14px; display: flex; flex-direction: column; align-items: center; gap: 8px; }
      .fx-bp-buttons { display: flex; gap: 6px; }
      .fx-bp-pill { font-size: 10.5px; font-weight: 700; color: #cbd5e1; background: rgba(0,0,0,0.4); padding: 4px 8px; border-radius: 6px; border: 1px solid rgba(255,255,255,0.1); }
      .fx-bp-pill.active { border-color: #a21caf; color: #f472b6; }
      .fx-artboard-meta { font-size: 11px; color: #94a3b8; }`,
    js: `// Artboard scaler active`
  },

  // ==================== DOMAIN 4: FINTECH & BANKING (031 - 040) ====================
  'gold-chip-card-tilt': {
    html: `
      <div class="fx-gold-card">
        <div class="fx-gc-top">
          <span class="fx-bank-name">PRIVATE WEALTH BANK</span>
          <span class="fx-nfc-wave">📶</span>
        </div>
        <div class="fx-gc-chip"></div>
        <div class="fx-gc-number">•••• •••• •••• 8892</div>
        <div class="fx-gc-bottom">
          <span>PRIORITY CLIENT</span>
          <span style="color: #eab308; font-weight: 800;">VISA INFINITE</span>
        </div>
      </div>`,
    css: `
      .fx-gold-card { background: linear-gradient(135deg, #18150a, #2a220e); border: 1px solid rgba(234, 179, 8, 0.4); border-radius: 16px; padding: 18px; display: flex; flex-direction: column; gap: 10px; box-shadow: 0 10px 25px rgba(0,0,0,0.6); }
      .fx-gc-top { display: flex; justify-content: space-between; font-size: 10px; font-weight: 800; color: #eab308; letter-spacing: 1.5px; }
      .fx-gc-chip { width: 34px; height: 26px; background: linear-gradient(135deg, #facc15, #ca8a04); border-radius: 5px; }
      .fx-gc-number { font-family: monospace; font-size: 15px; letter-spacing: 3px; color: #fff; font-weight: 700; }
      .fx-gc-bottom { display: flex; justify-content: space-between; font-size: 10.5px; color: #94a3b8; }`,
    js: `// Gold card tilt active`
  },

  'candlestick-live-chart': {
    html: `
      <div class="fx-candle-chart">
        <div class="fx-stock-header">
          <span>NASDAQ: TECH-INDEX</span>
          <span style="color: #22c55e; font-weight: 800;" id="fx-stock-price">$198.42 ▲ +2.4%</span>
        </div>
        <div class="fx-candle-bars">
          <div class="fx-candle up" style="height: 35px;"></div>
          <div class="fx-candle down" style="height: 25px;"></div>
          <div class="fx-candle up" style="height: 48px;"></div>
          <div class="fx-candle up" style="height: 60px;"></div>
          <div class="fx-candle down" style="height: 30px;"></div>
          <div class="fx-candle up" style="height: 52px;"></div>
        </div>
      </div>`,
    css: `
      .fx-candle-chart { background: rgba(34, 197, 94, 0.08); border: 1px solid rgba(34, 197, 94, 0.3); border-radius: 14px; padding: 14px; display: flex; flex-direction: column; gap: 8px; }
      .fx-stock-header { display: flex; justify-content: space-between; font-size: 11px; font-family: monospace; }
      .fx-candle-bars { display: flex; justify-content: space-around; align-items: flex-end; height: 60px; }
      .fx-candle { width: 10px; border-radius: 2px; }
      .fx-candle.up { background: #22c55e; box-shadow: 0 0 8px rgba(34,197,94,0.4); }
      .fx-candle.down { background: #ef4444; box-shadow: 0 0 8px rgba(239,68,68,0.4); }`,
    js: `
      const sp = document.getElementById('fx-stock-price');
      let base = 198.42;
      setInterval(() => {
        base += (Math.random() - 0.48) * 0.4;
        if (sp) sp.textContent = \`$\${base.toFixed(2)} ▲ +2.4%\`;
      }, 1000);`
  },

  'web3-wallet-hud': {
    html: `
      <div class="fx-web3-hud">
        <div class="fx-w3-row">
          <span>ETH Saldo:</span>
          <span style="color: #818cf8; font-weight: 800;">4.825 ETH ($16,405)</span>
        </div>
        <div class="fx-w3-row">
          <span>Gas Tracker:</span>
          <span style="color: #22c55e; font-weight: 700;">18 Gwei (Rendah)</span>
        </div>
      </div>`,
    css: `
      .fx-web3-hud { background: rgba(99, 102, 241, 0.08); border: 1px solid rgba(99, 102, 241, 0.3); border-radius: 14px; padding: 14px; display: flex; flex-direction: column; gap: 8px; font-family: monospace; font-size: 11.5px; }
      .fx-w3-row { display: flex; justify-content: space-between; }`,
    js: `// Web3 HUD active`
  },

  'expense-donut-rings': {
    html: `
      <div class="fx-donut-card">
        <div class="fx-donut-legend">
          <span>🏠 Rumah (35%)</span>
          <span>💼 Investasi (25%)</span>
          <span>🍽️ Kuliner (20%)</span>
          <span>⚡ Utilitas (20%)</span>
        </div>
      </div>`,
    css: `
      .fx-donut-card { background: rgba(6, 182, 212, 0.08); border: 1px solid rgba(6, 182, 212, 0.3); border-radius: 14px; padding: 14px; }
      .fx-donut-legend { display: grid; grid-template-columns: 1fr 1fr; gap: 8px; font-size: 11px; color: #cbd5e1; font-weight: 600; }`,
    js: `// Expense donut active`
  },

  'invoice-paid-stamp': {
    html: `
      <div class="fx-invoice-prev">
        <div class="fx-inv-meta">
          <span>Faktur: #INV-2026-9042</span>
          <span>Total: Rp 14.500.000</span>
        </div>
        <div class="fx-paid-stamp">LUNAS • PAID IN FULL</div>
      </div>`,
    css: `
      .fx-invoice-prev { position: relative; background: rgba(16, 185, 129, 0.08); border: 1px solid rgba(16, 185, 129, 0.3); border-radius: 14px; padding: 14px; display: flex; flex-direction: column; gap: 8px; }
      .fx-inv-meta { display: flex; justify-content: space-between; font-size: 11px; color: #cbd5e1; }
      .fx-paid-stamp { align-self: center; border: 2px solid #10b981; color: #10b981; padding: 4px 12px; border-radius: 6px; font-weight: 800; font-size: 11px; letter-spacing: 1.5px; transform: rotate(-4deg); }`,
    js: `// Invoice stamp active`
  },

  'biometric-laser-scan': {
    html: `
      <div class="fx-biometric-pad">
        <div class="fx-fp-scanner">
          <div class="fx-fp-laser"></div>
          <span class="fx-fp-glyph">🖂</span>
        </div>
        <span class="fx-bio-status">SENSOR BIOMETRIK SIAP</span>
      </div>`,
    css: `
      .fx-biometric-pad { background: rgba(0, 255, 200, 0.08); border: 1px solid rgba(0, 255, 200, 0.3); border-radius: 14px; padding: 14px; display: flex; flex-direction: column; align-items: center; gap: 8px; }
      .fx-fp-scanner { position: relative; width: 44px; height: 44px; display: flex; align-items: center; justify-content: center; }
      .fx-fp-glyph { font-size: 32px; color: #00ffc8; }
      .fx-fp-laser { position: absolute; left: 0; right: 0; height: 2px; background: #00ffc8; box-shadow: 0 0 10px #00ffc8; animation: fxLaserMove 2s infinite alternate; }
      .fx-bio-status { font-family: monospace; font-size: 10.5px; color: #00ffc8; font-weight: 800; }`,
    js: `// Biometric active`
  },

  'compound-growth-calc': {
    html: `
      <div class="fx-compound-box">
        <div class="fx-cmp-row">
          <span>Setoran Rutin: <b>Rp 2 Juta/bln</b></span>
          <span style="color: #3b82f6; font-weight: 800;">Estimasi 10 Thn: Rp 450 Juta</span>
        </div>
      </div>`,
    css: `
      .fx-compound-box { background: rgba(59, 130, 246, 0.08); border: 1px solid rgba(59, 130, 246, 0.3); border-radius: 14px; padding: 14px; }
      .fx-cmp-row { display: flex; justify-content: space-between; font-size: 11px; color: #cbd5e1; }`,
    js: `// Compound active`
  },

  'credit-radial-gauge': {
    html: `
      <div class="fx-gauge-box">
        <div class="fx-gauge-score">785</div>
        <div class="fx-gauge-lbl">KATEGORI: EXCELLENT (PRIMA)</div>
      </div>`,
    css: `
      .fx-gauge-box { background: rgba(132, 204, 22, 0.08); border: 1px solid rgba(132, 204, 22, 0.3); border-radius: 14px; padding: 14px; text-align: center; }
      .fx-gauge-score { font-size: 26px; font-weight: 800; color: #84cc16; font-family: monospace; }
      .fx-gauge-lbl { font-size: 10.5px; font-weight: 800; color: #cbd5e1; letter-spacing: 1px; }`,
    js: `// Gauge active`
  },

  'loan-installment-selector': {
    html: `
      <div class="fx-loan-pills">
        <div class="fx-pills-row">
          <span class="fx-pill">3 Bulan</span>
          <span class="fx-pill active">6 Bulan</span>
          <span class="fx-pill">12 Bulan</span>
        </div>
        <div class="fx-pill-result">Cicilan: <b style="color: #f59e0b;">Rp 1.420.000 / bln</b></div>
      </div>`,
    css: `
      .fx-loan-pills { background: rgba(245, 158, 11, 0.08); border: 1px solid rgba(245, 158, 11, 0.3); border-radius: 14px; padding: 14px; display: flex; flex-direction: column; align-items: center; gap: 8px; }
      .fx-pills-row { display: flex; gap: 6px; }
      .fx-pill { font-size: 11px; padding: 4px 8px; border-radius: 6px; background: rgba(0,0,0,0.4); color: #cbd5e1; }
      .fx-pill.active { background: #f59e0b; color: #000; font-weight: 800; }
      .fx-pill-result { font-size: 11.5px; color: #cbd5e1; }`,
    js: `// Loan active`
  },

  'forex-rolling-ticker': {
    html: `
      <div class="fx-forex-roll">
        <div class="fx-fx-pair"><span>USD/IDR: 15.680 ▲</span></div>
        <div class="fx-fx-pair"><span>EUR/USD: 1.084 ▼</span></div>
        <div class="fx-fx-pair"><span>GBP/JPY: 194.20 ▲</span></div>
      </div>`,
    css: `
      .fx-forex-roll { display: flex; justify-content: space-between; background: rgba(236, 72, 153, 0.08); border: 1px solid rgba(236, 72, 153, 0.3); border-radius: 14px; padding: 12px; font-family: monospace; font-size: 11px; color: #f472b6; font-weight: 700; }`,
    js: `// Forex active`
  },

  // ==================== DOMAIN 5: EDUKASI & LMS (041 - 050) ====================
  'university-gpa-dial': {
    html: `
      <div class="fx-gpa-dial">
        <span class="fx-gpa-num">3.94</span>
        <span class="fx-gpa-sub">IPK KUMULATIF • MAGNA CUM LAUDE (134 SKS)</span>
      </div>`,
    css: `
      .fx-gpa-dial { background: rgba(59, 130, 246, 0.08); border: 1px solid rgba(59, 130, 246, 0.3); border-radius: 14px; padding: 14px; text-align: center; }
      .fx-gpa-num { font-size: 26px; font-weight: 800; color: #3b82f6; font-family: monospace; }
      .fx-gpa-sub { font-size: 10px; font-weight: 800; color: #cbd5e1; display: block; margin-top: 4px; }`,
    js: `// GPA active`
  },

  'live-coding-evaluator': {
    html: `
      <div class="fx-code-eval">
        <div class="fx-ce-code"><code>function solve(x) { return x * 2; }</code></div>
        <div class="fx-ce-status">✓ 7/7 Unit Tests Lulus</div>
      </div>`,
    css: `
      .fx-code-eval { background: rgba(16, 185, 129, 0.08); border: 1px solid rgba(16, 185, 129, 0.3); border-radius: 14px; padding: 12px; font-family: monospace; font-size: 11px; }
      .fx-ce-code { color: #cbd5e1; margin-bottom: 6px; }
      .fx-ce-status { color: #10b981; font-weight: 800; }`,
    js: `// Code eval active`
  },

  'streak-flame-tracker': {
    html: `
      <div class="fx-streak-box">
        <span class="fx-flame-icon">🔥 48 HARI STREAK</span>
        <span class="fx-xp-bonus">+2X XP Booster Aktif Hari Ini!</span>
      </div>`,
    css: `
      .fx-streak-box { background: rgba(249, 115, 22, 0.08); border: 1px solid rgba(249, 115, 22, 0.3); border-radius: 14px; padding: 14px; display: flex; flex-direction: column; align-items: center; gap: 4px; }
      .fx-flame-icon { font-size: 16px; font-weight: 800; color: #f97316; }
      .fx-xp-bonus { font-size: 11px; color: #cbd5e1; }`,
    js: `// Streak active`
  },

  'anatomy-hotspot-viewer': {
    html: `
      <div class="fx-anatomy-view">
        <div class="fx-hotspots">
          <span class="fx-h-dot" title="Korteks Serebri">🧠 Otak</span>
          <span class="fx-h-dot active" title="Ventrikel Jantung">🫀 Jantung</span>
          <span class="fx-h-dot" title="Alveolus">🫁 Paru</span>
        </div>
        <div class="fx-anat-status">Atlas 3D Resolusi Tinggi 4K</div>
      </div>`,
    css: `
      .fx-anatomy-view { background: rgba(239, 68, 68, 0.08); border: 1px solid rgba(239, 68, 68, 0.3); border-radius: 14px; padding: 12px; display: flex; flex-direction: column; align-items: center; gap: 8px; }
      .fx-hotspots { display: flex; gap: 10px; }
      .fx-h-dot { background: rgba(0,0,0,0.4); padding: 4px 8px; border-radius: 6px; font-size: 11.5px; color: #cbd5e1; }
      .fx-h-dot.active { border: 1px solid #ef4444; color: #fca5a5; font-weight: 800; }
      .fx-anat-status { font-size: 10.5px; color: #94a3b8; }`,
    js: `// Anatomy active`
  },

  'gamified-xp-trophy': {
    html: `
      <div class="fx-xp-trophy">
        <span class="fx-trop-title">🏆 LEVEL 14 MASTER</span>
        <div class="fx-xp-track"><div class="fx-xp-fill" style="width: 78%;"></div></div>
        <span class="fx-xp-txt">3.450 / 4.000 XP (Tersisa 550 XP)</span>
      </div>`,
    css: `
      .fx-xp-trophy { background: rgba(234, 179, 8, 0.08); border: 1px solid rgba(234, 179, 8, 0.3); border-radius: 14px; padding: 14px; display: flex; flex-direction: column; align-items: center; gap: 6px; }
      .fx-trop-title { font-size: 13px; font-weight: 800; color: #eab308; }
      .fx-xp-track { width: 100%; height: 6px; background: rgba(255,255,255,0.1); border-radius: 3px; overflow: hidden; }
      .fx-xp-fill { height: 100%; background: #eab308; }
      .fx-xp-txt { font-size: 10.5px; color: #cbd5e1; }`,
    js: `// XP trophy active`
  },

  'piano-keys-octave': {
    html: `
      <div class="fx-piano-wrap">
        <div class="fx-keys-row">
          <span>C</span><span>D</span><span>E</span><span>F</span><span>G</span><span>A</span><span>B</span>
        </div>
        <div class="fx-piano-note">Akademi Harmoni Solfeggio</div>
      </div>`,
    css: `
      .fx-piano-wrap { background: rgba(203, 213, 225, 0.08); border: 1px solid rgba(203, 213, 225, 0.3); border-radius: 14px; padding: 12px; display: flex; flex-direction: column; align-items: center; gap: 6px; }
      .fx-keys-row { display: flex; gap: 4px; }
      .fx-keys-row span { width: 22px; height: 42px; background: #fff; color: #000; font-weight: 800; font-size: 11px; display: flex; align-items: flex-end; justify-content: center; padding-bottom: 4px; border-radius: 2px; }
      .fx-piano-note { font-size: 10.5px; color: #94a3b8; }`,
    js: `// Piano active`
  },

  'proctor-ai-hud': {
    html: `
      <div class="fx-proctor-hud">
        <span class="fx-proc-secure">🛡️ STATUS PENGAWASAN AI: AMAN</span>
        <span class="fx-proc-sub">Kamera, Layar, dan Audio Terverifikasi</span>
      </div>`,
    css: `
      .fx-proctor-hud { background: rgba(6, 182, 212, 0.08); border: 1px solid rgba(6, 182, 212, 0.3); border-radius: 14px; padding: 14px; text-align: center; }
      .fx-proc-secure { font-size: 11.5px; font-weight: 800; color: #06b6d4; display: block; }
      .fx-proc-sub { font-size: 10.5px; color: #cbd5e1; display: block; margin-top: 4px; }`,
    js: `// Proctor active`
  },

  'book-cover-progress': {
    html: `
      <div class="fx-book-box">
        <span class="fx-book-title">📖 Pengantar Fisika Kuantum</span>
        <div class="fx-b-track"><div class="fx-b-fill" style="width: 68%;"></div></div>
        <span class="fx-b-meta">Bab 8 dari 12 • Selesai 68%</span>
      </div>`,
    css: `
      .fx-book-box { background: rgba(139, 92, 246, 0.08); border: 1px solid rgba(139, 92, 246, 0.3); border-radius: 14px; padding: 14px; display: flex; flex-direction: column; gap: 6px; }
      .fx-book-title { font-size: 12.5px; font-weight: 700; color: #fff; }
      .fx-b-track { height: 5px; background: rgba(255,255,255,0.1); border-radius: 3px; overflow: hidden; }
      .fx-b-fill { height: 100%; background: #8b5cf6; }
      .fx-b-meta { font-size: 10.5px; color: #cbd5e1; }`,
    js: `// Book progress active`
  },

  'doi-paper-citations': {
    html: `
      <div class="fx-doi-card">
        <span class="fx-doi-num">DOI: 10.1038/s41586-026-9042</span>
        <span class="fx-doi-cit">1.482 Sitasi Terindeks Scopus Q1</span>
      </div>`,
    css: `
      .fx-doi-card { background: rgba(20, 184, 166, 0.08); border: 1px solid rgba(20, 184, 166, 0.3); border-radius: 14px; padding: 14px; text-align: center; }
      .fx-doi-num { font-family: monospace; font-size: 11px; color: #14b8a6; display: block; font-weight: 700; }
      .fx-doi-cit { font-size: 11px; color: #cbd5e1; display: block; margin-top: 4px; }`,
    js: `// DOI paper active`
  },

  'classroom-live-feed': {
    html: `
      <div class="fx-classroom-box">
        <span class="fx-cr-live">● KELAS LIVE SEDANG BERLANGSUNG</span>
        <span class="fx-cr-sub">1.248 Peserta Aktif di Ruang Diskusi</span>
      </div>`,
    css: `
      .fx-classroom-box { background: rgba(225, 29, 72, 0.08); border: 1px solid rgba(225, 29, 72, 0.3); border-radius: 14px; padding: 14px; text-align: center; }
      .fx-cr-live { font-size: 11px; font-weight: 800; color: #e11d48; display: block; }
      .fx-cr-sub { font-size: 11px; color: #cbd5e1; display: block; margin-top: 4px; }`,
    js: `// Classroom active`
  }
};

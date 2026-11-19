// Navbar Widget Definitions for Domain 6 - Domain 10 (Modules 051 - 100)

module.exports = {
  // ==================== DOMAIN 6: GAMING & ESPORTS (051 - 060) ====================
  'nav-battlepass-progress': {
    html: `
      <div class="nav-widget-box bp-tier-box">
        <span class="nav-bp-tag">TIER 88</span>
        <span class="nav-bp-skin">Skin: Cyber Phantom</span>
      </div>`,
    css: `
      .bp-tier-box { display: flex; align-items: center; gap: 6px; background: rgba(0, 255, 204, 0.12); border: 1px solid rgba(0, 255, 204, 0.4); padding: 4px 10px; border-radius: 10px; font-family: monospace; font-size: 11px; }
      .nav-bp-tag { font-weight: 800; color: #00ffcc; }
      .nav-bp-skin { color: #fff; }`,
    js: `// Battle pass active`
  },

  'nav-rpg-inventory-quick': {
    html: `
      <div class="nav-widget-box rpg-bar-box">
        <span>🗡️</span><span>🧪</span><span>🛡️</span><span>💎</span>
      </div>`,
    css: `
      .rpg-bar-box { display: flex; align-items: center; gap: 8px; background: rgba(217, 119, 6, 0.12); border: 1px solid rgba(217, 119, 6, 0.4); padding: 4px 10px; border-radius: 10px; font-size: 14px; cursor: pointer; }`,
    js: `// RPG bar active`
  },

  'nav-tactical-crosshair-hud': {
    html: `
      <div class="nav-widget-box fps-hud-box">
        <span class="nav-cross-ret">+</span>
        <span>AMMO: 30/120</span>
      </div>`,
    css: `
      .fps-hud-box { display: flex; align-items: center; gap: 6px; background: rgba(239, 68, 68, 0.12); border: 1px solid rgba(239, 68, 68, 0.4); padding: 4px 10px; border-radius: 10px; font-family: monospace; font-size: 11px; color: #fca5a5; }
      .nav-cross-ret { font-size: 16px; font-weight: 800; color: #ef4444; }`,
    js: `// FPS HUD active`
  },

  'nav-arcade-crt-insertcoin': {
    html: `
      <div class="nav-widget-box crt-coin-box">
        <span class="nav-ins-coin">INSERT COIN</span>
        <span class="nav-arc-score">999.990</span>
      </div>`,
    css: `
      .crt-coin-box { display: flex; align-items: center; gap: 6px; background: rgba(56, 189, 248, 0.12); border: 1px solid rgba(56, 189, 248, 0.4); padding: 4px 10px; border-radius: 10px; font-family: monospace; font-size: 10.5px; }
      .nav-ins-coin { color: #38bdf8; font-weight: 800; animation: navPulse 1s infinite; }
      .nav-arc-score { color: #fff; }`,
    js: `// Arcade active`
  },

  'nav-tournament-bracket-flow': {
    html: `
      <div class="nav-widget-box bracket-flow-box">
        <span>🏆 Grand Final: <b>Team Neon (1st)</b></span>
      </div>`,
    css: `
      .bracket-flow-box { background: rgba(168, 85, 247, 0.12); border: 1px solid rgba(168, 85, 247, 0.4); padding: 4px 10px; border-radius: 10px; font-size: 11px; color: #d8b4fe; }`,
    js: `// Bracket active`
  },

  'nav-voice-guild-speaking': {
    html: `
      <div class="nav-widget-box voice-guild-box">
        <span class="nav-voice-ring">●</span>
        <span>Guild Voice: ProGamer_99</span>
      </div>`,
    css: `
      .voice-guild-box { display: flex; align-items: center; gap: 6px; background: rgba(34, 197, 94, 0.12); border: 1px solid rgba(34, 197, 94, 0.4); padding: 4px 10px; border-radius: 10px; font-size: 11px; color: #86efac; font-weight: 700; }
      .nav-voice-ring { color: #22c55e; animation: navPulse 1.5s infinite; }`,
    js: `// Voice active`
  },

  'nav-spaceship-gyro-hud': {
    html: `
      <div class="nav-widget-box space-gyro-box">
        <span>🚀 Warp Drive: <b>98%</b></span>
      </div>`,
    css: `
      .space-gyro-box { background: rgba(6, 182, 212, 0.12); border: 1px solid rgba(6, 182, 212, 0.4); padding: 4px 10px; border-radius: 10px; font-family: monospace; font-size: 11px; color: #67e8f9; }`,
    js: `// Space gyro active`
  },

  'nav-anime-dialog-type': {
    html: `
      <div class="nav-widget-box anime-dlg-box">
        <span>🌸 Aiko: <i>"Misi aktif!"</i></span>
      </div>`,
    css: `
      .anime-dlg-box { background: rgba(244, 63, 94, 0.12); border: 1px solid rgba(244, 63, 94, 0.4); padding: 4px 10px; border-radius: 10px; font-size: 11px; color: #fda4af; }`,
    js: `// Anime dlg active`
  },

  'nav-speedrun-split-clock': {
    html: `
      <div class="nav-widget-box speedrun-clk-box">
        <span class="nav-sr-timer" id="nav-sr-clock">00:14:23.84</span>
        <span class="nav-sr-wr">-00:01.42</span>
      </div>`,
    css: `
      .speedrun-clk-box { display: flex; align-items: center; gap: 6px; background: rgba(234, 179, 8, 0.12); border: 1px solid rgba(234, 179, 8, 0.4); padding: 4px 10px; border-radius: 10px; font-family: monospace; font-size: 11px; }
      .nav-sr-timer { color: #fde047; font-weight: 800; }
      .nav-sr-wr { color: #4ade80; font-weight: 700; font-size: 9.5px; }`,
    js: `
      const nsc = document.getElementById('nav-sr-clock');
      let ntms = 14*60000 + 23840;
      setInterval(() => {
        ntms += 41;
        const m = Math.floor(ntms/60000);
        const s = Math.floor((ntms%60000)/1000);
        const ms = Math.floor((ntms%1000)/10);
        if (nsc) nsc.textContent = \`00:\${String(m).padStart(2,'0')}:\${String(s).padStart(2,'0')}.\${String(ms).padStart(2,'0')}\`;
      }, 41);`
  },

  'nav-mech-armor-telemetry': {
    html: `
      <div class="nav-widget-box mech-telem-box">
        <span>🤖 Perisai: <b>100%</b> • Inti: <b>Stabil</b></span>
      </div>`,
    css: `
      .mech-telem-box { background: rgba(249, 115, 22, 0.12); border: 1px solid rgba(249, 115, 22, 0.4); padding: 4px 10px; border-radius: 10px; font-family: monospace; font-size: 10.5px; color: #fed7aa; }`,
    js: `// Mech active`
  },

  // ==================== DOMAIN 7: CORPORATE & ENTERPRISE (061 - 070) ====================
  'nav-executive-ebitda-chart': {
    html: `
      <div class="nav-widget-box ebitda-chart-box">
        <span>🏛️ EBITDA: <b style="color:#c5a059;">+24.8%</b></span>
        <span class="nav-div-rate">Div 4.2%</span>
      </div>`,
    css: `
      .ebitda-chart-box { display: flex; align-items: center; gap: 6px; background: rgba(197, 160, 89, 0.12); border: 1px solid rgba(197, 160, 89, 0.4); padding: 4px 10px; border-radius: 10px; font-size: 11px; color: #fff; }
      .nav-div-rate { font-size: 9.5px; color: #c5a059; font-weight: 700; }`,
    js: `// EBITDA active`
  },

  'nav-legal-wax-ribbon': {
    html: `
      <div class="nav-widget-box wax-ribbon-box">
        <span>🔴 Akta Notaris #892</span>
        <span class="nav-seal-ok">Sah ✓</span>
      </div>`,
    css: `
      .wax-ribbon-box { display: flex; align-items: center; gap: 6px; background: rgba(220, 38, 38, 0.12); border: 1px solid rgba(220, 38, 38, 0.4); padding: 4px 10px; border-radius: 10px; font-size: 11px; color: #fff; }
      .nav-seal-ok { font-size: 9.5px; font-weight: 800; color: #f87171; }`,
    js: `// Wax ribbon active`
  },

  'nav-compliance-trust-shield': {
    html: `
      <div class="nav-widget-box comp-trust-box">
        <span>🛡️ ISO 27001 • SOC-2 Tipe II</span>
      </div>`,
    css: `
      .comp-trust-box { background: rgba(16, 185, 129, 0.12); border: 1px solid rgba(16, 185, 129, 0.4); padding: 4px 10px; border-radius: 10px; font-size: 10.5px; color: #86efac; font-weight: 700; }`,
    js: `// Trust shield active`
  },

  'nav-hr-onboarding-stepper': {
    html: `
      <div class="nav-widget-box hr-step-box">
        <span>👥 Orientasi: <b>Tahap 2 dari 4</b></span>
      </div>`,
    css: `
      .hr-step-box { background: rgba(99, 102, 241, 0.12); border: 1px solid rgba(99, 102, 241, 0.4); padding: 4px 10px; border-radius: 10px; font-size: 11px; color: #c7d2fe; }`,
    js: `// HR step active`
  },

  'nav-cargo-vessel-route': {
    html: `
      <div class="nav-widget-box cargo-vessel-box">
        <span>🚢 #MSCU-892104</span>
        <span class="nav-cargo-eta">Tiba 2 Hari</span>
      </div>`,
    css: `
      .cargo-vessel-box { display: flex; align-items: center; gap: 6px; background: rgba(2, 132, 199, 0.12); border: 1px solid rgba(2, 132, 199, 0.4); padding: 4px 10px; border-radius: 10px; font-family: monospace; font-size: 11px; color: #7dd3fc; }
      .nav-cargo-eta { font-size: 9.5px; color: #fff; font-weight: 700; }`,
    js: `// Cargo active`
  },

  'nav-penthouse-floorplan': {
    html: `
      <div class="nav-widget-box penthouse-plan-box">
        <span>🏢 4.850 Sq Ft</span>
        <span class="nav-pent-balcony">Sky Lounge</span>
      </div>`,
    css: `
      .penthouse-plan-box { display: flex; align-items: center; gap: 6px; background: rgba(217, 119, 6, 0.12); border: 1px solid rgba(217, 119, 6, 0.4); padding: 4px 10px; border-radius: 10px; font-size: 11px; color: #fed7aa; }
      .nav-pent-balcony { font-size: 9.5px; color: #d97706; font-weight: 800; }`,
    js: `// Penthouse active`
  },

  'nav-bcg-matrix-bubbles': {
    html: `
      <div class="nav-widget-box bcg-bubbles-box">
        <span>📈 Portfolio: <b>★ Stars (62%)</b></span>
      </div>`,
    css: `
      .bcg-bubbles-box { background: rgba(139, 92, 246, 0.12); border: 1px solid rgba(139, 92, 246, 0.4); padding: 4px 10px; border-radius: 10px; font-size: 11px; color: #c4b5fd; }`,
    js: `// BCG active`
  },

  'nav-grid-frequency-scada': {
    html: `
      <div class="nav-widget-box grid-freq-box">
        <span>⚡ 50.01 Hz • 4.820 MW</span>
      </div>`,
    css: `
      .grid-freq-box { background: rgba(234, 179, 8, 0.12); border: 1px solid rgba(234, 179, 8, 0.4); padding: 4px 10px; border-radius: 10px; font-family: monospace; font-size: 11px; color: #fde047; }`,
    js: `// Grid freq active`
  },

  'nav-factory-oee-status': {
    html: `
      <div class="nav-widget-box factory-oee-box">
        <span>🏭 OEE: <b>92.4%</b> (Optimal)</span>
      </div>`,
    css: `
      .factory-oee-box { background: rgba(20, 184, 166, 0.12); border: 1px solid rgba(20, 184, 166, 0.4); padding: 4px 10px; border-radius: 10px; font-size: 11px; color: #5eead4; font-weight: 700; }`,
    js: `// Factory OEE active`
  },

  'nav-egov-digital-nik': {
    html: `
      <div class="nav-widget-box egov-nik-box">
        <span>🇮🇩 Identitas Digital: <b>Terverifikasi</b></span>
      </div>`,
    css: `
      .egov-nik-box { background: rgba(225, 29, 72, 0.12); border: 1px solid rgba(225, 29, 72, 0.4); padding: 4px 10px; border-radius: 10px; font-size: 11px; color: #fca5a5; font-weight: 700; }`,
    js: `// E-Gov active`
  },

  // ==================== DOMAIN 8: KESEHATAN & MEDIS (071 - 080) ====================
  'nav-ecg-heartbeat-wave': {
    html: `
      <div class="nav-widget-box ecg-wave-box">
        <span class="nav-ecg-bpm">72 BPM</span>
        <span class="nav-ecg-line">/\_/\_/\_</span>
        <span class="nav-ecg-spo2">99%</span>
      </div>`,
    css: `
      .ecg-wave-box { display: flex; align-items: center; gap: 6px; background: rgba(34, 197, 94, 0.12); border: 1px solid rgba(34, 197, 94, 0.4); padding: 4px 10px; border-radius: 10px; font-family: monospace; font-size: 11px; }
      .nav-ecg-bpm { color: #4ade80; font-weight: 800; }
      .nav-ecg-line { color: #22c55e; font-weight: 800; letter-spacing: 1px; }
      .nav-ecg-spo2 { color: #fff; font-size: 10px; }`,
    js: `// ECG wave active`
  },

  'nav-fitness-concentric-rings': {
    html: `
      <div class="nav-widget-box fit-rings-box">
        <span>🏃 <b>640 / 800 kkal</b></span>
        <span class="nav-fit-pct">80%</span>
      </div>`,
    css: `
      .fit-rings-box { display: flex; align-items: center; gap: 6px; background: rgba(239, 68, 68, 0.12); border: 1px solid rgba(239, 68, 68, 0.4); padding: 4px 10px; border-radius: 10px; font-size: 11px; color: #fff; }
      .nav-fit-pct { color: #f87171; font-weight: 800; font-size: 10px; }`,
    js: `// Fitness active`
  },

  'nav-dental-arch-whitening': {
    html: `
      <div class="nav-widget-box dental-shade-box">
        <span>🦷 Shade B1 • Estetika Gigi</span>
      </div>`,
    css: `
      .dental-shade-box { background: rgba(6, 182, 212, 0.12); border: 1px solid rgba(6, 182, 212, 0.4); padding: 4px 10px; border-radius: 10px; font-size: 11px; color: #67e8f9; font-weight: 700; }`,
    js: `// Dental active`
  },

  'nav-rx-prescription-refill': {
    html: `
      <div class="nav-widget-box rx-refill-box">
        <span>💊 Resep Rx: <b>2/3 Refill</b></span>
      </div>`,
    css: `
      .rx-refill-box { background: rgba(59, 130, 246, 0.12); border: 1px solid rgba(59, 130, 246, 0.4); padding: 4px 10px; border-radius: 10px; font-size: 11px; color: #93c5fd; }`,
    js: `// Rx active`
  },

  'nav-breathing-rhythm-orb': {
    html: `
      <div class="nav-widget-box breath-orb-box">
        <span class="nav-orb-dot">○</span>
        <span>Tarik Nafas (4s)...</span>
      </div>`,
    css: `
      .breath-orb-box { display: flex; align-items: center; gap: 6px; background: rgba(168, 85, 247, 0.12); border: 1px solid rgba(168, 85, 247, 0.4); padding: 4px 10px; border-radius: 10px; font-size: 11px; color: #d8b4fe; }
      .nav-orb-dot { animation: navPulse 4s infinite; }`,
    js: `// Breathing active`
  },

  'nav-telehealth-queue-lobby': {
    html: `
      <div class="nav-widget-box tele-queue-box">
        <span>🩺 Giliran Dokter: <b>#01 Segera</b></span>
      </div>`,
    css: `
      .tele-queue-box { background: rgba(16, 185, 129, 0.12); border: 1px solid rgba(16, 185, 129, 0.4); padding: 4px 10px; border-radius: 10px; font-size: 11px; color: #86efac; font-weight: 700; }`,
    js: `// Telehealth active`
  },

  'nav-nutrition-macro-bars': {
    html: `
      <div class="nav-widget-box macro-nav-box">
        <span>🥗 Protein: 165g • Karbo: 220g</span>
      </div>`,
    css: `
      .macro-nav-box { background: rgba(132, 204, 22, 0.12); border: 1px solid rgba(132, 204, 22, 0.4); padding: 4px 10px; border-radius: 10px; font-size: 11px; color: #bef264; }`,
    js: `// Macro active`
  },

  'nav-blood-lab-markers': {
    html: `
      <div class="nav-widget-box lab-markers-box">
        <span>🩸 Hb: 14.8 • Glukosa: 88 (Normal)</span>
      </div>`,
    css: `
      .lab-markers-box { background: rgba(225, 29, 72, 0.12); border: 1px solid rgba(225, 29, 72, 0.4); padding: 4px 10px; border-radius: 10px; font-size: 11px; color: #fca5a5; }`,
    js: `// Lab markers active`
  },

  'nav-snellen-eye-acuity': {
    html: `
      <div class="nav-widget-box snellen-nav-box">
        <span>👁️ Ketajaman Visual 20/20</span>
      </div>`,
    css: `
      .snellen-nav-box { background: rgba(56, 189, 248, 0.12); border: 1px solid rgba(56, 189, 248, 0.4); padding: 4px 10px; border-radius: 10px; font-size: 11px; color: #7dd3fc; }`,
    js: `// Snellen active`
  },

  'nav-zen-stones-ripple': {
    html: `
      <div class="nav-widget-box zen-nav-box">
        <span>🪨 Harmoni Hening Asana</span>
      </div>`,
    css: `
      .zen-nav-box { background: rgba(244, 63, 94, 0.12); border: 1px solid rgba(244, 63, 94, 0.4); padding: 4px 10px; border-radius: 10px; font-size: 11px; color: #fda4af; }`,
    js: `// Zen active`
  },

  // ==================== DOMAIN 9: TRAVEL & HOSPITALITY (081 - 090) ====================
  'nav-boarding-pass-ticket': {
    html: `
      <div class="nav-widget-box flt-pass-box">
        <span>✈️ SQ-321: SIN ➔ LHR</span>
        <span class="nav-flt-seat">01A First</span>
      </div>`,
    css: `
      .flt-pass-box { display: flex; align-items: center; gap: 6px; background: rgba(212, 175, 55, 0.12); border: 1px solid rgba(212, 175, 55, 0.4); padding: 4px 10px; border-radius: 10px; font-size: 11px; color: #fff; }
      .nav-flt-seat { font-family: monospace; font-size: 9.5px; color: #d4af37; font-weight: 800; }`,
    js: `// Boarding active`
  },

  'nav-resort-villa-controls': {
    html: `
      <div class="nav-widget-box villa-nav-box">
        <span>🏖️ Vila #08: <b>28°C</b></span>
        <span class="nav-butler-on">Butler 24h</span>
      </div>`,
    css: `
      .villa-nav-box { display: flex; align-items: center; gap: 6px; background: rgba(6, 182, 212, 0.12); border: 1px solid rgba(6, 182, 212, 0.4); padding: 4px 10px; border-radius: 10px; font-size: 11px; color: #fff; }
      .nav-butler-on { font-size: 9.5px; color: #67e8f9; font-weight: 800; }`,
    js: `// Villa active`
  },

  'nav-supercar-tachometer-rev': {
    html: `
      <div class="nav-widget-box supercar-rev-box">
        <span>🏎️ 8.200 RPM • 720 HP</span>
      </div>`,
    css: `
      .supercar-rev-box { background: rgba(239, 68, 68, 0.12); border: 1px solid rgba(239, 68, 68, 0.4); padding: 4px 10px; border-radius: 10px; font-family: monospace; font-size: 11px; color: #f87171; font-weight: 800; }`,
    js: `// Supercar active`
  },

  'nav-train-route-progress': {
    html: `
      <div class="nav-widget-box bullet-train-box">
        <span>🚅 Shinkansen 350 Km/h</span>
      </div>`,
    css: `
      .bullet-train-box { background: rgba(16, 185, 129, 0.12); border: 1px solid rgba(16, 185, 129, 0.4); padding: 4px 10px; border-radius: 10px; font-size: 11px; color: #6ee7b7; font-weight: 700; }`,
    js: `// Train active`
  },

  'nav-alpine-altimeter-topo': {
    html: `
      <div class="nav-widget-box alpine-nav-box">
        <span>🏔️ 4.810M • -12°C</span>
      </div>`,
    css: `
      .alpine-nav-box { background: rgba(56, 189, 248, 0.12); border: 1px solid rgba(56, 189, 248, 0.4); padding: 4px 10px; border-radius: 10px; font-size: 11px; color: #7dd3fc; font-weight: 700; }`,
    js: `// Alpine active`
  },

  'nav-yacht-compass-rose': {
    html: `
      <div class="nav-widget-box yacht-nav-box">
        <span>⛵ 240° SW • 22 Knots</span>
      </div>`,
    css: `
      .yacht-nav-box { background: rgba(99, 102, 241, 0.12); border: 1px solid rgba(99, 102, 241, 0.4); padding: 4px 10px; border-radius: 10px; font-size: 11px; color: #a5b4fc; }`,
    js: `// Yacht active`
  },

  'nav-michelin-sommelier-bell': {
    html: `
      <div class="nav-widget-box michelin-nav-box">
        <span>🍽️ ★★★ Michelin Guide</span>
      </div>`,
    css: `
      .michelin-nav-box { background: rgba(234, 179, 8, 0.12); border: 1px solid rgba(234, 179, 8, 0.4); padding: 4px 10px; border-radius: 10px; font-size: 11px; color: #fde047; font-weight: 700; }`,
    js: `// Michelin active`
  },

  'nav-fastpass-return-window': {
    html: `
      <div class="nav-widget-box fastpass-nav-box">
        <span>🎢 FastPass: 14:30 - 15:00</span>
      </div>`,
    css: `
      .fastpass-nav-box { background: rgba(249, 115, 22, 0.12); border: 1px solid rgba(249, 115, 22, 0.4); padding: 4px 10px; border-radius: 10px; font-size: 11px; color: #fdba74; font-weight: 700; }`,
    js: `// FastPass active`
  },

  'nav-safari-gps-telemetry': {
    html: `
      <div class="nav-widget-box safari-nav-box">
        <span>🦁 Radar Singa: Sektor 4</span>
      </div>`,
    css: `
      .safari-nav-box { background: rgba(245, 158, 11, 0.12); border: 1px solid rgba(245, 158, 11, 0.4); padding: 4px 10px; border-radius: 10px; font-size: 11px; color: #fcd34d; }`,
    js: `// Safari active`
  },

  'nav-cruise-horizon-gala': {
    html: `
      <div class="nav-widget-box cruise-nav-box">
        <span>🚢 Gala Kapten: 19:30</span>
      </div>`,
    css: `
      .cruise-nav-box { background: rgba(20, 184, 166, 0.12); border: 1px solid rgba(20, 184, 166, 0.4); padding: 4px 10px; border-radius: 10px; font-size: 11px; color: #5eead4; }`,
    js: `// Cruise active`
  },

  // ==================== DOMAIN 10: MEDIA & HIBURAN (091 - 100) ====================
  'nav-cinema-velvet-stub': {
    html: `
      <div class="nav-widget-box cinema-nav-box">
        <span>🎟️ IMAX Laser: <b>Row E-14</b></span>
      </div>`,
    css: `
      .cinema-nav-box { background: rgba(225, 29, 72, 0.12); border: 1px solid rgba(225, 29, 72, 0.4); padding: 4px 10px; border-radius: 10px; font-size: 11px; color: #fda4af; }`,
    js: `// Cinema active`
  },

  'nav-vinyl-turntable-spin': {
    html: `
      <div class="nav-widget-box vinyl-nav-box">
        <span>🎵 33 ⅓ RPM Hi-Fi Vinyl</span>
      </div>`,
    css: `
      .vinyl-nav-box { background: rgba(234, 179, 8, 0.12); border: 1px solid rgba(234, 179, 8, 0.4); padding: 4px 10px; border-radius: 10px; font-size: 11px; color: #fde047; }`,
    js: `// Vinyl active`
  },

  'nav-podcast-audio-waveform': {
    html: `
      <div class="nav-widget-box pod-wave-box">
        <span>🎙️ LIVE: |||||||l|||| -14 LUFS</span>
      </div>`,
    css: `
      .pod-wave-box { background: rgba(168, 85, 247, 0.12); border: 1px solid rgba(168, 85, 247, 0.4); padding: 4px 10px; border-radius: 10px; font-family: monospace; font-size: 11px; color: #d8b4fe; }`,
    js: `// Podcast active`
  },

  'nav-manga-speedlines-sfx': {
    html: `
      <div class="nav-widget-box manga-sfx-box">
        <span>📖 Ch. 142 • SFX: ドドドド</span>
      </div>`,
    css: `
      .manga-sfx-box { background: rgba(239, 68, 68, 0.12); border: 1px solid rgba(239, 68, 68, 0.4); padding: 4px 10px; border-radius: 10px; font-size: 11px; color: #fca5a5; font-weight: 700; }`,
    js: `// Manga active`
  },

  'nav-breaking-news-marquee': {
    html: `
      <div class="nav-widget-box news-marq-box">
        <span class="nav-news-live">BREAKING</span>
        <span class="nav-news-txt">100 Modul Navbar Berhasil Aktif...</span>
      </div>`,
    css: `
      .news-marq-box { display: flex; align-items: center; gap: 6px; background: rgba(220, 38, 38, 0.12); border: 1px solid rgba(220, 38, 38, 0.4); padding: 4px 10px; border-radius: 10px; font-size: 10.5px; }
      .nav-news-live { background: #dc2626; color: #fff; font-weight: 800; padding: 2px 5px; border-radius: 4px; font-size: 9px; }
      .nav-news-txt { color: #fff; }`,
    js: `// News active`
  },

  'nav-museum-spotlight-art': {
    html: `
      <div class="nav-widget-box museum-nav-box">
        <span>🖼️ Galeri 1892 Mahakarya</span>
      </div>`,
    css: `
      .museum-nav-box { background: rgba(212, 175, 55, 0.12); border: 1px solid rgba(212, 175, 55, 0.4); padding: 4px 10px; border-radius: 10px; font-size: 11px; color: #fef08a; font-weight: 700; }`,
    js: `// Museum active`
  },

  'nav-stadium-scoreboard-clock': {
    html: `
      <div class="nav-widget-box stadium-nav-box">
        <span>⚽ FCB 2 - 1 RMA (88')</span>
      </div>`,
    css: `
      .stadium-nav-box { background: rgba(34, 197, 94, 0.12); border: 1px solid rgba(34, 197, 94, 0.4); padding: 4px 10px; border-radius: 10px; font-family: monospace; font-size: 11px; color: #4ade80; font-weight: 800; }`,
    js: `// Stadium active`
  },

  'nav-broadway-dual-spotlight': {
    html: `
      <div class="nav-widget-box broadway-nav-box">
        <span>🎭 Pentas Broadway 20:00</span>
      </div>`,
    css: `
      .broadway-nav-box { background: rgba(244, 63, 94, 0.12); border: 1px solid rgba(244, 63, 94, 0.4); padding: 4px 10px; border-radius: 10px; font-size: 11px; color: #fda4af; }`,
    js: `// Broadway active`
  },

  'nav-radio-onair-lightbox': {
    html: `
      <div class="nav-widget-box radio-nav-box">
        <span class="nav-onair-lamp">● ON AIR</span>
        <span>104.2 FM</span>
      </div>`,
    css: `
      .radio-nav-box { display: flex; align-items: center; gap: 6px; background: rgba(249, 115, 22, 0.12); border: 1px solid rgba(249, 115, 22, 0.4); padding: 4px 10px; border-radius: 10px; font-size: 11px; color: #fff; }
      .nav-onair-lamp { background: #ef4444; color: #fff; font-weight: 800; padding: 2px 5px; border-radius: 4px; font-size: 9px; animation: navPulse 1.2s infinite; }`,
    js: `// Radio active`
  },

  'nav-redcarpet-paparazzi-flash': {
    html: `
      <div class="nav-widget-box redcarpet-nav-box">
        <span>🏆 Palme d'Or 2026</span>
      </div>`,
    css: `
      .redcarpet-nav-box { background: rgba(234, 179, 8, 0.12); border: 1px solid rgba(234, 179, 8, 0.4); padding: 4px 10px; border-radius: 10px; font-size: 11px; color: #fde047; font-weight: 800; }`,
    js: `// Red carpet active`
  }
};

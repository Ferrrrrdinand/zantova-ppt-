// Widgets Definition for Domain 6 - Domain 10 (Modules 051 - 100)

module.exports = {
  // ==================== DOMAIN 6: GAMING & ESPORTS (051 - 060) ====================
  'battlepass-tier-unlock': {
    html: `
      <div class="fx-bp-box">
        <div class="fx-bp-top">
          <span class="fx-bp-tier">TIER 88 / 100</span>
          <span class="fx-bp-reward">SKIN: CYBER PHANTOM V</span>
        </div>
        <div class="fx-bp-track"><div class="fx-bp-fill" style="width: 88%;"></div></div>
      </div>`,
    css: `
      .fx-bp-box { background: rgba(0, 255, 204, 0.08); border: 1px solid rgba(0, 255, 204, 0.3); border-radius: 14px; padding: 14px; display: flex; flex-direction: column; gap: 8px; }
      .fx-bp-top { display: flex; justify-content: space-between; font-size: 11px; font-weight: 800; font-family: monospace; }
      .fx-bp-tier { color: #00ffcc; }
      .fx-bp-reward { color: #cbd5e1; }
      .fx-bp-track { height: 6px; background: rgba(255,255,255,0.1); border-radius: 3px; overflow: hidden; }
      .fx-bp-fill { height: 100%; background: #00ffcc; box-shadow: 0 0 10px #00ffcc; }`,
    js: `// Battle pass active`
  },

  'rpg-grid-inventory': {
    html: `
      <div class="fx-rpg-inv">
        <div class="fx-rpg-slot active" title="Pedang Excalibur Legendaris">🗡️</div>
        <div class="fx-rpg-slot">🧪</div>
        <div class="fx-rpg-slot">🛡️</div>
        <div class="fx-rpg-slot">💎</div>
      </div>`,
    css: `
      .fx-rpg-inv { display: flex; justify-content: center; gap: 8px; background: rgba(217, 119, 6, 0.08); border: 1px solid rgba(217, 119, 6, 0.3); border-radius: 14px; padding: 12px; }
      .fx-rpg-slot { width: 38px; height: 38px; background: rgba(0,0,0,0.5); border: 1px solid rgba(255,255,255,0.1); border-radius: 8px; display: flex; align-items: center; justify-content: center; font-size: 18px; cursor: pointer; }
      .fx-rpg-slot.active { border-color: #d97706; box-shadow: 0 0 10px rgba(217,119,6,0.5); }`,
    js: `// RPG inv active`
  },

  'tactical-hud-crosshair': {
    html: `
      <div class="fx-tac-hud">
        <div class="fx-hud-reticle">+</div>
        <div class="fx-hud-meta">
          <span>AMMO: 30 / 120</span>
          <span>RANGE: 480M</span>
        </div>
      </div>`,
    css: `
      .fx-tac-hud { background: rgba(239, 68, 68, 0.08); border: 1px solid rgba(239, 68, 68, 0.3); border-radius: 14px; padding: 14px; display: flex; flex-direction: column; align-items: center; gap: 8px; font-family: monospace; }
      .fx-hud-reticle { font-size: 28px; font-weight: 800; color: #ef4444; text-shadow: 0 0 10px #ef4444; }
      .fx-hud-meta { display: flex; justify-content: space-between; width: 100%; font-size: 10.5px; color: #cbd5e1; }`,
    js: `// Tactical HUD active`
  },

  'arcade-crt-scanline': {
    html: `
      <div class="fx-arcade-crt">
        <span class="fx-insert-coin">INSERT COIN (02)</span>
        <span class="fx-hi-score">HIGH SCORE: 999.990</span>
      </div>`,
    css: `
      .fx-arcade-crt { background: rgba(56, 189, 248, 0.08); border: 1px solid rgba(56, 189, 248, 0.3); border-radius: 14px; padding: 14px; text-align: center; font-family: monospace; }
      .fx-insert-coin { font-size: 14px; font-weight: 800; color: #38bdf8; display: block; animation: fxPulse 1s infinite; }
      .fx-hi-score { font-size: 10.5px; color: #cbd5e1; display: block; margin-top: 4px; }`,
    js: `// Arcade active`
  },

  'bracket-championship-path': {
    html: `
      <div class="fx-bracket-box">
        <div class="fx-br-match"><span>Semifinal A: Team Neon (2)</span></div>
        <div class="fx-br-match active"><span>Grand Final: World Trophy (1st)</span></div>
      </div>`,
    css: `
      .fx-bracket-box { background: rgba(168, 85, 247, 0.08); border: 1px solid rgba(168, 85, 247, 0.3); border-radius: 14px; padding: 12px; display: flex; flex-direction: column; gap: 6px; }
      .fx-br-match { background: rgba(0,0,0,0.4); padding: 6px 10px; border-radius: 6px; font-size: 11px; color: #cbd5e1; font-weight: 600; }
      .fx-br-match.active { border: 1px solid #a855f7; color: #d8b4fe; font-weight: 800; }`,
    js: `// Bracket active`
  },

  'guild-voice-speaking': {
    html: `
      <div class="fx-voice-guild">
        <div class="fx-v-user active"><span>👤 ProGamer_99 (Bicara...)</span></div>
        <div class="fx-v-user"><span>👤 Striker_Ace</span></div>
      </div>`,
    css: `
      .fx-voice-guild { display: flex; gap: 8px; background: rgba(34, 197, 94, 0.08); border: 1px solid rgba(34, 197, 94, 0.3); border-radius: 14px; padding: 12px; }
      .fx-v-user { background: rgba(0,0,0,0.4); padding: 6px 10px; border-radius: 6px; font-size: 11px; color: #cbd5e1; }
      .fx-v-user.active { border: 1px solid #22c55e; color: #86efac; box-shadow: 0 0 10px rgba(34,197,94,0.4); }`,
    js: `// Voice active`
  },

  'space-cockpit-gyro': {
    html: `
      <div class="fx-space-hud">
        <div class="fx-gyro-line">------ [ HORIZON ] ------</div>
        <div class="fx-warp-meter">Warp Drive: 98% Siap</div>
      </div>`,
    css: `
      .fx-space-hud { background: rgba(6, 182, 212, 0.08); border: 1px solid rgba(6, 182, 212, 0.3); border-radius: 14px; padding: 14px; text-align: center; font-family: monospace; }
      .fx-gyro-line { font-size: 12px; font-weight: 800; color: #06b6d4; }
      .fx-warp-meter { font-size: 11px; color: #cbd5e1; margin-top: 4px; }`,
    js: `// Space HUD active`
  },

  'anime-dialog-typewriter': {
    html: `
      <div class="fx-anime-box">
        <span class="fx-char-name">Aiko (Ketua Osis):</span>
        <div class="fx-char-msg">"Selamat datang kembali! Mari selesaikan misi hari ini."</div>
      </div>`,
    css: `
      .fx-anime-box { background: rgba(244, 63, 94, 0.08); border: 1px solid rgba(244, 63, 94, 0.3); border-radius: 14px; padding: 12px; }
      .fx-char-name { font-size: 11px; font-weight: 800; color: #f43f5e; display: block; margin-bottom: 4px; }
      .fx-char-msg { font-size: 11.5px; color: #cbd5e1; font-style: italic; }`,
    js: `// Anime active`
  },

  'speedrun-split-clock': {
    html: `
      <div class="fx-split-timer">
        <span class="fx-split-num" id="fx-sr-clock">00:14:23.84</span>
        <span class="fx-split-delta">-00:01.42 (Di Depan Rekor Dunia)</span>
      </div>`,
    css: `
      .fx-split-timer { background: rgba(234, 179, 8, 0.08); border: 1px solid rgba(234, 179, 8, 0.3); border-radius: 14px; padding: 14px; text-align: center; font-family: monospace; }
      .fx-split-num { font-size: 22px; font-weight: 800; color: #eab308; display: block; }
      .fx-split-delta { font-size: 10.5px; color: #22c55e; font-weight: 700; display: block; margin-top: 4px; }`,
    js: `
      const sc = document.getElementById('fx-sr-clock');
      let tms = 14 * 60000 + 23840;
      setInterval(() => {
        tms += 41;
        const m = Math.floor(tms / 60000);
        const s = Math.floor((tms % 60000) / 1000);
        const ms = Math.floor((tms % 1000) / 10);
        if (sc) sc.textContent = \`00:\${String(m).padStart(2,'0')}:\${String(s).padStart(2,'0')}.\${String(ms).padStart(2,'0')}\`;
      }, 41);`
  },

  'mech-armor-telemetry': {
    html: `
      <div class="fx-mech-box">
        <div class="fx-m-stat"><span>Perisai Energi: 100%</span><span>Reaktor Inti: Stabil</span></div>
        <div class="fx-m-stat"><span>Integritas Armor: 94%</span><span>Persenjataan: Siap</span></div>
      </div>`,
    css: `
      .fx-mech-box { background: rgba(249, 115, 22, 0.08); border: 1px solid rgba(249, 115, 22, 0.3); border-radius: 14px; padding: 12px; display: flex; flex-direction: column; gap: 6px; font-family: monospace; font-size: 11px; color: #fed7aa; }
      .fx-m-stat { display: flex; justify-content: space-between; }`,
    js: `// Mech active`
  },

  // ==================== DOMAIN 7: CORPORATE & ENTERPRISE (061 - 070) ====================
  'executive-ebitda-bars': {
    html: `
      <div class="fx-ebitda-box">
        <div class="fx-eb-top"><span>EBITDA KUARATAL: +24.8%</span><span>DIVIDEN: 4.2%</span></div>
        <div class="fx-eb-bars">
          <span style="height: 40%;"></span><span style="height: 55%;"></span><span style="height: 70%;"></span><span style="height: 90%; background: #c5a059;"></span>
        </div>
      </div>`,
    css: `
      .fx-ebitda-box { background: rgba(197, 160, 89, 0.08); border: 1px solid rgba(197, 160, 89, 0.3); border-radius: 14px; padding: 14px; display: flex; flex-direction: column; gap: 8px; }
      .fx-eb-top { display: flex; justify-content: space-between; font-size: 10.5px; font-weight: 800; color: #c5a059; letter-spacing: 1px; }
      .fx-eb-bars { display: flex; justify-content: space-around; align-items: flex-end; height: 38px; }
      .fx-eb-bars span { width: 14px; background: rgba(255,255,255,0.2); border-radius: 2px; }`,
    js: `// EBITDA active`
  },

  'legal-wax-ribbon': {
    html: `
      <div class="fx-wax-ribbon">
        <span class="fx-wax-seal">🔴 SEGEL RESMI</span>
        <span class="fx-legal-text">Perjanjian Terverifikasi Notaris Akta No. 892</span>
      </div>`,
    css: `
      .fx-wax-ribbon { background: rgba(220, 38, 38, 0.08); border: 1px solid rgba(220, 38, 38, 0.3); border-radius: 14px; padding: 14px; display: flex; align-items: center; gap: 12px; }
      .fx-wax-seal { font-size: 12px; font-weight: 800; color: #f87171; }
      .fx-legal-text { font-size: 11px; color: #cbd5e1; }`,
    js: `// Legal wax active`
  },

  'compliance-checklist-trust': {
    html: `
      <div class="fx-soc2-badge">
        <div class="fx-soc-item"><span>✓ ISO 27001 Terverifikasi</span></div>
        <div class="fx-soc-item"><span>✓ SOC-2 Tipe II Terakreditasi</span></div>
      </div>`,
    css: `
      .fx-soc2-badge { display: flex; justify-content: space-between; background: rgba(16, 185, 129, 0.08); border: 1px solid rgba(16, 185, 129, 0.3); border-radius: 14px; padding: 12px; font-size: 11px; color: #86efac; font-weight: 700; }`,
    js: `// Compliance active`
  },

  'hr-onboarding-stepper': {
    html: `
      <div class="fx-hr-steps">
        <div class="fx-hr-step done"><span>1. Dokumen</span></div>
        <div class="fx-hr-step active"><span>2. Akses IT</span></div>
        <div class="fx-hr-step"><span>3. Orientasi</span></div>
      </div>`,
    css: `
      .fx-hr-steps { display: flex; justify-content: space-between; background: rgba(99, 102, 241, 0.08); border: 1px solid rgba(99, 102, 241, 0.3); border-radius: 14px; padding: 12px; font-size: 11px; }
      .fx-hr-step { color: #94a3b8; }
      .fx-hr-step.done { color: #10b981; font-weight: 700; }
      .fx-hr-step.active { color: #6366f1; font-weight: 800; }`,
    js: `// HR stepper active`
  },

  'vessel-cargo-route': {
    html: `
      <div class="fx-cargo-vessel">
        <span class="fx-vessel-title">KONTEN: #MSCU-892104</span>
        <span class="fx-vessel-route">Rute: Rotterdam → Singapura (Dalam Perjalanan)</span>
      </div>`,
    css: `
      .fx-cargo-vessel { background: rgba(2, 132, 199, 0.08); border: 1px solid rgba(2, 132, 199, 0.3); border-radius: 14px; padding: 14px; text-align: center; }
      .fx-vessel-title { font-family: monospace; font-size: 12px; font-weight: 800; color: #38bdf8; display: block; }
      .fx-vessel-route { font-size: 11px; color: #cbd5e1; display: block; margin-top: 4px; }`,
    js: `// Vessel cargo active`
  },

  'floorplan-room-inspector': {
    html: `
      <div class="fx-floorplan-box">
        <span>DENAH SUITE 4.850 SQ FT</span>
        <span style="color: #d97706; font-weight: 700;">Sky Lounge & Kolam Apung</span>
      </div>`,
    css: `
      .fx-floorplan-box { background: rgba(217, 119, 6, 0.08); border: 1px solid rgba(217, 119, 6, 0.3); border-radius: 14px; padding: 14px; display: flex; justify-content: space-between; font-size: 11.5px; color: #cbd5e1; }`,
    js: `// Floorplan active`
  },

  'bcg-matrix-quadrant': {
    html: `
      <div class="fx-bcg-mat">
        <div class="fx-bcg-quad star">★ Stars (Pertumbuhan Tinggi)</div>
        <div class="fx-bcg-quad cow">💰 Cash Cows (Pendapatan Stabil)</div>
      </div>`,
    css: `
      .fx-bcg-mat { display: grid; grid-template-columns: 1fr 1fr; gap: 8px; background: rgba(139, 92, 246, 0.08); border: 1px solid rgba(139, 92, 246, 0.3); border-radius: 14px; padding: 12px; font-size: 10.5px; color: #cbd5e1; font-weight: 600; }`,
    js: `// BCG active`
  },

  'grid-telemetry-frequency': {
    html: `
      <div class="fx-grid-telem">
        <span>FREKUENSI DAYA: 50.01 Hz (STABIL)</span>
        <span style="color: #eab308; font-weight: 800;">4.820 MW TOTAL SUPPLY</span>
      </div>`,
    css: `
      .fx-grid-telem { display: flex; justify-content: space-between; background: rgba(234, 179, 8, 0.08); border: 1px solid rgba(234, 179, 8, 0.3); border-radius: 14px; padding: 12px; font-family: monospace; font-size: 11px; color: #cbd5e1; }`,
    js: `// Grid telem active`
  },

  'factory-oee-conveyor': {
    html: `
      <div class="fx-oee-box">
        <span>EFISIENSI PABRIK (OEE): 92.4%</span>
        <span style="color: #14b8a6; font-weight: 800;">Lini Perakitan Aktif</span>
      </div>`,
    css: `
      .fx-oee-box { display: flex; justify-content: space-between; background: rgba(20, 184, 166, 0.08); border: 1px solid rgba(20, 184, 166, 0.3); border-radius: 14px; padding: 12px; font-size: 11.5px; color: #cbd5e1; font-weight: 700; }`,
    js: `// OEE active`
  },

  'egov-hologram-nik': {
    html: `
      <div class="fx-egov-hologram">
        <span class="fx-nik-status">🇮🇩 IDENTITAS DIGITAL RESMI</span>
        <span class="fx-nik-verified">KTP-EL & Tanda Tangan Kriptografi Sah</span>
      </div>`,
    css: `
      .fx-egov-hologram { background: rgba(225, 29, 72, 0.08); border: 1px solid rgba(225, 29, 72, 0.3); border-radius: 14px; padding: 14px; text-align: center; }
      .fx-nik-status { font-size: 12px; font-weight: 800; color: #f87171; display: block; }
      .fx-nik-verified { font-size: 11px; color: #cbd5e1; display: block; margin-top: 4px; }`,
    js: `// Egov active`
  },

  // ==================== DOMAIN 8: KESEHATAN & MEDIS (071 - 080) ====================
  'ecg-heartbeat-canvas': {
    html: `
      <div class="fx-ecg-monitor">
        <div class="fx-ecg-meta">
          <span>ICU MONITOR BED #04</span>
          <span style="color: #22c55e; font-weight: 800;">72 BPM • SpO2 99%</span>
        </div>
        <div class="fx-ecg-line">/\_/\__/\_/\__/\_/\__/\_</div>
      </div>`,
    css: `
      .fx-ecg-monitor { background: rgba(34, 197, 94, 0.08); border: 1px solid rgba(34, 197, 94, 0.3); border-radius: 14px; padding: 12px; font-family: monospace; }
      .fx-ecg-meta { display: flex; justify-content: space-between; font-size: 11px; margin-bottom: 6px; }
      .fx-ecg-line { font-size: 16px; color: #22c55e; font-weight: 800; letter-spacing: 2px; }`,
    js: `// ECG active`
  },

  'fitness-concentric-rings': {
    html: `
      <div class="fx-rings-box">
        <div class="fx-ring-row">
          <span>Gerak: 640 / 800 kkal</span>
          <span style="color: #ef4444; font-weight: 800;">80%</span>
        </div>
        <div class="fx-ring-row">
          <span>Latihan: 45 / 30 mnt</span>
          <span style="color: #22c55e; font-weight: 800;">✓ Tuntas</span>
        </div>
      </div>`,
    css: `
      .fx-rings-box { background: rgba(239, 68, 68, 0.08); border: 1px solid rgba(239, 68, 68, 0.3); border-radius: 14px; padding: 12px; display: flex; flex-direction: column; gap: 6px; font-size: 11.5px; color: #cbd5e1; }
      .fx-ring-row { display: flex; justify-content: space-between; }`,
    js: `// Rings active`
  },

  'dental-arch-inspector': {
    html: `
      <div class="fx-dental-arch">
        <span>LENGKUNG GIGI ANATOMIS</span>
        <span style="color: #06b6d4; font-weight: 700;">Shade B1 • Whitening Terverifikasi</span>
      </div>`,
    css: `
      .fx-dental-arch { display: flex; justify-content: space-between; background: rgba(6, 182, 212, 0.08); border: 1px solid rgba(6, 182, 212, 0.3); border-radius: 14px; padding: 12px; font-size: 11px; color: #cbd5e1; }`,
    js: `// Dental active`
  },

  'rx-bottle-refill': {
    html: `
      <div class="fx-rx-card">
        <span>RESEP DIGITAL: #RX-89410</span>
        <span style="color: #3b82f6; font-weight: 700;">Tersisa 2 dari 3 Refill Resmi</span>
      </div>`,
    css: `
      .fx-rx-card { display: flex; justify-content: space-between; background: rgba(59, 130, 246, 0.08); border: 1px solid rgba(59, 130, 246, 0.3); border-radius: 14px; padding: 12px; font-size: 11px; color: #cbd5e1; }`,
    js: `// Rx active`
  },

  'mindful-breathing-orb': {
    html: `
      <div class="fx-breath-orb">
        <span class="fx-orb-circle">○</span>
        <span class="fx-breath-guide">Tarik Nafas (4 Detik) ... Hembuskan Perlahan</span>
      </div>`,
    css: `
      .fx-breath-orb { background: rgba(168, 85, 247, 0.08); border: 1px solid rgba(168, 85, 247, 0.3); border-radius: 14px; padding: 14px; display: flex; flex-direction: column; align-items: center; gap: 8px; }
      .fx-orb-circle { font-size: 24px; color: #a855f7; animation: fxPulse 4s infinite ease-in-out; }
      .fx-breath-guide { font-size: 11.5px; color: #cbd5e1; }`,
    js: `// Breathing active`
  },

  'telehealth-waiting-lobby': {
    html: `
      <div class="fx-tele-lobby">
        <span>RUANG TUNGGU DOKTER SPESIALIS</span>
        <span style="color: #10b981; font-weight: 800;">Giliran Anda: Nomor #01 (Segera)</span>
      </div>`,
    css: `
      .fx-tele-lobby { display: flex; justify-content: space-between; background: rgba(16, 185, 129, 0.08); border: 1px solid rgba(16, 185, 129, 0.3); border-radius: 14px; padding: 12px; font-size: 11px; color: #cbd5e1; }`,
    js: `// Telehealth active`
  },

  'nutrition-macros-bars': {
    html: `
      <div class="fx-macro-box">
        <div class="fx-macro-row"><span>Protein: 165g</span><span style="color: #84cc16;">✓ 100%</span></div>
        <div class="fx-macro-row"><span>Karbohidrat: 220g</span><span>Lemak Sehat: 60g</span></div>
      </div>`,
    css: `
      .fx-macro-box { background: rgba(132, 204, 22, 0.08); border: 1px solid rgba(132, 204, 22, 0.3); border-radius: 14px; padding: 12px; display: flex; flex-direction: column; gap: 6px; font-size: 11px; color: #cbd5e1; }
      .fx-macro-row { display: flex; justify-content: space-between; }`,
    js: `// Macro active`
  },

  'blood-lab-markers': {
    html: `
      <div class="fx-blood-markers">
        <span>Hemoglobin: 14.8 g/dL (NORMAL)</span>
        <span style="color: #e11d48; font-weight: 700;">Glukosa Puasa: 88 mg/dL</span>
      </div>`,
    css: `
      .fx-blood-markers { display: flex; justify-content: space-between; background: rgba(225, 29, 72, 0.08); border: 1px solid rgba(225, 29, 72, 0.3); border-radius: 14px; padding: 12px; font-size: 11px; color: #cbd5e1; }`,
    js: `// Blood lab active`
  },

  'snellen-acuity-chart': {
    html: `
      <div class="fx-snellen-box">
        <div class="fx-snellen-line">E  F P  T O Z  L P E D</div>
        <span class="fx-snellen-sub">Ketajaman Visual 20/20 Optimal</span>
      </div>`,
    css: `
      .fx-snellen-box { background: rgba(56, 189, 248, 0.08); border: 1px solid rgba(56, 189, 248, 0.3); border-radius: 14px; padding: 12px; text-align: center; }
      .fx-snellen-line { font-family: monospace; font-size: 16px; font-weight: 800; letter-spacing: 6px; color: #fff; }
      .fx-snellen-sub { font-size: 10.5px; color: #38bdf8; display: block; margin-top: 4px; }`,
    js: `// Snellen active`
  },

  'zen-stone-ripples': {
    html: `
      <div class="fx-zen-garden">
        <span>🪨 KESEIMBANGAN ASANA YOGA</span>
        <span style="color: #f43f5e; font-weight: 700;">Pikiran Hening & Tenang</span>
      </div>`,
    css: `
      .fx-zen-garden { display: flex; justify-content: space-between; background: rgba(244, 63, 94, 0.08); border: 1px solid rgba(244, 63, 94, 0.3); border-radius: 14px; padding: 12px; font-size: 11px; color: #cbd5e1; }`,
    js: `// Zen active`
  },

  // ==================== DOMAIN 9: TRAVEL & HOSPITALITY (081 - 090) ====================
  'boarding-pass-flip': {
    html: `
      <div class="fx-bpass-ticket">
        <div class="fx-bp-flt"><span>FLIGHT SQ-321</span><span>SIN ➔ LHR</span></div>
        <div class="fx-bp-seat">GATE: B12 • FIRST CLASS SEAT 01A</div>
      </div>`,
    css: `
      .fx-bpass-ticket { background: rgba(212, 175, 55, 0.08); border: 1px solid rgba(212, 175, 55, 0.4); border-radius: 14px; padding: 12px; display: flex; flex-direction: column; gap: 6px; }
      .fx-bp-flt { display: flex; justify-content: space-between; font-weight: 800; font-size: 12px; color: #d4af37; }
      .fx-bp-seat { font-family: monospace; font-size: 11px; color: #fff; }`,
    js: `// Boarding pass active`
  },

  'resort-villa-controls': {
    html: `
      <div class="fx-villa-box">
        <span>VILA APUNG SAMUDRA #08</span>
        <span style="color: #06b6d4; font-weight: 800;">Suhu Kolam 28°C • Pelayan 24 Jam</span>
      </div>`,
    css: `
      .fx-villa-box { display: flex; justify-content: space-between; background: rgba(6, 182, 212, 0.08); border: 1px solid rgba(6, 182, 212, 0.3); border-radius: 14px; padding: 12px; font-size: 11px; color: #cbd5e1; }`,
    js: `// Villa active`
  },

  'supercar-tachometer-rev': {
    html: `
      <div class="fx-supercar-tacho">
        <span class="fx-tacho-rpm">8.200 RPM</span>
        <span class="fx-tacho-sub">0-100 KM/H: 2.8 DETIK • 720 HP</span>
      </div>`,
    css: `
      .fx-supercar-tacho { background: rgba(239, 68, 68, 0.08); border: 1px solid rgba(239, 68, 68, 0.3); border-radius: 14px; padding: 12px; text-align: center; font-family: monospace; }
      .fx-tacho-rpm { font-size: 20px; font-weight: 800; color: #ef4444; display: block; }
      .fx-tacho-sub { font-size: 10.5px; color: #cbd5e1; display: block; margin-top: 4px; }`,
    js: `// Supercar active`
  },

  'bullet-train-progress': {
    html: `
      <div class="fx-train-route">
        <span>SHINKANSEN 350 KM/JAM</span>
        <span style="color: #10b981; font-weight: 800;">Tokyo ➔ Kyoto (Tiba: 14:15)</span>
      </div>`,
    css: `
      .fx-train-route { display: flex; justify-content: space-between; background: rgba(16, 185, 129, 0.08); border: 1px solid rgba(16, 185, 129, 0.3); border-radius: 14px; padding: 12px; font-size: 11px; color: #cbd5e1; font-weight: 700; }`,
    js: `// Train active`
  },

  'alpine-altimeter-topo': {
    html: `
      <div class="fx-alpine-meter">
        <span>ALTIMETER: 4.810M PUNCAK ALPEN</span>
        <span style="color: #38bdf8; font-weight: 700;">Suhu: -12°C • Oksigen 92%</span>
      </div>`,
    css: `
      .fx-alpine-meter { display: flex; justify-content: space-between; background: rgba(56, 189, 248, 0.08); border: 1px solid rgba(56, 189, 248, 0.3); border-radius: 14px; padding: 12px; font-size: 11px; color: #cbd5e1; }`,
    js: `// Alpine active`
  },

  'nautical-compass-heading': {
    html: `
      <div class="fx-yacht-compass">
        <span>KOMPAS NAUTIKAL: 240° SW</span>
        <span style="color: #818cf8; font-weight: 700;">Kecepatan: 22 Knots</span>
      </div>`,
    css: `
      .fx-yacht-compass { display: flex; justify-content: space-between; background: rgba(99, 102, 241, 0.08); border: 1px solid rgba(99, 102, 241, 0.3); border-radius: 14px; padding: 12px; font-size: 11px; color: #cbd5e1; }`,
    js: `// Yacht active`
  },

  'michelin-menu-bell': {
    html: `
      <div class="fx-michelin-card">
        <span>DEGUSTATION 9 COURSES</span>
        <span style="color: #eab308; font-weight: 800;">★★★ MICHELIN GUIDE</span>
      </div>`,
    css: `
      .fx-michelin-card { display: flex; justify-content: space-between; background: rgba(234, 179, 8, 0.08); border: 1px solid rgba(234, 179, 8, 0.3); border-radius: 14px; padding: 12px; font-size: 11px; color: #cbd5e1; }`,
    js: `// Michelin active`
  },

  'fastpass-hologram-ticket': {
    html: `
      <div class="fx-fastpass-card">
        <span>FASTPASS PRIORITAS UTAMA</span>
        <span style="color: #f97316; font-weight: 800;">Jalur Kilat: 14:30 - 15:00</span>
      </div>`,
    css: `
      .fx-fastpass-card { display: flex; justify-content: space-between; background: rgba(249, 115, 22, 0.08); border: 1px solid rgba(249, 115, 22, 0.3); border-radius: 14px; padding: 12px; font-size: 11px; color: #cbd5e1; }`,
    js: `// Fastpass active`
  },

  'safari-gps-beacons': {
    html: `
      <div class="fx-safari-box">
        <span>RADAR SATELIT RANGER SAVANA</span>
        <span style="color: #f59e0b; font-weight: 700;">Kawanan Singa Terdeteksi di Sektor 4</span>
      </div>`,
    css: `
      .fx-safari-box { display: flex; justify-content: space-between; background: rgba(245, 158, 11, 0.08); border: 1px solid rgba(245, 158, 11, 0.3); border-radius: 14px; padding: 12px; font-size: 11px; color: #cbd5e1; }`,
    js: `// Safari active`
  },

  'cruise-horizon-deck': {
    html: `
      <div class="fx-cruise-box">
        <span>KABIN BALKON DEK 12</span>
        <span style="color: #14b8a6; font-weight: 700;">Gala Dinner Bersama Kapten 19:30</span>
      </div>`,
    css: `
      .fx-cruise-box { display: flex; justify-content: space-between; background: rgba(20, 184, 166, 0.08); border: 1px solid rgba(20, 184, 166, 0.3); border-radius: 14px; padding: 12px; font-size: 11px; color: #cbd5e1; }`,
    js: `// Cruise active`
  },

  // ==================== DOMAIN 10: MEDIA & HIBURAN (091 - 100) ====================
  'cinema-velvet-stub': {
    html: `
      <div class="fx-cinema-stub">
        <span>IMAX LASER • THEATRE #01</span>
        <span style="color: #e11d48; font-weight: 800;">KURSI ROW E-14 (VIP BELUDRU)</span>
      </div>`,
    css: `
      .fx-cinema-stub { display: flex; justify-content: space-between; background: rgba(225, 29, 72, 0.08); border: 1px solid rgba(225, 29, 72, 0.3); border-radius: 14px; padding: 12px; font-size: 11px; color: #cbd5e1; }`,
    js: `// Cinema active`
  },

  'vinyl-turntable-spin': {
    html: `
      <div class="fx-turntable-box">
        <span>PIRINGAN HITAM VINYL HI-FI</span>
        <span style="color: #eab308; font-weight: 800;">33 ⅓ RPM • ANALOG STEREO</span>
      </div>`,
    css: `
      .fx-turntable-box { display: flex; justify-content: space-between; background: rgba(234, 179, 8, 0.08); border: 1px solid rgba(234, 179, 8, 0.3); border-radius: 14px; padding: 12px; font-size: 11px; color: #cbd5e1; }`,
    js: `// Turntable active`
  },

  'podcast-audio-waveform': {
    html: `
      <div class="fx-podcast-wave">
        <span>LIVE REKAMAN EPISODE #104</span>
        <span style="color: #a855f7; font-weight: 800;">|||||l||l|||l||||l| -14 LUFS</span>
      </div>`,
    css: `
      .fx-podcast-wave { display: flex; justify-content: space-between; background: rgba(168, 85, 247, 0.08); border: 1px solid rgba(168, 85, 247, 0.3); border-radius: 14px; padding: 12px; font-family: monospace; font-size: 11px; color: #cbd5e1; }`,
    js: `// Podcast active`
  },

  'manga-action-panels': {
    html: `
      <div class="fx-manga-box">
        <span>MANGA CHAPTER #142</span>
        <span style="color: #ef4444; font-weight: 800;">EFEK SFX: ドドドド (DODODO)</span>
      </div>`,
    css: `
      .fx-manga-box { display: flex; justify-content: space-between; background: rgba(239, 68, 68, 0.08); border: 1px solid rgba(239, 68, 68, 0.3); border-radius: 14px; padding: 12px; font-size: 11px; color: #cbd5e1; }`,
    js: `// Manga active`
  },

  'breaking-news-marquee': {
    html: `
      <div class="fx-news-bar">
        <span class="fx-news-badge">BREAKING NEWS</span>
        <span class="fx-news-ticker">Siaran Langsung Peluncuran Sistem 100 Modul Berhasil Sempurna...</span>
      </div>`,
    css: `
      .fx-news-bar { display: flex; align-items: center; gap: 8px; background: rgba(220, 38, 38, 0.08); border: 1px solid rgba(220, 38, 38, 0.3); border-radius: 14px; padding: 12px; font-size: 11px; }
      .fx-news-badge { background: #dc2626; color: #fff; font-weight: 800; padding: 2px 6px; border-radius: 4px; font-size: 10px; }
      .fx-news-ticker { color: #cbd5e1; overflow: hidden; white-space: nowrap; }`,
    js: `// News active`
  },

  'museum-spotlight-art': {
    html: `
      <div class="fx-art-spotlight">
        <span>LUKISAN CAT MINYAK TAHUN 1892</span>
        <span style="color: #d4af37; font-weight: 800;">Koleksi Mahakarya Galeri Nasional</span>
      </div>`,
    css: `
      .fx-art-spotlight { display: flex; justify-content: space-between; background: rgba(212, 175, 55, 0.08); border: 1px solid rgba(212, 175, 55, 0.3); border-radius: 14px; padding: 12px; font-size: 11px; color: #cbd5e1; }`,
    js: `// Art active`
  },

  'stadium-scoreboard-timer': {
    html: `
      <div class="fx-stadium-board">
        <span>BARCELONA 2 - 1 REAL MADRID</span>
        <span style="color: #22c55e; font-weight: 800;">88' MENIT PERTANDINGAN</span>
      </div>`,
    css: `
      .fx-stadium-board { display: flex; justify-content: space-between; background: rgba(34, 197, 94, 0.08); border: 1px solid rgba(34, 197, 94, 0.3); border-radius: 14px; padding: 12px; font-family: monospace; font-size: 11px; color: #cbd5e1; }`,
    js: `// Stadium active`
  },

  'broadway-dual-spotlight': {
    html: `
      <div class="fx-broadway-stage">
        <span>BROADWAY MUSICAL THEATRE</span>
        <span style="color: #f43f5e; font-weight: 800;">Pentas Utama Malam Ini 20:00</span>
      </div>`,
    css: `
      .fx-broadway-stage { display: flex; justify-content: space-between; background: rgba(244, 63, 94, 0.08); border: 1px solid rgba(244, 63, 94, 0.3); border-radius: 14px; padding: 12px; font-size: 11px; color: #cbd5e1; }`,
    js: `// Broadway active`
  },

  'radio-onair-lightbox': {
    html: `
      <div class="fx-radio-onair">
        <span class="fx-onair-lamp">● ON AIR</span>
        <span class="fx-radio-freq">FM 104.2 MHz STEREO</span>
      </div>`,
    css: `
      .fx-radio-onair { display: flex; justify-content: space-between; align-items: center; background: rgba(249, 115, 22, 0.08); border: 1px solid rgba(249, 115, 22, 0.3); border-radius: 14px; padding: 12px; }
      .fx-onair-lamp { background: #ef4444; color: #fff; font-weight: 800; font-size: 11px; padding: 3px 8px; border-radius: 4px; animation: fxPulse 1.2s infinite; }
      .fx-radio-freq { font-family: monospace; font-size: 11px; color: #cbd5e1; font-weight: 700; }`,
    js: `// Radio active`
  },

  'red-carpet-flashbulbs': {
    html: `
      <div class="fx-carpet-gala">
        <span>FESTIVAL FILM INTERNASIONAL</span>
        <span style="color: #eab308; font-weight: 800;">★ PALME D'OR 2026</span>
      </div>`,
    css: `
      .fx-carpet-gala { display: flex; justify-content: space-between; background: rgba(234, 179, 8, 0.08); border: 1px solid rgba(234, 179, 8, 0.3); border-radius: 14px; padding: 12px; font-size: 11px; color: #cbd5e1; }`,
    js: `// Red carpet active`
  }
};

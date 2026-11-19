// Definisi Widget Opening Effect: Domain 6 s/d Domain 10 (Modul 051 - 100)
const WIDGETS_DOMAIN_6_TO_10 = {
  // -------------------------------------------------------------
  // BAGAN 6: BAGAN GAMING & ESPORTS (051 - 060)
  // -------------------------------------------------------------
  crt_arcade_power_on: {
    html: `
      <div class="crt-stage">
        <div class="crt-line"></div>
        <div class="crt-content">
          <div class="insert-coin">INSERT COIN [02]</div>
          <div class="retro-title">ARCADE 1984</div>
        </div>
      </div>
    `,
    css: `
      .crt-stage { position: relative; width: 100%; height: 100%; display: flex; align-items: center; justify-content: center; background: #08060d; overflow: hidden; font-family: var(--font-family); }
      .crt-line { position: absolute; width: 100%; height: 2px; background: #fff; box-shadow: 0 0 20px #a855f7; animation: crtExpand 1.2s ease-out forwards; }
      @keyframes crtExpand { 0% { width: 0; height: 2px; opacity: 1; } 50% { width: 100%; height: 2px; opacity: 1; } 100% { width: 100%; height: 100%; opacity: 0; } }
      .crt-content { text-align: center; z-index: 5; }
      .insert-coin { font-size: 14px; color: #facc15; animation: coinBlink 0.8s infinite; margin-bottom: 12px; }
      @keyframes coinBlink { 50% { opacity: 0; } }
      .retro-title { font-size: 24px; font-weight: 900; color: #a855f7; text-shadow: 0 0 15px #a855f7; }
    `,
    js: `// CRT Arcade`
  },

  mecha_core_ignition: {
    html: `
      <div class="mecha-stage">
        <div class="mecha-reactor">
          <div class="plasma-core"></div>
          <div class="hud-reticle"></div>
        </div>
        <div class="mecha-status">TITAN CORE ONLINE // 100%</div>
      </div>
    `,
    css: `
      .mecha-stage { position: relative; width: 100%; height: 100%; display: flex; flex-direction: column; align-items: center; justify-content: center; }
      .mecha-reactor { width: 160px; height: 160px; border: 3px solid var(--accent-color); border-radius: 50%; position: relative; display: flex; align-items: center; justify-content: center; box-shadow: 0 0 40px var(--glow-color); }
      .plasma-core { width: 80px; height: 80px; border-radius: 50%; background: radial-gradient(circle, #fff, var(--accent-color)); animation: corePulse 1s infinite alternate; }
      @keyframes corePulse { 0% { transform: scale(0.85); box-shadow: 0 0 20px var(--accent-color); } 100% { transform: scale(1.15); box-shadow: 0 0 50px var(--accent-color); } }
      .hud-reticle { position: absolute; inset: -10px; border: 1px dashed var(--accent-color); border-radius: 50%; animation: spinReticle 6s linear infinite; }
      @keyframes spinReticle { 100% { transform: rotate(360deg); } }
      .mecha-status { margin-top: 25px; font-family: monospace; font-size: 11px; font-weight: 800; color: #fff; letter-spacing: 3px; }
    `,
    js: `// Mecha Core`
  },

  dragon_flame_incineration: {
    html: `
      <div class="dragon-stage">
        <div class="dragon-crest">🐉</div>
        <div class="flame-blast">
          <span class="fl f1"></span><span class="fl f2"></span><span class="fl f3"></span>
        </div>
        <div class="dragon-title">FANTASY INFERNO</div>
      </div>
    `,
    css: `
      .dragon-stage { position: relative; width: 100%; height: 100%; display: flex; flex-direction: column; align-items: center; justify-content: center; }
      .dragon-crest { font-size: 54px; z-index: 5; filter: drop-shadow(0 0 25px #f97316); }
      .flame-blast { position: absolute; display: flex; gap: 20px; }
      .fl { width: 15px; height: 60px; border-radius: 50% 50% 10% 10%; background: linear-gradient(to top, #ea580c, #fbbf24); animation: flameDance 0.8s ease-in-out infinite alternate; filter: blur(4px); }
      .fl.f1 { animation-delay: 0.1s; } .fl.f2 { height: 90px; animation-delay: 0.3s; } .fl.f3 { animation-delay: 0.2s; }
      @keyframes flameDance { 0% { transform: scaleY(0.8); } 100% { transform: scaleY(1.3); } }
      .dragon-title { margin-top: 30px; font-family: var(--font-family); font-size: 13px; font-weight: 800; letter-spacing: 4px; color: var(--accent-color); }
    `,
    js: `// Dragon Flame`
  },

  cyberpunk_kanji_glitch: {
    html: `
      <div class="kanji-stage">
        <div class="neon-kanji">電脳</div>
        <div class="cyber-sub">NEO TOKYO // GRID 054</div>
      </div>
    `,
    css: `
      .kanji-stage { position: relative; width: 100%; height: 100%; display: flex; flex-direction: column; align-items: center; justify-content: center; }
      .neon-kanji { font-size: 72px; font-weight: 900; color: #ff007f; text-shadow: 0 0 30px #ff007f, 0 0 60px #00f0ff; animation: kanjiGlitch 1.5s infinite; }
      @keyframes kanjiGlitch {
        0%, 100% { transform: none; opacity: 1; }
        92% { transform: skewX(-15deg); opacity: 0.8; }
        94% { transform: skewX(20deg) translate(-4px, 2px); }
        96% { transform: none; opacity: 1; }
      }
      .cyber-sub { font-family: monospace; font-size: 11px; font-weight: 700; color: #00f0ff; letter-spacing: 3px; margin-top: 15px; }
    `,
    js: `// Cyberpunk Kanji`
  },

  nvg_goggle_click: {
    html: `
      <div class="nvg-stage">
        <div class="nvg-viewfinder">
          <div class="nvg-tube left"></div>
          <div class="nvg-tube right"></div>
        </div>
        <div class="nvg-data">NIGHT VISION ACTIVATED // 530nm</div>
      </div>
    `,
    css: `
      .nvg-stage { position: relative; width: 100%; height: 100%; display: flex; flex-direction: column; align-items: center; justify-content: center; background: #020a04; }
      .nvg-viewfinder { display: flex; gap: 20px; }
      .nvg-tube { width: 120px; height: 120px; border-radius: 50%; border: 4px solid var(--accent-color); background: radial-gradient(circle, rgba(34,197,94,0.3), transparent 70%); box-shadow: 0 0 35px var(--glow-color); }
      .nvg-data { margin-top: 25px; font-family: monospace; font-size: 10px; font-weight: 700; color: var(--accent-color); letter-spacing: 2px; }
    `,
    js: `// NVG Goggle`
  },

  esports_pyro_fountain: {
    html: `
      <div class="pyro-stage">
        <div class="pyro-jets">
          <div class="jet left"><span class="sparks">✨</span></div>
          <div class="arena-logo">ESPORTS GRAND FINALS</div>
          <div class="jet right"><span class="sparks">✨</span></div>
        </div>
      </div>
    `,
    css: `
      .pyro-stage { position: relative; width: 100%; height: 100%; display: flex; align-items: center; justify-content: center; }
      .pyro-jets { display: flex; align-items: center; gap: 30px; }
      .jet { font-size: 36px; animation: sparkBounce 0.8s infinite alternate; }
      @keyframes sparkBounce { 0% { transform: translateY(0); } 100% { transform: translateY(-20px); } }
      .arena-logo { font-family: var(--font-family); font-size: 16px; font-weight: 900; color: #fff; letter-spacing: 3px; padding: 12px 24px; border: 2px solid var(--accent-color); border-radius: 8px; background: rgba(6,6,12,0.85); box-shadow: 0 0 30px var(--glow-color); }
    `,
    js: `// Esports Pyro`
  },

  loot_chest_beam_burst: {
    html: `
      <div class="loot-stage">
        <div class="chest-box">
          <div class="chest-lid"></div>
          <div class="chest-body">
            <span class="lock">🔒</span>
          </div>
        </div>
        <div class="golden-rays"></div>
        <div class="loot-title">LEGENDARY REWARD</div>
      </div>
    `,
    css: `
      .loot-stage { position: relative; width: 100%; height: 100%; display: flex; flex-direction: column; align-items: center; justify-content: center; }
      .chest-box { position: relative; width: 140px; height: 100px; }
      .chest-lid { position: absolute; top: 0; width: 140px; height: 40px; background: #78350f; border: 2px solid var(--accent-color); border-radius: 20px 20px 0 0; }
      .chest-body { position: absolute; bottom: 0; width: 140px; height: 60px; background: #451a03; border: 2px solid var(--accent-color); border-radius: 0 0 8px 8px; display: flex; align-items: center; justify-content: center; }
      .lock { font-size: 18px; }
      .loot-title { margin-top: 30px; font-family: var(--font-family); font-size: 12px; font-weight: 800; letter-spacing: 3px; color: var(--accent-color); }
    `,
    js: `// Loot Chest`
  },

  space_warp_starfield: {
    html: `
      <div class="warp-stage">
        <div class="star-streak s-1"></div>
        <div class="star-streak s-2"></div>
        <div class="star-streak s-3"></div>
        <div class="warp-badge">WARP SPEED 9.9</div>
      </div>
    `,
    css: `
      .warp-stage { position: relative; width: 100%; height: 100%; display: flex; align-items: center; justify-content: center; overflow: hidden; }
      .star-streak { position: absolute; background: linear-gradient(90deg, transparent, #fff, transparent); height: 2px; border-radius: 1px; animation: starWarp 1s linear infinite; }
      .star-streak.s-1 { width: 150px; top: 30%; animation-delay: 0.2s; }
      .star-streak.s-2 { width: 220px; top: 50%; animation-delay: 0.5s; }
      .star-streak.s-3 { width: 180px; top: 70%; animation-delay: 0.8s; }
      @keyframes starWarp { 0% { transform: translateX(200px) scaleX(0.2); opacity: 0; } 50% { opacity: 1; } 100% { transform: translateX(-300px) scaleX(2); opacity: 0; } }
      .warp-badge { z-index: 10; font-family: var(--font-family); font-size: 13px; font-weight: 900; color: var(--accent-color); letter-spacing: 4px; }
    `,
    js: `// Space Warp`
  },

  ninja_smoke_bomb: {
    html: `
      <div class="smoke-stage">
        <div class="smoke-cloud sk1"></div>
        <div class="smoke-cloud sk2"></div>
        <div class="ninja-shuriken">🥷 SHADOW REVEAL</div>
      </div>
    `,
    css: `
      .smoke-stage { position: relative; width: 100%; height: 100%; display: flex; align-items: center; justify-content: center; }
      .smoke-cloud { position: absolute; border-radius: 50%; filter: blur(40px); opacity: 0.7; }
      .smoke-cloud.sk1 { width: 200px; height: 200px; background: #7e22ce; animation: smokeDisperse 2s ease forwards; }
      .smoke-cloud.sk2 { width: 160px; height: 160px; background: #c084fc; animation: smokeDisperse 2.2s ease forwards 0.2s; }
      @keyframes smokeDisperse { 0% { transform: scale(0.2); opacity: 1; } 100% { transform: scale(2); opacity: 0; } }
      .ninja-shuriken { z-index: 10; font-family: var(--font-family); font-size: 14px; font-weight: 800; color: #fff; letter-spacing: 3px; }
    `,
    js: `// Ninja Smoke`
  },

  pixel_block_demolition: {
    html: `
      <div class="pixel-stage">
        <div class="pixel-block-grid">
          <span class="px"></span><span class="px"></span><span class="px"></span>
          <span class="px"></span><span class="px"></span><span class="px"></span>
          <span class="px"></span><span class="px"></span><span class="px"></span>
        </div>
        <div class="stage-cleared">STAGE 01 READY</div>
      </div>
    `,
    css: `
      .pixel-stage { position: relative; width: 100%; height: 100%; display: flex; flex-direction: column; align-items: center; justify-content: center; font-family: var(--font-family); }
      .pixel-block-grid { display: grid; grid-template-columns: repeat(3, 24px); gap: 4px; }
      .px { width: 24px; height: 24px; background: #ec4899; border: 1px solid #fff; }
      .stage-cleared { margin-top: 25px; font-size: 11px; color: #eab308; letter-spacing: 2px; }
    `,
    js: `// Pixel Block`
  },

  // -------------------------------------------------------------
  // BAGAN 7: BAGAN CORPORATE & ENTERPRISE (061 - 070)
  // -------------------------------------------------------------
  skyscraper_glass_elevator: {
    html: `
      <div class="elevator-stage">
        <div class="elevator-cabin">
          <div class="floor-num">88</div>
          <div class="elevator-label">EXECUTIVE PENTHOUSE</div>
        </div>
      </div>
    `,
    css: `
      .elevator-stage { position: relative; width: 100%; height: 100%; display: flex; align-items: center; justify-content: center; }
      .elevator-cabin { width: 200px; height: 240px; background: rgba(15,23,42,0.85); border: 2px solid var(--accent-color); border-radius: 8px; backdrop-filter: blur(10px); display: flex; flex-direction: column; align-items: center; justify-content: center; box-shadow: 0 20px 50px rgba(0,0,0,0.8); }
      .floor-num { font-size: 54px; font-weight: 900; color: var(--accent-color); line-height: 1; }
      .elevator-label { font-size: 9px; font-weight: 700; color: #94a3b8; letter-spacing: 2px; margin-top: 12px; }
    `,
    js: `// Elevator`
  },

  mahogany_double_door: {
    html: `
      <div class="door-stage">
        <div class="door-leaf left"><span class="brass-knob left"></span></div>
        <div class="door-center-seal">BOARDROOM</div>
        <div class="door-leaf right"><span class="brass-knob right"></span></div>
      </div>
    `,
    css: `
      .door-stage { position: relative; width: 100%; height: 100%; display: flex; align-items: center; justify-content: center; overflow: hidden; perspective: 800px; }
      .door-leaf { width: 140px; height: 260px; background: #2b1810; border: 3px solid #78350f; position: relative; transition: transform 1.2s ease; }
      .door-leaf.left { transform-origin: left center; border-right: 1px solid #451a03; }
      .door-leaf.right { transform-origin: right center; border-left: 1px solid #451a03; }
      .brass-knob { position: absolute; top: 50%; width: 12px; height: 12px; border-radius: 50%; background: #d97706; }
      .brass-knob.left { right: 10px; } .brass-knob.right { left: 10px; }
      .door-center-seal { position: absolute; z-index: 10; font-family: var(--font-family); font-size: 11px; font-weight: 800; color: #fff; letter-spacing: 3px; background: #451a03; padding: 6px 14px; border: 1px solid #d97706; border-radius: 4px; }
      .opening-active .door-leaf.left { transform: rotateY(-75deg); }
      .opening-active .door-leaf.right { transform: rotateY(75deg); }
    `,
    js: `// Mahogany Door`
  },

  fountain_pen_flourish: {
    html: `
      <div class="pen-stage">
        <div class="pen-nib">✒️</div>
        <div class="cursive-sign">Signature Verified</div>
      </div>
    `,
    css: `
      .pen-stage { position: relative; width: 100%; height: 100%; display: flex; flex-direction: column; align-items: center; justify-content: center; }
      .pen-nib { font-size: 42px; transform: rotate(-45deg); animation: penWrite 1.5s ease-in-out infinite alternate; }
      @keyframes penWrite { 0% { transform: rotate(-45deg) translate(-20px, 0); } 100% { transform: rotate(-45deg) translate(20px, 0); } }
      .cursive-sign { font-family: var(--font-family); font-size: 32px; color: var(--accent-color); margin-top: 15px; }
    `,
    js: `// Fountain Pen`
  },

  smart_glass_electrochromic: {
    html: `
      <div class="smart-glass-stage">
        <div class="glass-pane">
          <div class="glass-text">PRIVACY SMART GLASS // 100% CLEAR</div>
        </div>
      </div>
    `,
    css: `
      .smart-glass-stage { position: relative; width: 100%; height: 100%; display: flex; align-items: center; justify-content: center; }
      .glass-pane { width: 280px; height: 180px; background: rgba(255,255,255,0.08); border: 2px solid rgba(255,255,255,0.2); border-radius: 10px; backdrop-filter: blur(2px); display: flex; align-items: center; justify-content: center; box-shadow: 0 15px 40px rgba(0,0,0,0.6); }
      .glass-text { font-family: var(--font-family); font-size: 10px; font-weight: 700; color: #fff; letter-spacing: 2px; }
    `,
    js: `// Smart Glass`
  },

  safe_dial_combination: {
    html: `
      <div class="safe-stage">
        <div class="safe-wheel">
          <div class="dial-num">42</div>
        </div>
        <div class="safe-tag">SECURITY CLEARANCE GRANTED</div>
      </div>
    `,
    css: `
      .safe-stage { position: relative; width: 100%; height: 100%; display: flex; flex-direction: column; align-items: center; justify-content: center; }
      .safe-wheel { width: 140px; height: 140px; border-radius: 50%; background: #1e293b; border: 4px solid #64748b; display: flex; align-items: center; justify-content: center; box-shadow: 0 0 35px rgba(0,0,0,0.8); animation: dialSpin 1.5s ease forwards; }
      @keyframes dialSpin { 0% { transform: rotate(-180deg); } 100% { transform: rotate(0); } }
      .dial-num { font-size: 28px; font-weight: 900; color: #fff; }
      .safe-tag { margin-top: 25px; font-family: monospace; font-size: 11px; color: #94a3b8; letter-spacing: 2px; }
    `,
    js: `// Safe Dial`
  },

  iso_audit_stamp_seal: {
    html: `
      <div class="iso-stage">
        <div class="iso-seal">
          <div class="iso-title">ISO/IEC 27001</div>
          <div class="iso-check">✓ CERTIFIED</div>
        </div>
      </div>
    `,
    css: `
      .iso-stage { position: relative; width: 100%; height: 100%; display: flex; align-items: center; justify-content: center; }
      .iso-seal { width: 160px; height: 160px; border-radius: 50%; border: 3px solid #10b981; background: rgba(6,16,23,0.9); display: flex; flex-direction: column; align-items: center; justify-content: center; box-shadow: 0 0 40px rgba(16,185,129,0.35); }
      .iso-title { font-size: 12px; font-weight: 800; color: #fff; letter-spacing: 2px; }
      .iso-check { font-size: 11px; font-weight: 800; color: #10b981; margin-top: 6px; }
    `,
    js: `// ISO Audit`
  },

  turbine_engine_spoolup: {
    html: `
      <div class="turbine-stage">
        <div class="turbine-cowl">
          <div class="turbine-blades"></div>
        </div>
        <div class="turbine-label">JET TURBINE SPOOL-UP</div>
      </div>
    `,
    css: `
      .turbine-stage { position: relative; width: 100%; height: 100%; display: flex; flex-direction: column; align-items: center; justify-content: center; }
      .turbine-cowl { width: 150px; height: 150px; border-radius: 50%; border: 4px solid var(--accent-color); display: flex; align-items: center; justify-content: center; box-shadow: 0 0 40px var(--glow-color); }
      .turbine-blades { width: 120px; height: 120px; border-radius: 50%; background: repeating-conic-gradient(#334155 0deg 30deg, #0f172a 30deg 60deg); animation: turbineSpin 0.4s linear infinite; }
      @keyframes turbineSpin { 100% { transform: rotate(360deg); } }
      .turbine-label { margin-top: 25px; font-family: monospace; font-size: 11px; font-weight: 700; color: #fff; letter-spacing: 2px; }
    `,
    js: `// Turbine Engine`
  },

  stock_bell_hammer: {
    html: `
      <div class="bell-hammer-stage">
        <div class="market-bell">🔔</div>
        <div class="bell-wave"></div>
        <div class="market-text">MARKET OPENING BELL</div>
      </div>
    `,
    css: `
      .bell-hammer-stage { position: relative; width: 100%; height: 100%; display: flex; flex-direction: column; align-items: center; justify-content: center; }
      .market-bell { font-size: 54px; animation: bellStrike 1s ease infinite alternate; }
      @keyframes bellStrike { 0% { transform: scale(0.9); } 100% { transform: scale(1.1); } }
      .market-text { margin-top: 25px; font-family: var(--font-family); font-size: 13px; font-weight: 800; letter-spacing: 4px; color: var(--accent-color); }
    `,
    js: `// Stock Bell`
  },

  marble_pillar_rise: {
    html: `
      <div class="marble-stage">
        <div class="pillar p-left"></div>
        <div class="atrium-hall">GRAND HEADQUARTERS</div>
        <div class="pillar p-right"></div>
      </div>
    `,
    css: `
      .marble-stage { position: relative; width: 100%; height: 100%; display: flex; align-items: center; justify-content: center; gap: 40px; }
      .pillar { width: 24px; height: 180px; background: linear-gradient(90deg, #94a3b8, #f8fafc, #94a3b8); border-radius: 4px; box-shadow: 0 10px 25px rgba(0,0,0,0.8); }
      .atrium-hall { font-family: var(--font-family); font-size: 14px; font-weight: 700; color: #fff; letter-spacing: 4px; }
    `,
    js: `// Marble Pillar`
  },

  annual_report_flip: {
    html: `
      <div class="report-stage">
        <div class="magazine-book">
          <div class="mag-cover">ANNUAL REPORT 2026</div>
        </div>
      </div>
    `,
    css: `
      .report-stage { position: relative; width: 100%; height: 100%; display: flex; align-items: center; justify-content: center; perspective: 800px; }
      .magazine-book { width: 180px; height: 240px; background: #1e3a8a; border: 2px solid #60a5fa; border-radius: 6px; display: flex; align-items: center; justify-content: center; box-shadow: 0 20px 45px rgba(0,0,0,0.9); transform: rotateY(-20deg); }
      .mag-cover { font-family: var(--font-family); font-size: 12px; font-weight: 800; color: #fff; letter-spacing: 2px; text-align: center; padding: 20px; }
    `,
    js: `// Annual Report`
  },

  // -------------------------------------------------------------
  // BAGAN 8: BAGAN KESEHATAN & MEDIS (071 - 080)
  // -------------------------------------------------------------
  cardiac_defib_shock: {
    html: `
      <div class="defib-stage">
        <div class="ecg-screen">
          <svg class="ecg-line" viewBox="0 0 300 100">
            <path d="M0,50 L80,50 L90,20 L105,80 L120,30 L130,60 L140,50 L300,50" fill="none" stroke="#10b981" stroke-width="3"/>
          </svg>
        </div>
        <div class="vitals-data">HEART RATE: 72 BPM // NORMAL SINUS</div>
      </div>
    `,
    css: `
      .defib-stage { position: relative; width: 100%; height: 100%; display: flex; flex-direction: column; align-items: center; justify-content: center; }
      .ecg-screen { width: 280px; height: 110px; background: #061c11; border: 2px solid #10b981; border-radius: 8px; display: flex; align-items: center; justify-content: center; box-shadow: 0 0 30px rgba(16,185,129,0.3); }
      .ecg-line { width: 100%; height: 100%; }
      .vitals-data { margin-top: 20px; font-family: monospace; font-size: 11px; font-weight: 700; color: #10b981; letter-spacing: 2px; }
    `,
    js: `// Cardiac Defib`
  },

  microscope_zoom_focus: {
    html: `
      <div class="microscope-stage">
        <div class="microscope-lens">
          <div class="cell c1"></div>
          <div class="cell c2"></div>
        </div>
        <div class="micro-label">PATHOLOGY 1000x FOCUS</div>
      </div>
    `,
    css: `
      .microscope-stage { position: relative; width: 100%; height: 100%; display: flex; flex-direction: column; align-items: center; justify-content: center; }
      .microscope-lens { width: 160px; height: 160px; border-radius: 50%; border: 4px solid var(--accent-color); background: radial-gradient(circle, #083344, #020617); position: relative; display: flex; align-items: center; justify-content: center; box-shadow: 0 0 35px var(--glow-color); }
      .cell { position: absolute; border-radius: 50%; background: #06b6d4; opacity: 0.7; }
      .cell.c1 { width: 40px; height: 40px; top: 30px; left: 40px; }
      .cell.c2 { width: 50px; height: 50px; bottom: 30px; right: 40px; }
      .micro-label { margin-top: 25px; font-family: monospace; font-size: 10px; font-weight: 700; color: #fff; letter-spacing: 2px; }
    `,
    js: `// Microscope Focus`
  },

  airlock_decon_mist: {
    html: `
      <div class="airlock-stage">
        <div class="airlock-doors">
          <div class="al-door left"></div>
          <div class="al-status">STERILE AIRLOCK</div>
          <div class="al-door right"></div>
        </div>
      </div>
    `,
    css: `
      .airlock-stage { position: relative; width: 100%; height: 100%; display: flex; align-items: center; justify-content: center; }
      .airlock-doors { width: 280px; height: 200px; display: flex; align-items: center; justify-content: space-between; position: relative; overflow: hidden; }
      .al-door { width: 130px; height: 100%; background: #1e293b; border: 2px solid var(--accent-color); }
      .al-status { position: absolute; z-index: 10; width: 100%; text-align: center; font-family: monospace; font-size: 11px; font-weight: 800; color: #fff; letter-spacing: 2px; }
    `,
    js: `// Airlock Decon`
  },

  capsule_split_sparkles: {
    html: `
      <div class="capsule-stage">
        <div class="capsule-body">
          <div class="cap-half white"></div>
          <div class="cap-half blue"></div>
        </div>
        <div class="healing-text">PHARMACY RX RELIEF</div>
      </div>
    `,
    css: `
      .capsule-stage { position: relative; width: 100%; height: 100%; display: flex; flex-direction: column; align-items: center; justify-content: center; }
      .capsule-body { width: 120px; height: 50px; border-radius: 25px; display: flex; overflow: hidden; box-shadow: 0 10px 30px rgba(0,0,0,0.8); animation: capsuleRotate 2s ease-in-out infinite alternate; }
      @keyframes capsuleRotate { 0% { transform: rotate(-15deg); } 100% { transform: rotate(15deg); } }
      .cap-half { flex: 1; height: 100%; }
      .cap-half.white { background: #f8fafc; }
      .cap-half.blue { background: #3b82f6; }
      .healing-text { margin-top: 30px; font-family: var(--font-family); font-size: 12px; font-weight: 700; letter-spacing: 3px; color: #fff; }
    `,
    js: `// Capsule Split`
  },

  hospital_blue_curtain: {
    html: `
      <div class="curtain-blue-stage">
        <div class="blue-curtain-drape">
          <div class="drape-fold"></div><div class="drape-fold"></div>
          <div class="drape-fold"></div><div class="drape-fold"></div>
        </div>
        <div class="patient-room">CLINICAL SUITE 075</div>
      </div>
    `,
    css: `
      .curtain-blue-stage { position: relative; width: 100%; height: 100%; display: flex; align-items: center; justify-content: center; }
      .blue-curtain-drape { position: absolute; inset: 0; background: #0369a1; display: flex; transition: transform 1.2s cubic-bezier(0.77, 0, 0.175, 1); }
      .drape-fold { flex: 1; height: 100%; background: linear-gradient(90deg, rgba(0,0,0,0.3), rgba(255,255,255,0.1) 50%, rgba(0,0,0,0.3)); }
      .patient-room { z-index: 2; font-family: var(--font-family); font-size: 14px; font-weight: 800; color: #fff; letter-spacing: 3px; }
      .opening-active .blue-curtain-drape { transform: translateX(-100%); }
    `,
    js: `// Hospital Blue Curtain`
  },

  ultrasound_doppler_ripple: {
    html: `
      <div class="ultrasound-stage">
        <div class="us-ripple ur1"></div>
        <div class="us-ripple ur2"></div>
        <div class="us-probe">SONOGRAPHY DOPPLER</div>
      </div>
    `,
    css: `
      .ultrasound-stage { position: relative; width: 100%; height: 100%; display: flex; flex-direction: column; align-items: center; justify-content: center; }
      .us-ripple { position: absolute; border: 2px solid var(--accent-color); border-radius: 50%; animation: dopplerExpand 2s infinite; }
      .us-ripple.ur1 { width: 120px; height: 120px; }
      .us-ripple.ur2 { width: 180px; height: 180px; animation-delay: 0.8s; }
      @keyframes dopplerExpand { 0% { transform: scale(0.5); opacity: 1; } 100% { transform: scale(1.4); opacity: 0; } }
      .us-probe { z-index: 5; font-family: monospace; font-size: 11px; font-weight: 700; color: #fff; letter-spacing: 2px; }
    `,
    js: `// Ultrasound Doppler`
  },

  dental_polish_spray: {
    html: `
      <div class="dental-stage">
        <div class="dental-handpiece">🪥</div>
        <div class="uv-beam"></div>
        <div class="smile-text">SMILE AESTHETICS</div>
      </div>
    `,
    css: `
      .dental-stage { position: relative; width: 100%; height: 100%; display: flex; flex-direction: column; align-items: center; justify-content: center; }
      .dental-handpiece { font-size: 42px; }
      .smile-text { margin-top: 25px; font-family: var(--font-family); font-size: 12px; font-weight: 800; letter-spacing: 3px; color: var(--accent-color); }
    `,
    js: `// Dental Polish`
  },

  eyeglass_lens_refraction: {
    html: `
      <div class="lens-stage">
        <div class="spectacle-frame">
          <div class="frame-rim left"><span class="clarity">20/20</span></div>
          <div class="frame-bridge"></div>
          <div class="frame-rim right"><span class="clarity">HD</span></div>
        </div>
        <div class="lens-label">CRYSTAL OPTICS</div>
      </div>
    `,
    css: `
      .lens-stage { position: relative; width: 100%; height: 100%; display: flex; flex-direction: column; align-items: center; justify-content: center; }
      .spectacle-frame { display: flex; align-items: center; }
      .frame-rim { width: 90px; height: 90px; border-radius: 50%; border: 3px solid var(--accent-color); background: rgba(20,184,166,0.15); display: flex; align-items: center; justify-content: center; box-shadow: 0 0 25px var(--glow-color); }
      .clarity { font-family: monospace; font-size: 14px; font-weight: 900; color: #fff; }
      .frame-bridge { width: 24px; height: 3px; background: var(--accent-color); }
      .lens-label { margin-top: 25px; font-family: var(--font-family); font-size: 11px; font-weight: 700; letter-spacing: 3px; color: #fff; }
    `,
    js: `// Eyeglass Lens`
  },

  zen_water_ripple: {
    html: `
      <div class="zen-stage">
        <div class="zen-drop"></div>
        <div class="ripple-ring r-1"></div>
        <div class="ripple-ring r-2"></div>
        <div class="zen-quote">MINDFUL PRESENCE</div>
      </div>
    `,
    css: `
      .zen-stage { position: relative; width: 100%; height: 100%; display: flex; flex-direction: column; align-items: center; justify-content: center; }
      .zen-drop { width: 8px; height: 12px; border-radius: 50% 50% 20% 20%; background: #5eead4; animation: dropFall 1.8s ease-in infinite; }
      @keyframes dropFall { 0% { transform: translateY(-40px); opacity: 1; } 60% { transform: translateY(0); opacity: 1; } 100% { opacity: 0; } }
      .ripple-ring { position: absolute; border: 1px solid #5eead4; border-radius: 50%; animation: zenRipple 1.8s ease-out infinite; }
      .ripple-ring.r-1 { width: 80px; height: 80px; }
      .ripple-ring.r-2 { width: 140px; height: 140px; animation-delay: 0.4s; }
      @keyframes zenRipple { 0% { transform: scale(0.2); opacity: 1; } 100% { transform: scale(1.5); opacity: 0; } }
      .zen-quote { margin-top: 80px; font-family: var(--font-family); font-size: 12px; font-weight: 700; letter-spacing: 4px; color: #fff; }
    `,
    js: `// Zen Water`
  },

  ambulance_strobe_siren: {
    html: `
      <div class="siren-stage">
        <div class="strobe red"></div>
        <div class="siren-hub">EMERGENCY SOS</div>
        <div class="strobe blue"></div>
      </div>
    `,
    css: `
      .siren-stage { position: relative; width: 100%; height: 100%; display: flex; align-items: center; justify-content: center; gap: 30px; }
      .strobe { width: 40px; height: 40px; border-radius: 50%; }
      .strobe.red { background: #ef4444; box-shadow: 0 0 35px #ef4444; animation: strobeFlash 0.3s infinite alternate; }
      .strobe.blue { background: #3b82f6; box-shadow: 0 0 35px #3b82f6; animation: strobeFlash 0.3s infinite alternate 0.15s; }
      @keyframes strobeFlash { 0% { opacity: 0.3; } 100% { opacity: 1; } }
      .siren-hub { font-family: var(--font-family); font-size: 14px; font-weight: 900; color: #fff; letter-spacing: 3px; }
    `,
    js: `// Ambulance Strobe`
  },

  // -------------------------------------------------------------
  // BAGAN 9: BAGAN TRAVEL & HOSPITALITY (081 - 090)
  // -------------------------------------------------------------
  cockpit_cloud_breakthrough: {
    html: `
      <div class="cockpit-stage">
        <div class="window-frame">
          <div class="horizon-sky"></div>
          <div class="cloud-layer"></div>
        </div>
        <div class="flight-status">FLIGHT FL380 // ON SCHEDULE</div>
      </div>
    `,
    css: `
      .cockpit-stage { position: relative; width: 100%; height: 100%; display: flex; flex-direction: column; align-items: center; justify-content: center; }
      .window-frame { width: 220px; height: 150px; border: 4px solid #334155; border-radius: 30px; overflow: hidden; position: relative; box-shadow: 0 0 40px rgba(0,0,0,0.8); }
      .horizon-sky { width: 100%; height: 60%; background: linear-gradient(to bottom, #0284c7, #38bdf8); }
      .cloud-layer { width: 100%; height: 40%; background: #fff; opacity: 0.9; }
      .flight-status { margin-top: 25px; font-family: monospace; font-size: 11px; font-weight: 700; color: #fff; letter-spacing: 2px; }
    `,
    js: `// Cockpit Breakthrough`
  },

  brass_compass_gyro_spin: {
    html: `
      <div class="compass-stage">
        <div class="compass-dial">
          <div class="compass-needle"></div>
          <span class="c-point n">N</span>
        </div>
        <div class="compass-title">TRUE NORTH NAVIGATION</div>
      </div>
    `,
    css: `
      .compass-stage { position: relative; width: 100%; height: 100%; display: flex; flex-direction: column; align-items: center; justify-content: center; }
      .compass-dial { width: 150px; height: 150px; border-radius: 50%; border: 4px solid var(--accent-color); background: radial-gradient(circle, #291a0c, #0c0804); position: relative; display: flex; align-items: center; justify-content: center; box-shadow: 0 0 35px var(--glow-color); }
      .compass-needle { width: 6px; height: 110px; background: linear-gradient(to bottom, #ef4444 50%, #3b82f6 50%); border-radius: 3px; animation: needleWiggle 2s ease-in-out infinite alternate; }
      @keyframes needleWiggle { 0% { transform: rotate(-20deg); } 100% { transform: rotate(20deg); } }
      .c-point.n { position: absolute; top: 6px; font-weight: 900; color: #ef4444; font-size: 12px; }
      .compass-title { margin-top: 25px; font-family: var(--font-family); font-size: 11px; font-weight: 700; letter-spacing: 3px; color: var(--accent-color); }
    `,
    js: `// Brass Compass`
  },

  palm_frond_breeze_parting: {
    html: `
      <div class="palm-stage">
        <div class="frond left">🌴</div>
        <div class="resort-title">MALDIVES RETREAT</div>
        <div class="frond right">🌴</div>
      </div>
    `,
    css: `
      .palm-stage { position: relative; width: 100%; height: 100%; display: flex; align-items: center; justify-content: center; gap: 30px; }
      .frond { font-size: 64px; animation: palmSway 2s ease-in-out infinite alternate; }
      .frond.left { animation-delay: 0.2s; }
      @keyframes palmSway { 0% { transform: rotate(-10deg); } 100% { transform: rotate(10deg); } }
      .resort-title { font-family: var(--font-family); font-size: 15px; font-weight: 800; color: #fff; letter-spacing: 4px; }
    `,
    js: `// Palm Frond`
  },

  shinkansen_tunnel_exit: {
    html: `
      <div class="train-stage">
        <div class="tunnel-mouth">
          <div class="train-nose">🚅</div>
        </div>
        <div class="speed-gauge">320 KM/H SPEED</div>
      </div>
    `,
    css: `
      .train-stage { position: relative; width: 100%; height: 100%; display: flex; flex-direction: column; align-items: center; justify-content: center; }
      .tunnel-mouth { width: 160px; height: 160px; border-radius: 50%; background: #0f172a; border: 4px solid #334155; display: flex; align-items: center; justify-content: center; overflow: hidden; }
      .train-nose { font-size: 54px; animation: trainRush 1.5s ease-out infinite; }
      @keyframes trainRush { 0% { transform: scale(0.2); opacity: 0; } 100% { transform: scale(1.5); opacity: 1; } }
      .speed-gauge { margin-top: 25px; font-family: monospace; font-size: 12px; font-weight: 900; color: #3b82f6; letter-spacing: 2px; }
    `,
    js: `// Shinkansen`
  },

  hotel_bell_chime: {
    html: `
      <div class="h-bell-stage">
        <div class="hotel-bell">🛎️</div>
        <div class="hotel-title">CONCIERGE AT YOUR SERVICE</div>
      </div>
    `,
    css: `
      .h-bell-stage { position: relative; width: 100%; height: 100%; display: flex; flex-direction: column; align-items: center; justify-content: center; }
      .hotel-bell { font-size: 64px; animation: bellChime 1.5s ease infinite alternate; }
      @keyframes bellChime { 0% { transform: scale(0.95); } 100% { transform: scale(1.05); } }
      .hotel-title { margin-top: 25px; font-family: var(--font-family); font-size: 12px; font-weight: 700; letter-spacing: 3px; color: var(--accent-color); }
    `,
    js: `// Hotel Bell`
  },

  passport_ink_slam: {
    html: `
      <div class="passport-stage">
        <div class="passport-page">
          <div class="visa-stamp">IMMIGRATION ENTRY<br><strong>PARIS // APPROVED</strong></div>
        </div>
      </div>
    `,
    css: `
      .passport-stage { position: relative; width: 100%; height: 100%; display: flex; align-items: center; justify-content: center; }
      .passport-page { width: 220px; height: 150px; background: #faf5ff; border-radius: 6px; padding: 20px; display: flex; align-items: center; justify-content: center; box-shadow: 0 15px 35px rgba(0,0,0,0.8); }
      .visa-stamp { border: 2px solid #a855f7; border-radius: 6px; padding: 12px; text-align: center; color: #7e22ce; font-family: monospace; font-size: 11px; transform: rotate(-5deg); animation: stampSlam 0.8s cubic-bezier(0.2, 0.8, 0.2, 1.2) forwards; }
      @keyframes stampSlam { 0% { transform: scale(2) rotate(-15deg); opacity: 0; } 100% { transform: scale(1) rotate(-5deg); opacity: 1; } }
    `,
    js: `// Passport Ink`
  },

  balloon_burner_flare: {
    html: `
      <div class="balloon-stage">
        <div class="balloon-basket">🧺</div>
        <div class="burner-fire">🔥</div>
        <div class="balloon-tag">CAPPADOCIA DAWN</div>
      </div>
    `,
    css: `
      .balloon-stage { position: relative; width: 100%; height: 100%; display: flex; flex-direction: column; align-items: center; justify-content: center; }
      .burner-fire { font-size: 42px; margin-bottom: 6px; animation: fireFlicker 0.6s infinite alternate; }
      @keyframes fireFlicker { 0% { transform: scale(0.9); } 100% { transform: scale(1.2); } }
      .balloon-basket { font-size: 32px; }
      .balloon-tag { margin-top: 25px; font-family: var(--font-family); font-size: 11px; font-weight: 700; letter-spacing: 3px; color: #fff; }
    `,
    js: `// Balloon Flare`
  },

  ocean_dive_deep_blue: {
    html: `
      <div class="dive-stage">
        <div class="diver-silhouette">🤿</div>
        <div class="dive-bubbles">
          <span class="db b1"></span><span class="db b2"></span>
        </div>
        <div class="dive-title">CORAL REEF EXPLORER</div>
      </div>
    `,
    css: `
      .dive-stage { position: relative; width: 100%; height: 100%; display: flex; flex-direction: column; align-items: center; justify-content: center; }
      .diver-silhouette { font-size: 48px; }
      .dive-bubbles .db { position: absolute; width: 8px; height: 8px; border-radius: 50%; background: #38bdf8; animation: bubbleRise 1.5s infinite; }
      .db.b1 { left: 45%; animation-delay: 0.3s; }
      .db.b2 { right: 45%; animation-delay: 0.8s; }
      @keyframes bubbleRise { 0% { transform: translateY(0); opacity: 1; } 100% { transform: translateY(-60px); opacity: 0; } }
      .dive-title { margin-top: 30px; font-family: var(--font-family); font-size: 12px; font-weight: 800; letter-spacing: 3px; color: #fff; }
    `,
    js: `// Ocean Dive`
  },

  leather_suitcase_clasp: {
    html: `
      <div class="suitcase-stage">
        <div class="vintage-suitcase">
          <div class="brass-clasp left"></div>
          <div class="suitcase-handle"></div>
          <div class="brass-clasp right"></div>
        </div>
        <div class="voyage-title">HERITAGE TRAVELS</div>
      </div>
    `,
    css: `
      .suitcase-stage { position: relative; width: 100%; height: 100%; display: flex; flex-direction: column; align-items: center; justify-content: center; }
      .vintage-suitcase { width: 220px; height: 140px; background: #3f2212; border: 3px solid #78350f; border-radius: 8px; position: relative; display: flex; justify-content: space-around; padding-top: 15px; box-shadow: 0 15px 40px rgba(0,0,0,0.8); }
      .brass-clasp { width: 18px; height: 32px; background: #d97706; border-radius: 3px; }
      .suitcase-handle { position: absolute; top: -15px; width: 60px; height: 20px; border: 3px solid #78350f; border-bottom: none; border-radius: 8px 8px 0 0; }
      .voyage-title { margin-top: 25px; font-family: var(--font-family); font-size: 11px; font-weight: 700; letter-spacing: 3px; color: #fff; }
    `,
    js: `// Suitcase Clasp`
  },

  cruise_horn_ocean_wake: {
    html: `
      <div class="cruise-stage">
        <div class="cruise-ship">🚢</div>
        <div class="ocean-wake"></div>
        <div class="cruise-text">TRANSATLANTIC VOYAGE</div>
      </div>
    `,
    css: `
      .cruise-stage { position: relative; width: 100%; height: 100%; display: flex; flex-direction: column; align-items: center; justify-content: center; }
      .cruise-ship { font-size: 64px; animation: shipRock 2s ease-in-out infinite alternate; }
      @keyframes shipRock { 0% { transform: rotate(-3deg); } 100% { transform: rotate(3deg); } }
      .cruise-text { margin-top: 25px; font-family: var(--font-family); font-size: 12px; font-weight: 800; letter-spacing: 4px; color: #fff; }
    `,
    js: `// Cruise Horn`
  },

  // -------------------------------------------------------------
  // BAGAN 10: BAGAN MEDIA & ENTERTAINMENT (091 - 100)
  // -------------------------------------------------------------
  film_projector_countdown: {
    html: `
      <div class="leader-stage">
        <div class="film-circle">
          <div class="film-num">3</div>
          <div class="leader-cross"></div>
        </div>
      </div>
    `,
    css: `
      .leader-stage { position: relative; width: 100%; height: 100%; display: flex; align-items: center; justify-content: center; background: #0d0d0d; }
      .film-circle { width: 160px; height: 160px; border-radius: 50%; border: 3px solid #fbbf24; position: relative; display: flex; align-items: center; justify-content: center; box-shadow: 0 0 35px rgba(251,191,36,0.3); }
      .film-num { font-family: monospace; font-size: 72px; font-weight: 900; color: #fbbf24; }
      .leader-cross { position: absolute; width: 100%; height: 2px; background: #fbbf24; }
      .leader-cross::after { content: ''; position: absolute; top: -80px; left: 50%; width: 2px; height: 160px; background: #fbbf24; }
    `,
    js: `// Film Countdown`
  },

  opera_curtains_rise: {
    html: `
      <div class="opera-stage">
        <div class="opera-drape">
          <div class="opera-tassel">🎭 BROADWAY PREMIERE</div>
        </div>
      </div>
    `,
    css: `
      .opera-stage { position: relative; width: 100%; height: 100%; display: flex; align-items: center; justify-content: center; overflow: hidden; }
      .opera-drape { position: absolute; inset: 0; background: #991b1b; display: flex; align-items: center; justify-content: center; transition: transform 1.5s cubic-bezier(0.77, 0, 0.175, 1); }
      .opera-tassel { font-family: var(--font-family); font-size: 16px; font-weight: 900; color: #fff; letter-spacing: 4px; }
      .opening-active .opera-drape { transform: translateY(-100%); }
    `,
    js: `// Opera Curtain`
  },

  on_air_neon_buzz: {
    html: `
      <div class="onair-stage">
        <div class="neon-box">
          <span class="onair-text">ON AIR</span>
        </div>
      </div>
    `,
    css: `
      .onair-stage { position: relative; width: 100%; height: 100%; display: flex; align-items: center; justify-content: center; }
      .neon-box { padding: 18px 40px; border: 4px solid #ef4444; border-radius: 8px; background: rgba(15,2,4,0.9); box-shadow: 0 0 40px #ef4444; }
      .onair-text { font-family: var(--font-family); font-size: 36px; font-weight: 900; color: #fff; letter-spacing: 6px; text-shadow: 0 0 20px #ef4444; }
    `,
    js: `// On Air Neon`
  },

  vinyl_needle_drop: {
    html: `
      <div class="vinyl-stage">
        <div class="vinyl-disc">
          <div class="vinyl-label">33 RPM</div>
        </div>
      </div>
    `,
    css: `
      .vinyl-stage { position: relative; width: 100%; height: 100%; display: flex; align-items: center; justify-content: center; }
      .vinyl-disc { width: 180px; height: 180px; border-radius: 50%; background: repeating-radial-gradient(#18181b, #18181b 3px, #27272a 4px); display: flex; align-items: center; justify-content: center; box-shadow: 0 15px 40px rgba(0,0,0,0.9); animation: spinVinyl 3s linear infinite; }
      @keyframes spinVinyl { 100% { transform: rotate(360deg); } }
      .vinyl-label { width: 60px; height: 60px; border-radius: 50%; background: #f59e0b; display: flex; align-items: center; justify-content: center; font-size: 10px; font-weight: 800; color: #000; }
    `,
    js: `// Vinyl Needle`
  },

  stadium_spotlight_blast: {
    html: `
      <div class="spotlight-stage">
        <div class="beam b-left"></div>
        <div class="stadium-title">CONCERT WORLD TOUR</div>
        <div class="beam b-right"></div>
      </div>
    `,
    css: `
      .spotlight-stage { position: relative; width: 100%; height: 100%; display: flex; align-items: center; justify-content: center; overflow: hidden; }
      .beam { position: absolute; width: 120px; height: 100%; background: linear-gradient(to top, rgba(99,102,241,0.5), transparent); }
      .beam.b-left { left: 20%; transform: rotate(25deg); }
      .beam.b-right { right: 20%; transform: rotate(-25deg); }
      .stadium-title { z-index: 5; font-family: var(--font-family); font-size: 15px; font-weight: 900; color: #fff; letter-spacing: 4px; }
    `,
    js: `// Stadium Spotlight`
  },

  tv_testcard_glitch: {
    html: `
      <div class="tv-test-stage">
        <div class="color-bars">
          <span class="bar white"></span><span class="bar yellow"></span><span class="bar cyan"></span>
          <span class="bar green"></span><span class="bar magenta"></span><span class="bar red"></span><span class="bar blue"></span>
        </div>
        <div class="tone-1000hz">SMPTE 1000Hz TONE</div>
      </div>
    `,
    css: `
      .tv-test-stage { position: relative; width: 100%; height: 100%; display: flex; flex-direction: column; align-items: center; justify-content: center; }
      .color-bars { width: 260px; height: 140px; display: flex; border: 2px solid #fff; }
      .bar { flex: 1; height: 100%; }
      .bar.white { background: #fff; } .bar.yellow { background: #eab308; } .bar.cyan { background: #06b6d4; }
      .bar.green { background: #22c55e; } .bar.magenta { background: #ec4899; } .bar.red { background: #ef4444; } .bar.blue { background: #3b82f6; }
      .tone-1000hz { margin-top: 15px; font-family: monospace; font-size: 11px; color: #fff; letter-spacing: 2px; }
    `,
    js: `// TV Testcard`
  },

  manga_page_corner_peel: {
    html: `
      <div class="manga-stage">
        <div class="manga-panel">
          <div class="action-speedlines">⚡ CHOP!</div>
        </div>
      </div>
    `,
    css: `
      .manga-stage { position: relative; width: 100%; height: 100%; display: flex; align-items: center; justify-content: center; }
      .manga-panel { width: 240px; height: 160px; background: #fff; border: 4px solid #000; display: flex; align-items: center; justify-content: center; }
      .action-speedlines { font-family: var(--font-family); font-size: 24px; font-weight: 900; color: #ef4444; }
    `,
    js: `// Manga Page`
  },

  radio_soundwave_am_fm: {
    html: `
      <div class="radio-stage">
        <div class="wave-bars">
          <span class="wb"></span><span class="wb"></span><span class="wb"></span>
          <span class="wb"></span><span class="wb"></span><span class="wb"></span>
        </div>
        <div class="freq-tune">FM 104.8 MHz STEREO</div>
      </div>
    `,
    css: `
      .radio-stage { position: relative; width: 100%; height: 100%; display: flex; flex-direction: column; align-items: center; justify-content: center; }
      .wave-bars { display: flex; gap: 6px; align-items: center; height: 60px; }
      .wb { width: 6px; background: var(--accent-color); border-radius: 3px; animation: soundWave 0.8s infinite alternate; }
      .wb:nth-child(1) { height: 20px; animation-delay: 0.1s; }
      .wb:nth-child(2) { height: 50px; animation-delay: 0.3s; }
      .wb:nth-child(3) { height: 35px; animation-delay: 0.5s; }
      .wb:nth-child(4) { height: 55px; animation-delay: 0.2s; }
      .wb:nth-child(5) { height: 40px; animation-delay: 0.4s; }
      .wb:nth-child(6) { height: 25px; animation-delay: 0.6s; }
      @keyframes soundWave { 0% { transform: scaleY(0.4); } 100% { transform: scaleY(1); } }
      .freq-tune { margin-top: 25px; font-family: monospace; font-size: 11px; font-weight: 700; color: #fff; letter-spacing: 2px; }
    `,
    js: `// Radio Wave`
  },

  clapper_chalk_crack: {
    html: `
      <div class="slate-stage">
        <div class="slate-board">
          <div class="slate-scene">SCENE 01 // TAKE 01</div>
          <div class="slate-action">ACTION!</div>
        </div>
      </div>
    `,
    css: `
      .slate-stage { position: relative; width: 100%; height: 100%; display: flex; align-items: center; justify-content: center; }
      .slate-board { width: 240px; height: 150px; background: #171717; border: 2px solid #fff; border-radius: 6px; display: flex; flex-direction: column; align-items: center; justify-content: center; box-shadow: 0 15px 40px rgba(0,0,0,0.9); }
      .slate-scene { font-family: monospace; font-size: 11px; color: #a3a3a3; margin-bottom: 8px; }
      .slate-action { font-family: var(--font-family); font-size: 32px; font-weight: 900; color: #f59e0b; letter-spacing: 4px; }
    `,
    js: `// Slate Chalk`
  },

  cinema_sphere_sonic_boom: {
    html: `
      <div class="sonic-stage">
        <div class="sonic-sphere">
          <div class="inner-shockwave"></div>
        </div>
        <div class="sonic-label">DOLBY ATMOS SPATIAL AUDIO</div>
      </div>
    `,
    css: `
      .sonic-stage { position: relative; width: 100%; height: 100%; display: flex; flex-direction: column; align-items: center; justify-content: center; }
      .sonic-sphere { width: 140px; height: 140px; border-radius: 50%; background: radial-gradient(circle, #8b5cf6, #3b0764); border: 3px solid #c084fc; display: flex; align-items: center; justify-content: center; box-shadow: 0 0 50px rgba(139,92,246,0.6); animation: spherePulse 1.2s ease-in-out infinite alternate; }
      @keyframes spherePulse { 0% { transform: scale(0.9); } 100% { transform: scale(1.15); } }
      .inner-shockwave { width: 60px; height: 60px; border-radius: 50%; border: 2px solid #fff; animation: shockRing 1s infinite; }
      @keyframes shockRing { 0% { transform: scale(0.5); opacity: 1; } 100% { transform: scale(2); opacity: 0; } }
      .sonic-label { margin-top: 30px; font-family: var(--font-family); font-size: 11px; font-weight: 800; letter-spacing: 3px; color: #fff; }
    `,
    js: `// Sonic Boom`
  }
};

if (typeof module !== 'undefined' && module.exports) {
  module.exports = { WIDGETS_DOMAIN_6_TO_10 };
}

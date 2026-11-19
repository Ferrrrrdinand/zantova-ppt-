// Definisi Widget Opening Effect: Domain 1 s/d Domain 5 (Modul 001 - 050)
const WIDGETS_DOMAIN_1_TO_5 = {
  // -------------------------------------------------------------
  // BAGAN 1: BAGAN JUALAN & E-COMMERCE (001 - 010)
  // -------------------------------------------------------------
  golden_ribbon_unbox: {
    html: `
      <div class="unbox-stage">
        <div class="unbox-box-wrap">
          <div class="unbox-lid">
            <div class="ribbon-bow">
              <span class="ribbon-loop left"></span>
              <span class="ribbon-knot"></span>
              <span class="ribbon-loop right"></span>
            </div>
            <div class="ribbon-tail left"></div>
            <div class="ribbon-tail right"></div>
            <div class="lid-body"></div>
          </div>
          <div class="unbox-box-base">
            <div class="box-ribbon-v"></div>
            <div class="box-ribbon-h"></div>
            <div class="burst-particles">
              <span class="p p1"></span><span class="p p2"></span><span class="p p3"></span>
              <span class="p p4"></span><span class="p p5"></span><span class="p p6"></span>
              <span class="p p7"></span><span class="p p8"></span><span class="p p9"></span>
            </div>
            <div class="product-reveal-badge">
              <span class="badge-icon">🎁</span>
              <span class="badge-text">EXCLUSIVE UNBOXING</span>
            </div>
          </div>
        </div>
        <div class="unbox-tagline">UNVEILING LUXURY COLLECTION</div>
      </div>
    `,
    css: `
      .unbox-stage { position: relative; display: flex; flex-direction: column; align-items: center; justify-content: center; width: 100%; height: 100%; }
      .unbox-box-wrap { position: relative; width: 180px; height: 180px; perspective: 800px; transform-style: preserve-3d; }
      .unbox-lid { position: absolute; top: 0; left: 0; width: 180px; height: 50px; z-index: 10; transform-origin: top center; transition: all 1.2s cubic-bezier(0.16, 1, 0.3, 1); }
      .lid-body { width: 100%; height: 100%; background: linear-gradient(135deg, #2b1f0c, #4a3818); border-radius: 12px 12px 4px 4px; border: 2px solid var(--accent-color); box-shadow: 0 10px 30px var(--glow-color); }
      .ribbon-bow { position: absolute; top: -20px; left: 50%; transform: translateX(-50%); display: flex; align-items: center; z-index: 15; }
      .ribbon-knot { width: 18px; height: 18px; border-radius: 50%; background: radial-gradient(circle, #fff3b0, var(--accent-color)); box-shadow: 0 0 12px var(--accent-color); }
      .ribbon-loop { width: 24px; height: 32px; border: 3px solid var(--accent-color); border-radius: 50% 50% 10% 10%; background: rgba(212, 175, 55, 0.2); }
      .ribbon-loop.left { transform: rotate(-35deg); margin-right: -4px; }
      .ribbon-loop.right { transform: rotate(35deg); margin-left: -4px; }
      .ribbon-tail { position: absolute; top: 10px; width: 12px; height: 40px; background: linear-gradient(to bottom, var(--accent-color), transparent); }
      .ribbon-tail.left { left: 40px; transform: rotate(15deg); }
      .ribbon-tail.right { right: 40px; transform: rotate(-15deg); }
      .unbox-box-base { position: absolute; bottom: 0; left: 10px; width: 160px; height: 135px; background: linear-gradient(145deg, #1c150a, #33250f); border: 2px solid rgba(212,175,55,0.4); border-radius: 6px; display: flex; align-items: center; justify-content: center; overflow: visible; }
      .box-ribbon-v { position: absolute; width: 24px; height: 100%; background: linear-gradient(to bottom, #ffe484, var(--accent-color)); top: 0; left: 50%; transform: translateX(-50%); }
      .box-ribbon-h { position: absolute; height: 24px; width: 100%; background: linear-gradient(to right, #ffe484, var(--accent-color)); top: 50%; left: 0; transform: translateY(-50%); }
      .product-reveal-badge { position: relative; z-index: 5; background: rgba(13,10,5,0.9); padding: 8px 14px; border-radius: 20px; border: 1px solid var(--accent-color); display: flex; align-items: center; gap: 8px; font-size: 11px; font-weight: 700; color: var(--accent-color); letter-spacing: 1px; opacity: 0; transform: scale(0.6); transition: all 0.8s ease 0.6s; }
      .burst-particles .p { position: absolute; width: 6px; height: 6px; border-radius: 50%; background: var(--accent-color); box-shadow: 0 0 10px var(--accent-color); opacity: 0; }
      .unbox-tagline { margin-top: 35px; font-family: var(--font-family); font-size: 13px; font-weight: 600; letter-spacing: 3px; color: var(--text-color); opacity: 0.8; }
      .opening-active .unbox-lid { transform: translateY(-70px) rotateX(-40deg); opacity: 0.9; }
      .opening-active .product-reveal-badge { opacity: 1; transform: scale(1.1); }
      .opening-active .burst-particles .p { animation: burstSpread 1.2s forwards 0.3s; }
      @keyframes burstSpread {
        0% { transform: translate(0,0) scale(0.5); opacity: 1; }
        100% { transform: translate(var(--tx, 60px), var(--ty, -60px)) scale(1.4); opacity: 0; }
      }
      .burst-particles .p1 { --tx: -70px; --ty: -80px; }
      .burst-particles .p2 { --tx: 70px; --ty: -80px; }
      .burst-particles .p3 { --tx: -90px; --ty: -20px; }
      .burst-particles .p4 { --tx: 90px; --ty: -20px; }
      .burst-particles .p5 { --tx: -50px; --ty: 60px; }
      .burst-particles .p6 { --tx: 50px; --ty: 60px; }
      .burst-particles .p7 { --tx: 0px; --ty: -110px; }
      .burst-particles .p8 { --tx: -80px; --ty: -100px; }
      .burst-particles .p9 { --tx: 80px; --ty: -100px; }
    `,
    js: `
      // Golden Ribbon Unboxing Logic
      setTimeout(() => {
        const stage = document.querySelector('.unbox-stage');
        if (stage) stage.classList.add('unboxed');
      }, 500);
    `
  },

  velvet_curtain_pull: {
    html: `
      <div class="velvet-stage">
        <div class="velvet-curtain left">
          <div class="curtain-pleat"></div><div class="curtain-pleat"></div>
          <div class="curtain-pleat"></div><div class="curtain-pleat"></div>
          <div class="gold-tassel left">
            <span class="tassel-rope"></span><span class="tassel-fringe"></span>
          </div>
        </div>
        <div class="velvet-center-emblem">
          <div class="monogram-circle">
            <span class="crest">👑</span>
            <span class="crest-title">HAUTE COUTURE</span>
          </div>
        </div>
        <div class="velvet-curtain right">
          <div class="curtain-pleat"></div><div class="curtain-pleat"></div>
          <div class="curtain-pleat"></div><div class="curtain-pleat"></div>
          <div class="gold-tassel right">
            <span class="tassel-rope"></span><span class="tassel-fringe"></span>
          </div>
        </div>
      </div>
    `,
    css: `
      .velvet-stage { position: absolute; inset: 0; overflow: hidden; display: flex; }
      .velvet-curtain { position: absolute; top: 0; width: 52%; height: 100%; background: linear-gradient(180deg, #3d0510 0%, #1a0206 100%); z-index: 5; display: flex; box-shadow: inset 0 0 50px rgba(0,0,0,0.8); transition: transform 1.5s cubic-bezier(0.77, 0, 0.175, 1); }
      .velvet-curtain.left { left: 0; transform-origin: left center; }
      .velvet-curtain.right { right: 0; transform-origin: right center; }
      .curtain-pleat { flex: 1; height: 100%; background: linear-gradient(90deg, rgba(0,0,0,0.4), rgba(255,255,255,0.08) 50%, rgba(0,0,0,0.5)); border-right: 1px solid rgba(0,0,0,0.4); }
      .gold-tassel { position: absolute; top: 55%; width: 30px; height: 90px; z-index: 8; }
      .gold-tassel.left { right: 20px; }
      .gold-tassel.right { left: 20px; }
      .tassel-rope { display: block; width: 4px; height: 50px; margin: 0 auto; background: linear-gradient(to bottom, #ffe484, var(--accent-color)); }
      .tassel-fringe { display: block; width: 22px; height: 35px; margin: 0 auto; background: radial-gradient(circle, #ffe484, var(--accent-color)); border-radius: 0 0 8px 8px; box-shadow: 0 4px 15px var(--accent-color); }
      .velvet-center-emblem { position: absolute; top: 50%; left: 50%; transform: translate(-50%, -50%); z-index: 10; text-align: center; }
      .monogram-circle { width: 140px; height: 140px; border-radius: 50%; border: 2px solid var(--accent-color); background: rgba(20,4,7,0.92); display: flex; flex-direction: column; align-items: center; justify-content: center; box-shadow: 0 0 40px var(--glow-color); }
      .crest { font-size: 36px; margin-bottom: 6px; }
      .crest-title { font-family: var(--font-family); font-size: 10px; letter-spacing: 2px; color: var(--accent-color); font-weight: 700; }
      .opening-active .velvet-curtain.left { transform: translateX(-100%); }
      .opening-active .velvet-curtain.right { transform: translateX(100%); }
      .opening-active .velvet-center-emblem { opacity: 0; transform: translate(-50%, -50%) scale(1.3); transition: all 1s ease 0.3s; }
    `,
    js: `
      // Velvet Curtain logic
    `
  },

  flash_sale_lightning: {
    html: `
      <div class="flash-stage">
        <svg class="lightning-bolt" viewBox="0 0 100 200">
          <polygon points="55,0 20,90 48,90 35,200 85,80 52,80" fill="url(#bolt-grad)"></polygon>
          <defs>
            <linearGradient id="bolt-grad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stop-color="#ffe600"/>
              <stop offset="100%" stop-color="#ff007f"/>
            </linearGradient>
          </defs>
        </svg>
        <div class="neon-signboard">
          <div class="neon-badge">⚡ INSTANT DROP ⚡</div>
          <div class="neon-title">FLASH SALE</div>
          <div class="neon-discount">UP TO 70% OFF</div>
        </div>
        <div class="strobe-grid"></div>
      </div>
    `,
    css: `
      .flash-stage { position: relative; width: 100%; height: 100%; display: flex; flex-direction: column; align-items: center; justify-content: center; overflow: hidden; }
      .lightning-bolt { position: absolute; width: 160px; height: 320px; filter: drop-shadow(0 0 25px #ffe600); animation: lightningStrike 0.8s ease-in-out infinite alternate; opacity: 0.85; }
      @keyframes lightningStrike {
        0% { transform: scale(0.95) rotate(-5deg); filter: drop-shadow(0 0 15px #ff007f); }
        100% { transform: scale(1.05) rotate(5deg); filter: drop-shadow(0 0 35px #ffe600); }
      }
      .neon-signboard { position: relative; z-index: 10; padding: 25px 40px; border: 3px solid #ff007f; border-radius: 16px; background: rgba(11,0,20,0.88); text-align: center; box-shadow: 0 0 30px rgba(255,0,127,0.5), inset 0 0 20px rgba(255,0,127,0.3); }
      .neon-badge { font-size: 11px; font-weight: 800; color: #ffe600; letter-spacing: 3px; text-shadow: 0 0 10px #ffe600; margin-bottom: 8px; }
      .neon-title { font-size: 42px; font-weight: 900; color: #ffffff; letter-spacing: 4px; text-shadow: 0 0 20px #ff007f, 0 0 40px #ff007f; }
      .neon-discount { font-size: 14px; font-weight: 800; color: #ffe600; letter-spacing: 2px; margin-top: 8px; }
      .strobe-grid { position: absolute; inset: 0; background-image: radial-gradient(rgba(255,0,127,0.2) 1px, transparent 1px); background-size: 20px 20px; pointer-events: none; }
      .opening-active .flash-stage { animation: flashBlast 0.6s forwards; }
      @keyframes flashBlast {
        50% { background: #ffffff; filter: invert(1); }
        100% { opacity: 0; transform: scale(1.1); }
      }
    `,
    js: `
      // Flash Sale Lightning
    `
  },

  sneaker_shoebox_cryo: {
    html: `
      <div class="shoebox-stage">
        <div class="shoebox-wrapper">
          <div class="shoebox-lid">
            <div class="shoebox-logo">HYPE // 004</div>
            <div class="laser-scanner-line"></div>
          </div>
          <div class="shoebox-base">
            <div class="cryo-smoke s1"></div>
            <div class="cryo-smoke s2"></div>
            <div class="sneaker-silhouette">👟</div>
            <div class="barcode-plate">
              <span>||| | |||| | ||||| || |</span>
              <code>LIMITED DROP #04/100</code>
            </div>
          </div>
        </div>
      </div>
    `,
    css: `
      .shoebox-stage { position: relative; width: 100%; height: 100%; display: flex; align-items: center; justify-content: center; }
      .shoebox-wrapper { position: relative; width: 220px; height: 160px; }
      .shoebox-lid { position: absolute; top: 0; left: 0; width: 220px; height: 45px; background: #16161a; border: 2px solid var(--accent-color); border-radius: 8px 8px 0 0; display: flex; align-items: center; justify-content: center; z-index: 10; box-shadow: 0 10px 25px rgba(0,0,0,0.8); transition: transform 1.2s cubic-bezier(0.16, 1, 0.3, 1); }
      .shoebox-logo { font-size: 13px; font-weight: 800; letter-spacing: 4px; color: var(--accent-color); }
      .laser-scanner-line { position: absolute; bottom: 0; width: 100%; height: 2px; background: var(--secondary-color); box-shadow: 0 0 10px var(--secondary-color); animation: laserSweep 1.5s infinite alternate; }
      @keyframes laserSweep { 0% { opacity: 0.3; } 100% { opacity: 1; filter: drop-shadow(0 0 8px red); } }
      .shoebox-base { position: absolute; bottom: 0; left: 10px; width: 200px; height: 120px; background: #0c0c0e; border: 1px solid rgba(255,255,255,0.1); border-radius: 4px; display: flex; flex-direction: column; align-items: center; justify-content: center; overflow: hidden; }
      .sneaker-silhouette { font-size: 48px; filter: drop-shadow(0 0 15px var(--accent-color)); transform: translateY(5px); }
      .barcode-plate { margin-top: 10px; font-family: monospace; font-size: 10px; color: #8b949e; text-align: center; }
      .cryo-smoke { position: absolute; inset: 0; background: radial-gradient(circle, rgba(0,240,255,0.2), transparent 70%); border-radius: 50%; filter: blur(10px); }
      .cryo-smoke.s1 { animation: cryoPuff 2s infinite ease-in-out; }
      .cryo-smoke.s2 { animation: cryoPuff 2s infinite ease-in-out 1s; }
      @keyframes cryoPuff { 0%, 100% { transform: scale(0.8); opacity: 0.2; } 50% { transform: scale(1.3); opacity: 0.6; } }
      .opening-active .shoebox-lid { transform: translateY(-80px) rotateX(-30deg); opacity: 0.8; }
    `,
    js: `// Sneaker Cryo`
  },

  mall_escalator_glass: {
    html: `
      <div class="glass-mall-stage">
        <div class="glass-shutter top">
          <div class="spotlight s1"></div>
          <div class="spotlight s2"></div>
        </div>
        <div class="glass-boutique-hub">
          <div class="mall-logo">GRAND ATRIUM</div>
          <div class="mall-sub">FLOOR 01 • LUXURY BOUTIQUE</div>
        </div>
        <div class="glass-shutter bottom">
          <div class="escalator-treads"></div>
        </div>
      </div>
    `,
    css: `
      .glass-mall-stage { position: absolute; inset: 0; display: flex; flex-direction: column; overflow: hidden; }
      .glass-shutter { flex: 1; background: rgba(13,19,26,0.92); backdrop-filter: blur(20px); border: 1px solid rgba(56,189,248,0.2); transition: transform 1.2s cubic-bezier(0.77, 0, 0.175, 1); position: relative; }
      .glass-shutter.top { border-bottom: 2px solid var(--accent-color); }
      .glass-shutter.bottom { border-top: 2px solid var(--accent-color); }
      .spotlight { position: absolute; width: 80px; height: 100%; background: radial-gradient(ellipse at top, rgba(56,189,248,0.35), transparent 70%); }
      .spotlight.s1 { left: 20%; }
      .spotlight.s2 { right: 20%; }
      .glass-boutique-hub { position: absolute; top: 50%; left: 50%; transform: translate(-50%, -50%); z-index: 10; text-align: center; pointer-events: none; }
      .mall-logo { font-size: 28px; font-weight: 800; letter-spacing: 6px; color: var(--accent-color); text-shadow: 0 0 20px var(--glow-color); }
      .mall-sub { font-size: 11px; font-weight: 600; letter-spacing: 2px; color: var(--text-color); margin-top: 6px; opacity: 0.8; }
      .escalator-treads { width: 100%; height: 8px; background: repeating-linear-gradient(90deg, #1e293b, #1e293b 10px, #38bdf8 10px, #38bdf8 20px); }
      .opening-active .glass-shutter.top { transform: translateY(-100%); }
      .opening-active .glass-shutter.bottom { transform: translateY(100%); }
      .opening-active .glass-boutique-hub { opacity: 0; transform: translate(-50%, -50%) scale(1.2); transition: all 0.8s ease; }
    `,
    js: `// Mall Escalator`
  },

  price_tag_slam: {
    html: `
      <div class="tag-stage">
        <div class="price-tag-card">
          <div class="tag-hole"><span class="metal-grommet"></span></div>
          <div class="tag-brand">SPECIAL CLEARANCE</div>
          <div class="tag-price-wrap">
            <span class="currency">$</span>
            <span class="amount">99</span>
            <span class="tag-save">SAVE 50%</span>
          </div>
          <div class="tag-barcode">|| | ||| |||| | |||</div>
        </div>
        <div class="spark-shower">
          <span class="sp s1"></span><span class="sp s2"></span><span class="sp s3"></span>
          <span class="sp s4"></span><span class="sp s5"></span><span class="sp s6"></span>
        </div>
      </div>
    `,
    css: `
      .tag-stage { position: relative; width: 100%; height: 100%; display: flex; align-items: center; justify-content: center; }
      .price-tag-card { width: 180px; height: 240px; background: linear-gradient(135deg, #2a160d, #1a0f08); border: 2px solid var(--accent-color); border-radius: 12px; box-shadow: 0 20px 50px rgba(0,0,0,0.8); display: flex; flex-direction: column; align-items: center; padding: 20px; position: relative; transform-origin: top center; animation: tagDropSlam 0.9s cubic-bezier(0.2, 0.8, 0.2, 1.2) forwards; }
      @keyframes tagDropSlam {
        0% { transform: translateY(-300px) rotate(-15deg); opacity: 0; }
        70% { transform: translateY(10px) rotate(4deg); opacity: 1; }
        85% { transform: translateY(-6px) rotate(-2deg); }
        100% { transform: translateY(0) rotate(0deg); opacity: 1; }
      }
      .tag-hole { width: 22px; height: 22px; border-radius: 50%; background: #000; display: flex; align-items: center; justify-content: center; border: 2px solid var(--accent-color); }
      .metal-grommet { width: 10px; height: 10px; border-radius: 50%; background: #ea580c; }
      .tag-brand { font-size: 10px; font-weight: 800; letter-spacing: 2px; color: var(--accent-color); margin-top: 15px; }
      .tag-price-wrap { display: flex; align-items: baseline; gap: 4px; margin: 20px 0; }
      .tag-price-wrap .currency { font-size: 20px; font-weight: 700; color: #ffedd5; }
      .tag-price-wrap .amount { font-size: 52px; font-weight: 900; color: #ffffff; line-height: 1; text-shadow: 0 0 20px var(--glow-color); }
      .tag-save { display: block; font-size: 10px; font-weight: 800; background: var(--accent-color); color: #000; padding: 2px 6px; border-radius: 4px; margin-left: 6px; }
      .tag-barcode { font-family: monospace; font-size: 14px; letter-spacing: 3px; color: #9a3412; }
      .spark-shower .sp { position: absolute; width: 4px; height: 4px; background: #fff; border-radius: 50%; box-shadow: 0 0 10px #f97316; opacity: 0; animation: sparkFly 0.8s ease-out 0.6s forwards; }
      @keyframes sparkFly { 0% { opacity: 1; transform: scale(1); } 100% { opacity: 0; transform: translate(var(--dx, 40px), var(--dy, 40px)) scale(0); } }
      .sp.s1 { --dx: -80px; --dy: -60px; } .sp.s2 { --dx: 80px; --dy: -60px; }
      .sp.s3 { --dx: -100px; --dy: 40px; } .sp.s4 { --dx: 100px; --dy: 40px; }
      .sp.s5 { --dx: -50px; --dy: 90px; } .sp.s6 { --dx: 50px; --dy: 90px; }
    `,
    js: `// Price Tag Slam`
  },

  diamond_prism_caustics: {
    html: `
      <div class="diamond-stage">
        <div class="caustics-light-wrap">
          <div class="caustic-ray r1"></div>
          <div class="caustic-ray r2"></div>
          <div class="caustic-ray r3"></div>
        </div>
        <div class="diamond-3d">
          <div class="diamond-facet crown"></div>
          <div class="diamond-facet pavilion"></div>
          <div class="diamond-sparkle">✨</div>
        </div>
        <div class="diamond-label">HIGH JEWELRY ATELIER</div>
      </div>
    `,
    css: `
      .diamond-stage { position: relative; width: 100%; height: 100%; display: flex; flex-direction: column; align-items: center; justify-content: center; overflow: hidden; }
      .caustics-light-wrap { position: absolute; inset: 0; display: flex; align-items: center; justify-content: center; pointer-events: none; }
      .caustic-ray { position: absolute; width: 400px; height: 400px; border-radius: 50%; filter: blur(40px); opacity: 0.35; mix-blend-mode: screen; }
      .caustic-ray.r1 { background: conic-gradient(from 0deg, #a5f3fc, #ec4899, #fde047, #38bdf8, #a5f3fc); animation: spinCaustic 8s linear infinite; }
      .caustic-ray.r2 { width: 300px; height: 300px; background: radial-gradient(circle, rgba(165,243,252,0.6), transparent 70%); }
      @keyframes spinCaustic { 100% { transform: rotate(360deg); } }
      .diamond-3d { position: relative; width: 120px; height: 120px; display: flex; align-items: center; justify-content: center; animation: diamondFloat 3s ease-in-out infinite alternate; }
      @keyframes diamondFloat { 0% { transform: translateY(-8px) rotate(0deg); } 100% { transform: translateY(8px) rotate(5deg); } }
      .diamond-facet.crown { width: 80px; height: 30px; background: linear-gradient(135deg, rgba(255,255,255,0.9), rgba(165,243,252,0.4)); clip-path: polygon(25% 0%, 75% 0%, 100% 100%, 0% 100%); margin-bottom: 2px; }
      .diamond-facet.pavilion { width: 80px; height: 60px; background: linear-gradient(180deg, rgba(165,243,252,0.6), rgba(6,9,14,0.9)); clip-path: polygon(0% 0%, 100% 0%, 50% 100%); }
      .diamond-sparkle { position: absolute; top: 10px; right: 10px; font-size: 24px; animation: sparkleBlink 1.5s infinite; }
      @keyframes sparkleBlink { 0%, 100% { opacity: 0.3; transform: scale(0.8); } 50% { opacity: 1; transform: scale(1.3); } }
      .diamond-label { margin-top: 30px; font-family: var(--font-family); font-size: 12px; letter-spacing: 5px; color: var(--accent-color); text-shadow: 0 0 15px var(--glow-color); }
    `,
    js: `// Diamond Prism`
  },

  cash_register_receipt: {
    html: `
      <div class="pos-stage">
        <div class="register-bell">
          <div class="bell-dome">🔔</div>
          <div class="sound-wave w1"></div>
          <div class="sound-wave w2"></div>
        </div>
        <div class="receipt-paper">
          <div class="receipt-header">STORE #008 // OFFICIAL RECEIPT</div>
          <div class="receipt-line"><span>ORDER TOTAL</span><strong>$149.00</strong></div>
          <div class="receipt-line"><span>PAYMENT</span><strong>APPROVED</strong></div>
          <div class="receipt-barcode">||| | |||| | |||||</div>
          <div class="receipt-thankyou">WELCOME TO THE STORE</div>
        </div>
      </div>
    `,
    css: `
      .pos-stage { position: relative; width: 100%; height: 100%; display: flex; flex-direction: column; align-items: center; justify-content: center; }
      .register-bell { position: relative; width: 60px; height: 60px; display: flex; align-items: center; justify-content: center; margin-bottom: 20px; }
      .bell-dome { font-size: 38px; animation: bellRing 1.2s ease infinite; }
      @keyframes bellRing { 0%, 100% { transform: rotate(0); } 20% { transform: rotate(-15deg); } 40% { transform: rotate(15deg); } }
      .sound-wave { position: absolute; border: 2px solid var(--accent-color); border-radius: 50%; animation: wavePulse 1.5s ease-out infinite; }
      .sound-wave.w1 { width: 60px; height: 60px; }
      .sound-wave.w2 { width: 90px; height: 90px; animation-delay: 0.5s; }
      @keyframes wavePulse { 0% { transform: scale(0.6); opacity: 1; } 100% { transform: scale(1.6); opacity: 0; } }
      .receipt-paper { width: 200px; background: #ecfdf5; color: #064e3b; border-radius: 4px; padding: 18px 16px; box-shadow: 0 15px 35px rgba(0,0,0,0.6); font-family: monospace; font-size: 11px; transform-origin: top center; animation: receiptUnfurl 1s cubic-bezier(0.16, 1, 0.3, 1) forwards; }
      @keyframes receiptUnfurl { 0% { transform: scaleY(0); opacity: 0; } 100% { transform: scaleY(1); opacity: 1; } }
      .receipt-header { font-weight: 700; border-bottom: 1px dashed #10b981; padding-bottom: 8px; margin-bottom: 10px; text-align: center; }
      .receipt-line { display: flex; justify-content: space-between; margin-bottom: 6px; }
      .receipt-barcode { text-align: center; font-size: 14px; letter-spacing: 3px; margin: 12px 0 6px; color: #059669; }
      .receipt-thankyou { text-align: center; font-size: 10px; font-weight: 700; color: #047857; letter-spacing: 1px; }
    `,
    js: `// POS Receipt`
  },

  drone_cargo_drop: {
    html: `
      <div class="drone-stage">
        <div class="drone-assembly">
          <div class="drone-rotors">
            <span class="rotor r-left"></span>
            <span class="rotor r-right"></span>
          </div>
          <div class="drone-body">
            <span class="nav-light green"></span>
            <span class="drone-cam"></span>
            <span class="nav-light red"></span>
          </div>
          <div class="cargo-crate">
            <div class="crate-emblem">📦 AIR CARGO</div>
            <div class="crate-status">30-MIN DELIVERY</div>
          </div>
        </div>
      </div>
    `,
    css: `
      .drone-stage { position: relative; width: 100%; height: 100%; display: flex; align-items: center; justify-content: center; }
      .drone-assembly { display: flex; flex-direction: column; align-items: center; animation: droneDescend 1.5s ease-out forwards; }
      @keyframes droneDescend { 0% { transform: translateY(-180px); opacity: 0; } 70% { transform: translateY(10px); opacity: 1; } 100% { transform: translateY(0); opacity: 1; } }
      .drone-rotors { display: flex; gap: 80px; width: 160px; justify-content: space-between; }
      .rotor { width: 45px; height: 4px; background: rgba(255,255,255,0.7); border-radius: 2px; animation: rotorSpin 0.1s linear infinite; }
      @keyframes rotorSpin { 100% { transform: rotate(360deg); } }
      .drone-body { width: 90px; height: 26px; background: #1e293b; border: 2px solid var(--accent-color); border-radius: 14px; display: flex; align-items: center; justify-content: space-between; padding: 0 10px; margin: 4px 0 15px; box-shadow: 0 0 15px var(--glow-color); }
      .nav-light { width: 6px; height: 6px; border-radius: 50%; }
      .nav-light.green { background: #10b981; box-shadow: 0 0 8px #10b981; }
      .nav-light.red { background: #ef4444; box-shadow: 0 0 8px #ef4444; }
      .drone-cam { width: 12px; height: 12px; border-radius: 50%; background: #06b6d4; }
      .cargo-crate { width: 130px; height: 80px; background: linear-gradient(135deg, #0e1726, #1b2a47); border: 2px solid var(--accent-color); border-radius: 6px; display: flex; flex-direction: column; align-items: center; justify-content: center; padding: 10px; box-shadow: 0 15px 30px rgba(0,0,0,0.8); }
      .crate-emblem { font-size: 11px; font-weight: 800; color: #fff; letter-spacing: 1px; }
      .crate-status { font-size: 9px; font-weight: 700; color: var(--accent-color); margin-top: 4px; }
    `,
    js: `// Drone Cargo`
  },

  gold_foil_peel: {
    html: `
      <div class="foil-stage">
        <div class="foil-sheet">
          <div class="foil-sheen"></div>
          <div class="foil-text">LUCKY PRIZE UNLOCKED</div>
        </div>
        <div class="under-content">
          <div class="under-badge">GOLD VIP REVEAL</div>
        </div>
      </div>
    `,
    css: `
      .foil-stage { position: relative; width: 100%; height: 100%; display: flex; align-items: center; justify-content: center; overflow: hidden; }
      .foil-sheet { position: absolute; inset: 0; background: linear-gradient(135deg, #ca8a04 0%, #fef08a 40%, #eab308 70%, #854d0e 100%); z-index: 5; display: flex; align-items: center; justify-content: center; box-shadow: 0 0 40px rgba(234,179,8,0.3); transition: clip-path 1.4s cubic-bezier(0.77, 0, 0.175, 1); clip-path: polygon(0 0, 100% 0, 100% 100%, 0 100%); }
      .foil-sheen { position: absolute; inset: 0; background: linear-gradient(45deg, transparent 40%, rgba(255,255,255,0.6) 50%, transparent 60%); animation: sheenSweep 2.5s infinite; }
      @keyframes sheenSweep { 0% { transform: translateX(-100%); } 100% { transform: translateX(100%); } }
      .foil-text { font-size: 24px; font-weight: 900; letter-spacing: 6px; color: #422006; text-shadow: 0 1px 2px rgba(255,255,255,0.8); }
      .under-content { z-index: 2; text-align: center; }
      .under-badge { font-size: 22px; font-weight: 800; color: var(--accent-color); letter-spacing: 4px; }
      .opening-active .foil-sheet { clip-path: polygon(100% 0, 100% 0, 100% 100%, 100% 100%); }
    `,
    js: `// Gold Foil Peel`
  },

  // -------------------------------------------------------------
  // BAGAN 2: BAGAN PORTOFOLIO & CREATIVE (011 - 020)
  // -------------------------------------------------------------
  darkroom_red_safelight: {
    html: `
      <div class="darkroom-stage">
        <div class="safelight-lamp">
          <div class="lamp-wire"></div>
          <div class="lamp-shade"></div>
          <div class="lamp-glow"></div>
        </div>
        <div class="tray-photo">
          <div class="photo-paper">
            <div class="developed-image">
              <span class="analog-symbol">🎞️</span>
              <span class="analog-label">PORTFOLIO DEVELOPING...</span>
            </div>
          </div>
        </div>
      </div>
    `,
    css: `
      .darkroom-stage { position: relative; width: 100%; height: 100%; display: flex; flex-direction: column; align-items: center; justify-content: center; background: #0d0202; }
      .safelight-lamp { position: absolute; top: 0; display: flex; flex-direction: column; align-items: center; }
      .lamp-wire { width: 2px; height: 50px; background: #333; }
      .lamp-shade { width: 50px; height: 25px; background: #ef4444; border-radius: 25px 25px 0 0; box-shadow: 0 0 35px #ef4444; }
      .lamp-glow { width: 250px; height: 250px; border-radius: 50%; background: radial-gradient(circle, rgba(239,68,68,0.35), transparent 70%); pointer-events: none; }
      .tray-photo { margin-top: 60px; padding: 12px; background: #1c0505; border: 2px solid #ef4444; border-radius: 6px; box-shadow: 0 10px 30px rgba(239,68,68,0.2); }
      .photo-paper { width: 180px; height: 220px; background: #260707; border: 1px solid #7f1d1d; display: flex; align-items: center; justify-content: center; padding: 15px; }
      .developed-image { text-align: center; opacity: 0; animation: photoDevelop 2s ease forwards 0.5s; }
      @keyframes photoDevelop { 0% { opacity: 0; filter: blur(8px); } 100% { opacity: 1; filter: blur(0); } }
      .analog-symbol { font-size: 42px; display: block; margin-bottom: 10px; }
      .analog-label { font-family: var(--font-family); font-size: 10px; letter-spacing: 2px; color: #fee2e2; }
    `,
    js: `// Darkroom`
  },

  camera_iris_flash: {
    html: `
      <div class="iris-stage">
        <div class="iris-shutter-wrap">
          <div class="blade b1"></div><div class="blade b2"></div>
          <div class="blade b3"></div><div class="blade b4"></div>
          <div class="blade b5"></div><div class="blade b6"></div>
          <div class="blade b7"></div><div class="blade b8"></div>
          <div class="aperture-core">
            <span class="f-stop">ƒ / 1.4</span>
          </div>
        </div>
        <div class="strobe-flash-screen"></div>
      </div>
    `,
    css: `
      .iris-stage { position: relative; width: 100%; height: 100%; display: flex; align-items: center; justify-content: center; overflow: hidden; }
      .iris-shutter-wrap { position: relative; width: 220px; height: 220px; border-radius: 50%; border: 3px solid var(--accent-color); overflow: hidden; box-shadow: 0 0 40px rgba(0,0,0,0.9); }
      .blade { position: absolute; width: 100%; height: 100%; background: linear-gradient(135deg, #1c1917, #0c0a09); border-right: 1px solid #44403c; transform-origin: center center; transition: transform 1.2s cubic-bezier(0.16, 1, 0.3, 1); }
      .blade.b1 { transform: rotate(0deg) translate(0, 0); }
      .blade.b2 { transform: rotate(45deg) translate(0, 0); }
      .blade.b3 { transform: rotate(90deg) translate(0, 0); }
      .blade.b4 { transform: rotate(135deg) translate(0, 0); }
      .blade.b5 { transform: rotate(180deg) translate(0, 0); }
      .blade.b6 { transform: rotate(225deg) translate(0, 0); }
      .blade.b7 { transform: rotate(270deg) translate(0, 0); }
      .blade.b8 { transform: rotate(315deg) translate(0, 0); }
      .aperture-core { position: absolute; top: 50%; left: 50%; transform: translate(-50%, -50%); z-index: 10; font-family: monospace; font-size: 13px; font-weight: 700; color: var(--accent-color); }
      .strobe-flash-screen { position: absolute; inset: 0; background: #ffffff; opacity: 0; pointer-events: none; }
      .opening-active .blade { transform: rotate(var(--rot, 45deg)) translate(80px, -80px); }
      .opening-active .strobe-flash-screen { animation: flashStrobe 0.8s ease 0.6s forwards; }
      @keyframes flashStrobe { 0% { opacity: 0; } 50% { opacity: 1; } 100% { opacity: 0; } }
    `,
    js: `// Camera Iris`
  },

  cad_wireframe_assembly: {
    html: `
      <div class="cad-stage">
        <div class="cad-grid-bg"></div>
        <div class="cad-assembly-box">
          <div class="cad-ring r1"></div>
          <div class="cad-ring r2"></div>
          <div class="cad-crosshair"></div>
          <div class="cad-coords">X: 512.44 • Y: 840.12 • Z: 102.80</div>
        </div>
      </div>
    `,
    css: `
      .cad-stage { position: relative; width: 100%; height: 100%; display: flex; align-items: center; justify-content: center; }
      .cad-grid-bg { position: absolute; inset: 0; background-image: linear-gradient(rgba(16,185,129,0.15) 1px, transparent 1px), linear-gradient(90deg, rgba(16,185,129,0.15) 1px, transparent 1px); background-size: 25px 25px; }
      .cad-assembly-box { position: relative; width: 200px; height: 200px; border: 1px solid var(--accent-color); display: flex; flex-direction: column; align-items: center; justify-content: center; }
      .cad-ring { position: absolute; border: 1px dashed var(--accent-color); border-radius: 50%; }
      .cad-ring.r1 { width: 140px; height: 140px; animation: spinCad 6s linear infinite; }
      .cad-ring.r2 { width: 180px; height: 180px; border-style: dotted; animation: spinCad 10s linear infinite reverse; }
      @keyframes spinCad { 100% { transform: rotate(360deg); } }
      .cad-crosshair { width: 100%; height: 1px; background: var(--accent-color); position: relative; }
      .cad-crosshair::after { content: ''; position: absolute; top: -100px; left: 50%; width: 1px; height: 200px; background: var(--accent-color); }
      .cad-coords { position: absolute; bottom: 8px; font-family: monospace; font-size: 10px; color: var(--accent-color); letter-spacing: 1px; }
    `,
    js: `// CAD Assembly`
  },

  ink_chroma_dissolve: {
    html: `
      <div class="ink-stage">
        <div class="ink-cloud c1"></div>
        <div class="ink-cloud c2"></div>
        <div class="ink-cloud c3"></div>
        <div class="ink-title">CHROMATIC DISSOLVE</div>
      </div>
    `,
    css: `
      .ink-stage { position: relative; width: 100%; height: 100%; display: flex; align-items: center; justify-content: center; overflow: hidden; }
      .ink-cloud { position: absolute; border-radius: 50%; filter: blur(50px); opacity: 0.6; mix-blend-mode: screen; }
      .ink-cloud.c1 { width: 220px; height: 220px; background: #a855f7; animation: inkBloom 4s ease-in-out infinite alternate; }
      .ink-cloud.c2 { width: 180px; height: 180px; background: #3b82f6; animation: inkBloom 5s ease-in-out infinite alternate-reverse; }
      .ink-cloud.c3 { width: 250px; height: 250px; background: #ec4899; animation: inkBloom 6s ease-in-out infinite alternate; }
      @keyframes inkBloom { 0% { transform: scale(0.8) translate(-20px, -20px); } 100% { transform: scale(1.4) translate(20px, 20px); } }
      .ink-title { position: relative; z-index: 10; font-family: var(--font-family); font-size: 14px; font-weight: 700; letter-spacing: 5px; color: #fff; text-shadow: 0 0 20px rgba(255,255,255,0.8); }
    `,
    js: `// Ink Chroma`
  },

  kinetic_type_explosion: {
    html: `
      <div class="kinetic-stage">
        <div class="kinetic-letters">
          <span class="kl k1">C</span><span class="kl k2">R</span><span class="kl k3">E</span>
          <span class="kl k4">A</span><span class="kl k5">T</span><span class="kl k6">I</span>
          <span class="kl k7">V</span><span class="kl k8">E</span>
        </div>
      </div>
    `,
    css: `
      .kinetic-stage { position: relative; width: 100%; height: 100%; display: flex; align-items: center; justify-content: center; }
      .kinetic-letters { display: flex; gap: 8px; font-size: 48px; font-weight: 900; color: #fff; font-family: var(--font-family); }
      .kl { display: inline-block; transition: all 1s cubic-bezier(0.16, 1, 0.3, 1); }
      .opening-active .kl.k1 { transform: translate(-120px, -80px) rotate(-30deg); opacity: 0; }
      .opening-active .kl.k2 { transform: translate(-80px, 90px) rotate(40deg); opacity: 0; }
      .opening-active .kl.k3 { transform: translate(-40px, -110px) rotate(-15deg); opacity: 0; }
      .opening-active .kl.k4 { transform: translate(10px, 120px) rotate(25deg); opacity: 0; }
      .opening-active .kl.k5 { transform: translate(50px, -90px) rotate(-40deg); opacity: 0; }
      .opening-active .kl.k6 { transform: translate(80px, 80px) rotate(15deg); opacity: 0; }
      .opening-active .kl.k7 { transform: translate(110px, -100px) rotate(-20deg); opacity: 0; }
      .opening-active .kl.k8 { transform: translate(140px, 90px) rotate(35deg); opacity: 0; }
    `,
    js: `// Kinetic Type`
  },

  blueprint_unroll: {
    html: `
      <div class="blueprint-stage">
        <div class="blueprint-roll">
          <div class="bp-grid"></div>
          <div class="bp-plan-box">
            <div class="bp-title">ELEVATION PLAN // ARCH-016</div>
            <div class="bp-scale">SCALE 1:50 METRIC</div>
          </div>
        </div>
      </div>
    `,
    css: `
      .blueprint-stage { position: relative; width: 100%; height: 100%; display: flex; align-items: center; justify-content: center; }
      .blueprint-roll { width: 280px; height: 200px; background: #081a2e; border: 2px solid var(--accent-color); border-radius: 6px; position: relative; padding: 20px; overflow: hidden; box-shadow: 0 15px 40px rgba(0,0,0,0.8); }
      .bp-grid { position: absolute; inset: 0; background-image: linear-gradient(rgba(56,189,248,0.2) 1px, transparent 1px), linear-gradient(90deg, rgba(56,189,248,0.2) 1px, transparent 1px); background-size: 15px 15px; }
      .bp-plan-box { position: relative; z-index: 5; border: 1px dashed var(--accent-color); height: 100%; display: flex; flex-direction: column; justify-content: space-between; padding: 12px; font-family: monospace; }
      .bp-title { font-size: 11px; font-weight: 700; color: var(--accent-color); letter-spacing: 1px; }
      .bp-scale { font-size: 9px; color: #94a3b8; }
    `,
    js: `// Blueprint`
  },

  clapperboard_timecode: {
    html: `
      <div class="clapper-stage">
        <div class="clapper-board">
          <div class="clapper-top">
            <span class="stripe"></span><span class="stripe"></span>
            <span class="stripe"></span><span class="stripe"></span>
          </div>
          <div class="clapper-body">
            <div class="clapper-info">PROD: CINEMA LAB // TAKE 01</div>
            <div class="timecode-display">00:04:22:18</div>
          </div>
        </div>
      </div>
    `,
    css: `
      .clapper-stage { position: relative; width: 100%; height: 100%; display: flex; align-items: center; justify-content: center; }
      .clapper-board { width: 220px; background: #171717; border-radius: 8px; overflow: hidden; border: 2px solid #fff; box-shadow: 0 20px 50px rgba(0,0,0,0.9); }
      .clapper-top { height: 35px; background: #000; display: flex; overflow: hidden; transform-origin: left bottom; animation: clapperSnap 1.5s ease-in-out infinite; }
      @keyframes clapperSnap { 0%, 100% { transform: rotate(0); } 50% { transform: rotate(-25deg); } }
      .stripe { flex: 1; height: 100%; background: #fff; transform: skewX(-30deg); margin: 0 5px; }
      .clapper-body { padding: 15px; text-align: center; }
      .clapper-info { font-family: monospace; font-size: 10px; color: #a3a3a3; margin-bottom: 8px; }
      .timecode-display { font-family: var(--font-family); font-size: 26px; font-weight: 900; color: var(--accent-color); letter-spacing: 2px; }
    `,
    js: `// Clapperboard`
  },

  terminal_kernel_ascii: {
    html: `
      <div class="term-stage">
        <div class="term-window">
          <div class="term-bar">
            <span class="tb red"></span><span class="tb yellow"></span><span class="tb green"></span>
            <code>bash — 80x24</code>
          </div>
          <div class="term-body">
            <div class="term-log">[OK] Loading Linux 6.8.4 Kernel...</div>
            <div class="term-log">[OK] Mounting root partition /dev/nvme0n1p2</div>
            <div class="term-log">[OK] Initializing Dev Portfolio Engine</div>
            <div class="term-ascii">
   ___  _______   __
  / _ \\/ __/ _ | / /
 / // / _// __ |/ /__
/____/___/_/ |_/____/
            </div>
            <div class="term-prompt"><span class="user">root@portfolio</span>:<span class="path">~#</span> <span class="cursor">_</span></div>
          </div>
        </div>
      </div>
    `,
    css: `
      .term-stage { position: relative; width: 100%; height: 100%; display: flex; align-items: center; justify-content: center; }
      .term-window { width: 320px; background: #020904; border: 1px solid var(--accent-color); border-radius: 8px; box-shadow: 0 0 30px var(--glow-color); font-family: monospace; }
      .term-bar { height: 28px; background: #071e0c; border-bottom: 1px solid var(--accent-color); display: flex; align-items: center; padding: 0 10px; gap: 6px; font-size: 10px; color: #86efac; }
      .tb { width: 10px; height: 10px; border-radius: 50%; }
      .tb.red { background: #ef4444; } .tb.yellow { background: #eab308; } .tb.green { background: #22c55e; }
      .term-body { padding: 15px; font-size: 11px; line-height: 1.5; color: var(--accent-color); }
      .term-ascii { font-size: 9px; line-height: 1.1; margin: 10px 0; color: #86efac; white-space: pre; }
      .cursor { animation: blink 1s infinite; }
      @keyframes blink { 50% { opacity: 0; } }
    `,
    js: `// Terminal Kernel`
  },

  palette_knife_impasto: {
    html: `
      <div class="impasto-stage">
        <div class="paint-swatch sw1"></div>
        <div class="paint-swatch sw2"></div>
        <div class="palette-knife">
          <div class="knife-blade"></div>
          <div class="knife-handle"></div>
        </div>
        <div class="art-title">FINE ARTS IMPASTO</div>
      </div>
    `,
    css: `
      .impasto-stage { position: relative; width: 100%; height: 100%; display: flex; align-items: center; justify-content: center; overflow: hidden; }
      .paint-swatch { position: absolute; width: 280px; height: 50px; border-radius: 25px; filter: drop-shadow(0 10px 20px rgba(0,0,0,0.8)); }
      .paint-swatch.sw1 { background: linear-gradient(90deg, #d97706, #b45309); transform: rotate(-15deg); }
      .paint-swatch.sw2 { background: linear-gradient(90deg, #991b1b, #dc2626); transform: rotate(15deg); top: 55%; }
      .palette-knife { position: absolute; display: flex; align-items: center; transform: rotate(-30deg) translate(-100px, 50px); animation: knifeStroke 2s ease-in-out infinite alternate; }
      @keyframes knifeStroke { 100% { transform: rotate(-30deg) translate(80px, -50px); } }
      .knife-blade { width: 90px; height: 30px; background: linear-gradient(135deg, #e2e8f0, #94a3b8); clip-path: polygon(0 40%, 100% 0, 100% 100%, 0 60%); }
      .knife-handle { width: 60px; height: 12px; background: #78350f; border-radius: 4px; }
      .art-title { position: relative; z-index: 10; font-family: var(--font-family); font-size: 14px; letter-spacing: 6px; color: var(--text-color); font-weight: 700; }
    `,
    js: `// Impasto`
  },

  hologram_laser_projection: {
    html: `
      <div class="holo-stage">
        <div class="holo-emitter-base">
          <div class="emitter-slot"></div>
        </div>
        <div class="holo-laser-sheet"></div>
        <div class="holo-cube">
          <span class="hc-face">3D HOLO</span>
        </div>
      </div>
    `,
    css: `
      .holo-stage { position: relative; width: 100%; height: 100%; display: flex; flex-direction: column; align-items: center; justify-content: center; }
      .holo-emitter-base { position: absolute; bottom: 40px; width: 140px; height: 25px; background: #0f172a; border: 2px solid var(--accent-color); border-radius: 12px; display: flex; align-items: center; justify-content: center; box-shadow: 0 0 25px var(--glow-color); }
      .emitter-slot { width: 100px; height: 4px; background: var(--accent-color); box-shadow: 0 0 15px var(--accent-color); }
      .holo-laser-sheet { position: absolute; bottom: 65px; width: 120px; height: 220px; background: linear-gradient(to top, rgba(0,240,255,0.4), transparent); clip-path: polygon(20% 100%, 80% 100%, 100% 0, 0 0); animation: holoScan 2s ease-in-out infinite alternate; }
      @keyframes holoScan { 0% { opacity: 0.3; } 100% { opacity: 0.9; } }
      .holo-cube { position: relative; z-index: 10; width: 100px; height: 100px; border: 2px solid var(--accent-color); background: rgba(0,240,255,0.1); display: flex; align-items: center; justify-content: center; font-family: var(--font-family); font-size: 12px; font-weight: 800; color: var(--accent-color); letter-spacing: 2px; animation: cubeSpin 6s linear infinite; }
      @keyframes cubeSpin { 100% { transform: rotate(360deg); } }
    `,
    js: `// Hologram Laser`
  },

  // -------------------------------------------------------------
  // BAGAN 3: BAGAN SAAS & WEB APPLICATION (021 - 030)
  // -------------------------------------------------------------
  server_rack_fiber_pulse: {
    html: `
      <div class="rack-stage">
        <div class="server-chassis">
          <div class="blade-row"><span class="led green"></span><span class="led-bar"></span><span class="unit-id">U01</span></div>
          <div class="blade-row"><span class="led blue"></span><span class="led-bar"></span><span class="unit-id">U02</span></div>
          <div class="blade-row"><span class="led green"></span><span class="led-bar"></span><span class="unit-id">U03</span></div>
          <div class="blade-row"><span class="led blue"></span><span class="led-bar"></span><span class="unit-id">U04</span></div>
          <div class="fiber-cable"><span class="pulse-beam"></span></div>
        </div>
        <div class="cluster-status">CLOUD INSTANCE CONNECTED</div>
      </div>
    `,
    css: `
      .rack-stage { position: relative; width: 100%; height: 100%; display: flex; flex-direction: column; align-items: center; justify-content: center; }
      .server-chassis { width: 240px; background: #0f172a; border: 2px solid var(--accent-color); border-radius: 6px; padding: 15px; position: relative; box-shadow: 0 0 35px var(--glow-color); }
      .blade-row { display: flex; align-items: center; gap: 10px; margin-bottom: 10px; padding-bottom: 8px; border-bottom: 1px solid #1e293b; font-family: monospace; font-size: 10px; color: #94a3b8; }
      .led { width: 8px; height: 8px; border-radius: 50%; }
      .led.green { background: #10b981; box-shadow: 0 0 10px #10b981; animation: blinkLed 0.6s infinite alternate; }
      .led.blue { background: #38bdf8; box-shadow: 0 0 10px #38bdf8; animation: blinkLed 0.4s infinite alternate; }
      @keyframes blinkLed { 0% { opacity: 0.4; } 100% { opacity: 1; } }
      .led-bar { flex: 1; height: 4px; background: #1e293b; border-radius: 2px; }
      .fiber-cable { position: absolute; bottom: -20px; left: 50%; transform: translateX(-50%); width: 4px; height: 20px; background: #38bdf8; }
      .cluster-status { margin-top: 30px; font-family: monospace; font-size: 11px; font-weight: 700; color: var(--accent-color); letter-spacing: 2px; }
    `,
    js: `// Server Rack`
  },

  synapse_particle_network: {
    html: `
      <div class="synapse-stage">
        <div class="synapse-node n1"></div>
        <div class="synapse-node n2"></div>
        <div class="synapse-node n3"></div>
        <div class="synapse-node n4"></div>
        <div class="synapse-line l1"></div>
        <div class="synapse-line l2"></div>
        <div class="synapse-center-hub">SYNAPSE CLOUD</div>
      </div>
    `,
    css: `
      .synapse-stage { position: relative; width: 100%; height: 100%; display: flex; align-items: center; justify-content: center; }
      .synapse-node { position: absolute; width: 14px; height: 14px; border-radius: 50%; background: var(--accent-color); box-shadow: 0 0 20px var(--accent-color); }
      .synapse-node.n1 { top: 30%; left: 30%; }
      .synapse-node.n2 { top: 30%; right: 30%; }
      .synapse-node.n3 { bottom: 30%; left: 30%; }
      .synapse-node.n4 { bottom: 30%; right: 30%; }
      .synapse-center-hub { z-index: 10; padding: 12px 24px; border-radius: 20px; background: rgba(7,11,22,0.9); border: 2px solid var(--accent-color); font-family: var(--font-family); font-size: 12px; font-weight: 800; color: #fff; letter-spacing: 2px; box-shadow: 0 0 30px var(--glow-color); }
    `,
    js: `// Synapse`
  },

  neural_synaptic_ignition: {
    html: `
      <div class="neural-stage">
        <div class="neural-layer l-input"><span></span><span></span><span></span></div>
        <div class="neural-beam"></div>
        <div class="neural-layer l-hidden"><span></span><span></span><span></span><span></span></div>
        <div class="neural-beam"></div>
        <div class="neural-layer l-output"><span></span></div>
        <div class="neural-status">FORWARD PROPAGATION 99.8%</div>
      </div>
    `,
    css: `
      .neural-stage { position: relative; width: 100%; height: 100%; display: flex; align-items: center; justify-content: center; gap: 25px; }
      .neural-layer { display: flex; flex-direction: column; gap: 14px; }
      .neural-layer span { width: 16px; height: 16px; border-radius: 50%; background: #c084fc; box-shadow: 0 0 15px #c084fc; animation: neuronPulse 1s infinite alternate; }
      @keyframes neuronPulse { 0% { transform: scale(0.8); } 100% { transform: scale(1.3); } }
      .neural-beam { width: 30px; height: 2px; background: linear-gradient(90deg, #c084fc, #7e22ce); }
      .neural-status { position: absolute; bottom: 30px; font-family: monospace; font-size: 11px; font-weight: 700; color: #c084fc; letter-spacing: 2px; }
    `,
    js: `// Neural Synaptic`
  },

  matrix_glitch_cascade: {
    html: `
      <div class="matrix-stage">
        <div class="matrix-col c1">01010110</div>
        <div class="matrix-col c2">11001010</div>
        <div class="matrix-col c3">00111001</div>
        <div class="matrix-col c4">10101100</div>
        <div class="glitch-title" data-text="SYSTEM INFILTRATED">SYSTEM INFILTRATED</div>
      </div>
    `,
    css: `
      .matrix-stage { position: relative; width: 100%; height: 100%; display: flex; align-items: center; justify-content: center; overflow: hidden; font-family: monospace; }
      .matrix-col { position: absolute; top: -100px; font-size: 14px; color: var(--accent-color); writing-mode: vertical-rl; animation: matrixFall 2s linear infinite; opacity: 0.7; }
      .matrix-col.c1 { left: 20%; animation-delay: 0.2s; }
      .matrix-col.c2 { left: 40%; animation-delay: 0.8s; }
      .matrix-col.c3 { left: 60%; animation-delay: 0.4s; }
      .matrix-col.c4 { left: 80%; animation-delay: 1.1s; }
      @keyframes matrixFall { 0% { transform: translateY(0); opacity: 0; } 50% { opacity: 1; } 100% { transform: translateY(500px); opacity: 0; } }
      .glitch-title { font-size: 28px; font-weight: 900; color: #fff; letter-spacing: 4px; text-shadow: 2px 2px #22c55e, -2px -2px #ef4444; }
    `,
    js: `// Matrix Glitch`
  },

  gauge_calibration_sweep: {
    html: `
      <div class="gauge-stage">
        <div class="gauge-ring">
          <div class="gauge-needle"></div>
          <div class="gauge-hub">99.9%</div>
        </div>
        <div class="gauge-sub">SYSTEM OPERATIONAL</div>
      </div>
    `,
    css: `
      .gauge-stage { position: relative; width: 100%; height: 100%; display: flex; flex-direction: column; align-items: center; justify-content: center; }
      .gauge-ring { width: 160px; height: 160px; border-radius: 50%; border: 6px solid #1e293b; border-top: 6px solid var(--accent-color); border-right: 6px solid var(--accent-color); position: relative; display: flex; align-items: center; justify-content: center; animation: spinGauge 1.5s ease-out forwards; }
      @keyframes spinGauge { 0% { transform: rotate(-120deg); } 100% { transform: rotate(45deg); } }
      .gauge-hub { font-family: monospace; font-size: 20px; font-weight: 900; color: var(--accent-color); }
      .gauge-sub { margin-top: 25px; font-family: var(--font-family); font-size: 11px; font-weight: 700; letter-spacing: 3px; color: #94a3b8; }
    `,
    js: `// Gauge Calibration`
  },

  qubit_superposition: {
    html: `
      <div class="qubit-stage">
        <div class="qubit-orbit ob1"></div>
        <div class="qubit-orbit ob2"></div>
        <div class="qubit-orbit ob3"></div>
        <div class="qubit-core">|Ψ⟩</div>
        <div class="qubit-text">QUANTUM SUPERPOSITION</div>
      </div>
    `,
    css: `
      .qubit-stage { position: relative; width: 100%; height: 100%; display: flex; flex-direction: column; align-items: center; justify-content: center; }
      .qubit-orbit { position: absolute; width: 180px; height: 60px; border: 2px solid var(--accent-color); border-radius: 50%; }
      .qubit-orbit.ob1 { transform: rotate(0deg); animation: spinQ1 4s linear infinite; }
      .qubit-orbit.ob2 { transform: rotate(60deg); animation: spinQ2 5s linear infinite; }
      .qubit-orbit.ob3 { transform: rotate(120deg); animation: spinQ3 6s linear infinite; }
      @keyframes spinQ1 { 100% { transform: rotate(360deg); } }
      @keyframes spinQ2 { 100% { transform: rotate(420deg); } }
      @keyframes spinQ3 { 100% { transform: rotate(480deg); } }
      .qubit-core { z-index: 10; font-size: 32px; font-weight: 900; color: #fff; text-shadow: 0 0 20px var(--accent-color); }
      .qubit-text { margin-top: 120px; font-family: var(--font-family); font-size: 11px; font-weight: 700; letter-spacing: 3px; color: var(--accent-color); }
    `,
    js: `// Qubit Superposition`
  },

  shield_threat_neutralizer: {
    html: `
      <div class="shield-stage">
        <div class="hex-shield">
          <div class="shield-icon">🛡️</div>
          <div class="shield-text">WAF ZERO TRUST</div>
        </div>
        <div class="threat-beam"></div>
      </div>
    `,
    css: `
      .shield-stage { position: relative; width: 100%; height: 100%; display: flex; align-items: center; justify-content: center; }
      .hex-shield { width: 140px; height: 160px; background: rgba(37,99,235,0.15); border: 2px solid var(--accent-color); clip-path: polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%); display: flex; flex-direction: column; align-items: center; justify-content: center; box-shadow: 0 0 40px var(--glow-color); animation: shieldGlow 2s ease-in-out infinite alternate; }
      @keyframes shieldGlow { 0% { transform: scale(0.95); } 100% { transform: scale(1.05); } }
      .shield-icon { font-size: 40px; margin-bottom: 6px; }
      .shield-text { font-family: var(--font-family); font-size: 9px; font-weight: 800; letter-spacing: 2px; color: #fff; }
    `,
    js: `// Shield Threat`
  },

  cli_compile_success: {
    html: `
      <div class="compile-stage">
        <div class="compile-box">
          <div class="c-line"><span class="c-cmd">$ npm run build</span></div>
          <div class="c-line"><span class="c-dim">transforming...</span> <span class="c-prog">[100/100]</span></div>
          <div class="c-line c-success"><span>✓ Built in 42ms</span></div>
        </div>
      </div>
    `,
    css: `
      .compile-stage { position: relative; width: 100%; height: 100%; display: flex; align-items: center; justify-content: center; font-family: monospace; }
      .compile-box { width: 260px; background: #0f141c; border: 1px solid var(--accent-color); border-radius: 8px; padding: 18px; box-shadow: 0 0 30px var(--glow-color); }
      .c-line { margin-bottom: 8px; font-size: 12px; }
      .c-cmd { color: #38bdf8; font-weight: 700; }
      .c-dim { color: #64748b; }
      .c-prog { color: #f59e0b; }
      .c-success { color: #10b981; font-weight: 700; margin-top: 12px; }
    `,
    js: `// CLI Compile`
  },

  container_crane_docking: {
    html: `
      <div class="dock-stage">
        <div class="crane-wire"></div>
        <div class="docker-cube">
          <span class="d-icon">🐳</span>
          <span class="d-label">K8S CONTAINER</span>
        </div>
      </div>
    `,
    css: `
      .dock-stage { position: relative; width: 100%; height: 100%; display: flex; flex-direction: column; align-items: center; justify-content: center; }
      .crane-wire { width: 2px; height: 80px; background: var(--accent-color); animation: wireLower 1.5s ease-out forwards; }
      @keyframes wireLower { 0% { height: 0; } 100% { height: 80px; } }
      .docker-cube { width: 140px; height: 90px; background: #0c4a6e; border: 2px solid var(--accent-color); border-radius: 8px; display: flex; flex-direction: column; align-items: center; justify-content: center; box-shadow: 0 15px 35px rgba(0,0,0,0.8); }
      .d-icon { font-size: 32px; margin-bottom: 4px; }
      .d-label { font-size: 10px; font-weight: 800; color: #fff; letter-spacing: 2px; }
    `,
    js: `// Container Crane`
  },

  telemetry_stream_blast: {
    html: `
      <div class="telemetry-stage">
        <div class="tunnel-ring tr1"></div>
        <div class="tunnel-ring tr2"></div>
        <div class="tunnel-ring tr3"></div>
        <div class="blast-badge">TELEMETRY INGEST 100K/s</div>
      </div>
    `,
    css: `
      .telemetry-stage { position: relative; width: 100%; height: 100%; display: flex; align-items: center; justify-content: center; perspective: 600px; }
      .tunnel-ring { position: absolute; border: 2px solid var(--accent-color); border-radius: 50%; opacity: 0.7; }
      .tunnel-ring.tr1 { width: 100px; height: 100px; animation: warpBlast 1.5s linear infinite; }
      .tunnel-ring.tr2 { width: 100px; height: 100px; animation: warpBlast 1.5s linear infinite 0.5s; }
      .tunnel-ring.tr3 { width: 100px; height: 100px; animation: warpBlast 1.5s linear infinite 1s; }
      @keyframes warpBlast { 0% { transform: translateZ(-300px); opacity: 0; } 50% { opacity: 1; } 100% { transform: translateZ(300px); opacity: 0; } }
      .blast-badge { z-index: 10; font-family: monospace; font-size: 12px; font-weight: 900; color: #fff; background: rgba(7,11,20,0.85); padding: 10px 18px; border-radius: 20px; border: 1px solid var(--accent-color); }
    `,
    js: `// Telemetry Stream`
  },

  // -------------------------------------------------------------
  // BAGAN 4: BAGAN FINTECH & BANKING (031 - 040)
  // -------------------------------------------------------------
  bank_vault_triple_gear: {
    html: `
      <div class="vault-stage">
        <div class="vault-door">
          <div class="gear g1">⚙️</div>
          <div class="gear g2">⚙️</div>
          <div class="gear g3">⚙️</div>
          <div class="vault-handle">⎈</div>
        </div>
        <div class="vault-tag">SECURITIES VAULT // TIER-4</div>
      </div>
    `,
    css: `
      .vault-stage { position: relative; width: 100%; height: 100%; display: flex; flex-direction: column; align-items: center; justify-content: center; }
      .vault-door { width: 180px; height: 180px; border-radius: 50%; background: radial-gradient(circle, #334155, #0f172a); border: 4px solid var(--accent-color); position: relative; display: flex; align-items: center; justify-content: center; box-shadow: 0 0 50px rgba(0,0,0,0.9); }
      .gear { position: absolute; font-size: 32px; color: var(--accent-color); }
      .gear.g1 { top: 15px; left: 25px; animation: spinG 4s linear infinite; }
      .gear.g2 { top: 15px; right: 25px; animation: spinG 4s linear infinite reverse; }
      .gear.g3 { bottom: 15px; animation: spinG 4s linear infinite; }
      @keyframes spinG { 100% { transform: rotate(360deg); } }
      .vault-handle { font-size: 48px; color: var(--accent-color); }
      .vault-tag { margin-top: 25px; font-family: var(--font-family); font-size: 11px; font-weight: 700; letter-spacing: 3px; color: var(--accent-color); }
    `,
    js: `// Vault Door`
  },

  gold_bullion_pour: {
    html: `
      <div class="bullion-stage">
        <div class="molten-pour"></div>
        <div class="gold-bar">
          <div class="gold-stamp">999.9 FINE GOLD</div>
          <div class="gold-weight">1000g NET</div>
        </div>
      </div>
    `,
    css: `
      .bullion-stage { position: relative; width: 100%; height: 100%; display: flex; flex-direction: column; align-items: center; justify-content: center; }
      .molten-pour { width: 6px; height: 70px; background: linear-gradient(to bottom, #ffedd5, var(--accent-color)); box-shadow: 0 0 20px var(--accent-color); animation: pourStream 1.5s ease-out forwards; }
      @keyframes pourStream { 0% { height: 0; opacity: 0; } 50% { height: 70px; opacity: 1; } 100% { opacity: 0; } }
      .gold-bar { width: 190px; height: 95px; background: linear-gradient(135deg, #f59e0b, #fbbf24, #b45309); border: 2px solid #fef3c7; border-radius: 6px; display: flex; flex-direction: column; align-items: center; justify-content: center; box-shadow: 0 20px 40px rgba(0,0,0,0.8); }
      .gold-stamp { font-family: var(--font-family); font-size: 13px; font-weight: 900; color: #451a03; letter-spacing: 3px; }
      .gold-weight { font-size: 10px; font-weight: 700; color: #78350f; margin-top: 4px; }
    `,
    js: `// Bullion Pour`
  },

  candlestick_bull_breakout: {
    html: `
      <div class="bull-stage">
        <div class="chart-box">
          <div class="candle red c-1"></div>
          <div class="candle green c-2"></div>
          <div class="candle green c-breakout"></div>
          <div class="resistance-line"></div>
        </div>
        <div class="bull-label">BULL BREAKOUT +18.4%</div>
      </div>
    `,
    css: `
      .bull-stage { position: relative; width: 100%; height: 100%; display: flex; flex-direction: column; align-items: center; justify-content: center; }
      .chart-box { width: 220px; height: 140px; border-bottom: 2px solid #334155; position: relative; display: flex; align-items: flex-end; justify-content: space-around; padding-bottom: 10px; }
      .candle { width: 18px; border-radius: 2px; position: relative; }
      .candle::before { content: ''; position: absolute; top: -15px; left: 50%; transform: translateX(-50%); width: 2px; height: calc(100% + 30px); background: inherit; }
      .candle.red { height: 40px; background: #ef4444; }
      .candle.green { height: 65px; background: #10b981; }
      .candle.c-breakout { height: 105px; background: #10b981; box-shadow: 0 0 20px #10b981; animation: breakoutRise 1.2s ease-out forwards; }
      @keyframes breakoutRise { 0% { height: 20px; } 100% { height: 105px; } }
      .resistance-line { position: absolute; top: 35px; width: 100%; height: 1px; background: #eab308; border-top: 1px dashed #eab308; }
      .bull-label { margin-top: 25px; font-family: monospace; font-size: 13px; font-weight: 800; color: #10b981; letter-spacing: 2px; }
    `,
    js: `// Candlestick Breakout`
  },

  retinal_laser_scanner: {
    html: `
      <div class="retina-stage">
        <div class="retina-reticle">
          <div class="eye-pupil"></div>
          <div class="retina-laser-line"></div>
        </div>
        <div class="auth-text">BIOMETRIC AUTHENTICATED</div>
      </div>
    `,
    css: `
      .retina-stage { position: relative; width: 100%; height: 100%; display: flex; flex-direction: column; align-items: center; justify-content: center; }
      .retina-reticle { width: 150px; height: 150px; border-radius: 50%; border: 2px solid var(--accent-color); position: relative; display: flex; align-items: center; justify-content: center; box-shadow: 0 0 35px var(--glow-color); overflow: hidden; }
      .eye-pupil { width: 50px; height: 50px; border-radius: 50%; background: radial-gradient(circle, #7f1d1d, #ef4444); }
      .retina-laser-line { position: absolute; width: 100%; height: 2px; background: #ff0055; box-shadow: 0 0 10px #ff0055; animation: retinaScan 1.5s ease-in-out infinite alternate; }
      @keyframes retinaScan { 0% { top: 0; } 100% { top: 100%; } }
      .auth-text { margin-top: 25px; font-family: var(--font-family); font-size: 11px; font-weight: 800; letter-spacing: 3px; color: var(--accent-color); }
    `,
    js: `// Retinal Scanner`
  },

  obsidian_emv_radiance: {
    html: `
      <div class="card-stage">
        <div class="obsidian-card">
          <div class="emv-chip"></div>
          <div class="card-num">•••• •••• •••• 8888</div>
          <div class="card-brand">OBSIDIAN CENTURION</div>
        </div>
      </div>
    `,
    css: `
      .card-stage { position: relative; width: 100%; height: 100%; display: flex; align-items: center; justify-content: center; perspective: 800px; }
      .obsidian-card { width: 240px; height: 145px; background: linear-gradient(135deg, #18181b, #09090b); border: 1px solid #3f3f46; border-radius: 10px; padding: 18px; display: flex; flex-direction: column; justify-content: space-between; box-shadow: 0 25px 50px rgba(0,0,0,0.9); transform: rotateY(-15deg) rotateX(10deg); transition: transform 1s ease; }
      .emv-chip { width: 34px; height: 26px; background: linear-gradient(135deg, #fef08a, #eab308); border-radius: 4px; box-shadow: 0 0 15px #eab308; }
      .card-num { font-family: monospace; font-size: 14px; letter-spacing: 3px; color: #e4e4e7; }
      .card-brand { font-family: var(--font-family); font-size: 10px; font-weight: 700; letter-spacing: 2px; color: #a1a1aa; }
    `,
    js: `// Obsidian Card`
  },

  genesis_block_minter: {
    html: `
      <div class="genesis-stage">
        <div class="block-cube">
          <div class="block-face front">#000000</div>
          <div class="block-hash">SHA256: 000000000019d6689c085ae165831e93</div>
        </div>
        <div class="block-status">GENESIS BLOCK MINED</div>
      </div>
    `,
    css: `
      .genesis-stage { position: relative; width: 100%; height: 100%; display: flex; flex-direction: column; align-items: center; justify-content: center; }
      .block-cube { width: 220px; background: #0f172a; border: 2px solid var(--accent-color); border-radius: 8px; padding: 16px; text-align: center; box-shadow: 0 0 35px var(--glow-color); }
      .block-face { font-size: 22px; font-weight: 900; color: var(--accent-color); letter-spacing: 3px; }
      .block-hash { font-family: monospace; font-size: 9px; color: #94a3b8; word-break: break-all; margin-top: 8px; }
      .block-status { margin-top: 25px; font-family: var(--font-family); font-size: 11px; font-weight: 700; letter-spacing: 3px; color: #fff; }
    `,
    js: `// Genesis Block`
  },

  wallstreet_ticker_ribbon: {
    html: `
      <div class="ticker-stage">
        <div class="ticker-ribbon">
          <span>AAPL ▲ 182.4 • NVDA ▲ 890.1 • MSFT ▲ 420.5 • TSLA ▲ 210.3</span>
        </div>
        <div class="ticker-bell">WALL STREET OPENING</div>
      </div>
    `,
    css: `
      .ticker-stage { position: relative; width: 100%; height: 100%; display: flex; flex-direction: column; align-items: center; justify-content: center; overflow: hidden; }
      .ticker-ribbon { width: 100%; background: #1c1917; border-top: 2px solid var(--accent-color); border-bottom: 2px solid var(--accent-color); padding: 12px 0; font-family: monospace; font-size: 14px; font-weight: 700; color: var(--accent-color); white-space: nowrap; animation: ribbonScroll 10s linear infinite; }
      @keyframes ribbonScroll { 0% { transform: translateX(100%); } 100% { transform: translateX(-100%); } }
      .ticker-bell { margin-top: 30px; font-family: var(--font-family); font-size: 12px; font-weight: 800; letter-spacing: 4px; color: #fff; }
    `,
    js: `// Wall Street Ticker`
  },

  piggy_hammer_smash: {
    html: `
      <div class="piggy-stage">
        <div class="hammer-tool">🔨</div>
        <div class="piggy-bank">🐷</div>
        <div class="coin-burst">
          <span class="c c1">🪙</span><span class="c c2">🪙</span><span class="c c3">🪙</span>
        </div>
      </div>
    `,
    css: `
      .piggy-stage { position: relative; width: 100%; height: 100%; display: flex; align-items: center; justify-content: center; }
      .hammer-tool { position: absolute; top: 30%; right: 35%; font-size: 42px; transform-origin: bottom right; animation: hammerStrike 1.2s ease infinite; }
      @keyframes hammerStrike { 0%, 100% { transform: rotate(0); } 50% { transform: rotate(-35deg); } }
      .piggy-bank { font-size: 64px; filter: drop-shadow(0 10px 20px rgba(0,0,0,0.8)); }
      .coin-burst .c { position: absolute; font-size: 24px; animation: coinFly 1.5s ease-out infinite; }
      .coin-burst .c1 { animation-delay: 0.2s; }
      .coin-burst .c2 { animation-delay: 0.5s; }
      .coin-burst .c3 { animation-delay: 0.8s; }
      @keyframes coinFly { 0% { transform: translate(0,0) scale(0.5); opacity: 1; } 100% { transform: translate(var(--cx, 50px), var(--cy, -60px)) scale(1.2); opacity: 0; } }
      .c1 { --cx: -60px; --cy: -80px; }
      .c2 { --cx: 60px; --cy: -80px; }
      .c3 { --cx: 0px; --cy: -100px; }
    `,
    js: `// Piggy Smash`
  },

  wax_seal_emboss_stamp: {
    html: `
      <div class="seal-stage">
        <div class="wax-puddle">
          <div class="seal-stamp-ring">
            <span class="seal-crest">🏛️</span>
            <span class="seal-text">VERIFIED ESCROW</span>
          </div>
        </div>
      </div>
    `,
    css: `
      .seal-stage { position: relative; width: 100%; height: 100%; display: flex; align-items: center; justify-content: center; }
      .wax-puddle { width: 160px; height: 160px; border-radius: 50%; background: radial-gradient(circle, #dc2626, #991b1b); border: 3px solid #f87171; display: flex; align-items: center; justify-content: center; box-shadow: 0 15px 40px rgba(0,0,0,0.8); animation: waxStamp 1.2s ease-out forwards; }
      @keyframes waxStamp { 0% { transform: scale(1.5); opacity: 0; } 100% { transform: scale(1); opacity: 1; } }
      .seal-stamp-ring { border: 2px dashed #fecaca; border-radius: 50%; width: 120px; height: 120px; display: flex; flex-direction: column; align-items: center; justify-content: center; }
      .seal-crest { font-size: 32px; }
      .seal-text { font-family: var(--font-family); font-size: 9px; font-weight: 800; color: #fee2e2; letter-spacing: 2px; margin-top: 4px; }
    `,
    js: `// Wax Seal`
  },

  dual_key_decryption: {
    html: `
      <div class="key-stage">
        <div class="key k1">🗝️</div>
        <div class="cipher-box">SECURE DECRYPTION</div>
        <div class="key k2">🗝️</div>
      </div>
    `,
    css: `
      .key-stage { position: relative; width: 100%; height: 100%; display: flex; align-items: center; justify-content: center; gap: 20px; }
      .key { font-size: 36px; animation: keyTurn 1.5s ease-in-out infinite alternate; }
      .key.k1 { color: #00f0ff; }
      .key.k2 { color: #eab308; }
      @keyframes keyTurn { 0% { transform: rotate(0); } 100% { transform: rotate(90deg); } }
      .cipher-box { font-family: monospace; font-size: 12px; font-weight: 800; color: #fff; background: rgba(5,9,20,0.9); border: 1px solid var(--accent-color); padding: 12px 20px; border-radius: 6px; box-shadow: 0 0 25px var(--glow-color); }
    `,
    js: `// Dual Key`
  },

  // -------------------------------------------------------------
  // BAGAN 5: BAGAN EDUKASI & LMS (041 - 050)
  // -------------------------------------------------------------
  graduation_cap_toss: {
    html: `
      <div class="grad-stage">
        <div class="mortarboard">
          <div class="cap-top">
            <span class="tassel"></span>
          </div>
          <div class="cap-skull"></div>
        </div>
        <div class="grad-confetti">
          <span class="cf c1"></span><span class="cf c2"></span><span class="cf c3"></span>
        </div>
        <div class="grad-title">CLASS OF 2026 // COMMENCEMENT</div>
      </div>
    `,
    css: `
      .grad-stage { position: relative; width: 100%; height: 100%; display: flex; flex-direction: column; align-items: center; justify-content: center; }
      .mortarboard { position: relative; animation: capToss 2s ease-in-out infinite alternate; }
      @keyframes capToss { 0% { transform: translateY(10px) rotate(-5deg); } 100% { transform: translateY(-30px) rotate(5deg); } }
      .cap-top { width: 120px; height: 120px; background: #0f172a; border: 2px solid var(--accent-color); transform: rotate(45deg); position: relative; }
      .tassel { position: absolute; top: 0; right: 0; width: 4px; height: 40px; background: var(--accent-color); }
      .cap-skull { width: 60px; height: 35px; background: #1e293b; border-radius: 0 0 30px 30px; margin: -20px auto 0; position: relative; z-index: -1; }
      .grad-title { margin-top: 40px; font-family: var(--font-family); font-size: 11px; font-weight: 800; letter-spacing: 3px; color: var(--accent-color); }
    `,
    js: `// Graduation Cap`
  },

  grimoire_rune_glow: {
    html: `
      <div class="grimoire-stage">
        <div class="tome-book">
          <div class="tome-page left"><span class="rune">᚛ ᚜ ᚠ ᚢ</span></div>
          <div class="tome-page right"><span class="rune">ᚨ ᚱ ᚲ ᚷ</span></div>
        </div>
        <div class="grimoire-title">ANCIENT ENCYCLOPEDIA</div>
      </div>
    `,
    css: `
      .grimoire-stage { position: relative; width: 100%; height: 100%; display: flex; flex-direction: column; align-items: center; justify-content: center; }
      .tome-book { width: 220px; height: 150px; background: #271b12; border: 3px solid var(--accent-color); border-radius: 6px; display: flex; box-shadow: 0 15px 40px rgba(0,0,0,0.9); }
      .tome-page { flex: 1; display: flex; align-items: center; justify-content: center; border-right: 1px solid #451a03; }
      .rune { font-size: 24px; color: var(--accent-color); text-shadow: 0 0 15px var(--accent-color); animation: runeGlow 1.5s infinite alternate; }
      @keyframes runeGlow { 0% { opacity: 0.5; } 100% { opacity: 1; } }
      .grimoire-title { margin-top: 30px; font-family: var(--font-family); font-size: 12px; letter-spacing: 4px; color: #fff; }
    `,
    js: `// Grimoire`
  },

  flask_reaction_vapor: {
    html: `
      <div class="flask-stage">
        <div class="flask-container">
          <div class="flask-neck"></div>
          <div class="flask-base">
            <div class="chemical-liquid"></div>
            <div class="bubble b1"></div>
            <div class="bubble b2"></div>
          </div>
        </div>
        <div class="science-label">LABORATORY EXPERIMENT</div>
      </div>
    `,
    css: `
      .flask-stage { position: relative; width: 100%; height: 100%; display: flex; flex-direction: column; align-items: center; justify-content: center; }
      .flask-container { width: 100px; height: 130px; position: relative; display: flex; flex-direction: column; align-items: center; }
      .flask-neck { width: 24px; height: 45px; border: 2px solid var(--accent-color); border-bottom: none; }
      .flask-base { width: 100px; height: 85px; border: 2px solid var(--accent-color); border-radius: 10px 10px 50px 50px; position: relative; overflow: hidden; }
      .chemical-liquid { position: absolute; bottom: 0; width: 100%; height: 60%; background: linear-gradient(to top, #10b981, #06b6d4); opacity: 0.8; }
      .bubble { position: absolute; width: 6px; height: 6px; border-radius: 50%; background: #fff; animation: bubbleUp 1.2s infinite; }
      .bubble.b1 { left: 30%; bottom: 10px; }
      .bubble.b2 { left: 60%; bottom: 5px; animation-delay: 0.6s; }
      @keyframes bubbleUp { 0% { transform: translateY(0); opacity: 1; } 100% { transform: translateY(-40px); opacity: 0; } }
      .science-label { margin-top: 25px; font-family: var(--font-family); font-size: 11px; font-weight: 700; letter-spacing: 3px; color: var(--accent-color); }
    `,
    js: `// Flask Reaction`
  },

  planetarium_solar_orbit: {
    html: `
      <div class="planet-stage">
        <div class="solar-sun">☀️</div>
        <div class="orbit-path op1"><span class="planet p1"></span></div>
        <div class="orbit-path op2"><span class="planet p2"></span></div>
        <div class="space-title">SOLAR ORBIT ALIGNMENT</div>
      </div>
    `,
    css: `
      .planet-stage { position: relative; width: 100%; height: 100%; display: flex; flex-direction: column; align-items: center; justify-content: center; }
      .solar-sun { font-size: 36px; z-index: 5; }
      .orbit-path { position: absolute; border: 1px dashed rgba(56,189,248,0.4); border-radius: 50%; }
      .orbit-path.op1 { width: 120px; height: 120px; animation: spinOrb 4s linear infinite; }
      .orbit-path.op2 { width: 180px; height: 180px; animation: spinOrb 7s linear infinite; }
      @keyframes spinOrb { 100% { transform: rotate(360deg); } }
      .planet { position: absolute; width: 8px; height: 8px; border-radius: 50%; background: #38bdf8; top: 0; left: 50%; }
      .space-title { margin-top: 130px; font-family: var(--font-family); font-size: 11px; font-weight: 700; letter-spacing: 3px; color: #fff; }
    `,
    js: `// Planetarium`
  },

  dna_helix_unzip: {
    html: `
      <div class="dna-stage">
        <div class="dna-rung r1"><span></span><span></span></div>
        <div class="dna-rung r2"><span></span><span></span></div>
        <div class="dna-rung r3"><span></span><span></span></div>
        <div class="dna-title">GENOMIC UNZIP 23 PAIRS</div>
      </div>
    `,
    css: `
      .dna-stage { position: relative; width: 100%; height: 100%; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 12px; }
      .dna-rung { width: 100px; height: 4px; background: #06b6d4; display: flex; justify-content: space-between; align-items: center; animation: dnaTwist 1.8s ease-in-out infinite alternate; }
      .dna-rung span { width: 10px; height: 10px; border-radius: 50%; background: #3b82f6; box-shadow: 0 0 10px #3b82f6; }
      .dna-rung.r1 { animation-delay: 0.1s; }
      .dna-rung.r2 { animation-delay: 0.3s; }
      .dna-rung.r3 { animation-delay: 0.5s; }
      @keyframes dnaTwist { 0% { transform: scaleX(0.2); } 100% { transform: scaleX(1); } }
      .dna-title { margin-top: 25px; font-family: var(--font-family); font-size: 11px; font-weight: 800; letter-spacing: 2px; color: #fff; }
    `,
    js: `// DNA Helix`
  },

  chalkboard_math_scribble: {
    html: `
      <div class="chalk-stage">
        <div class="chalkboard-board">
          <div class="math-eq">e^(iπ) + 1 = 0</div>
          <div class="math-proof">Q.E.D. MATHEMATICAL LOGIC</div>
        </div>
      </div>
    `,
    css: `
      .chalk-stage { position: relative; width: 100%; height: 100%; display: flex; align-items: center; justify-content: center; }
      .chalkboard-board { width: 260px; height: 160px; background: #0d1b14; border: 8px solid #78350f; border-radius: 6px; display: flex; flex-direction: column; align-items: center; justify-content: center; box-shadow: 0 15px 40px rgba(0,0,0,0.8); }
      .math-eq { font-family: var(--font-family); font-size: 28px; color: #f0fdf4; letter-spacing: 2px; }
      .math-proof { font-size: 10px; font-weight: 700; color: #86efac; letter-spacing: 2px; margin-top: 10px; }
    `,
    js: `// Chalkboard Math`
  },

  rosetta_glyph_translation: {
    html: `
      <div class="rosetta-stage">
        <div class="stone-tablet">
          <div class="glyph-line">𓀀 𓀁 𓀂 𓀃 𓀄</div>
          <div class="trans-line">"KNOWLEDGE IS ETERNAL"</div>
        </div>
      </div>
    `,
    css: `
      .rosetta-stage { position: relative; width: 100%; height: 100%; display: flex; align-items: center; justify-content: center; }
      .stone-tablet { width: 220px; background: #1c1917; border: 2px solid var(--accent-color); border-radius: 8px; padding: 20px; text-align: center; box-shadow: 0 15px 35px rgba(0,0,0,0.8); }
      .glyph-line { font-size: 22px; color: var(--accent-color); margin-bottom: 12px; }
      .trans-line { font-family: var(--font-family); font-size: 11px; font-weight: 700; color: #fef3c7; letter-spacing: 2px; }
    `,
    js: `// Rosetta Stone`
  },

  brain_dendrite_spark: {
    html: `
      <div class="brain-stage">
        <div class="brain-core">🧠</div>
        <div class="eureka-spark">✨ EUREKA!</div>
      </div>
    `,
    css: `
      .brain-stage { position: relative; width: 100%; height: 100%; display: flex; flex-direction: column; align-items: center; justify-content: center; }
      .brain-core { font-size: 64px; animation: brainPulse 1.2s ease-in-out infinite alternate; }
      @keyframes brainPulse { 0% { transform: scale(0.9); filter: drop-shadow(0 0 10px #a855f7); } 100% { transform: scale(1.1); filter: drop-shadow(0 0 30px #ec4899); } }
      .eureka-spark { margin-top: 20px; font-family: var(--font-family); font-size: 13px; font-weight: 900; color: #fff; letter-spacing: 3px; }
    `,
    js: `// Brain Spark`
  },

  classroom_bell_locker: {
    html: `
      <div class="bell-stage">
        <div class="school-bell">🔔</div>
        <div class="locker-door">
          <span>LOCKER #102</span>
        </div>
      </div>
    `,
    css: `
      .bell-stage { position: relative; width: 100%; height: 100%; display: flex; align-items: center; justify-content: center; gap: 30px; }
      .school-bell { font-size: 48px; animation: bellShake 0.4s infinite; }
      @keyframes bellShake { 0%, 100% { transform: rotate(0); } 50% { transform: rotate(20deg); } }
      .locker-door { width: 120px; height: 180px; background: #1e293b; border: 2px solid var(--accent-color); border-radius: 6px; display: flex; align-items: center; justify-content: center; font-family: monospace; font-size: 10px; color: #fff; box-shadow: 0 15px 35px rgba(0,0,0,0.8); }
    `,
    js: `// School Bell`
  },

  syntax_highlighter_reveal: {
    html: `
      <div class="syntax-stage">
        <div class="code-editor">
          <div class="ce-line"><span class="k">const</span> <span class="v">app</span> = <span class="fn">boot</span>();</div>
          <div class="ce-line"><span class="v">app</span>.<span class="fn">init</span>({ <span class="p">modules</span>: <span class="num">100</span> });</div>
          <div class="ce-line"><span class="k">export default</span> <span class="v">app</span>;</div>
        </div>
      </div>
    `,
    css: `
      .syntax-stage { position: relative; width: 100%; height: 100%; display: flex; align-items: center; justify-content: center; font-family: monospace; }
      .code-editor { width: 280px; background: #0d1117; border: 1px solid #30363d; border-radius: 8px; padding: 20px; box-shadow: 0 0 35px rgba(0,0,0,0.8); }
      .ce-line { font-size: 13px; line-height: 1.6; }
      .k { color: #ff7b72; font-weight: 700; }
      .v { color: #79c0ff; }
      .fn { color: #d2a8ff; }
      .p { color: #ffa657; }
      .num { color: #7ee787; font-weight: 700; }
    `,
    js: `// Syntax Highlighter`
  }
};

if (typeof module !== 'undefined' && module.exports) {
  module.exports = { WIDGETS_DOMAIN_1_TO_5 };
}

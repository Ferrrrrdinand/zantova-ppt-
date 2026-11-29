"use strict";
// @ts-nocheck
/* =========================================================
   ZANTOVA — MESIN PRESENTASI & SITUS WEB INTERAKTIF (TYPESCRIPT)
   Bahasa Indonesia & Sinkronisasi Mode Web dan Presentasi
   Fitur Presenter:
   - 13 Slide Sinematik 16:9 yang Selaras dengan Bagian Website
   - Navigasi Keyboard, Touch & Klik Langsung
   - Lompat Langsung dari Bagian Web ke Slide Terkait (jumpToSlide)
   - Kisi Ikhtisar Semua Slide (Overview Grid - O)
   - Pointer Laser Virtual (L)
   - Pemutaran Otomatis (Autoplay - P)
   - Sintesis Efek Suara Web Audio (SFX)
   - Layar Penuh (Esc)
   - Salin Kode Warna HEX
   ========================================================= */
(function () {
    "use strict";
    /* =========================================================
       ELEMEN DOM
       ========================================================= */
    const presentation = document.getElementById("presentation");
    const presentationSlides = Array.from(document.querySelectorAll(".presentation-slide"));
    const progressBar = document.getElementById("progressBar");
    const slideProgressBar = document.getElementById("slideProgressBar");
    // Bilah Atas PPT
    const currentSlideTitle = document.getElementById("currentSlideTitle");
    const toggleLaserBtn = document.getElementById("toggleLaser");
    const toggleSoundBtn = document.getElementById("toggleSound");
    const soundIcon = document.getElementById("soundIcon");
    const toggleAutoplayBtn = document.getElementById("toggleAutoplay");
    const autoplayIcon = document.getElementById("autoplayIcon");
    const openGridBtn = document.getElementById("openGrid");
    const openHelpBtn = document.getElementById("openHelp");
    const toggleFullscreenBtn = document.getElementById("toggleFullscreen");
    const fsIcon = document.getElementById("fsIcon");
    const closePresentationBtn = document.getElementById("closePresentation");
    // Bilah Bawah PPT
    const previousSlideBtn = document.getElementById("previousSlide");
    const nextSlideBtn = document.getElementById("nextSlide");
    const slideDotsContainer = document.getElementById("slideDotsContainer");
    const currentSlideNum = document.getElementById("currentSlideNum");
    const totalSlideNum = document.getElementById("totalSlideNum");
    const presentationCounter = document.getElementById("presentationCounter");
    // Modal
    const overviewGridModal = document.getElementById("overviewGridModal");
    const closeGridBtn = document.getElementById("closeGridBtn");
    const closeGridBackdrop = document.getElementById("closeGridBackdrop");
    const gridCardsContainer = document.getElementById("gridCardsContainer");
    const helpModal = document.getElementById("helpModal");
    const closeHelpBtn = document.getElementById("closeHelpBtn");
    const closeHelpBackdrop = document.getElementById("closeHelpBackdrop");
    // Laser & Notifikasi
    const laserPointer = document.getElementById("laserPointer");
    const toast = document.getElementById("toast");
    // Elemen Suite Efek Presenter Laptop (Desktop FX)
    const presenterSpotlight = document.getElementById("presenterSpotlight");
    const spotlightFocusRing = presenterSpotlight ? presenterSpotlight.querySelector(".spotlight-focus-ring") : null;
    const presenterDrawCanvas = document.getElementById("presenterDrawCanvas");
    const drawCtx = presenterDrawCanvas ? presenterDrawCanvas.getContext("2d") : null;
    const presenterLoupe = document.getElementById("presenterLoupe");
    const presenterClickRipples = document.getElementById("presenterClickRipples");
    const presenterConfettiCanvas = document.getElementById("presenterConfettiCanvas");
    const confettiCtx = presenterConfettiCanvas ? presenterConfettiCanvas.getContext("2d") : null;
    const presenterScreenCurtain = document.getElementById("presenterScreenCurtain");
    const presenterFxDock = document.getElementById("presenterFxDock");
    const fxDockToggleBtn = document.getElementById("fxDockToggleBtn");
    const fxDockCloseBtn = document.getElementById("fxDockCloseBtn");
    const btnToggleFxDockFromModal = document.getElementById("btnToggleFxDockFromModal");
    const fxPenPalette = document.getElementById("fxPenPalette");
    const toggleSpotlightBtn = document.getElementById("toggleSpotlight");
    const toggleDrawBtn = document.getElementById("toggleDraw");
    const triggerHypeBtn = document.getElementById("triggerHype");
    const toggleBlackoutBtn = document.getElementById("toggleBlackout");
    // Tombol Pemicu Eksternal
    const openPresentationNavbar = document.getElementById("openPresentation");
    const heroOpenPpt = document.getElementById("heroOpenPpt");
    const bannerOpenPpt = document.getElementById("bannerOpenPpt");
    const footerLaunchPpt = document.getElementById("footerLaunchPpt");
    const floatingPptBtn = document.getElementById("floatingPptBtn");
    const restartPresentation = document.getElementById("restartPresentation");
    const gridFromClosing = document.getElementById("gridFromClosing");
    const exitToScrollView = document.getElementById("exitToScrollView");
    /* =========================================================
       VARIABEL STATE
       ========================================================= */
    let currentSlide = 0;
    const totalSlides = presentationSlides.length;
    let isLaserActive = false;
    let isSpotlightActive = false;
    let isDrawingMode = false;
    let isDrawing = false;
    let currentPenColor = "#22D3EE";
    let isLoupeActive = false;
    let isCurtainBlackout = false;
    let isCurtainWhiteout = false;
    let currentTransitionIndex = 0;
    const TRANSITION_STYLES = ["transition-cinematic", "transition-cube", "transition-cyber", "transition-slide"];
    const TRANSITION_LABELS = ["Sinematik", "3D Cube", "Cyber Zoom", "Smooth Slide"];
    let fxTimerInterval = null;
    let fxTimerSeconds = 0;
    let isTimerRunning = false;
    let isSoundActive = true;
    let autoplayInterval = null;
    let isPresenterRemoteActive = false;
    let audioCtx = null;
    let toastTimeout = null;
    /* =========================================================
       SINTESIS AUDIO (EFEK SUARA KLIK / CHIME)
       ========================================================= */
    function initAudio() {
        if (!audioCtx) {
            const AudioContext = window.AudioContext || window.webkitAudioContext;
            if (AudioContext) {
                audioCtx = new AudioContext();
            }
        }
        if (audioCtx && audioCtx.state === "suspended") {
            audioCtx.resume();
        }
    }
    function playSound(freq = 520, duration = 0.08) {
        if (!isSoundActive)
            return;
        try {
            initAudio();
            if (!audioCtx)
                return;
            const osc = audioCtx.createOscillator();
            const gain = audioCtx.createGain();
            osc.type = "sine";
            osc.frequency.setValueAtTime(freq, audioCtx.currentTime);
            osc.frequency.exponentialRampToValueAtTime(freq * 1.5, audioCtx.currentTime + duration);
            gain.gain.setValueAtTime(0.08, audioCtx.currentTime);
            gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + duration);
            osc.connect(gain);
            gain.connect(audioCtx.destination);
            osc.start();
            osc.stop(audioCtx.currentTime + duration);
        }
        catch (e) {
            // Audio policy fallback
        }
    }
    /* =========================================================
       NOTIFIKASI TOAST
       ========================================================= */
    function showToast(message) {
        if (!toast)
            return;
        toast.textContent = message;
        toast.classList.add("show");
        clearTimeout(toastTimeout);
        toastTimeout = setTimeout(() => {
            toast.classList.remove("show");
        }, 2200);
    }
    // Ekspor fungsi audio & toast ke window untuk tombol interaktif dengan inline handler (onclick)
    window.playSound = playSound;
    window.showToast = showToast;
    /* =========================================================
       FUNGSI SALIN WARNA HEX (GLOBAL)
       ========================================================= */
    window.copyHex = function (hexCode) {
        if (navigator.clipboard && navigator.clipboard.writeText) {
            navigator.clipboard.writeText(hexCode).then(() => {
                showToast(`Kode warna ${hexCode} berhasil disalin!`);
                playSound(650, 0.1);
            }).catch(() => {
                showToast(`Warna: ${hexCode}`);
            });
        }
        else {
            showToast(`Warna: ${hexCode}`);
        }
    };
    /* =========================================================
       FUNGSI LOMPAT KE SLIDE DARI BAGIAN WEBSITE (GLOBAL)
       ========================================================= */
    window.jumpToSlide = function (slideIndex) {
        startPresentation(slideIndex);
        showToast(`Membuka Slide ${slideIndex + 1}`);
    };
    /* =========================================================
       FUNGSI BERALIH TAMPILAN GRAFIK BMC (GLOBAL)
       ========================================================= */
    window.switchBmcView = function (btn, viewName) {
        if (!btn)
            return;
        const container = btn.closest(".presentation-slide") || btn.closest(".section-pad") || btn.closest(".container") || document;
        // Update status tombol tab di dalam kontainer terkait
        const tabBtns = container.querySelectorAll(".bmc-tab-btn");
        tabBtns.forEach(b => {
            if (b.getAttribute("data-view") === viewName || b === btn) {
                b.classList.add("active");
            }
            else {
                b.classList.remove("active");
            }
        });
        // Update panel aktif di dalam kontainer terkait
        const panels = container.querySelectorAll(".bmc-view-panel");
        panels.forEach(p => {
            if (p.getAttribute("data-view") === viewName) {
                p.classList.add("active");
            }
            else {
                p.classList.remove("active");
            }
        });
        playSound(580, 0.08);
        // Auto-scale check jika di dalam mode slide presentasi
        if (typeof adjustSlideScale === "function") {
            setTimeout(adjustSlideScale, 30);
        }
    };
    /* =========================================================
       FUNGSI BERALIH TAMPILAN ANALISIS SWOT (GLOBAL)
       ========================================================= */
    window.switchSwotView = function (btn, viewName) {
        if (!btn)
            return;
        const container = btn.closest(".presentation-slide") || btn.closest(".section-pad") || btn.closest(".container") || document;
        const tabBtns = container.querySelectorAll(".swot-tab-btn");
        tabBtns.forEach(b => {
            if (b.getAttribute("data-view") === viewName || b === btn) {
                b.classList.add("active");
            }
            else {
                b.classList.remove("active");
            }
        });
        const panels = container.querySelectorAll(".swot-view-panel");
        panels.forEach(p => {
            if (p.getAttribute("data-view") === viewName) {
                p.classList.add("active");
            }
            else {
                p.classList.remove("active");
            }
        });
        playSound(580, 0.08);
        if (typeof adjustSlideScale === "function") {
            setTimeout(adjustSlideScale, 30);
        }
    };
    /* =========================================================
       FUNGSI BERALIH TAMPILAN LEAN CANVAS (GLOBAL)
       ========================================================= */
    window.switchLeanCanvasView = function (btn, viewName) {
        if (!btn)
            return;
        const container = btn.closest(".presentation-slide") || btn.closest(".section-pad") || btn.closest(".container") || document;
        const tabBtns = container.querySelectorAll(".lean-tab-btn");
        tabBtns.forEach(b => {
            if (b.getAttribute("data-view") === viewName || b === btn) {
                b.classList.add("active");
            }
            else {
                b.classList.remove("active");
            }
        });
        const panels = container.querySelectorAll(".lean-view-panel");
        panels.forEach(p => {
            if (p.getAttribute("data-view") === viewName) {
                p.classList.add("active");
            }
            else {
                p.classList.remove("active");
            }
        });
        playSound(580, 0.08);
        if (typeof adjustSlideScale === "function") {
            setTimeout(adjustSlideScale, 30);
        }
    };
    /* =========================================================
       FUNGSI BERALIH TAMPILAN PELUANG PASAR (GLOBAL)
       ========================================================= */
    window.switchMarketView = function (btn, viewName) {
        if (!btn)
            return;
        const container = btn.closest(".presentation-slide") || btn.closest(".section-pad") || btn.closest(".container") || document;
        // Update status tombol tab di dalam kontainer terkait
        const tabBtns = container.querySelectorAll(".market-tab-btn");
        tabBtns.forEach(b => {
            if (b.getAttribute("data-view") === viewName || b === btn) {
                b.classList.add("active");
            }
            else {
                b.classList.remove("active");
            }
        });
        // Update panel aktif di dalam kontainer terkait
        const panels = container.querySelectorAll(".market-view-panel");
        panels.forEach(p => {
            if (p.getAttribute("data-view") === viewName) {
                p.classList.add("active");
            }
            else {
                p.classList.remove("active");
            }
        });
        playSound(580, 0.08);
        if (typeof adjustSlideScale === "function") {
            setTimeout(adjustSlideScale, 30);
        }
    };
    /* =========================================================
       FUNGSI SIMULATOR SKENARIO BOTTOM-UP PELUANG PASAR (GLOBAL)
       ========================================================= */
    const MARKET_SCENARIOS = {
        conservative: {
            title: "Skenario Konservatif (Awal 2026 - Validasi MVP)",
            desc: "Fokus penetrasi aman di 5 kota kampus seni & desain utama (Jakarta, Bandung, Yogyakarta, Surabaya, Malang).",
            badge: "🛡️ TARGET AMAN AWAL",
            badgeColor: "#F59E0B",
            badgeBg: "rgba(245, 158, 11, 0.12)",
            badgeBorder: "rgba(245, 158, 11, 0.4)",
            creators: "1.200",
            noteCreators: "Kreator mahasiswa & pemula perintis",
            avgTx: "8 Karya",
            noteAvgTx: "Rata-rata Rp 20.000 / transaksi",
            buyers: "350 Bisnis",
            noteBuyers: "UMKM kuliner & agensi kecil",
            proSub: "150 Member",
            noteProSub: "@Rp 49.000/bln = Rp 88 Juta ARR",
            gmv: "Rp 3,2 Miliar",
            netRev: "Rp 580 Juta",
            bepStatus: "Menutup 80% Biaya Operasional Awal",
            feasibility: "Tingkat Ketercapaian: 95% (Sangat Realistis & Aman)"
        },
        moderate: {
            title: "Skenario Moderat (Target Utama Pitch Deck 2026–2027)",
            desc: "Target terukur berbasis unit economics transparan, sinkron dengan estimasi BEP di Slide 16.",
            badge: "🎯 TARGET UTAMA PITCH DECK",
            badgeColor: "#06B6D4",
            badgeBg: "rgba(6, 182, 212, 0.12)",
            badgeBorder: "rgba(6, 182, 212, 0.4)",
            creators: "3.500",
            noteCreators: "Komunitas DKV, Canva & 3D lokal",
            avgTx: "15 Karya",
            noteAvgTx: "Rata-rata Rp 25.000 / karya terjual",
            buyers: "850 Bisnis",
            noteBuyers: "Belanja paket template rutin",
            proSub: "450 Member",
            noteProSub: "@Rp 49.000/bln = Rp 264 Juta ARR",
            gmv: "Rp 14,2 Miliar",
            netRev: "Rp 2,4 Miliar",
            bepStatus: "100% BEP (Balik Modal Operasional Mandiri)",
            feasibility: "Tingkat Ketercapaian: 85% (Kredibel & Terukur)"
        },
        aggressive: {
            title: "Skenario Skala Agresif (2028+ - Skala Nasional)",
            desc: "Pertumbuhan ekosistem skala penuh di seluruh Indonesia dan ekspansi awal aset regional ASEAN.",
            badge: "🚀 EKSPANSI & SKALA NASIONAL",
            badgeColor: "#10B981",
            badgeBg: "rgba(16, 185, 129, 0.12)",
            badgeBorder: "rgba(16, 185, 129, 0.4)",
            creators: "8.500",
            noteCreators: "Jaringan talenta digital nasional",
            avgTx: "28 Karya",
            noteAvgTx: "Rata-rata Rp 30.000 / transaksi",
            buyers: "2.200 Bisnis",
            noteBuyers: "Brand korporat & studio periklanan",
            proSub: "1.200 Member",
            noteProSub: "@Rp 49.000/bln = Rp 705 Juta ARR",
            gmv: "Rp 38,5 Miliar",
            netRev: "Rp 6,8 Miliar",
            bepStatus: "Profit Bersih 28% – 35% Mandiri",
            feasibility: "Tingkat Ketercapaian: 70% (Proyeksi Pertumbuhan)"
        }
    };
    window.applyMarketScenario = function (btn, scenarioKey) {
        if (!btn)
            return;
        const data = MARKET_SCENARIOS[scenarioKey];
        if (!data)
            return;
        const container = btn.closest(".presentation-slide") || btn.closest(".section-pad") || btn.closest(".container") || document;
        // Update active class pada tombol skenario di dalam container terkait
        const scenarioBtns = container.querySelectorAll(".market-scenario-btn");
        scenarioBtns.forEach(b => {
            b.classList.toggle("active", b === btn || b.getAttribute("data-scenario") === scenarioKey);
        });
        // Elemen yang diperbarui
        const elTitle = container.querySelector(".bottomup-scenario-title");
        const elDesc = container.querySelector(".bottomup-scenario-desc");
        const elBadge = container.querySelector(".scenario-status-badge");
        const elCreators = container.querySelector(".val-creators");
        const elNoteCreators = container.querySelector(".note-creators");
        const elAvgTx = container.querySelector(".val-avgtx");
        const elNoteAvgTx = container.querySelector(".note-avgtx");
        const elBuyers = container.querySelector(".val-buyers");
        const elNoteBuyers = container.querySelector(".note-buyers");
        const elProSub = container.querySelector(".val-prosub");
        const elNoteProSub = container.querySelector(".note-prosub");
        const elGmv = container.querySelector(".val-gmv");
        const elNetRev = container.querySelector(".val-netrev");
        const elBepStatus = container.querySelector(".val-bepstatus");
        const elFeasibility = container.querySelector(".val-feasibility");
        if (elTitle)
            elTitle.textContent = data.title;
        if (elDesc)
            elDesc.textContent = data.desc;
        if (elBadge) {
            elBadge.textContent = data.badge;
            elBadge.style.color = data.badgeColor;
            elBadge.style.background = data.badgeBg;
            elBadge.style.borderColor = data.badgeBorder;
        }
        if (elCreators)
            elCreators.textContent = data.creators;
        if (elNoteCreators)
            elNoteCreators.textContent = data.noteCreators;
        if (elAvgTx)
            elAvgTx.textContent = data.avgTx;
        if (elNoteAvgTx)
            elNoteAvgTx.textContent = data.noteAvgTx;
        if (elBuyers)
            elBuyers.textContent = data.buyers;
        if (elNoteBuyers)
            elNoteBuyers.textContent = data.noteBuyers;
        if (elProSub)
            elProSub.textContent = data.proSub;
        if (elNoteProSub)
            elNoteProSub.textContent = data.noteProSub;
        if (elGmv)
            elGmv.textContent = data.gmv;
        if (elNetRev)
            elNetRev.textContent = data.netRev;
        if (elBepStatus)
            elBepStatus.textContent = data.bepStatus;
        if (elFeasibility)
            elFeasibility.textContent = data.feasibility;
        playSound(640, 0.08);
        if (typeof adjustSlideScale === "function") {
            setTimeout(adjustSlideScale, 30);
        }
    };
    /* =========================================================
       FUNGSI FILTER FOLDER KELOMPOK MODUL & SIMULATOR PAKET (GLOBAL)
       ========================================================= */
    window.filterModuleGroup = function (btn, groupName) {
        if (!btn)
            return;
        const container = btn.closest(".module-folder-hub") || btn.closest(".bmc-view-panel") || document;
        const chips = container.querySelectorAll(".module-group-chip");
        chips.forEach(c => c.classList.toggle("active", c === btn));
        const cards = container.querySelectorAll(".module-item-card");
        cards.forEach(card => {
            const cardGroup = card.getAttribute("data-group");
            if (groupName === "all" || cardGroup === groupName || (groupName === "package" && cardGroup === "package")) {
                card.style.display = "flex";
                card.style.animation = "bmcFadeIn 0.25s ease";
            }
            else {
                card.style.display = "none";
            }
        });
        playSound(520, 0.06);
        if (typeof adjustSlideScale === "function") {
            setTimeout(adjustSlideScale, 30);
        }
    };
    window.calculateCustomPackagePrice = function (scopeElement) {
        const scope = scopeElement ? (scopeElement.closest(".package-simulator-panel") || scopeElement.closest(".module-folder-hub")) : document;
        if (!scope)
            return;
        const baseSelect = scope.querySelector(".package-base-select");
        let basePrice = 249000;
        let baseName = "Bundle Studio Pro";
        if (baseSelect && baseSelect.selectedIndex >= 0) {
            basePrice = parseInt(baseSelect.value, 10) || 0;
            const selectedOpt = baseSelect.options[baseSelect.selectedIndex];
            baseName = selectedOpt.getAttribute("data-name") || selectedOpt.textContent || "Paket Modul";
        }
        let totalAddons = 0;
        const selectedAddons = [];
        const checkboxes = scope.querySelectorAll(".package-addon-check:checked, .addon-checkbox:checked");
        checkboxes.forEach(cb => {
            const price = parseInt(cb.value || cb.getAttribute("data-price") || "0", 10);
            const name = cb.getAttribute("data-name") || "Adds-on Ekstra";
            totalAddons += price;
            selectedAddons.push({ name, price });
        });
        const totalPrice = basePrice + totalAddons;
        const formattedPrice = "Rp " + totalPrice.toLocaleString("id-ID");
        const displayEls = scope.querySelectorAll(".total-package-price, .package-total-price-val");
        displayEls.forEach(el => {
            el.textContent = formattedPrice;
        });
        const nameEl = scope.querySelector(".selected-package-name");
        if (nameEl) {
            nameEl.textContent = baseName;
        }
        const addonsListEl = scope.querySelector(".selected-addons-list");
        if (addonsListEl) {
            if (selectedAddons.length === 0) {
                addonsListEl.innerHTML = '<li class="addon-empty">Belum ada adds-on dipilih</li>';
            }
            else {
                addonsListEl.innerHTML = selectedAddons.map(a => `<li><span>✓ ${a.name}</span> <strong style="color: #6ee7b7;">+Rp ${a.price.toLocaleString("id-ID")}</strong></li>`).join("");
            }
        }
        playSound(640, 0.05);
    };
    /* =========================================================
       FUNGSI HIGHLIGHT FITUR CHAT KEUNGGULAN (GLOBAL)
       ========================================================= */
    window.highlightChatFeature = function (btn, featureKey) {
        if (!btn)
            return;
        const container = btn.closest(".chat-window-frame") || document;
        const items = container.querySelectorAll(".chat-feature-item");
        items.forEach(item => {
            const isMatch = item.getAttribute("data-feature") === featureKey;
            item.classList.toggle("highlighted", isMatch);
            if (isMatch) {
                item.scrollIntoView({ behavior: "smooth", block: "nearest" });
            }
        });
        playSound(660, 0.08);
    };
    /* =========================================================
       TITIK NAVIGASI SLIDE
       ========================================================= */
    function buildSlideDots() {
        if (!slideDotsContainer)
            return;
        slideDotsContainer.innerHTML = "";
        presentationSlides.forEach((slide, idx) => {
            const dot = document.createElement("div");
            dot.className = "ppt-dot" + (idx === currentSlide ? " active" : "");
            dot.title = `Slide ${idx + 1}: ${slide.dataset.title || ""}`;
            dot.addEventListener("click", () => {
                goToSlide(idx);
            });
            slideDotsContainer.appendChild(dot);
        });
    }
    /* =========================================================
       MEMBUAT KARTU KISI IKHTISAR (OVERVIEW GRID)
       ========================================================= */
    function buildOverviewGrid() {
        if (!gridCardsContainer)
            return;
        gridCardsContainer.innerHTML = "";
        presentationSlides.forEach((slide, idx) => {
            const card = document.createElement("div");
            card.className = "grid-card" + (idx === currentSlide ? " current" : "");
            card.innerHTML = `
                <div class="grid-card-num">SLIDE ${String(idx + 1).padStart(2, "0")}</div>
                <div class="grid-card-title">${slide.dataset.title || `Slide ${idx + 1}`}</div>
            `;
            card.addEventListener("click", () => {
                closeOverviewGrid();
                goToSlide(idx);
            });
            gridCardsContainer.appendChild(card);
        });
    }
    /* =========================================================
       DYNAMIC SLIDE AUTO-FIT / HEIGHT GUARD (ANTI-OFFSIDE ENGINE)
       ========================================================= */
    function adjustSlideScale() {
        if (!presentation || !presentation.classList.contains("active"))
            return;
        // Pada layar HP / mobile kecil (<= 768px), izinkan scroll vertikal natural daripada pengecilan mikro
        if (window.innerWidth <= 768) {
            presentationSlides.forEach(slide => {
                const inner = slide.querySelector(".slide-inner");
                if (inner)
                    inner.style.transform = "";
            });
            return;
        }
        const vw = window.innerWidth;
        const vh = window.innerHeight;
        const activeSlide = presentationSlides[currentSlide];
        if (!activeSlide)
            return;
        const inner = activeSlide.querySelector(".slide-inner");
        if (!inner)
            return;
        // Reset transform awal untuk mengukur dimensi alami konten
        inner.style.transform = "";
        const contentHeight = inner.scrollHeight;
        const contentWidth = inner.scrollWidth;
        const availableHeight = vh - 130; // topbar (56px) + bottombar (58px) + buffer aman (16px)
        const availableWidth = vw - 64; // batas aman padding horizontal
        let scale = 1;
        if (contentHeight > availableHeight && availableHeight > 220) {
            scale = Math.min(scale, availableHeight / contentHeight);
        }
        if (contentWidth > availableWidth && availableWidth > 320) {
            scale = Math.min(scale, availableWidth / contentWidth);
        }
        if (scale < 0.99) {
            scale = Math.min(1, Math.max(0.68, scale));
            inner.style.transform = `scale(${scale})`;
            inner.style.transformOrigin = "center center";
        }
    }
    /* =========================================================
       NAVIGASI SLIDE UTAMA
       ========================================================= */
    function goToSlide(number, direction = "next") {
        if (number < 0) {
            number = totalSlides - 1;
        }
        else if (number >= totalSlides) {
            number = 0;
        }
        const prevIndex = currentSlide;
        currentSlide = number;
        presentationSlides.forEach((slide, idx) => {
            slide.classList.remove("active", "slide-exit-left", "slide-exit-right");
            if (idx === prevIndex && prevIndex !== currentSlide) {
                if (direction === "next") {
                    slide.classList.add("slide-exit-left");
                }
                else {
                    slide.classList.add("slide-exit-right");
                }
            }
            if (idx === currentSlide) {
                slide.classList.add("active");
            }
        });
        // Auto-pause video jika berpindah dari slide video
        if (deckMainVideo && !deckMainVideo.paused) {
            deckMainVideo.pause();
            if (videoPosterOverlay)
                videoPosterOverlay.classList.remove("playing");
            updateVideoPlayState(false);
        }
        // Auto-fit scale check
        setTimeout(adjustSlideScale, 20);
        // Perbarui Penghitung Slide
        if (currentSlideNum) {
            currentSlideNum.textContent = String(currentSlide + 1).padStart(2, "0");
        }
        if (totalSlideNum) {
            totalSlideNum.textContent = String(totalSlides).padStart(2, "0");
        }
        // Perbarui Indikator Judul Slide
        const activeSlide = presentationSlides[currentSlide];
        if (currentSlideTitle && activeSlide) {
            currentSlideTitle.textContent = activeSlide.dataset.title || `Slide ${currentSlide + 1}`;
        }
        // Perbarui Garis Kemajuan Slide
        if (slideProgressBar) {
            const pct = ((currentSlide + 1) / totalSlides) * 100;
            slideProgressBar.style.width = pct + "%";
        }
        // Perbarui Titik Indikator
        if (slideDotsContainer) {
            const dots = slideDotsContainer.querySelectorAll(".ppt-dot");
            dots.forEach((dot, idx) => {
                dot.classList.toggle("active", idx === currentSlide);
            });
        }
        // Perbarui Highlight Kartu Kisi
        if (gridCardsContainer) {
            const cards = gridCardsContainer.querySelectorAll(".grid-card");
            cards.forEach((card, idx) => {
                card.classList.toggle("current", idx === currentSlide);
            });
        }
        // Mainkan Suara Transisi
        playSound(480 + (currentSlide * 15), 0.07);
        // Perbarui Hash URL tanpa scrolling melompat
        if (window.history && window.history.replaceState) {
            window.history.replaceState(null, null, `#slide-${currentSlide + 1}`);
        }
        // Siarkan status ke Remote HP / Tablet
        if (typeof broadcastPresenterState === "function") {
            broadcastPresenterState();
        }
    }
    window.goToSlide = goToSlide;
    /* =========================================================
       MEMULAI & MENUTUP PRESENTASI
       ========================================================= */
    function startPresentation(slideIndex = 0) {
        initAudio();
        presentation.classList.add("active");
        document.body.classList.add("presentation-open");
        goToSlide(slideIndex);
        setTimeout(adjustSlideScale, 60);
    }
    function stopPresentation() {
        presentation.classList.remove("active");
        document.body.classList.remove("presentation-open");
        stopAutoplay();
        disableLaser();
        disableSpotlight();
        disableDrawingMode();
        disableLoupe();
        dismissCurtain();
        closeOverviewGrid();
        closeHelp();
        if (document.fullscreenElement && document.exitFullscreen) {
            document.exitFullscreen().catch(() => { });
        }
        showToast("Kembali ke Tampilan Website");
    }
    /* =========================================================
       LAYAR PENUH (FULLSCREEN DENGAN VENDOR FALLBACK)
       ========================================================= */
    function toggleFullscreen() {
        const doc = document;
        const docEl = document.documentElement;
        const fsElement = doc.fullscreenElement || doc.webkitFullscreenElement || doc.mozFullScreenElement || doc.msFullscreenElement;
        if (!fsElement) {
            const requestFs = docEl.requestFullscreen || docEl.webkitRequestFullscreen || docEl.mozRequestFullScreen || docEl.msRequestFullscreen;
            if (requestFs) {
                try {
                    const p = requestFs.call(docEl);
                    if (p && typeof p.then === "function") {
                        p.then(() => {
                            if (fsIcon)
                                fsIcon.textContent = "⛶";
                            showToast("Layar Penuh Aktif (Esc)");
                        }).catch(() => {
                            showToast("Layar penuh tidak diizinkan oleh peramban");
                        });
                    }
                    else {
                        if (fsIcon)
                            fsIcon.textContent = "⛶";
                        showToast("Layar Penuh Aktif (Esc)");
                    }
                }
                catch (e) {
                    showToast("Layar penuh tidak didukung di peramban ini");
                }
            }
            else {
                showToast("Layar penuh tidak didukung di peramban ini");
            }
        }
        else {
            const exitFs = doc.exitFullscreen || doc.webkitExitFullscreen || doc.mozCancelFullScreen || doc.msExitFullscreen;
            if (exitFs) {
                try {
                    const p = exitFs.call(doc);
                    if (p && typeof p.then === "function") {
                        p.then(() => {
                            if (fsIcon)
                                fsIcon.textContent = "⛶";
                            showToast("Keluar dari Layar Penuh");
                        });
                    }
                    else {
                        if (fsIcon)
                            fsIcon.textContent = "⛶";
                        showToast("Keluar dari Layar Penuh");
                    }
                }
                catch (e) { }
            }
        }
    }
    /* =========================================================
       PRESENTER LAPTOP FX SUITE (DESKTOP / LAPTOP ONLY)
       ========================================================= */
    // 1. POINTER LASER VIRTUAL (L)
    function enableLaser() {
        isLaserActive = true;
        document.body.classList.add("laser-active");
        if (toggleLaserBtn)
            toggleLaserBtn.classList.add("active-tool");
        const fxBtn = document.getElementById("fxBtnLaser");
        if (fxBtn)
            fxBtn.classList.add("active");
        showToast("Pointer Laser: AKTIF (L)");
        playSound(850, 0.06);
    }
    function disableLaser() {
        isLaserActive = false;
        document.body.classList.remove("laser-active");
        if (toggleLaserBtn)
            toggleLaserBtn.classList.remove("active-tool");
        const fxBtn = document.getElementById("fxBtnLaser");
        if (fxBtn)
            fxBtn.classList.remove("active");
    }
    function toggleLaser() {
        if (isLaserActive) {
            disableLaser();
            showToast("Pointer Laser: NONAKTIF");
        }
        else {
            enableLaser();
        }
        broadcastPresenterState();
    }
    // 2. SPOTLIGHT FOKUS SINEMATIK (S)
    function enableSpotlight() {
        isSpotlightActive = true;
        document.body.classList.add("spotlight-active");
        if (toggleSpotlightBtn)
            toggleSpotlightBtn.classList.add("active-tool");
        const fxBtn = document.getElementById("fxBtnSpotlight");
        if (fxBtn)
            fxBtn.classList.add("active");
        showToast("Spotlight Fokus: AKTIF (S) • Sorot materi panggung");
        playSound(520, 0.08);
    }
    function disableSpotlight() {
        isSpotlightActive = false;
        document.body.classList.remove("spotlight-active");
        if (toggleSpotlightBtn)
            toggleSpotlightBtn.classList.remove("active-tool");
        const fxBtn = document.getElementById("fxBtnSpotlight");
        if (fxBtn)
            fxBtn.classList.remove("active");
    }
    function toggleSpotlight() {
        if (isSpotlightActive) {
            disableSpotlight();
            showToast("Spotlight Fokus: NONAKTIF");
        }
        else {
            enableSpotlight();
        }
        broadcastPresenterState();
    }
    // 3. PENA GAMBAR & HIGHLIGHT LAYAR (D & C)
    function initDrawCanvas() {
        if (!presenterDrawCanvas)
            return;
        presenterDrawCanvas.width = window.innerWidth;
        presenterDrawCanvas.height = window.innerHeight;
    }
    window.addEventListener("resize", initDrawCanvas);
    initDrawCanvas();
    function enableDrawingMode() {
        isDrawingMode = true;
        document.body.classList.add("drawing-active");
        if (toggleDrawBtn)
            toggleDrawBtn.classList.add("active-tool");
        const fxBtn = document.getElementById("fxBtnDraw");
        if (fxBtn)
            fxBtn.classList.add("active");
        if (fxPenPalette)
            fxPenPalette.style.display = "inline-flex";
        showToast("Pena Layar: AKTIF (P) • Coret & lingkari data penting");
        playSound(820, 0.08);
    }
    function disableDrawingMode() {
        isDrawingMode = false;
        document.body.classList.remove("drawing-active");
        if (toggleDrawBtn)
            toggleDrawBtn.classList.remove("active-tool");
        const fxBtn = document.getElementById("fxBtnDraw");
        if (fxBtn)
            fxBtn.classList.remove("active");
        if (fxPenPalette)
            fxPenPalette.style.display = "none";
    }
    function toggleDrawingMode() {
        if (isDrawingMode) {
            disableDrawingMode();
            showToast("Pena Layar: NONAKTIF");
        }
        else {
            enableDrawingMode();
        }
        broadcastPresenterState();
    }
    function clearDrawings() {
        if (!presenterDrawCanvas || !drawCtx)
            return;
        drawCtx.clearRect(0, 0, presenterDrawCanvas.width, presenterDrawCanvas.height);
        showToast("Coretan Layar Dibersihkan (C)");
        playSound(340, 0.1);
    }
    if (presenterDrawCanvas) {
        let lastDrawX = 0, lastDrawY = 0;
        presenterDrawCanvas.addEventListener("mousedown", (e) => {
            if (!isDrawingMode || !drawCtx)
                return;
            isDrawing = true;
            lastDrawX = e.clientX;
            lastDrawY = e.clientY;
            drawCtx.beginPath();
            drawCtx.arc(lastDrawX, lastDrawY, 2.5, 0, Math.PI * 2);
            drawCtx.fillStyle = currentPenColor;
            drawCtx.fill();
        });
        window.addEventListener("mousemove", (e) => {
            if (!isDrawing || !isDrawingMode || !drawCtx)
                return;
            drawCtx.beginPath();
            drawCtx.moveTo(lastDrawX, lastDrawY);
            drawCtx.lineTo(e.clientX, e.clientY);
            drawCtx.strokeStyle = currentPenColor;
            drawCtx.shadowColor = currentPenColor;
            drawCtx.shadowBlur = 12;
            drawCtx.lineWidth = 4;
            drawCtx.lineCap = "round";
            drawCtx.lineJoin = "round";
            drawCtx.stroke();
            lastDrawX = e.clientX;
            lastDrawY = e.clientY;
        });
        window.addEventListener("mouseup", () => {
            isDrawing = false;
        });
    }
    // Color Palette Selection
    if (fxPenPalette) {
        const dots = fxPenPalette.querySelectorAll(".fx-color-dot");
        dots.forEach(dot => {
            dot.addEventListener("click", () => {
                dots.forEach(d => d.classList.remove("active"));
                dot.classList.add("active");
                currentPenColor = dot.getAttribute("data-color") || "#22D3EE";
                playSound(900, 0.05);
            });
        });
    }
    // 4. KACA PEMBESAR ZOOM LOUPE (Z)
    function enableLoupe() {
        isLoupeActive = true;
        document.body.classList.add("loupe-active");
        const fxBtn = document.getElementById("fxBtnLoupe");
        if (fxBtn)
            fxBtn.classList.add("active");
        showToast("Kaca Pembesar Zoom: AKTIF (Z) • Perbesar diagram panggung");
        playSound(700, 0.08);
    }
    function disableLoupe() {
        isLoupeActive = false;
        document.body.classList.remove("loupe-active");
        const fxBtn = document.getElementById("fxBtnLoupe");
        if (fxBtn)
            fxBtn.classList.remove("active");
    }
    function toggleLoupe() {
        if (isLoupeActive) {
            disableLoupe();
            showToast("Kaca Pembesar: NONAKTIF");
        }
        else {
            enableLoupe();
        }
        broadcastPresenterState();
    }
    // 5. SELEBRASI PARTIKEL HYPE CANNON (H)
    let confettiParticles = [];
    let isConfettiRunning = false;
    function triggerHypeConfetti() {
        if (!presenterConfettiCanvas || !confettiCtx)
            return;
        presenterConfettiCanvas.width = window.innerWidth;
        presenterConfettiCanvas.height = window.innerHeight;
        const colors = ["#8B5CF6", "#38BDF8", "#F472B6", "#FBBF24", "#10B981", "#E0E7FF"];
        confettiParticles = [];
        // Spawn 130 celebratory particles from two burst origins
        for (let i = 0; i < 130; i++) {
            const side = i % 2 === 0 ? 0.25 : 0.75;
            confettiParticles.push({
                x: window.innerWidth * (side + (Math.random() - 0.5) * 0.15),
                y: window.innerHeight * 0.85,
                vx: (Math.random() - 0.5) * 20 + (side === 0.25 ? 5 : -5),
                vy: -(Math.random() * 20 + 10),
                size: Math.random() * 9 + 5,
                color: colors[Math.floor(Math.random() * colors.length)],
                rotation: Math.random() * 360,
                vRot: (Math.random() - 0.5) * 14,
                opacity: 1
            });
        }
        if (!isConfettiRunning) {
            isConfettiRunning = true;
            animateConfetti();
        }
        // Celebratory audio chime
        playSound(523, 0.1);
        setTimeout(() => playSound(659, 0.1), 75);
        setTimeout(() => playSound(784, 0.12), 150);
        setTimeout(() => playSound(1046, 0.25), 230);
        showToast("🎉 HYPE SELEBRASI! Momen Spektakuler ZANTOVA (H)");
    }
    function animateConfetti() {
        if (!confettiCtx || !presenterConfettiCanvas)
            return;
        confettiCtx.clearRect(0, 0, presenterConfettiCanvas.width, presenterConfettiCanvas.height);
        let activeCount = 0;
        confettiParticles.forEach(p => {
            p.x += p.vx;
            p.y += p.vy;
            p.vy += 0.42; // gravity
            p.vx *= 0.985;
            p.rotation += p.vRot;
            p.opacity -= 0.007;
            if (p.opacity > 0 && p.y < presenterConfettiCanvas.height + 25) {
                activeCount++;
                confettiCtx.save();
                confettiCtx.translate(p.x, p.y);
                confettiCtx.rotate((p.rotation * Math.PI) / 180);
                confettiCtx.globalAlpha = Math.max(0, p.opacity);
                confettiCtx.fillStyle = p.color;
                confettiCtx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size * 0.65);
                confettiCtx.restore();
            }
        });
        if (activeCount > 0) {
            requestAnimationFrame(animateConfetti);
        }
        else {
            isConfettiRunning = false;
            confettiCtx.clearRect(0, 0, presenterConfettiCanvas.width, presenterConfettiCanvas.height);
        }
    }
    // 6. BLACKOUT & WHITEOUT CURTAIN (B & W)
    function toggleBlackout() {
        if (!presenterScreenCurtain)
            return;
        isCurtainWhiteout = false;
        isCurtainBlackout = !isCurtainBlackout;
        presenterScreenCurtain.classList.remove("curtain-whiteout");
        presenterScreenCurtain.classList.toggle("curtain-blackout", isCurtainBlackout);
        presenterScreenCurtain.classList.toggle("active", isCurtainBlackout);
        if (toggleBlackoutBtn)
            toggleBlackoutBtn.classList.toggle("active-tool", isCurtainBlackout);
        const fxBtn = document.getElementById("fxBtnBlackout");
        if (fxBtn)
            fxBtn.classList.toggle("active", isCurtainBlackout);
        showToast(isCurtainBlackout ? "Blackout: Fokus ke Pembicara (B)" : "Layar Normal");
        playSound(isCurtainBlackout ? 220 : 440, 0.1);
        broadcastPresenterState();
    }
    function toggleWhiteout() {
        if (!presenterScreenCurtain)
            return;
        isCurtainBlackout = false;
        isCurtainWhiteout = !isCurtainWhiteout;
        presenterScreenCurtain.classList.remove("curtain-blackout");
        presenterScreenCurtain.classList.toggle("curtain-whiteout", isCurtainWhiteout);
        presenterScreenCurtain.classList.toggle("active", isCurtainWhiteout);
        showToast(isCurtainWhiteout ? "Whiteout Layar (W)" : "Layar Normal");
        playSound(isCurtainWhiteout ? 620 : 440, 0.1);
        broadcastPresenterState();
    }
    function dismissCurtain() {
        if (isCurtainBlackout || isCurtainWhiteout) {
            isCurtainBlackout = false;
            isCurtainWhiteout = false;
            if (presenterScreenCurtain) {
                presenterScreenCurtain.classList.remove("curtain-blackout", "curtain-whiteout", "active");
            }
            if (toggleBlackoutBtn)
                toggleBlackoutBtn.classList.remove("active-tool");
            const fxBtn = document.getElementById("fxBtnBlackout");
            if (fxBtn)
                fxBtn.classList.remove("active");
            showToast("Layar Normal Dilanjutkan");
            playSound(440, 0.08);
            broadcastPresenterState();
        }
    }
    if (presenterScreenCurtain) {
        presenterScreenCurtain.addEventListener("click", dismissCurtain);
    }
    // 7. GAYA TRANSISI 3D SLIDE (T)
    function cycleSlideTransition() {
        if (!presentation)
            return;
        TRANSITION_STYLES.forEach(cls => presentation.classList.remove(cls));
        currentTransitionIndex = (currentTransitionIndex + 1) % TRANSITION_STYLES.length;
        const newStyle = TRANSITION_STYLES[currentTransitionIndex];
        const newLabel = TRANSITION_LABELS[currentTransitionIndex];
        presentation.classList.add(newStyle);
        const lbl = document.getElementById("fxTransitionLabel");
        if (lbl)
            lbl.textContent = "Transisi: " + newLabel;
        showToast("Gaya Transisi 3D: " + newLabel + " (T)");
        playSound(680, 0.08);
        broadcastPresenterState();
    }
    // 8. TIMER / STOPWATCH PRESENTASI PADA FX DOCK
    function updateTimerDisplay() {
        const digitsEl = document.getElementById("fxTimerDigits");
        if (!digitsEl)
            return;
        const mins = String(Math.floor(fxTimerSeconds / 60)).padStart(2, "0");
        const secs = String(fxTimerSeconds % 60).padStart(2, "0");
        digitsEl.textContent = `${mins}:${secs}`;
    }
    function toggleFxTimer() {
        isTimerRunning = !isTimerRunning;
        if (isTimerRunning) {
            if (!fxTimerInterval) {
                fxTimerInterval = setInterval(() => {
                    fxTimerSeconds++;
                    updateTimerDisplay();
                }, 1000);
            }
            showToast("Timer Bicara: Berjalan");
            playSound(750, 0.06);
        }
        else {
            if (fxTimerInterval) {
                clearInterval(fxTimerInterval);
                fxTimerInterval = null;
            }
            showToast("Timer Bicara: Dijeda");
            playSound(400, 0.06);
        }
        broadcastPresenterState();
    }
    function resetFxTimer() {
        if (fxTimerInterval) {
            clearInterval(fxTimerInterval);
            fxTimerInterval = null;
        }
        isTimerRunning = false;
        fxTimerSeconds = 0;
        updateTimerDisplay();
        showToast("Timer Bicara: Direset (00:00)");
        playSound(320, 0.08);
        broadcastPresenterState();
    }
    const fxDockTimer = document.getElementById("fxDockTimer");
    if (fxDockTimer) {
        fxDockTimer.addEventListener("click", toggleFxTimer);
        fxDockTimer.addEventListener("dblclick", (e) => {
            e.stopPropagation();
            resetFxTimer();
        });
    }
    // 9. CLICK SHOCKWAVE RIPPLE (LAPTOP PRESENTASI)
    function createClickRipple(x, y) {
        if (!presenterClickRipples)
            return;
        const outer = document.createElement("div");
        outer.className = "click-ripple-wave outer";
        outer.style.left = x + "px";
        outer.style.top = y + "px";
        const inner = document.createElement("div");
        inner.className = "click-ripple-wave inner";
        inner.style.left = x + "px";
        inner.style.top = y + "px";
        presenterClickRipples.appendChild(outer);
        presenterClickRipples.appendChild(inner);
        setTimeout(() => {
            outer.remove();
            inner.remove();
        }, 580);
    }
    if (presentation) {
        presentation.addEventListener("click", (e) => {
            if (isDrawingMode || isCurtainBlackout || isCurtainWhiteout)
                return;
            // Ignore interactive controls
            if (e.target.closest("button, a, input, select, textarea, .ppt-dot, .grid-card, .module-group-chip, .package-addon-check, .fx-tool-btn, .fx-color-dot"))
                return;
            createClickRipple(e.clientX, e.clientY);
            playSound(980, 0.035);
        });
    }
    // 10. MOUSEMOVE GLOBAL UNTUK SEMUA EFEK LAPTOP
    document.addEventListener("mousemove", (e) => {
        // Laser
        if (isLaserActive && laserPointer) {
            laserPointer.style.left = e.clientX + "px";
            laserPointer.style.top = e.clientY + "px";
        }
        // Spotlight
        if (isSpotlightActive && presenterSpotlight) {
            presenterSpotlight.style.background = `radial-gradient(circle 170px at ${e.clientX}px ${e.clientY}px, rgba(0,0,0,0) 0%, rgba(3,5,15,0.88) 85%, rgba(2,3,10,0.95) 100%)`;
            if (spotlightFocusRing) {
                spotlightFocusRing.style.left = e.clientX + "px";
                spotlightFocusRing.style.top = e.clientY + "px";
            }
        }
        // Loupe
        if (isLoupeActive && presenterLoupe) {
            presenterLoupe.style.left = e.clientX + "px";
            presenterLoupe.style.top = e.clientY + "px";
        }
    });
    // Toggle Dock Minimize & Close Manual
    if (fxDockToggleBtn && presenterFxDock) {
        fxDockToggleBtn.addEventListener("click", () => {
            presenterFxDock.classList.toggle("dock-minimized");
            fxDockToggleBtn.textContent = presenterFxDock.classList.contains("dock-minimized") ? "+" : "−";
            playSound(600, 0.05);
        });
    }
    if (fxDockCloseBtn && presenterFxDock) {
        fxDockCloseBtn.addEventListener("click", (e) => {
            e.stopPropagation();
            hidePresenterFxDock({ fromRemote: false });
            playSound(440, 0.06);
        });
    }
    if (btnToggleFxDockFromModal) {
        btnToggleFxDockFromModal.addEventListener("click", (e) => {
            e.stopPropagation();
            togglePresenterFxDock();
            playSound(700, 0.05);
        });
    }
    // Binding Tombol FX Dock
    const fxBtnLaser = document.getElementById("fxBtnLaser");
    if (fxBtnLaser)
        fxBtnLaser.addEventListener("click", toggleLaser);
    const fxBtnSpotlight = document.getElementById("fxBtnSpotlight");
    if (fxBtnSpotlight)
        fxBtnSpotlight.addEventListener("click", toggleSpotlight);
    const fxBtnDraw = document.getElementById("fxBtnDraw");
    if (fxBtnDraw)
        fxBtnDraw.addEventListener("click", toggleDrawingMode);
    const fxBtnClearDraw = document.getElementById("fxBtnClearDraw");
    if (fxBtnClearDraw)
        fxBtnClearDraw.addEventListener("click", clearDrawings);
    const fxBtnLoupe = document.getElementById("fxBtnLoupe");
    if (fxBtnLoupe)
        fxBtnLoupe.addEventListener("click", toggleLoupe);
    const fxBtnHype = document.getElementById("fxBtnHype");
    if (fxBtnHype)
        fxBtnHype.addEventListener("click", triggerHypeConfetti);
    const fxBtnBlackout = document.getElementById("fxBtnBlackout");
    if (fxBtnBlackout)
        fxBtnBlackout.addEventListener("click", toggleBlackout);
    const fxBtnTransition = document.getElementById("fxBtnTransition");
    if (fxBtnTransition)
        fxBtnTransition.addEventListener("click", cycleSlideTransition);
    // Binding Tombol Topbar Baru
    if (toggleSpotlightBtn)
        toggleSpotlightBtn.addEventListener("click", toggleSpotlight);
    if (toggleDrawBtn)
        toggleDrawBtn.addEventListener("click", toggleDrawingMode);
    if (triggerHypeBtn)
        triggerHypeBtn.addEventListener("click", triggerHypeConfetti);
    if (toggleBlackoutBtn)
        toggleBlackoutBtn.addEventListener("click", toggleBlackout);
    /* =========================================================
       TELEMETRI & BROADCAST STATUS KE REMOTE HP / TABLET
       ========================================================= */
    function broadcastPresenterState() {
        try {
            const activeSlide = presentationSlides[currentSlide];
            const title = (activeSlide && activeSlide.dataset.title)
                ? activeSlide.dataset.title
                : (currentSlideTitle ? currentSlideTitle.textContent.trim() : `Slide ${currentSlide + 1}`);
            const transitionLabel = (TRANSITION_LABELS && TRANSITION_LABELS[currentTransitionIndex])
                ? TRANSITION_LABELS[currentTransitionIndex]
                : "Sinematik";
            const statePayload = {
                type: "PRESENTER_STATE_UPDATE",
                currentSlide: currentSlide,
                totalSlides: totalSlides,
                slideTitle: title,
                isLaser: !!isLaserActive,
                isSpotlight: !!isSpotlightActive,
                isDraw: !!isDrawingMode,
                isLoupe: !!isLoupeActive,
                isBlackout: !!isCurtainBlackout,
                transitionName: transitionLabel,
                timerSeconds: fxTimerSeconds,
                isTimerRunning: !!isTimerRunning,
                timestamp: Date.now()
            };
            if (window.ZantovaSync) {
                window.ZantovaSync.send(statePayload);
            }
            try {
                const bc = new BroadcastChannel("zantova_audience_cam");
                bc.postMessage(statePayload);
            }
            catch (e) { }
        }
        catch (err) {
            console.warn("[PresenterRemote] Broadcast error:", err);
        }
    }
    window.broadcastPresenterState = broadcastPresenterState;
    /* =========================================================
       KONTROL & AUTO-HIDE DOCK LAPTOP FX (SAAT REMOTE TERKONEKSI)
       ========================================================= */
    function hidePresenterFxDock(options = {}) {
        if (!presenterFxDock)
            return;
        const fromRemote = options.fromRemote || false;
        const silent = options.silent || false;
        presenterFxDock.classList.add("dock-hidden", "dock-remote-connected");
        setTimeout(() => {
            if (presenterFxDock.classList.contains("dock-hidden")) {
                presenterFxDock.style.display = "none";
            }
        }, 360);
        // Update indikator Remote di Topbar
        const topRemoteBtn = document.getElementById("btnOpenRemoteTop");
        if (topRemoteBtn) {
            topRemoteBtn.classList.add("remote-connected");
            const labelEl = topRemoteBtn.querySelector(".tool-label");
            if (labelEl) {
                labelEl.textContent = "Remote HP (Aktif)";
            }
        }
        if (!silent) {
            if (fromRemote) {
                showToast("📱 Remote HP Terhubung • Bilah Laptop FX disembunyikan agar layar proyektor bersih");
            }
            else {
                showToast("Bilah Laptop FX disembunyikan. Buka menu Remote di bilah atas untuk menampilkan kembali.");
            }
        }
    }
    function showPresenterFxDock() {
        if (!presenterFxDock)
            return;
        presenterFxDock.style.display = "flex";
        requestAnimationFrame(() => {
            presenterFxDock.classList.remove("dock-hidden", "dock-remote-connected");
        });
        showToast("⚡ Bilah Laptop FX ditampilkan kembali.");
    }
    function togglePresenterFxDock() {
        if (!presenterFxDock)
            return;
        if (presenterFxDock.classList.contains("dock-hidden") || presenterFxDock.style.display === "none") {
            showPresenterFxDock();
        }
        else {
            hidePresenterFxDock({ fromRemote: false });
        }
    }
    window.hidePresenterFxDock = hidePresenterFxDock;
    window.showPresenterFxDock = showPresenterFxDock;
    window.togglePresenterFxDock = togglePresenterFxDock;
    /* =========================================================
       PEMUTARAN OTOMATIS (AUTOPLAY)
       ========================================================= */
    function startAutoplay() {
        stopAutoplay();
        if (autoplayIcon)
            autoplayIcon.textContent = "⏸";
        if (toggleAutoplayBtn)
            toggleAutoplayBtn.classList.add("active-tool");
        showToast("Pemutaran Otomatis: 5 detik per slide (O)");
        autoplayInterval = setInterval(() => {
            goToSlide(currentSlide + 1, "next");
        }, 5000);
    }
    function stopAutoplay() {
        if (autoplayInterval) {
            clearInterval(autoplayInterval);
            autoplayInterval = null;
        }
        if (autoplayIcon)
            autoplayIcon.textContent = "⏵";
        if (toggleAutoplayBtn)
            toggleAutoplayBtn.classList.remove("active-tool");
    }
    function toggleAutoplay() {
        if (autoplayInterval) {
            stopAutoplay();
            showToast("Pemutaran Otomatis Dihentikan");
        }
        else {
            startAutoplay();
        }
    }
    /* =========================================================
       PENGATURAN SUARA TRANSISI
       ========================================================= */
    function toggleSound() {
        isSoundActive = !isSoundActive;
        if (soundIcon) {
            soundIcon.textContent = isSoundActive ? "🔊" : "🔇";
        }
        showToast(isSoundActive ? "Suara Transisi: AKTIF" : "Suara Transisi: DIBISUKAN");
        if (isSoundActive)
            playSound(600, 0.1);
    }
    /* =========================================================
       MODAL KISI IKHTISAR
       ========================================================= */
    function openOverviewGrid() {
        buildOverviewGrid();
        if (overviewGridModal)
            overviewGridModal.classList.add("active");
    }
    function closeOverviewGrid() {
        if (overviewGridModal)
            overviewGridModal.classList.remove("active");
    }
    function toggleOverviewGrid() {
        if (overviewGridModal && overviewGridModal.classList.contains("active")) {
            closeOverviewGrid();
        }
        else {
            openOverviewGrid();
        }
    }
    /* =========================================================
       MODAL BANTUAN PINTASAN
       ========================================================= */
    function openHelp() {
        if (helpModal)
            helpModal.classList.add("active");
    }
    function closeHelp() {
        if (helpModal)
            helpModal.classList.remove("active");
    }
    function toggleHelp() {
        if (helpModal && helpModal.classList.contains("active")) {
            closeHelp();
        }
        else {
            openHelp();
        }
    }
    /* =========================================================
       EVENT LISTENERS & BINDING
       ========================================================= */
    // Bilah Atas PPT
    if (toggleLaserBtn)
        toggleLaserBtn.addEventListener("click", toggleLaser);
    if (toggleSoundBtn)
        toggleSoundBtn.addEventListener("click", toggleSound);
    if (toggleAutoplayBtn)
        toggleAutoplayBtn.addEventListener("click", toggleAutoplay);
    if (openGridBtn)
        openGridBtn.addEventListener("click", toggleOverviewGrid);
    if (openHelpBtn)
        openHelpBtn.addEventListener("click", toggleHelp);
    if (toggleFullscreenBtn)
        toggleFullscreenBtn.addEventListener("click", toggleFullscreen);
    if (closePresentationBtn)
        closePresentationBtn.addEventListener("click", stopPresentation);
    // Bilah Bawah PPT
    if (previousSlideBtn) {
        previousSlideBtn.addEventListener("click", () => {
            goToSlide(currentSlide - 1, "prev");
        });
    }
    if (nextSlideBtn) {
        nextSlideBtn.addEventListener("click", () => {
            goToSlide(currentSlide + 1, "next");
        });
    }
    if (presentationCounter) {
        presentationCounter.addEventListener("click", toggleOverviewGrid);
    }
    // Penutup Modal
    if (closeGridBtn)
        closeGridBtn.addEventListener("click", closeOverviewGrid);
    if (closeGridBackdrop)
        closeGridBackdrop.addEventListener("click", closeOverviewGrid);
    if (closeHelpBtn)
        closeHelpBtn.addEventListener("click", closeHelp);
    if (closeHelpBackdrop)
        closeHelpBackdrop.addEventListener("click", closeHelp);
    // Tombol Buka Presentasi dari Website
    const openButtons = [
        openPresentationNavbar,
        heroOpenPpt,
        bannerOpenPpt,
        footerLaunchPpt,
        floatingPptBtn
    ];
    openButtons.forEach(btn => {
        if (btn) {
            btn.addEventListener("click", (e) => {
                e.preventDefault();
                startPresentation(0);
            });
        }
    });
    // Tombol Aksi di Slide Penutup
    if (restartPresentation) {
        restartPresentation.addEventListener("click", () => {
            goToSlide(0);
        });
    }
    if (gridFromClosing) {
        gridFromClosing.addEventListener("click", openOverviewGrid);
    }
    if (exitToScrollView) {
        exitToScrollView.addEventListener("click", stopPresentation);
    }
    /* =========================================================
       SLIDE 08: PEMUTAR VIDEO SHOWCASE (ZANTOVA IN ACTION)
       ========================================================= */
    const deckMainVideo = document.getElementById("deckMainVideo");
    const deckVideoSource = document.getElementById("deckVideoSource");
    const videoPosterOverlay = document.getElementById("videoPosterOverlay");
    const btnBigPlayVideo = document.getElementById("btnBigPlayVideo");
    const videoCurrentTitle = document.getElementById("videoCurrentTitle");
    const videoCurrentStatus = document.getElementById("videoCurrentStatus");
    const btnPlayPauseVideo = document.getElementById("btnPlayPauseVideo");
    const btnPlayPauseIcon = document.getElementById("btnPlayPauseIcon");
    const btnPlayPauseText = document.getElementById("btnPlayPauseText");
    const btnMuteVideo = document.getElementById("btnMuteVideo");
    const btnMuteIcon = document.getElementById("btnMuteIcon");
    const btnMuteText = document.getElementById("btnMuteText");
    const btnFullscreenVideo = document.getElementById("btnFullscreenVideo");
    const btnResetVideoPlayer = document.getElementById("btnResetVideoPlayer");
    const videoLocalFileInput = document.getElementById("videoLocalFileInput");
    const btnOpenVideoUrlPrompt = document.getElementById("btnOpenVideoUrlPrompt");
    function updateVideoPlayState(isPlaying) {
        if (btnPlayPauseIcon)
            btnPlayPauseIcon.textContent = isPlaying ? "⏸" : "▶";
        if (btnPlayPauseText)
            btnPlayPauseText.textContent = isPlaying ? "Jeda" : "Putar";
        if (btnPlayPauseVideo)
            btnPlayPauseVideo.classList.toggle("active", isPlaying);
    }
    function toggleDeckVideo(forcePlay) {
        if (!deckMainVideo)
            return;
        // Cek apakah video sudah punya sumber
        const hasSource = deckMainVideo.currentSrc ||
            deckMainVideo.src ||
            (deckVideoSource && (deckVideoSource.src || deckVideoSource.getAttribute("src")));
        if (!hasSource) {
            // Minta pengguna memilih file video dari laptop jika belum ada sumber
            if (videoLocalFileInput)
                videoLocalFileInput.click();
            return;
        }
        if (!deckMainVideo.currentSrc && !deckMainVideo.src && deckVideoSource) {
            const defaultSrc = deckVideoSource.src || deckVideoSource.getAttribute("src");
            if (defaultSrc) {
                deckMainVideo.src = defaultSrc;
                deckMainVideo.load();
            }
        }
        if (deckMainVideo.paused || forcePlay === true) {
            deckMainVideo.play().then(() => {
                if (videoPosterOverlay)
                    videoPosterOverlay.classList.add("playing");
                updateVideoPlayState(true);
                playSound(540, 0.08);
            }).catch(err => {
                console.warn("Autoplay/play dibatasi browser:", err);
                showToast("Klik tombol Putar untuk memulai audio & video");
            });
        }
        else {
            deckMainVideo.pause();
            if (videoPosterOverlay)
                videoPosterOverlay.classList.remove("playing");
            updateVideoPlayState(false);
            playSound(480, 0.08);
        }
    }
    function initSlideVideoShowcase() {
        if (!deckMainVideo)
            return;
        // Big Play Button di Poster
        if (btnBigPlayVideo) {
            btnBigPlayVideo.addEventListener("click", (e) => {
                e.stopPropagation();
                toggleDeckVideo(true);
            });
        }
        // Klik poster overlay untuk langsung memutar video
        if (videoPosterOverlay) {
            videoPosterOverlay.addEventListener("click", () => {
                toggleDeckVideo(true);
            });
        }
        // Toolbar Play/Pause
        if (btnPlayPauseVideo) {
            btnPlayPauseVideo.addEventListener("click", () => {
                toggleDeckVideo();
            });
        }
        // Toolbar Mute/Unmute
        if (btnMuteVideo) {
            btnMuteVideo.addEventListener("click", () => {
                deckMainVideo.muted = !deckMainVideo.muted;
                if (btnMuteIcon)
                    btnMuteIcon.textContent = deckMainVideo.muted ? "🔇" : "🔊";
                if (btnMuteText)
                    btnMuteText.textContent = deckMainVideo.muted ? "Bisu" : "Suara";
                btnMuteVideo.classList.toggle("active", deckMainVideo.muted);
                showToast(deckMainVideo.muted ? "Suara Video Dibisukan" : "Suara Video Aktif");
            });
        }
        // Toolbar Fullscreen
        if (btnFullscreenVideo) {
            btnFullscreenVideo.addEventListener("click", () => {
                const frame = document.getElementById("videoCinemaFrame") || deckMainVideo;
                if (!document.fullscreenElement) {
                    if (frame.requestFullscreen)
                        frame.requestFullscreen();
                    else if (frame.webkitRequestFullscreen)
                        frame.webkitRequestFullscreen();
                }
                else {
                    if (document.exitFullscreen)
                        document.exitFullscreen();
                }
            });
        }
        // Toolbar Reset Video
        if (btnResetVideoPlayer) {
            btnResetVideoPlayer.addEventListener("click", () => {
                deckMainVideo.currentTime = 0;
                deckMainVideo.pause();
                if (videoPosterOverlay)
                    videoPosterOverlay.classList.remove("playing");
                updateVideoPlayState(false);
                showToast("Video diulang dari awal");
            });
        }
        // Local File Picker (Offline MP4)
        if (videoLocalFileInput) {
            videoLocalFileInput.addEventListener("change", (e) => {
                const file = e.target.files && e.target.files[0];
                if (file) {
                    const objectUrl = URL.createObjectURL(file);
                    deckMainVideo.src = objectUrl;
                    deckMainVideo.load();
                    if (videoCurrentTitle)
                        videoCurrentTitle.textContent = "File Video: " + file.name;
                    if (videoCurrentStatus)
                        videoCurrentStatus.textContent = `Siap diputar (${(file.size / (1024 * 1024)).toFixed(1)} MB) • Mode Presentasi Offline`;
                    showToast("🎬 Video dimuat: " + file.name);
                    setTimeout(() => {
                        toggleDeckVideo(true);
                    }, 400);
                }
            });
        }
        // Online URL / YouTube Prompt
        if (btnOpenVideoUrlPrompt) {
            btnOpenVideoUrlPrompt.addEventListener("click", () => {
                const userUrl = prompt("Masukkan URL file video (.mp4/.webm) langsung:\n(Contoh: https://assets.mixkit.co/.../video.mp4)", deckMainVideo.src || "");
                if (userUrl && userUrl.trim()) {
                    deckMainVideo.src = userUrl.trim();
                    deckMainVideo.load();
                    if (videoCurrentTitle)
                        videoCurrentTitle.textContent = "Video Web Online";
                    if (videoCurrentStatus)
                        videoCurrentStatus.textContent = "Tautan: " + userUrl.trim();
                    showToast("🌐 Tautan Video diterapkan!");
                    setTimeout(() => {
                        toggleDeckVideo(true);
                    }, 400);
                }
            });
        }
        // Event listener saat video selesai diputar & kontrol status bawaan
        if (deckMainVideo) {
            deckMainVideo.addEventListener("ended", () => {
                if (videoPosterOverlay)
                    videoPosterOverlay.classList.remove("playing");
                updateVideoPlayState(false);
                showToast("Video showcase selesai diputar");
            });
            deckMainVideo.addEventListener("pause", () => {
                updateVideoPlayState(false);
            });
            deckMainVideo.addEventListener("play", () => {
                if (videoPosterOverlay)
                    videoPosterOverlay.classList.add("playing");
                updateVideoPlayState(true);
            });
        }
    }
    /* =========================================================
       PINTASAN KEYBOARD
       ========================================================= */
    document.addEventListener("keydown", (event) => {
        // Cegah tabrakan pintasan saat pengguna sedang mengetik di dalam formulir input / textarea
        const targetTag = (event.target && event.target.tagName) ? event.target.tagName : "";
        const activeTag = (document.activeElement && document.activeElement.tagName) ? document.activeElement.tagName : "";
        const isTargetInput = targetTag === "INPUT" || targetTag === "TEXTAREA" || (event.target && event.target.isContentEditable);
        const isActiveInput = activeTag === "INPUT" || activeTag === "TEXTAREA" || (document.activeElement && document.activeElement.isContentEditable);
        if (isTargetInput || isActiveInput) {
            return;
        }
        const isPresentationOpen = presentation.classList.contains("active");
        // Pintasan Global: tekan 'P' saat di web untuk mulai presentasi
        if (!isPresentationOpen) {
            if (event.key === "p" || event.key === "P") {
                startPresentation(0);
                return;
            }
            return;
        }
        // Pintasan saat mode presentasi aktif:
        // Jika layar sedang blackout / whiteout, tombol apa saja akan mengembalikan layar
        if (isCurtainBlackout || isCurtainWhiteout) {
            if (event.key !== "b" && event.key !== "B" && event.key !== "w" && event.key !== "W") {
                dismissCurtain();
                return;
            }
        }
        switch (event.key) {
            case "ArrowRight":
            case " ":
            case "PageDown":
                event.preventDefault();
                goToSlide(currentSlide + 1, "next");
                break;
            case "ArrowLeft":
            case "PageUp":
                event.preventDefault();
                goToSlide(currentSlide - 1, "prev");
                break;
            case "Home":
                event.preventDefault();
                goToSlide(0, "prev");
                break;
            case "End":
                event.preventDefault();
                goToSlide(totalSlides - 1, "next");
                break;
            case "Escape":
            case "Esc":
                event.preventDefault();
                if (helpModal && helpModal.classList.contains("active")) {
                    closeHelp();
                }
                else if (overviewGridModal && overviewGridModal.classList.contains("active")) {
                    closeOverviewGrid();
                }
                else if (isSpotlightActive) {
                    disableSpotlight();
                }
                else if (isDrawingMode) {
                    disableDrawingMode();
                }
                else if (isLoupeActive) {
                    disableLoupe();
                }
                else if (isLaserActive) {
                    disableLaser();
                }
                else {
                    const presenterAuthModal = document.getElementById("presenterAuthModal");
                    if (presenterAuthModal && presenterAuthModal.classList.contains("active")) {
                        presenterAuthModal.classList.remove("active");
                    }
                    else {
                        toggleFullscreen();
                    }
                }
                break;
            case "o":
            case "O":
                event.preventDefault();
                toggleAutoplay();
                break;
            case "g":
            case "G":
                event.preventDefault();
                toggleOverviewGrid();
                break;
            case "l":
            case "L":
                event.preventDefault();
                toggleLaser();
                break;
            case "s":
            case "S":
                event.preventDefault();
                toggleSpotlight();
                break;
            case "p":
            case "P":
            case "d":
            case "D":
                event.preventDefault();
                toggleDrawingMode();
                break;
            case "c":
            case "C":
                event.preventDefault();
                clearDrawings();
                break;
            case "z":
            case "Z":
                event.preventDefault();
                toggleLoupe();
                break;
            case "h":
            case "H":
                event.preventDefault();
                triggerHypeConfetti();
                break;
            case "b":
            case "B":
                event.preventDefault();
                toggleBlackout();
                break;
            case "w":
            case "W":
                event.preventDefault();
                toggleWhiteout();
                break;
            case "t":
            case "T":
                event.preventDefault();
                cycleSlideTransition();
                break;
            case "v":
            case "V":
                event.preventDefault();
                toggleDeckVideo();
                break;
            case "1":
            case "2":
            case "3":
            case "4":
            case "5":
                if (isDrawingMode) {
                    const colors = ["#22D3EE", "#A78BFA", "#EF4444", "#FBBF24", "#34D399"];
                    const colIdx = parseInt(event.key, 10) - 1;
                    if (colors[colIdx]) {
                        currentPenColor = colors[colIdx];
                        if (fxPenPalette) {
                            const dots = fxPenPalette.querySelectorAll(".fx-color-dot");
                            dots.forEach((d, idx) => d.classList.toggle("active", idx === colIdx));
                        }
                        showToast(`Warna Pena: Pilihan ${event.key}`);
                        playSound(880, 0.05);
                    }
                }
                break;
            case "?":
            case "/":
                event.preventDefault();
                toggleHelp();
                break;
        }
    });
    /* =========================================================
       SENTUHAN / SWIPE PADA LAYAR SENTUH
       ========================================================= */
    let touchStartX = 0;
    let touchStartY = 0;
    presentation.addEventListener("touchstart", (e) => {
        touchStartX = e.changedTouches[0].screenX;
        touchStartY = e.changedTouches[0].screenY;
    }, { passive: true });
    presentation.addEventListener("touchend", (e) => {
        const touchEndX = e.changedTouches[0].screenX;
        const touchEndY = e.changedTouches[0].screenY;
        const diffX = touchEndX - touchStartX;
        const diffY = touchEndY - touchStartY;
        if (Math.abs(diffX) > Math.abs(diffY) && Math.abs(diffX) > 45) {
            if (diffX < 0) {
                goToSlide(currentSlide + 1, "next");
            }
            else {
                goToSlide(currentSlide - 1, "prev");
            }
        }
    }, { passive: true });
    /* =========================================================
       SCROLL PROGRESS & ANIMASI REVEAL
       ========================================================= */
    window.addEventListener("scroll", () => {
        if (!progressBar)
            return;
        const scrollTop = window.scrollY;
        const docHeight = document.documentElement.scrollHeight - window.innerHeight;
        const pct = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
        progressBar.style.width = pct + "%";
    }, { passive: true });
    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add("active");
            }
        });
    }, { threshold: 0.1 });
    document.querySelectorAll(".reveal").forEach(el => {
        revealObserver.observe(el);
    });
    /* =========================================================
       INISIALISASI
       ========================================================= */
    /* =========================================================
       MESIN EFEK VISUAL: CURSOR GLOW FOLLOWER & CANVAS PARTICLES
       ========================================================= */
    function initAmbientVisualEffects() {
        const follower = document.getElementById("mouseGlowFollower");
        const canvas = document.getElementById("ambientParticlesCanvas");
        // 1. Interactive Cursor Glow Follower with Lerp
        let mouseX = -1000;
        let mouseY = -1000;
        let curX = -1000;
        let curY = -1000;
        let isCursorActive = false;
        window.addEventListener("mousemove", (e) => {
            mouseX = e.clientX;
            mouseY = e.clientY;
            if (!isCursorActive && follower) {
                isCursorActive = true;
                follower.classList.add("active");
                curX = mouseX;
                curY = mouseY;
            }
        }, { passive: true });
        document.addEventListener("mouseleave", () => {
            if (follower)
                follower.classList.remove("active");
            isCursorActive = false;
        });
        // Hover expand on interactive elements
        const interactiveSelectors = "a, button, .group-member-card, .executive-leader-card, .pricing-tier-card, .profit-stage-card, .bmc-interactive-card, .tab-btn, .bmc-tab-btn, .brand-card";
        document.addEventListener("mouseover", (e) => {
            if (follower && e.target.closest(interactiveSelectors)) {
                follower.classList.add("is-hovering");
            }
        }, { passive: true });
        document.addEventListener("mouseout", (e) => {
            if (follower && e.target.closest(interactiveSelectors)) {
                follower.classList.remove("is-hovering");
            }
        }, { passive: true });
        function animateFollower() {
            if (isCursorActive && follower) {
                // Smooth Lerp Physics
                curX += (mouseX - curX) * 0.16;
                curY += (mouseY - curY) * 0.16;
                follower.style.transform = "translate3d(" + Math.round(curX) + "px, " + Math.round(curY) + "px, 0)";
            }
            requestAnimationFrame(animateFollower);
        }
        requestAnimationFrame(animateFollower);
        // 2. Cosmic Canvas Particles Engine
        if (!canvas)
            return;
        const ctx = canvas.getContext("2d");
        if (!ctx)
            return;
        let width = 0;
        let height = 0;
        let dpr = Math.min(window.devicePixelRatio || 1, 2);
        let particles = [];
        const PARTICLE_COUNT = 44;
        function resizeCanvas() {
            width = window.innerWidth;
            height = window.innerHeight;
            canvas.width = width * dpr;
            canvas.height = height * dpr;
            canvas.style.width = width + "px";
            canvas.style.height = height + "px";
            ctx.scale(dpr, dpr);
        }
        resizeCanvas();
        window.addEventListener("resize", resizeCanvas, { passive: true });
        const colors = [
            "rgba(139, 92, 246, ", // Violet/Purple
            "rgba(59, 130, 246, ", // Electric Blue
            "rgba(6, 182, 212, ", // Cyan
            "rgba(255, 255, 255, " // Pure White Star
        ];
        for (let i = 0; i < PARTICLE_COUNT; i++) {
            particles.push({
                x: Math.random() * (width || 1200),
                y: Math.random() * (height || 800),
                vx: (Math.random() - 0.5) * 0.45,
                vy: (Math.random() - 0.5) * 0.45,
                radius: Math.random() * 1.8 + 0.8,
                colorPrefix: colors[Math.floor(Math.random() * colors.length)],
                baseAlpha: Math.random() * 0.5 + 0.25,
                pulseSpeed: Math.random() * 0.02 + 0.01,
                pulseOffset: Math.random() * Math.PI * 2
            });
        }
        let isVisible = true;
        document.addEventListener("visibilitychange", () => {
            isVisible = !document.hidden;
        });
        let frameCount = 0;
        function renderParticles() {
            if (isVisible) {
                frameCount++;
                ctx.clearRect(0, 0, width, height);
                // Update & Draw Particles
                for (let i = 0; i < particles.length; i++) {
                    const p = particles[i];
                    p.x += p.vx;
                    p.y += p.vy;
                    // Bounce at screen borders
                    if (p.x < 0) {
                        p.x = 0;
                        p.vx *= -1;
                    }
                    else if (p.x > width) {
                        p.x = width;
                        p.vx *= -1;
                    }
                    if (p.y < 0) {
                        p.y = 0;
                        p.vy *= -1;
                    }
                    else if (p.y > height) {
                        p.y = height;
                        p.vy *= -1;
                    }
                    const alpha = p.baseAlpha + Math.sin(frameCount * p.pulseSpeed + p.pulseOffset) * 0.2;
                    ctx.beginPath();
                    ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
                    ctx.fillStyle = p.colorPrefix + Math.max(0.1, alpha) + ")";
                    ctx.shadowColor = p.colorPrefix + "0.6)";
                    ctx.shadowBlur = 8;
                    ctx.fill();
                    ctx.shadowBlur = 0;
                    // Connect to nearby particles
                    for (let j = i + 1; j < particles.length; j++) {
                        const p2 = particles[j];
                        const dx = p.x - p2.x;
                        const dy = p.y - p2.y;
                        const dist = Math.sqrt(dx * dx + dy * dy);
                        if (dist < 95) {
                            const lineAlpha = (1 - dist / 95) * 0.18;
                            ctx.beginPath();
                            ctx.moveTo(p.x, p.y);
                            ctx.lineTo(p2.x, p2.y);
                            ctx.strokeStyle = "rgba(139, 92, 246, " + lineAlpha + ")";
                            ctx.lineWidth = 0.75;
                            ctx.stroke();
                        }
                    }
                    // Interactive mouse constellation thread
                    if (isCursorActive) {
                        const mdx = p.x - curX;
                        const mdy = p.y - curY;
                        const mdist = Math.sqrt(mdx * mdx + mdy * mdy);
                        if (mdist < 140) {
                            const mAlpha = (1 - mdist / 140) * 0.25;
                            ctx.beginPath();
                            ctx.moveTo(p.x, p.y);
                            ctx.lineTo(curX, curY);
                            ctx.strokeStyle = "rgba(6, 182, 212, " + mAlpha + ")";
                            ctx.lineWidth = 0.9;
                            ctx.stroke();
                        }
                    }
                }
            }
            requestAnimationFrame(renderParticles);
        }
        requestAnimationFrame(renderParticles);
    }
    initAmbientVisualEffects();
    // Dropdown toggle for touch / click
    const navDropdownBtn = document.getElementById("navDropdownBtn");
    const navDropdownWrapper = document.querySelector(".nav-dropdown-wrapper");
    if (navDropdownBtn && navDropdownWrapper) {
        navDropdownBtn.addEventListener("click", (e) => {
            e.stopPropagation();
            const isOpen = navDropdownWrapper.classList.toggle("open");
            navDropdownBtn.setAttribute("aria-expanded", isOpen);
        });
        document.addEventListener("click", (e) => {
            if (!navDropdownWrapper.contains(e.target)) {
                navDropdownWrapper.classList.remove("open");
                navDropdownBtn.setAttribute("aria-expanded", "false");
            }
        });
        // Close dropdown when item clicked
        navDropdownWrapper.querySelectorAll(".dropdown-item").forEach(item => {
            item.addEventListener("click", () => {
                navDropdownWrapper.classList.remove("open");
                navDropdownBtn.setAttribute("aria-expanded", "false");
            });
        });
    }
    /* =========================================================
       LAYAR PEMUATAN KOSMIK (LOADING SCREEN CONTROLLER)
       ========================================================= */
    function initLoadingScreen() {
        const loadingScreen = document.getElementById("loadingScreen");
        if (!loadingScreen)
            return;
        const progressBar = document.getElementById("loaderProgressBar");
        const percentNumber = document.getElementById("loaderPercentNumber");
        const statusText = document.getElementById("loaderStatusText");
        const skipBtn = document.getElementById("skipLoadingBtn");
        const statusMilestones = [
            { pct: 0, text: "Menginisialisasi Ekosistem Digital ZANTOVA..." },
            { pct: 24, text: "Memuat Kanvas Model Bisnis & Arsitektur Kreator..." },
            { pct: 52, text: "Menyiapkan Smart IP Shield & Lisensi Digital..." },
            { pct: 78, text: "Menghubungkan 22 Slide Presentasi & Mode Interaktif..." },
            { pct: 95, text: "Sistem Siap. Selamat Datang di ZANTOVA." }
        ];
        let progress = 0;
        let isDone = false;
        const startTime = performance.now();
        const duration = 1600; // 1.6 detik kecepatan ideal
        function dismissLoader() {
            if (isDone)
                return;
            isDone = true;
            if (progressBar)
                progressBar.style.width = "100%";
            if (percentNumber)
                percentNumber.textContent = "100%";
            if (statusText)
                statusText.textContent = "Sistem Siap. Selamat Datang di ZANTOVA.";
            setTimeout(() => {
                loadingScreen.classList.add("fade-out");
                setTimeout(() => {
                    loadingScreen.style.display = "none";
                    document.body.classList.remove("loading-active");
                }, 650);
            }, 250);
        }
        if (skipBtn) {
            skipBtn.addEventListener("click", (e) => {
                e.stopPropagation();
                dismissLoader();
            });
        }
        function updateLoading(now) {
            if (isDone)
                return;
            const elapsed = now - startTime;
            const targetPct = Math.min(100, Math.floor((elapsed / duration) * 100));
            if (progress < targetPct) {
                progress += Math.max(1, Math.ceil((targetPct - progress) * 0.35));
            }
            if (progressBar)
                progressBar.style.width = progress + "%";
            if (percentNumber)
                percentNumber.textContent = progress + "%";
            for (let i = statusMilestones.length - 1; i >= 0; i--) {
                if (progress >= statusMilestones[i].pct) {
                    if (statusText && statusText.textContent !== statusMilestones[i].text) {
                        statusText.textContent = statusMilestones[i].text;
                    }
                    break;
                }
            }
            if (progress >= 100) {
                dismissLoader();
            }
            else {
                requestAnimationFrame(updateLoading);
            }
        }
        document.body.classList.add("loading-active");
        requestAnimationFrame(updateLoading);
        // Fallback max
        setTimeout(dismissLoader, 3500);
    }
    initLoadingScreen();
    /* =========================================================
       SISTEM AUTENTIKASI ADMINISTRATOR TUNGGAL (TANPA REGISTER)
       ========================================================= */
    const ADMIN_CREDENTIALS = {
        username: "ferdinand",
        passwords: ["04102006"],
        referrals: ["19082008"]
    };
    let currentAuthRole = localStorage.getItem("zantova_auth_role") || "GUEST";
    // Normalisasi role lama
    if (currentAuthRole === "PRESENTER")
        currentAuthRole = "ADMIN";
    let currentAuthUser = localStorage.getItem("zantova_auth_user") || "Guest";
    if (currentAuthRole === "ADMIN" && currentAuthUser !== "Ferdinand") {
        currentAuthUser = "Ferdinand";
    }
    function updateAuthUI() {
        const isAdmin = (currentAuthRole === "ADMIN" || currentAuthRole === "PRESENTER");
        const btnOpenAuthModal = document.getElementById("btnOpenAuthModal");
        const authRoleIcon = document.getElementById("authRoleIcon");
        const authRoleLabel = document.getElementById("authRoleLabel");
        const btnWebOpenAuthModal = document.getElementById("btnWebOpenAuthModal");
        const webAuthRoleIcon = document.getElementById("webAuthRoleIcon");
        const webAuthRoleLabel = document.getElementById("webAuthRoleLabel");
        const currentRoleDisplayText = document.getElementById("currentRoleDisplayText");
        const authStatusBanner = document.getElementById("authStatusBanner");
        const authLoginFormSection = document.getElementById("authLoginFormSection");
        const authPresenterActiveSection = document.getElementById("authPresenterActiveSection");
        if (authRoleIcon)
            authRoleIcon.textContent = isAdmin ? "👑" : "👤";
        if (authRoleLabel)
            authRoleLabel.textContent = isAdmin ? "Admin: Ferdinand" : "Login Admin";
        if (btnOpenAuthModal) {
            btnOpenAuthModal.className = "ppt-tool-btn ppt-auth-pill " + (isAdmin ? "role-presenter role-admin" : "role-guest");
            btnOpenAuthModal.title = isAdmin ? "Aktif sebagai Administrator Tunggal (Ferdinand) - Klik untuk Kelola" : "Mode Tamu - Klik untuk Login Administrator";
        }
        if (webAuthRoleIcon)
            webAuthRoleIcon.textContent = isAdmin ? "👑" : "👤";
        if (webAuthRoleLabel)
            webAuthRoleLabel.textContent = isAdmin ? "Admin: Ferdinand" : "Login Admin";
        if (btnWebOpenAuthModal) {
            btnWebOpenAuthModal.className = "web-auth-btn " + (isAdmin ? "role-presenter role-admin" : "role-guest");
            btnWebOpenAuthModal.title = isAdmin ? "Aktif sebagai Administrator Tunggal (Ferdinand)" : "Mode Tamu - Klik untuk Login Administrator";
        }
        if (currentRoleDisplayText) {
            currentRoleDisplayText.textContent = isAdmin ? "👑 Administrator Tunggal (Ferdinand) — Hak Akses Penuh" : "Tamu (Mode Penonton / Guest)";
        }
        if (authStatusBanner) {
            authStatusBanner.className = "auth-status-banner " + (isAdmin ? "presenter-banner admin-banner" : "guest-banner");
        }
        if (authLoginFormSection)
            authLoginFormSection.style.display = isAdmin ? "none" : "block";
        if (authPresenterActiveSection)
            authPresenterActiveSection.style.display = isAdmin ? "block" : "none";
    }
    function openPresenterAuthModal(focusField = true) {
        const presenterAuthModal = document.getElementById("presenterAuthModal");
        const authLoginErrorMsg = document.getElementById("authLoginErrorMsg");
        const presenterUsernameInput = document.getElementById("presenterUsernameInput");
        if (!presenterAuthModal)
            return;
        if (authLoginErrorMsg)
            authLoginErrorMsg.style.display = "none";
        updateAuthUI();
        presenterAuthModal.style.display = "flex";
        if (focusField && currentAuthRole !== "ADMIN" && currentAuthRole !== "PRESENTER") {
            setTimeout(() => {
                if (presenterUsernameInput)
                    presenterUsernameInput.focus();
            }, 80);
        }
    }
    function closePresenterAuthModal() {
        const presenterAuthModal = document.getElementById("presenterAuthModal");
        if (presenterAuthModal)
            presenterAuthModal.style.display = "none";
    }
    function validateAndLoginPresenter() {
        const presenterUsernameInput = document.getElementById("presenterUsernameInput");
        const presenterPasswordInput = document.getElementById("presenterPasswordInput");
        const presenterReferralInput = document.getElementById("presenterReferralInput");
        const authLoginErrorMsg = document.getElementById("authLoginErrorMsg");
        const user = (presenterUsernameInput ? presenterUsernameInput.value : "").trim().toLowerCase();
        const pass = (presenterPasswordInput ? presenterPasswordInput.value : "").trim();
        const ref = (presenterReferralInput ? presenterReferralInput.value : "").trim().toLowerCase();
        // Administrator Tunggal: Hanya ferdinand
        const isValidUser = (user === ADMIN_CREDENTIALS.username);
        const isValidPass = ADMIN_CREDENTIALS.passwords.includes(pass);
        const isValidRef = ADMIN_CREDENTIALS.referrals.includes(ref);
        if (isValidUser && isValidPass && isValidRef) {
            currentAuthRole = "ADMIN";
            currentAuthUser = "Ferdinand";
            try {
                localStorage.setItem("zantova_auth_role", "ADMIN");
                localStorage.setItem("zantova_auth_user", "Ferdinand");
            }
            catch (e) { }
            if (authLoginErrorMsg)
                authLoginErrorMsg.style.display = "none";
            updateAuthUI();
            closePresenterAuthModal();
            showToast("👑 Selamat Datang, Administrator Ferdinand! Hak kontrol penuh sistem ZANTOVA aktif.");
            playSound(660, 0.15);
        }
        else {
            if (authLoginErrorMsg) {
                authLoginErrorMsg.style.display = "block";
                if (user.length > 0 && user !== ADMIN_CREDENTIALS.username) {
                    authLoginErrorMsg.textContent = "❌ Akses Ditolak: Hanya Ferdinand yang berstatus Administrator tunggal. Registrasi akun baru ditiadakan.";
                }
                else {
                    authLoginErrorMsg.textContent = "❌ Kredensial Administrator tidak valid! Silakan periksa username, password, atau kode verifikasi.";
                }
            }
            playSound(240, 0.15);
        }
    }
    function logoutPresenter() {
        currentAuthRole = "GUEST";
        currentAuthUser = "Guest";
        try {
            localStorage.setItem("zantova_auth_role", "GUEST");
            localStorage.setItem("zantova_auth_user", "Guest");
        }
        catch (e) { }
        const presenterUsernameInput = document.getElementById("presenterUsernameInput");
        const presenterPasswordInput = document.getElementById("presenterPasswordInput");
        const presenterReferralInput = document.getElementById("presenterReferralInput");
        if (presenterUsernameInput)
            presenterUsernameInput.value = "";
        if (presenterPasswordInput)
            presenterPasswordInput.value = "";
        if (presenterReferralInput)
            presenterReferralInput.value = "";
        updateAuthUI();
        closePresenterAuthModal();
        showToast("👤 Anda sekarang kembali menggunakan Akun Tamu (Mode Penonton).");
        playSound(400, 0.1);
    }
    function requirePresenterAccess(actionLabel, callback) {
        if (currentAuthRole === "ADMIN" || currentAuthRole === "PRESENTER") {
            if (typeof callback === "function")
                callback();
        }
        else {
            showToast("⚠️ Akses Terbatas: Hanya Administrator (Ferdinand) yang dapat " + actionLabel + "! Silakan login administrator.");
            openPresenterAuthModal(true);
        }
    }
    function initPresenterAuthSystem() {
        const btnOpenAuthModal = document.getElementById("btnOpenAuthModal");
        if (btnOpenAuthModal)
            btnOpenAuthModal.addEventListener("click", () => openPresenterAuthModal(true));
        const btnWebOpenAuthModal = document.getElementById("btnWebOpenAuthModal");
        if (btnWebOpenAuthModal)
            btnWebOpenAuthModal.addEventListener("click", () => openPresenterAuthModal(true));
        const btnSubmitPresenterLogin = document.getElementById("btnSubmitPresenterLogin");
        if (btnSubmitPresenterLogin)
            btnSubmitPresenterLogin.addEventListener("click", validateAndLoginPresenter);
        const btnCancelAuthModal = document.getElementById("btnCancelAuthModal");
        if (btnCancelAuthModal)
            btnCancelAuthModal.addEventListener("click", closePresenterAuthModal);
        const btnClosePresenterModal = document.getElementById("btnClosePresenterModal");
        if (btnClosePresenterModal)
            btnClosePresenterModal.addEventListener("click", closePresenterAuthModal);
        const btnLogoutPresenter = document.getElementById("btnLogoutPresenter");
        if (btnLogoutPresenter)
            btnLogoutPresenter.addEventListener("click", logoutPresenter);
        const btnToggleAuthPass = document.getElementById("btnToggleAuthPass");
        const presenterPasswordInput = document.getElementById("presenterPasswordInput");
        if (btnToggleAuthPass && presenterPasswordInput) {
            btnToggleAuthPass.addEventListener("click", () => {
                if (presenterPasswordInput.type === "password") {
                    presenterPasswordInput.type = "text";
                    btnToggleAuthPass.textContent = "🙈";
                }
                else {
                    presenterPasswordInput.type = "password";
                    btnToggleAuthPass.textContent = "👁️";
                }
            });
        }
        const presenterAuthModal = document.getElementById("presenterAuthModal");
        if (presenterAuthModal) {
            presenterAuthModal.addEventListener("click", (e) => {
                if (e.target === presenterAuthModal)
                    closePresenterAuthModal();
            });
        }
        const inputs = [
            document.getElementById("presenterUsernameInput"),
            document.getElementById("presenterPasswordInput"),
            document.getElementById("presenterReferralInput")
        ];
        inputs.forEach(inp => {
            if (inp) {
                inp.addEventListener("keydown", (e) => {
                    if (e.key === "Enter") {
                        e.preventDefault();
                        validateAndLoginPresenter();
                    }
                });
            }
        });
        const btnQuickDeleteAllPhotos = document.getElementById("btnQuickDeleteAllPhotos");
        if (btnQuickDeleteAllPhotos) {
            btnQuickDeleteAllPhotos.addEventListener("click", () => {
                removeAudiencePhoto("all", true);
                closePresenterAuthModal();
            });
        }
        const btnQuickResetHearts = document.getElementById("btnQuickResetHearts");
        if (btnQuickResetHearts) {
            btnQuickResetHearts.addEventListener("click", () => {
                closePresenterAuthModal();
                if (typeof window.executeMasterResetAllDeck === "function") {
                    window.executeMasterResetAllDeck();
                }
            });
        }
        updateAuthUI();
    }
    /* =========================================================
       SISTEM PRESENTASI INTERAKTIF (WAITING LOUNGE, ENTRANCE & LIVE CAM)
       ========================================================= */
    function initInteractiveDeckSystem() {
        const waitingLounge = document.getElementById("waitingLounge");
        const launchBtn = document.getElementById("launchPresentationBtn");
        const entranceOverlay = document.getElementById("entrancePortalOverlay");
        const openStandbyBtn = document.getElementById("openStandbyLounge");
        // Web Audio Procedural Sci-Fi Whoosh Synthesis
        function playSciFiEntranceSFX() {
            try {
                const AudioCtx = window.AudioContext || window.webkitAudioContext;
                if (!AudioCtx)
                    return;
                const ctx = new AudioCtx();
                const now = ctx.currentTime;
                // Sub bass drop
                const osc1 = ctx.createOscillator();
                const gain1 = ctx.createGain();
                osc1.type = "sine";
                osc1.frequency.setValueAtTime(160, now);
                osc1.frequency.exponentialRampToValueAtTime(32, now + 1.2);
                gain1.gain.setValueAtTime(0.35, now);
                gain1.gain.exponentialRampToValueAtTime(0.001, now + 1.4);
                osc1.connect(gain1);
                gain1.connect(ctx.destination);
                osc1.start(now);
                osc1.stop(now + 1.4);
                // High tech warp sweep
                const osc2 = ctx.createOscillator();
                const gain2 = ctx.createGain();
                osc2.type = "sawtooth";
                osc2.frequency.setValueAtTime(380, now);
                osc2.frequency.exponentialRampToValueAtTime(1900, now + 0.45);
                osc2.frequency.exponentialRampToValueAtTime(55, now + 1.2);
                gain2.gain.setValueAtTime(0.001, now);
                gain2.gain.linearRampToValueAtTime(0.2, now + 0.25);
                gain2.gain.exponentialRampToValueAtTime(0.001, now + 1.2);
                osc2.connect(gain2);
                gain2.connect(ctx.destination);
                osc2.start(now);
                osc2.stop(now + 1.2);
            }
            catch (err) {
                console.log("Audio not triggered:", err);
            }
        }
        // Trigger Entrance Animation
        function launchEntranceToCover() {
            if (!waitingLounge || !entranceOverlay)
                return;
            playSciFiEntranceSFX();
            // Animate overlay
            entranceOverlay.classList.add("animating");
            waitingLounge.classList.add("hidden");
            setTimeout(() => {
                goToSlide(0, "next"); // Go to Slide 01 (Sampul)
            }, 550);
            setTimeout(() => {
                entranceOverlay.classList.remove("animating");
            }, 1300);
        }
        if (launchBtn) {
            launchBtn.addEventListener("click", launchEntranceToCover);
        }
        if (openStandbyBtn) {
            openStandbyBtn.addEventListener("click", () => {
                if (waitingLounge) {
                    waitingLounge.classList.remove("hidden");
                }
            });
        }
        // Keydown Enter / Space in Waiting Lounge launches presentation
        document.addEventListener("keydown", (e) => {
            const targetTag = (e.target && e.target.tagName) ? e.target.tagName : "";
            const activeTag = (document.activeElement && document.activeElement.tagName) ? document.activeElement.tagName : "";
            if (targetTag === "INPUT" || targetTag === "TEXTAREA" || activeTag === "INPUT" || activeTag === "TEXTAREA") {
                return;
            }
            if (waitingLounge && !waitingLounge.classList.contains("hidden")) {
                if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    launchEntranceToCover();
                }
            }
        });
        // 2. LIVE AUDIENCE CAM DATA RECEIVER & SYNC
        const slot1Img = document.getElementById("slot1PreviewImg");
        const slot1Placeholder = document.getElementById("slot1Placeholder");
        const slot1Name = document.getElementById("slot1NameText");
        const slot1Time = document.getElementById("slot1TimeText");
        const slotCard1 = document.getElementById("audienceSlotCard1");
        const slot2Img = document.getElementById("slot2PreviewImg");
        const slot2Placeholder = document.getElementById("slot2Placeholder");
        const slot2Name = document.getElementById("slot2NameText");
        const slot2Time = document.getElementById("slot2TimeText");
        const slotCard2 = document.getElementById("audienceSlotCard2");
        // Web View mirrors
        const webSlot1Img = document.getElementById("webSlot1PreviewImg");
        const webSlot1Placeholder = document.getElementById("webSlot1Placeholder");
        const webSlot1Name = document.getElementById("webSlot1NameText");
        const webSlot1Time = document.getElementById("webSlot1TimeText");
        const webSlot2Img = document.getElementById("webSlot2PreviewImg");
        const webSlot2Placeholder = document.getElementById("webSlot2Placeholder");
        const webSlot2Name = document.getElementById("webSlot2NameText");
        const webSlot2Time = document.getElementById("webSlot2TimeText");
        // Final Slide showcase elements
        const finalPhoto1 = document.getElementById("finalPhoto1");
        const finalName1 = document.getElementById("finalName1");
        const finalPhoto2 = document.getElementById("finalPhoto2");
        const finalName2 = document.getElementById("finalName2");
        function applyAudiencePhoto(data) {
            if (!data || !data.photo)
                return;
            const slot = data.slot === 2 ? 2 : 1;
            const name = data.name || ("Mahasiswa #" + slot);
            const time = data.timestamp || "Baru Saja";
            if (slot === 1) {
                if (slot1Img) {
                    slot1Img.src = data.photo;
                    slot1Img.style.display = "block";
                }
                if (slot1Placeholder)
                    slot1Placeholder.style.display = "none";
                if (slot1Name)
                    slot1Name.textContent = name;
                if (slot1Time)
                    slot1Time.textContent = "Diterima: " + time;
                if (slotCard1)
                    slotCard1.classList.add("filled");
                if (webSlot1Img) {
                    webSlot1Img.src = data.photo;
                    webSlot1Img.style.display = "block";
                }
                if (webSlot1Placeholder)
                    webSlot1Placeholder.style.display = "none";
                if (webSlot1Name)
                    webSlot1Name.textContent = name;
                if (webSlot1Time)
                    webSlot1Time.textContent = "Diterima: " + time;
                if (finalPhoto1)
                    finalPhoto1.src = data.photo;
                if (finalName1)
                    finalName1.textContent = name;
                const finalMeta1 = document.getElementById("finalMeta1");
                if (finalMeta1)
                    finalMeta1.textContent = "✓ Live Terverifikasi • " + time;
                const finalCardSlot1 = document.getElementById("finalCardSlot1");
                if (finalCardSlot1)
                    finalCardSlot1.classList.add("has-photo");
                const webFinalPhoto1 = document.getElementById("webFinalPhoto1");
                if (webFinalPhoto1)
                    webFinalPhoto1.src = data.photo;
                const webFinalName1 = document.getElementById("webFinalName1");
                if (webFinalName1)
                    webFinalName1.textContent = name;
                const webFinalMeta1 = document.getElementById("webFinalMeta1");
                if (webFinalMeta1)
                    webFinalMeta1.textContent = "✓ Live Terverifikasi • " + time;
                const webFinalCardSlot1 = document.getElementById("webFinalCardSlot1");
                if (webFinalCardSlot1)
                    webFinalCardSlot1.classList.add("has-photo");
            }
            else {
                if (slot2Img) {
                    slot2Img.src = data.photo;
                    slot2Img.style.display = "block";
                }
                if (slot2Placeholder)
                    slot2Placeholder.style.display = "none";
                if (slot2Name)
                    slot2Name.textContent = name;
                if (slot2Time)
                    slot2Time.textContent = "Diterima: " + time;
                if (slotCard2)
                    slotCard2.classList.add("filled");
                if (webSlot2Img) {
                    webSlot2Img.src = data.photo;
                    webSlot2Img.style.display = "block";
                }
                if (webSlot2Placeholder)
                    webSlot2Placeholder.style.display = "none";
                if (webSlot2Name)
                    webSlot2Name.textContent = name;
                if (webSlot2Time)
                    webSlot2Time.textContent = "Diterima: " + time;
                if (finalPhoto2)
                    finalPhoto2.src = data.photo;
                if (finalName2)
                    finalName2.textContent = name;
                const finalMeta2 = document.getElementById("finalMeta2");
                if (finalMeta2)
                    finalMeta2.textContent = "✓ Live Terverifikasi • " + time;
                const finalCardSlot2 = document.getElementById("finalCardSlot2");
                if (finalCardSlot2)
                    finalCardSlot2.classList.add("has-photo");
                const webFinalPhoto2 = document.getElementById("webFinalPhoto2");
                if (webFinalPhoto2)
                    webFinalPhoto2.src = data.photo;
                const webFinalName2 = document.getElementById("webFinalName2");
                if (webFinalName2)
                    webFinalName2.textContent = name;
                const webFinalMeta2 = document.getElementById("webFinalMeta2");
                if (webFinalMeta2)
                    webFinalMeta2.textContent = "✓ Live Terverifikasi • " + time;
                const webFinalCardSlot2 = document.getElementById("webFinalCardSlot2");
                if (webFinalCardSlot2)
                    webFinalCardSlot2.classList.add("has-photo");
            }
            const statusBadge = document.getElementById("liveAudienceStatusBadge");
            if (statusBadge) {
                statusBadge.textContent = "✓ Foto Mahasiswa #" + slot + " Masuk (Tampil di Slide 21)!";
                statusBadge.style.color = "#10B981";
                statusBadge.style.borderColor = "#10B981";
            }
        }
        /* =========================================================
           HAPUS / RESET FOTO MAHASISWA (HAK AKSES PRESENTER)
           ========================================================= */
        function removeAudiencePhoto(slot = "all", broadcast = true) {
            const DEFAULT_AVATAR_1 = "assets/avatar-student-1.svg";
            const DEFAULT_AVATAR_2 = "assets/avatar-student-2.svg";
            const DEFAULT_NAME_1 = "Slot Mahasiswa #1";
            const DEFAULT_NAME_2 = "Slot Mahasiswa #2";
            const DEFAULT_META = "Standby • Menunggu Foto...";
            if (slot === 1 || slot === "all") {
                try {
                    localStorage.removeItem("zantova_audience_photo_slot_1");
                }
                catch (e) { }
                if (slot1Img) {
                    slot1Img.src = "";
                    slot1Img.style.display = "none";
                }
                if (slot1Placeholder)
                    slot1Placeholder.style.display = "flex";
                if (slot1Name)
                    slot1Name.textContent = "Nama: Belum Terisi";
                if (slot1Time)
                    slot1Time.textContent = "Status: Standby";
                if (slotCard1)
                    slotCard1.classList.remove("filled");
                if (webSlot1Img) {
                    webSlot1Img.src = "";
                    webSlot1Img.style.display = "none";
                }
                if (webSlot1Placeholder)
                    webSlot1Placeholder.style.display = "flex";
                if (webSlot1Name)
                    webSlot1Name.textContent = "Nama: Belum Terisi";
                if (webSlot1Time)
                    webSlot1Time.textContent = "Status: Standby";
                if (finalPhoto1)
                    finalPhoto1.src = DEFAULT_AVATAR_1;
                if (finalName1)
                    finalName1.textContent = DEFAULT_NAME_1;
                const finalMeta1 = document.getElementById("finalMeta1");
                if (finalMeta1)
                    finalMeta1.textContent = DEFAULT_META;
                const finalCardSlot1 = document.getElementById("finalCardSlot1");
                if (finalCardSlot1)
                    finalCardSlot1.classList.remove("has-photo");
                const webFinalPhoto1 = document.getElementById("webFinalPhoto1");
                if (webFinalPhoto1)
                    webFinalPhoto1.src = DEFAULT_AVATAR_1;
                const webFinalName1 = document.getElementById("webFinalName1");
                if (webFinalName1)
                    webFinalName1.textContent = DEFAULT_NAME_1;
                const webFinalMeta1 = document.getElementById("webFinalMeta1");
                if (webFinalMeta1)
                    webFinalMeta1.textContent = DEFAULT_META;
                const webFinalCardSlot1 = document.getElementById("webFinalCardSlot1");
                if (webFinalCardSlot1)
                    webFinalCardSlot1.classList.remove("has-photo");
            }
            if (slot === 2 || slot === "all") {
                try {
                    localStorage.removeItem("zantova_audience_photo_slot_2");
                }
                catch (e) { }
                if (slot2Img) {
                    slot2Img.src = "";
                    slot2Img.style.display = "none";
                }
                if (slot2Placeholder)
                    slot2Placeholder.style.display = "flex";
                if (slot2Name)
                    slot2Name.textContent = "Nama: Belum Terisi";
                if (slot2Time)
                    slot2Time.textContent = "Status: Standby";
                if (slotCard2)
                    slotCard2.classList.remove("filled");
                if (webSlot2Img) {
                    webSlot2Img.src = "";
                    webSlot2Img.style.display = "none";
                }
                if (webSlot2Placeholder)
                    webSlot2Placeholder.style.display = "flex";
                if (webSlot2Name)
                    webSlot2Name.textContent = "Nama: Belum Terisi";
                if (webSlot2Time)
                    webSlot2Time.textContent = "Status: Standby";
                if (finalPhoto2)
                    finalPhoto2.src = DEFAULT_AVATAR_2;
                if (finalName2)
                    finalName2.textContent = DEFAULT_NAME_2;
                const finalMeta2 = document.getElementById("finalMeta2");
                if (finalMeta2)
                    finalMeta2.textContent = DEFAULT_META;
                const finalCardSlot2 = document.getElementById("finalCardSlot2");
                if (finalCardSlot2)
                    finalCardSlot2.classList.remove("has-photo");
                const webFinalPhoto2 = document.getElementById("webFinalPhoto2");
                if (webFinalPhoto2)
                    webFinalPhoto2.src = DEFAULT_AVATAR_2;
                const webFinalName2 = document.getElementById("webFinalName2");
                if (webFinalName2)
                    webFinalName2.textContent = DEFAULT_NAME_2;
                const webFinalMeta2 = document.getElementById("webFinalMeta2");
                if (webFinalMeta2)
                    webFinalMeta2.textContent = DEFAULT_META;
                const webFinalCardSlot2 = document.getElementById("webFinalCardSlot2");
                if (webFinalCardSlot2)
                    webFinalCardSlot2.classList.remove("has-photo");
            }
            if (slot === "all") {
                try {
                    localStorage.removeItem("zantova_audience_photo_latest");
                    localStorage.setItem("zantova_photos_reset_trigger", Date.now().toString());
                }
                catch (e) { }
            }
            const statusBadge = document.getElementById("liveAudienceStatusBadge");
            if (statusBadge) {
                statusBadge.textContent = slot === "all" ? "Menunggu Partisipan..." : "Slot #" + slot + " Direset";
                statusBadge.style.color = "";
                statusBadge.style.borderColor = "";
            }
            if (broadcast) {
                const payload = {
                    type: "ZANTOVA_PHOTOS_RESET",
                    slot: slot,
                    timestamp: Date.now()
                };
                if (window.ZantovaSync) {
                    window.ZantovaSync.send(payload);
                }
                try {
                    const bc = new BroadcastChannel("zantova_audience_cam");
                    bc.postMessage(payload);
                }
                catch (e) { }
                try {
                    localStorage.setItem("zantova_photos_reset_event", JSON.stringify(payload));
                }
                catch (e) { }
            }
            showToast(`🗑️ Foto Mahasiswa (${slot === 'all' ? 'Semua Slot' : 'Slot #' + slot}) berhasil dihapus!`);
            playSound(360, 0.1);
        }
        window.removeAudiencePhoto = removeAudiencePhoto;
        // Listener Tombol Hapus Foto Slide 20 & Web Section 20 & Slide 03
        const btnDeletePhotoSlot1 = document.getElementById("btnDeletePhotoSlot1");
        if (btnDeletePhotoSlot1) {
            btnDeletePhotoSlot1.addEventListener("click", (e) => {
                e.stopPropagation();
                requirePresenterAccess("menghapus foto Mahasiswa 1", () => removeAudiencePhoto(1, true));
            });
        }
        const btnDeletePhotoSlot2 = document.getElementById("btnDeletePhotoSlot2");
        if (btnDeletePhotoSlot2) {
            btnDeletePhotoSlot2.addEventListener("click", (e) => {
                e.stopPropagation();
                requirePresenterAccess("menghapus foto Mahasiswa 2", () => removeAudiencePhoto(2, true));
            });
        }
        const btnDeleteAllPhotos = document.getElementById("btnDeleteAllPhotos");
        if (btnDeleteAllPhotos) {
            btnDeleteAllPhotos.addEventListener("click", (e) => {
                e.stopPropagation();
                requirePresenterAccess("menghapus seluruh foto mahasiswa", () => removeAudiencePhoto("all", true));
            });
        }
        const webBtnDeletePhotoSlot1 = document.getElementById("webBtnDeletePhotoSlot1");
        if (webBtnDeletePhotoSlot1) {
            webBtnDeletePhotoSlot1.addEventListener("click", (e) => {
                e.stopPropagation();
                requirePresenterAccess("menghapus foto Mahasiswa 1", () => removeAudiencePhoto(1, true));
            });
        }
        const webBtnDeletePhotoSlot2 = document.getElementById("webBtnDeletePhotoSlot2");
        if (webBtnDeletePhotoSlot2) {
            webBtnDeletePhotoSlot2.addEventListener("click", (e) => {
                e.stopPropagation();
                requirePresenterAccess("menghapus foto Mahasiswa 2", () => removeAudiencePhoto(2, true));
            });
        }
        const webBtnDeleteAllPhotos = document.getElementById("webBtnDeleteAllPhotos");
        if (webBtnDeleteAllPhotos) {
            webBtnDeleteAllPhotos.addEventListener("click", (e) => {
                e.stopPropagation();
                requirePresenterAccess("menghapus seluruh foto mahasiswa", () => removeAudiencePhoto("all", true));
            });
        }
        const btnDeletePhotosSlide03 = document.getElementById("btnDeletePhotosSlide03");
        if (btnDeletePhotosSlide03) {
            btnDeletePhotosSlide03.addEventListener("click", (e) => {
                e.stopPropagation();
                requirePresenterAccess("menghapus foto mahasiswa", () => removeAudiencePhoto("all", true));
            });
        }
        // Listener Tombol Relock / Reset Misi Hati Slide 21 & Web Section
        const btnRelockHeartsSlide21 = document.getElementById("btnRelockHeartsSlide21");
        if (btnRelockHeartsSlide21) {
            btnRelockHeartsSlide21.addEventListener("click", (e) => {
                e.stopPropagation();
                requirePresenterAccess("mengunci kembali hadiah & mereset misi 5.000 hati", () => {
                    if (confirm("Kunci kembali kotak hadiah dan reset misi 5.000 hati ke 0?")) {
                        if (typeof window.executeMasterResetAllDeck === "function") {
                            window.executeMasterResetAllDeck();
                        }
                    }
                });
            });
        }
        const webBtnRelockHearts = document.getElementById("webBtnRelockHearts");
        if (webBtnRelockHearts) {
            webBtnRelockHearts.addEventListener("click", (e) => {
                e.stopPropagation();
                requirePresenterAccess("mengunci kembali hadiah & mereset misi 5.000 hati", () => {
                    if (confirm("Kunci kembali kotak hadiah dan reset misi 5.000 hati ke 0?")) {
                        if (typeof window.executeMasterResetAllDeck === "function") {
                            window.executeMasterResetAllDeck();
                        }
                    }
                });
            });
        }
        // Fungsi Terpusat Penanganan Paket Remote Presenter (HP / Tablet)
        function handleIncomingPresenterPacket(data, source = "mqtt") {
            if (!data || !data.type)
                return false;
            if (!data.type.startsWith("PRESENTER_"))
                return false;
            // Sembunyikan bilah Laptop FX otomatis saat remote HP/tablet terhubung atau mengirim sinyal awal
            if (!isPresenterRemoteActive) {
                isPresenterRemoteActive = true;
                hidePresenterFxDock({ fromRemote: true });
            }
            if (data.type === "PRESENTER_CONNECTED") {
                hidePresenterFxDock({ fromRemote: true });
                broadcastPresenterState();
                return true;
            }
            else if (data.type === "PRESENTER_NAV_NEXT") {
                goToSlide(currentSlide + 1, "next");
                if (source === "mqtt")
                    showToast("Remote HP: Slide Selanjutnya ▶");
            }
            else if (data.type === "PRESENTER_NAV_PREV") {
                goToSlide(currentSlide - 1, "prev");
                if (source === "mqtt")
                    showToast("Remote HP: ◀ Slide Sebelumnya");
            }
            else if (data.type === "PRESENTER_NAV_JUMP") {
                if (typeof data.slideIndex === "number") {
                    goToSlide(data.slideIndex);
                    if (source === "mqtt")
                        showToast(`Remote HP: Membuka Slide ${data.slideIndex + 1}`);
                }
            }
            else if (data.type === "PRESENTER_TOGGLE_LASER") {
                toggleLaser();
                broadcastPresenterState();
            }
            else if (data.type === "PRESENTER_TOGGLE_SPOTLIGHT") {
                toggleSpotlight();
                broadcastPresenterState();
            }
            else if (data.type === "PRESENTER_TOGGLE_DRAW") {
                toggleDrawingMode();
                broadcastPresenterState();
            }
            else if (data.type === "PRESENTER_CLEAR_DRAW") {
                clearDrawings();
                if (source === "mqtt")
                    showToast("Remote HP: Coretan Layar Dihapus");
            }
            else if (data.type === "PRESENTER_TOGGLE_LOUPE") {
                toggleLoupe();
                broadcastPresenterState();
            }
            else if (data.type === "PRESENTER_TRIGGER_HYPE") {
                triggerHypeConfetti();
                if (source === "mqtt")
                    showToast("Remote HP: 🎉 Hype Selebrasi!");
            }
            else if (data.type === "PRESENTER_TOGGLE_BLACKOUT") {
                toggleBlackout();
                broadcastPresenterState();
            }
            else if (data.type === "PRESENTER_TOGGLE_WHITEOUT") {
                toggleWhiteout();
                broadcastPresenterState();
            }
            else if (data.type === "PRESENTER_CYCLE_TRANSITION") {
                cycleSlideTransition();
                broadcastPresenterState();
            }
            else if (data.type === "PRESENTER_TOGGLE_VIDEO") {
                toggleDeckVideo();
                if (source === "mqtt")
                    showToast("Remote HP: 🎬 Putar/Jeda Video");
            }
            else if (data.type === "PRESENTER_TOGGLE_TIMER") {
                toggleFxTimer();
                broadcastPresenterState();
            }
            else if (data.type === "PRESENTER_RESET_TIMER") {
                resetFxTimer();
                broadcastPresenterState();
            }
            else if (data.type === "PRESENTER_REQUEST_STATE") {
                broadcastPresenterState();
            }
            else if (data.type === "PRESENTER_TOGGLE_DOCK") {
                togglePresenterFxDock();
            }
            return true;
        }
        // 1. ZantovaSync Real-Time Bridge (Cloud MQTT + BroadcastChannel + LocalStorage)
        if (window.ZantovaSync) {
            window.ZantovaSync.init({
                onMessage: (data) => {
                    if (!data)
                        return;
                    if (handleIncomingPresenterPacket(data, "mqtt"))
                        return;
                    if (data.type === "ZANTOVA_AUDIENCE_PHOTO") {
                        applyAudiencePhoto(data);
                    }
                    else if (data.type === "ZANTOVA_PHOTOS_RESET") {
                        removeAudiencePhoto(data.slot || "all", false);
                    }
                    else if (data.type === "ZANTOVA_AUDIENCE_QUESTION") {
                        addAudienceQuestion(data);
                    }
                    else if (data.type === "ZANTOVA_HEART_TAP") {
                        if (typeof window.receiveGiftHeartTap === "function") {
                            window.receiveGiftHeartTap(data.amount || 1);
                        }
                    }
                }
            });
        }
        // 2. BroadcastChannel Listener (Cross-Tab Local)
        try {
            const bc = new BroadcastChannel("zantova_audience_cam");
            bc.onmessage = (event) => {
                if (event.data) {
                    const data = event.data;
                    if (handleIncomingPresenterPacket(data, "local"))
                        return;
                    if (data.type === "ZANTOVA_AUDIENCE_PHOTO") {
                        applyAudiencePhoto(data);
                    }
                    else if (data.type === "ZANTOVA_PHOTOS_RESET") {
                        removeAudiencePhoto(data.slot || "all", false);
                    }
                    else if (data.type === "ZANTOVA_AUDIENCE_QUESTION") {
                        addAudienceQuestion(data);
                    }
                    else if (data.type === "ZANTOVA_HEART_TAP") {
                        if (typeof window.receiveGiftHeartTap === "function") {
                            window.receiveGiftHeartTap(data.amount || 1);
                        }
                    }
                }
            };
        }
        catch (e) {
            console.log("BroadcastChannel listener error:", e);
        }
        // LocalStorage Event Listener
        window.addEventListener("storage", (e) => {
            if (e.key === "zantova_sync_storage_packet" && e.newValue) {
                try {
                    const data = JSON.parse(e.newValue);
                    if (data)
                        handleIncomingPresenterPacket(data, "storage");
                }
                catch (err) { }
            }
            else if (e.key && e.key.startsWith("zantova_audience_photo")) {
                try {
                    const data = JSON.parse(e.newValue);
                    if (data && data.type === "ZANTOVA_AUDIENCE_PHOTO") {
                        applyAudiencePhoto(data);
                    }
                }
                catch (err) { }
            }
            else if (e.key === "zantova_photos_reset_trigger" || e.key === "zantova_photos_reset_event") {
                removeAudiencePhoto("all", false);
            }
            else if (e.key === "zantova_audience_question_latest" && e.newValue) {
                try {
                    const qData = JSON.parse(e.newValue);
                    if (qData && qData.type === "ZANTOVA_AUDIENCE_QUESTION") {
                        addAudienceQuestion(qData);
                    }
                }
                catch (err) { }
            }
            else if (e.key === "zantova_audience_heart_stream" && e.newValue) {
                try {
                    const hData = JSON.parse(e.newValue);
                    if (hData && hData.type === "ZANTOVA_HEART_TAP") {
                        if (typeof window.receiveGiftHeartTap === "function") {
                            window.receiveGiftHeartTap(hData.amount || 1);
                        }
                    }
                }
                catch (err) { }
            }
        });
        // Check for existing photos on startup
        try {
            const p1 = localStorage.getItem("zantova_audience_photo_slot_1");
            if (p1) {
                applyAudiencePhoto(JSON.parse(p1));
            }
            else {
                removeAudiencePhoto(1, false);
            }
            const p2 = localStorage.getItem("zantova_audience_photo_slot_2");
            if (p2) {
                applyAudiencePhoto(JSON.parse(p2));
            }
            else {
                removeAudiencePhoto(2, false);
            }
        }
        catch (err) { }
        // Presenter Backup Controls: Demo Simulation
        const demoBtn = document.getElementById("btnDemoSimulate");
        if (demoBtn) {
            demoBtn.addEventListener("click", () => {
                const sample1 = {
                    type: "ZANTOVA_AUDIENCE_PHOTO",
                    slot: 1,
                    name: "Rizky Pratama - Teknik Informatika '23",
                    photo: "assets/avatar-founder-ceo.jpg",
                    timestamp: new Date().toLocaleTimeString("id-ID")
                };
                const sample2 = {
                    type: "ZANTOVA_AUDIENCE_PHOTO",
                    slot: 2,
                    name: "Siti Sarah - Desain Komunikasi Visual '24",
                    photo: "assets/avatar-cpo.svg",
                    timestamp: new Date().toLocaleTimeString("id-ID")
                };
                applyAudiencePhoto(sample1);
                applyAudiencePhoto(sample2);
                alert("Simulasi Berhasil: 2 Rekan Mahasiswa telah terdaftar dan fotonya disematkan ke slide penutup!");
            });
        }
        // Laptop Webcam Backup
        const webcamBtn = document.getElementById("btnWebcamLaptop");
        if (webcamBtn) {
            webcamBtn.addEventListener("click", async () => {
                try {
                    const stream = await navigator.mediaDevices.getUserMedia({ video: true, audio: false });
                    const card1 = document.getElementById("finalCardSlot1");
                    const slot = (!card1 || !card1.classList.contains("has-photo")) ? 1 : 2;
                    const name = prompt("Masukkan Nama Mahasiswa #" + slot + ":", "Mahasiswa #" + slot) || ("Mahasiswa #" + slot);
                    // Create quick snapshot video
                    const tempVid = document.createElement("video");
                    tempVid.srcObject = stream;
                    tempVid.autoplay = true;
                    tempVid.muted = true;
                    tempVid.playsInline = true;
                    tempVid.onloadedmetadata = () => {
                        setTimeout(() => {
                            const c = document.createElement("canvas");
                            const sz = Math.min(tempVid.videoWidth, tempVid.videoHeight);
                            c.width = sz;
                            c.height = sz;
                            const ctx = c.getContext("2d");
                            ctx.translate(sz, 0);
                            ctx.scale(-1, 1);
                            ctx.drawImage(tempVid, (tempVid.videoWidth - sz) / 2, (tempVid.videoHeight - sz) / 2, sz, sz, 0, 0, sz, sz);
                            const url = c.toDataURL("image/jpeg", 0.85);
                            stream.getTracks().forEach(t => t.stop());
                            applyAudiencePhoto({
                                type: "ZANTOVA_AUDIENCE_PHOTO",
                                slot: slot,
                                name: name,
                                photo: url,
                                timestamp: new Date().toLocaleTimeString("id-ID")
                            });
                        }, 800);
                    };
                }
                catch (e) {
                    alert("Tidak dapat mengakses kamera laptop: " + e.message);
                }
            });
        }
        // Laptop File Input Backup
        const fileInput = document.getElementById("laptopFileInput");
        if (fileInput) {
            fileInput.addEventListener("change", (e) => {
                const file = e.target.files[0];
                if (!file)
                    return;
                const reader = new FileReader();
                reader.onload = (evt) => {
                    const card1 = document.getElementById("finalCardSlot1");
                    const slot = (!card1 || !card1.classList.contains("has-photo")) ? 1 : 2;
                    const name = prompt("Masukkan Nama Mahasiswa #" + slot + ":", "Mahasiswa #" + slot) || ("Mahasiswa #" + slot);
                    applyAudiencePhoto({
                        type: "ZANTOVA_AUDIENCE_PHOTO",
                        slot: slot,
                        name: name,
                        photo: evt.target.result,
                        timestamp: new Date().toLocaleTimeString("id-ID")
                    });
                };
                reader.readAsDataURL(file);
            });
        }
    }
    /* =========================================================
       MYSTERY GIFT BOX & 5.000 HEARTS REVEAL SYSTEM (SLIDE 20)
       ========================================================= */
    const GIFT_TARGET_HEARTS = 5000;
    let giftHeartsCount = 0;
    let isGiftUnlocked = false;
    // KODE PIN RAHASIA PRESENTER UNTUK RESET TOTAL SELURUH HATI (HANYA DIMILIKI PRESENTER)
    const MASTER_RESET_ACCESS_CODES = ["04102006", "19082008"];
    /* SINKRONISASI SLIDE 21 (TANYA JAWAB AUDIENS) DENGAN 5.000 HATI SLIDE 20 */
    function updateSlide21QaSync(count) {
        const isCompleted = count >= GIFT_TARGET_HEARTS;
        const formatted = count.toLocaleString("id-ID");
        const qaReqBadge = document.getElementById("qaHeartsRequirementBadge");
        const webQaReqBadge = document.getElementById("webQaHeartsRequirementBadge");
        const qaEmptyTitle = document.getElementById("qaEmptyTitle");
        const webQaEmptyTitle = document.getElementById("webQaEmptyTitle");
        const qaEmptyDesc = document.getElementById("qaEmptyDesc");
        const webQaEmptyDesc = document.getElementById("webQaEmptyDesc");
        const qaMiniQrLabel = document.getElementById("qaMiniQrLabel");
        const webQaMiniQrLabel = document.getElementById("webQaMiniQrLabel");
        if (isCompleted) {
            if (qaReqBadge) {
                qaReqBadge.className = "qa-stat-pill stat-green";
                qaReqBadge.innerHTML = "✅ Syarat 5.000 Hati Terpenuhi — Forum Tanya Jawab Terbuka";
            }
            if (webQaReqBadge) {
                webQaReqBadge.className = "qa-stat-pill stat-green";
                webQaReqBadge.innerHTML = "✅ Syarat 5.000 Hati Terpenuhi — Forum Tanya Jawab Terbuka";
            }
            if (qaEmptyTitle)
                qaEmptyTitle.textContent = "🎉 5.000 Hati Telah Terpenuhi! Menunggu Pertanyaan Masuk...";
            if (webQaEmptyTitle)
                webQaEmptyTitle.textContent = "🎉 5.000 Hati Telah Terpenuhi! Menunggu Pertanyaan Masuk...";
            if (qaEmptyDesc) {
                qaEmptyDesc.innerHTML = "Misi 5.000 hati dari slide sebelumnya telah tercapai! Rekan mahasiswa tidak perlu tap hati lagi, silakan langsung scan QR dan ajukan pertanyaan Anda melalui smartphone.";
            }
            if (webQaEmptyDesc) {
                webQaEmptyDesc.innerHTML = "Misi 5.000 hati dari slide sebelumnya telah tercapai! Rekan mahasiswa tidak perlu tap hati lagi, silakan langsung scan QR dan ajukan pertanyaan Anda melalui smartphone.";
            }
            if (qaMiniQrLabel)
                qaMiniQrLabel.textContent = "📱 Scan untuk Langsung Menulis Pertanyaan";
            if (webQaMiniQrLabel)
                webQaMiniQrLabel.textContent = "📱 Scan untuk Langsung Menulis Pertanyaan";
        }
        else {
            if (qaReqBadge) {
                qaReqBadge.className = "qa-stat-pill stat-purple";
                qaReqBadge.innerHTML = `❤️ Progress: ${formatted} / 5.000 Hati (Sinkron Slide 21)`;
            }
            if (webQaReqBadge) {
                webQaReqBadge.className = "qa-stat-pill stat-purple";
                webQaReqBadge.innerHTML = `❤️ Progress: ${formatted} / 5.000 Hati (Sinkron Slide 21)`;
            }
            if (qaEmptyTitle)
                qaEmptyTitle.textContent = `Menunggu 5.000 Hati Terkumpul (${formatted} / 5.000 ❤️)...`;
            if (webQaEmptyTitle)
                webQaEmptyTitle.textContent = `Menunggu 5.000 Hati Terkumpul (${formatted} / 5.000 ❤️)...`;
            if (qaEmptyDesc) {
                qaEmptyDesc.innerHTML = `Target 5.000 hati sedang berjalan di Slide 21 (terkumpul <strong>${formatted}</strong> / 5.000 ❤️). Begitu slide sebelumnya mencapai 5.000, forum tanya jawab ini akan otomatis aktif tanpa perlu tap hati lagi!`;
            }
            if (webQaEmptyDesc) {
                webQaEmptyDesc.innerHTML = `Target 5.000 hati sedang berjalan di Slide 21 (terkumpul <strong>${formatted}</strong> / 5.000 ❤️). Begitu slide sebelumnya mencapai 5.000, forum tanya jawab ini akan otomatis aktif tanpa perlu tap hati lagi!`;
            }
            if (qaMiniQrLabel)
                qaMiniQrLabel.textContent = "📱 Scan untuk Tap Hati Bersama & Bertanya";
            if (webQaMiniQrLabel)
                webQaMiniQrLabel.textContent = "📱 Scan untuk Tap Hati Bersama & Bertanya";
        }
    }
    function initGiftBoxRevealSystem() {
        try {
            const saved = localStorage.getItem("zantova_gift_hearts_count");
            giftHeartsCount = parseInt(saved || "0", 10);
            if (isNaN(giftHeartsCount) || giftHeartsCount < 0)
                giftHeartsCount = 0;
        }
        catch (e) {
            giftHeartsCount = 0;
        }
        const giftLockedStage = document.getElementById("giftLockedStage");
        const giftUnlockedStage = document.getElementById("giftUnlockedStage");
        const giftCurrentCount = document.getElementById("giftCurrentCount");
        const giftProgressBar = document.getElementById("giftProgressBar");
        const giftStatusLabel = document.getElementById("giftStatusLabel");
        const giftBoxEmoji = document.getElementById("giftBoxEmoji");
        const giftLockBadge = document.getElementById("giftLockBadge");
        const giftBoxCard = document.getElementById("giftBoxCard");
        const webGiftLockedStage = document.getElementById("webGiftLockedStage");
        const webGiftUnlockedStage = document.getElementById("webGiftUnlockedStage");
        const webGiftCurrentCount = document.getElementById("webGiftCurrentCount");
        const webGiftProgressBar = document.getElementById("webGiftProgressBar");
        const webGiftStatusLabel = document.getElementById("webGiftStatusLabel");
        const webGiftBoxEmoji = document.getElementById("webGiftBoxEmoji");
        const webGiftLockBadge = document.getElementById("webGiftLockBadge");
        const webGiftBoxCard = document.getElementById("webGiftBoxCard");
        // Master Reset Modal Elements
        const masterResetModal = document.getElementById("masterResetModal");
        const masterResetPinInput = document.getElementById("masterResetPinInput");
        const masterResetErrorMsg = document.getElementById("masterResetErrorMsg");
        const btnConfirmMasterReset = document.getElementById("btnConfirmMasterReset");
        const btnCancelMasterReset = document.getElementById("btnCancelMasterReset");
        function spawnDeckHeart(amount = 1) {
            const visualTargets = [
                document.querySelector("#giftBoxCard .gift-box-visual"),
                document.querySelector("#webGiftBoxCard .gift-box-visual")
            ].filter(Boolean);
            const emojis = ["❤️", "💖", "💕", "💓", "💗", "✨", "💞"];
            visualTargets.forEach(target => {
                for (let i = 0; i < Math.min(4, amount); i++) {
                    const el = document.createElement("div");
                    el.className = "floating-deck-heart";
                    el.textContent = emojis[Math.floor(Math.random() * emojis.length)];
                    const tx = (Math.random() - 0.5) * 80;
                    const rot = (Math.random() - 0.5) * 50;
                    el.style.setProperty("--tx", tx + "px");
                    el.style.setProperty("--rot", rot + "deg");
                    el.style.left = "calc(50% - 12px)";
                    el.style.top = "20%";
                    target.appendChild(el);
                    setTimeout(() => el.remove(), 1400);
                }
            });
        }
        function playVictoryFanfare() {
            if (!isSoundActive)
                return;
            const notes = [523.25, 659.25, 783.99, 1046.50, 1318.51];
            notes.forEach((freq, idx) => {
                setTimeout(() => playSound(freq, 0.22), idx * 90);
            });
        }
        function unlockGiftBox(immediate = false) {
            isGiftUnlocked = true;
            if (immediate) {
                if (giftLockedStage)
                    giftLockedStage.style.display = "none";
                if (giftUnlockedStage)
                    giftUnlockedStage.style.display = "block";
                if (webGiftLockedStage)
                    webGiftLockedStage.style.display = "none";
                if (webGiftUnlockedStage)
                    webGiftUnlockedStage.style.display = "block";
                if (typeof adjustSlideScale === "function")
                    adjustSlideScale();
                return;
            }
            // Animate box opening
            if (giftBoxCard)
                giftBoxCard.classList.add("gift-opening");
            if (webGiftBoxCard)
                webGiftBoxCard.classList.add("gift-opening");
            if (giftBoxEmoji)
                giftBoxEmoji.textContent = "🎊";
            if (webGiftBoxEmoji)
                webGiftBoxEmoji.textContent = "🎊";
            if (giftLockBadge)
                giftLockBadge.textContent = "🔓";
            if (webGiftLockBadge)
                webGiftLockBadge.textContent = "🔓";
            playVictoryFanfare();
            showToast("🎉 5.000 HATI TERPENUHI! KOTAK HADIAH TERBUKA!");
            setTimeout(() => {
                if (giftLockedStage)
                    giftLockedStage.style.display = "none";
                if (giftUnlockedStage)
                    giftUnlockedStage.style.display = "block";
                if (webGiftLockedStage)
                    webGiftLockedStage.style.display = "none";
                if (webGiftUnlockedStage)
                    webGiftUnlockedStage.style.display = "block";
                if (giftBoxCard)
                    giftBoxCard.classList.remove("gift-opening");
                if (webGiftBoxCard)
                    webGiftBoxCard.classList.remove("gift-opening");
                if (typeof adjustSlideScale === "function")
                    setTimeout(adjustSlideScale, 60);
            }, 750);
            // Siarkan ke seluruh HP mahasiswa bahwa misi 5.000 hati telah tercapai
            const unlockSignal = {
                type: "ZANTOVA_HEARTS_UNLOCKED",
                totalHearts: GIFT_TARGET_HEARTS,
                timestamp: Date.now()
            };
            if (window.ZantovaSync) {
                window.ZantovaSync.send(unlockSignal);
            }
            try {
                const bc = new BroadcastChannel("zantova_audience_cam");
                bc.postMessage(unlockSignal);
            }
            catch (e) { }
        }
        function updateGiftUI() {
            const pct = Math.min(100, (giftHeartsCount / GIFT_TARGET_HEARTS) * 100);
            const formatted = giftHeartsCount.toLocaleString("id-ID");
            if (giftCurrentCount)
                giftCurrentCount.textContent = formatted;
            if (webGiftCurrentCount)
                webGiftCurrentCount.textContent = formatted;
            if (giftProgressBar)
                giftProgressBar.style.width = pct + "%";
            if (webGiftProgressBar)
                webGiftProgressBar.style.width = pct + "%";
            let label = "Menunggu kiriman hati dari para mahasiswa di ruangan...";
            if (giftHeartsCount >= GIFT_TARGET_HEARTS) {
                label = "🎉 5.000 Hati Berhasil Terkumpul! Kotak Hadiah Terbuka!";
            }
            else if (giftHeartsCount > 0) {
                label = `Terkumpul ${formatted} dari 5.000 hati! Terus tap untuk membuka kotak hadiah!`;
            }
            if (giftStatusLabel)
                giftStatusLabel.textContent = label;
            if (webGiftStatusLabel)
                webGiftStatusLabel.textContent = label;
            // SINKRONISASI SLIDE 21 (TANYA JAWAB) DENGAN 5.000 HATI SLIDE 20
            updateSlide21QaSync(giftHeartsCount);
        }
        window.receiveGiftHeartTap = function (amount = 1) {
            if (isGiftUnlocked) {
                spawnDeckHeart(1);
                return;
            }
            giftHeartsCount = Math.min(GIFT_TARGET_HEARTS, giftHeartsCount + amount);
            try {
                localStorage.setItem("zantova_gift_hearts_count", giftHeartsCount);
            }
            catch (e) { }
            spawnDeckHeart(amount);
            playSound(520 + Math.min(giftHeartsCount * 0.45, 450), 0.05);
            updateGiftUI();
            if (giftHeartsCount >= GIFT_TARGET_HEARTS) {
                unlockGiftBox(false);
            }
        };
        /* =========================================================
           SISTEM KODE AKSES RESET PRESENTER (LAPTOP TO ALL PHONES)
           ========================================================= */
        function openMasterResetModal() {
            if (!masterResetModal)
                return;
            if (masterResetPinInput) {
                masterResetPinInput.value = "";
            }
            if (masterResetErrorMsg) {
                masterResetErrorMsg.style.display = "none";
            }
            masterResetModal.style.display = "flex";
            setTimeout(() => {
                if (masterResetPinInput)
                    masterResetPinInput.focus();
            }, 60);
        }
        function closeMasterResetModal() {
            if (masterResetModal)
                masterResetModal.style.display = "none";
        }
        function executeMasterResetAll() {
            giftHeartsCount = 0;
            isGiftUnlocked = false;
            // 1. Simpan state lokal di laptop presenter
            try {
                localStorage.setItem("zantova_gift_hearts_count", "0");
                localStorage.setItem("zantova_user_hearts", "0");
                localStorage.setItem("zantova_hearts_reset_trigger", Date.now().toString());
                localStorage.removeItem("zantova_last_user_tap_time");
            }
            catch (e) { }
            // 2. Siarkan sinyal reset ke SELURUH HP MAHASISWA yang terhubung
            const resetSignal = {
                type: "ZANTOVA_HEARTS_RESET",
                targetHearts: GIFT_TARGET_HEARTS,
                resetBy: "PRESENTER_LAPTOP",
                timestamp: Date.now()
            };
            if (window.ZantovaSync) {
                window.ZantovaSync.send(resetSignal);
            }
            try {
                const bc = new BroadcastChannel("zantova_audience_cam");
                bc.postMessage(resetSignal);
            }
            catch (e) { }
            // 3. Reset seluruh foto mahasiswa di panggung dan siarkan reset foto juga!
            if (typeof window.removeAudiencePhoto === "function") {
                window.removeAudiencePhoto("all", true);
            }
            // 4. Reset visual elemen di panggung
            if (giftBoxEmoji)
                giftBoxEmoji.textContent = "🎁";
            if (webGiftBoxEmoji)
                webGiftBoxEmoji.textContent = "🎁";
            if (giftLockBadge)
                giftLockBadge.textContent = "🔒";
            if (webGiftLockBadge)
                webGiftLockBadge.textContent = "🔒";
            if (giftLockedStage)
                giftLockedStage.style.display = "flex";
            if (giftUnlockedStage)
                giftUnlockedStage.style.display = "none";
            if (webGiftLockedStage)
                webGiftLockedStage.style.display = "flex";
            if (webGiftUnlockedStage)
                webGiftUnlockedStage.style.display = "none";
            updateGiftUI();
            closeMasterResetModal();
            showToast("🔄 Seluruh 5.000 Hati & Foto Mahasiswa Direset! Sinyal reset dikirim ke seluruh HP mahasiswa.");
            playSound(320, 0.15);
            if (typeof adjustSlideScale === "function")
                setTimeout(adjustSlideScale, 60);
        }
        window.executeMasterResetAllDeck = executeMasterResetAll;
        function validateAndExecuteMasterReset() {
            const entered = (masterResetPinInput ? masterResetPinInput.value : "").trim();
            const isValid = MASTER_RESET_ACCESS_CODES.includes(entered);
            if (isValid) {
                // Berhasil verifikasi dengan PIN Administrator (Ferdinand)
                currentAuthRole = "ADMIN";
                currentAuthUser = "Ferdinand";
                try {
                    localStorage.setItem("zantova_auth_role", "ADMIN");
                    localStorage.setItem("zantova_auth_user", "Ferdinand");
                }
                catch (e) { }
                if (typeof updateAuthUI === "function")
                    updateAuthUI();
                if (masterResetErrorMsg)
                    masterResetErrorMsg.style.display = "none";
                executeMasterResetAll();
            }
            else {
                if (masterResetErrorMsg) {
                    masterResetErrorMsg.style.display = "block";
                    masterResetErrorMsg.textContent = "❌ PIN Administrator salah! Hak akses reset panggung khusus Ferdinand.";
                }
                if (masterResetPinInput) {
                    masterResetPinInput.focus();
                    masterResetPinInput.select();
                }
                playSound(240, 0.12);
            }
        }
        // Modal Events
        if (btnConfirmMasterReset) {
            btnConfirmMasterReset.addEventListener("click", validateAndExecuteMasterReset);
        }
        if (btnCancelMasterReset) {
            btnCancelMasterReset.addEventListener("click", closeMasterResetModal);
        }
        if (masterResetPinInput) {
            masterResetPinInput.addEventListener("keydown", (e) => {
                if (e.key === "Enter") {
                    e.preventDefault();
                    validateAndExecuteMasterReset();
                }
                else if (e.key === "Escape") {
                    closeMasterResetModal();
                }
            });
        }
        if (masterResetModal) {
            masterResetModal.addEventListener("click", (e) => {
                if (e.target === masterResetModal)
                    closeMasterResetModal();
            });
        }
        // Presenter Action Buttons
        const btnAdd50 = document.getElementById("btnGiftAdd50Hearts");
        if (btnAdd50)
            btnAdd50.addEventListener("click", () => window.receiveGiftHeartTap && window.receiveGiftHeartTap(50));
        const webBtnAdd50 = document.getElementById("webBtnGiftAdd50Hearts");
        if (webBtnAdd50)
            webBtnAdd50.addEventListener("click", () => window.receiveGiftHeartTap && window.receiveGiftHeartTap(50));
        const btnAdd100 = document.getElementById("btnGiftAdd100Hearts");
        if (btnAdd100)
            btnAdd100.addEventListener("click", () => window.receiveGiftHeartTap && window.receiveGiftHeartTap(100));
        const webBtnAdd100 = document.getElementById("webBtnGiftAdd100Hearts");
        if (webBtnAdd100)
            webBtnAdd100.addEventListener("click", () => window.receiveGiftHeartTap && window.receiveGiftHeartTap(100));
        const btnAdd500 = document.getElementById("btnGiftAdd500Hearts");
        if (btnAdd500)
            btnAdd500.addEventListener("click", () => window.receiveGiftHeartTap && window.receiveGiftHeartTap(500));
        const webBtnAdd500 = document.getElementById("webBtnGiftAdd500Hearts");
        if (webBtnAdd500)
            webBtnAdd500.addEventListener("click", () => window.receiveGiftHeartTap && window.receiveGiftHeartTap(500));
        const btnAdd1000 = document.getElementById("btnGiftAdd1000Hearts");
        if (btnAdd1000)
            btnAdd1000.addEventListener("click", () => window.receiveGiftHeartTap && window.receiveGiftHeartTap(1000));
        const webBtnAdd1000 = document.getElementById("webBtnGiftAdd1000Hearts");
        if (webBtnAdd1000)
            webBtnAdd1000.addEventListener("click", () => window.receiveGiftHeartTap && window.receiveGiftHeartTap(1000));
        const btnUnlock = document.getElementById("btnGiftInstantUnlock");
        if (btnUnlock)
            btnUnlock.addEventListener("click", () => {
                giftHeartsCount = GIFT_TARGET_HEARTS;
                try {
                    localStorage.setItem("zantova_gift_hearts_count", giftHeartsCount);
                }
                catch (e) { }
                updateGiftUI();
                unlockGiftBox(false);
            });
        const webBtnUnlock = document.getElementById("webBtnGiftInstantUnlock");
        if (webBtnUnlock)
            webBtnUnlock.addEventListener("click", () => {
                giftHeartsCount = GIFT_TARGET_HEARTS;
                try {
                    localStorage.setItem("zantova_gift_hearts_count", giftHeartsCount);
                }
                catch (e) { }
                updateGiftUI();
                unlockGiftBox(false);
            });
        // Trigger Master Reset with PIN verification
        const btnMasterReset = document.getElementById("btnGiftMasterReset");
        if (btnMasterReset)
            btnMasterReset.addEventListener("click", openMasterResetModal);
        const webBtnMasterReset = document.getElementById("webBtnGiftMasterReset");
        if (webBtnMasterReset)
            webBtnMasterReset.addEventListener("click", openMasterResetModal);
        const btnRelock = document.getElementById("btnGiftRelock");
        if (btnRelock)
            btnRelock.addEventListener("click", openMasterResetModal);
        const webBtnRelock = document.getElementById("webBtnGiftRelock");
        if (webBtnRelock)
            webBtnRelock.addEventListener("click", openMasterResetModal);
        // Initial setup
        updateGiftUI();
        if (giftHeartsCount >= GIFT_TARGET_HEARTS) {
            unlockGiftBox(true);
        }
        else {
            if (giftLockedStage)
                giftLockedStage.style.display = "flex";
            if (giftUnlockedStage)
                giftUnlockedStage.style.display = "none";
            if (webGiftLockedStage)
                webGiftLockedStage.style.display = "flex";
            if (webGiftUnlockedStage)
                webGiftUnlockedStage.style.display = "none";
        }
    }
    /* =========================================================
       LIVE AUDIENCE Q&A (TANYA JAWAB MAHASISWA 1.000 HATI)
       ========================================================= */
    let audienceQuestions = [];
    let activeQaFilter = "all";
    function escapeHtml(str) {
        return (str || "").replace(/[&<>"']/g, function (m) {
            return {
                "&": "&amp;",
                "<": "&lt;",
                ">": "&gt;",
                "\"": "&quot;",
                "'": "&#039;"
            }[m];
        });
    }
    function renderAudienceQuestions() {
        const pptGrid = document.getElementById("qaQuestionsGrid");
        const pptEmpty = document.getElementById("qaEmptyState");
        const pptCount = document.getElementById("qaCountBadge");
        const webGrid = document.getElementById("webQaQuestionsGrid");
        const webEmpty = document.getElementById("webQaEmptyState");
        const webCount = document.getElementById("webQaCountBadge");
        const totalQ = audienceQuestions.length;
        if (pptCount)
            pptCount.textContent = `💬 ${totalQ} Pertanyaan Masuk`;
        if (webCount)
            webCount.textContent = `💬 ${totalQ} Pertanyaan Masuk`;
        const filtered = audienceQuestions.filter(q => {
            if (activeQaFilter === "unanswered")
                return !q.isAnswered;
            if (activeQaFilter === "highlighted")
                return !!q.isHighlighted;
            return true;
        });
        const hasFilteredQuestions = filtered.length > 0;
        // PPT Slide 21
        if (pptEmpty && pptGrid) {
            pptEmpty.style.display = totalQ === 0 ? "flex" : "none";
            pptGrid.style.display = totalQ === 0 ? "none" : "grid";
            pptGrid.innerHTML = "";
            if (hasFilteredQuestions) {
                filtered.forEach(q => pptGrid.appendChild(createQuestionCard(q, false)));
            }
            else if (totalQ > 0) {
                pptGrid.innerHTML = `<div style="grid-column: 1/-1; text-align: center; color: #94A3B8; padding: 20px; font-size: 13px;">Tidak ada pertanyaan pada filter ini.</div>`;
            }
        }
        // Web Scroll View Section 21
        if (webEmpty && webGrid) {
            webEmpty.style.display = totalQ === 0 ? "flex" : "none";
            webGrid.style.display = totalQ === 0 ? "none" : "grid";
            webGrid.innerHTML = "";
            if (hasFilteredQuestions) {
                filtered.forEach(q => webGrid.appendChild(createQuestionCard(q, true)));
            }
            else if (totalQ > 0) {
                webGrid.innerHTML = `<div style="grid-column: 1/-1; text-align: center; color: #94A3B8; padding: 20px; font-size: 13px;">Tidak ada pertanyaan pada filter ini.</div>`;
            }
        }
        // Auto-fit scale check jika presenter berada di slide 21
        if (typeof adjustSlideScale === "function") {
            setTimeout(adjustSlideScale, 30);
        }
    }
    function createQuestionCard(q, isWeb = false) {
        const card = document.createElement("div");
        card.className = "qa-card" + (q.isHighlighted ? " highlighted" : "") + (q.isAnswered ? " answered" : "");
        card.dataset.id = q.id;
        const initial = (q.name || "M").trim().charAt(0).toUpperCase();
        card.innerHTML = `
            <div class="qa-card-header">
                <div class="qa-author-group">
                    <div class="qa-author-avatar">${escapeHtml(initial)}</div>
                    <div class="qa-author-details">
                        <div class="qa-author-name">${escapeHtml(q.name)}</div>
                        <div class="qa-time-meta">${escapeHtml(q.timestamp || "Baru Saja")} • Misi 1.000 ❤️</div>
                    </div>
                </div>
                <div class="qa-badges-row">
                    <span class="qa-heart-badge">❤️ 1.000</span>
                    <span class="qa-cat-badge">#${escapeHtml(q.category || "Umum")}</span>
                </div>
            </div>
            <div class="qa-question-text">
                "${escapeHtml(q.question)}"
            </div>
            <div class="qa-card-footer">
                <span class="qa-status-tag ${q.isAnswered ? "is-answered" : ""}">
                    ${q.isAnswered ? "✓ Telah Terjawab" : (q.isHighlighted ? "✨ Sedang Disorot" : "⏳ Menunggu Respon")}
                </span>
                <div class="qa-card-btns">
                    <button type="button" class="qa-card-btn qa-btn-highlight ${q.isHighlighted ? "active" : ""}" title="Sorot Pertanyaan Ini">
                        ${q.isHighlighted ? "Batal Sorot" : "✨ Sorot"}
                    </button>
                    <button type="button" class="qa-card-btn qa-btn-answer ${q.isAnswered ? "active" : ""}" title="Tandai Pertanyaan Terjawab">
                        ${q.isAnswered ? "Batal Terjawab" : "✓ Terjawab"}
                    </button>
                    <button type="button" class="qa-card-btn qa-btn-del" title="Hapus Pertanyaan">
                        🗑️
                    </button>
                </div>
            </div>
        `;
        const highlightBtn = card.querySelector(".qa-btn-highlight");
        if (highlightBtn) {
            highlightBtn.addEventListener("click", () => {
                q.isHighlighted = !q.isHighlighted;
                saveAudienceQuestions();
                renderAudienceQuestions();
                playSound(680, 0.08);
            });
        }
        const answerBtn = card.querySelector(".qa-btn-answer");
        if (answerBtn) {
            answerBtn.addEventListener("click", () => {
                q.isAnswered = !q.isAnswered;
                saveAudienceQuestions();
                renderAudienceQuestions();
                playSound(540, 0.08);
            });
        }
        const delBtn = card.querySelector(".qa-btn-del");
        if (delBtn) {
            delBtn.addEventListener("click", () => {
                audienceQuestions = audienceQuestions.filter(item => item.id !== q.id);
                saveAudienceQuestions();
                renderAudienceQuestions();
            });
        }
        return card;
    }
    function saveAudienceQuestions() {
        try {
            localStorage.setItem("zantova_audience_questions", JSON.stringify(audienceQuestions));
        }
        catch (e) { }
    }
    function addAudienceQuestion(questionData) {
        if (!questionData || !questionData.question)
            return;
        const exists = audienceQuestions.some(item => item.id === questionData.id);
        if (exists)
            return;
        audienceQuestions.unshift(questionData);
        saveAudienceQuestions();
        renderAudienceQuestions();
        playSound(880, 0.15);
        showToast(`💬 Pertanyaan masuk dari ${questionData.name}!`);
    }
    window.filterQa = function (filterType) {
        activeQaFilter = filterType;
        const allFilterBtns = document.querySelectorAll(".qa-filter-btn");
        allFilterBtns.forEach(btn => {
            btn.classList.toggle("active", btn.getAttribute("data-filter") === filterType);
        });
        renderAudienceQuestions();
        playSound(580, 0.06);
    };
    const sampleDemoQuestions = [
        {
            name: "Rizky Ramadhan - TI '23",
            question: "Bagaimana mekanisme Smart IP Shield melindungi aset kreator pemula agar tidak diplagiasi saat meluncurkan karya di pasar global?",
            category: "Teknologi & AI"
        },
        {
            name: "Anisa Putri - DKV '24",
            question: "Apakah ada proses kurasi standar kualitas sebelum seorang kreator diperbolehkan memonetisasi produk digitalnya di ZANTOVA?",
            category: "Kreator & Hak Cipta"
        },
        {
            name: "Bagus Wicaksono - Manajemen '23",
            question: "Berapa persen take-rate atau bagi hasil komisi platform ZANTOVA dibandingkan marketplace konvensional yang memotong hingga 30%?",
            category: "Model Bisnis & Profit"
        },
        {
            name: "Farhan Maulana - Sistem Informasi '23",
            question: "Apakah ZANTOVA menyediakan integrasi API langsung ke software kreasi seperti Blender, Figma, Unity, atau Unreal Engine?",
            category: "Teknologi & AI"
        },
        {
            name: "Clara Salsabila - Ilmu Komunikasi '24",
            question: "Apa strategi diferensiasi utama ZANTOVA dalam mengajak kreator lokal Indonesia beralih dari platform media sosial umum?",
            category: "Visi & Kolaborasi"
        }
    ];
    let demoIndex = 0;
    function simulateQuestion() {
        const sample = sampleDemoQuestions[demoIndex % sampleDemoQuestions.length];
        demoIndex++;
        const newPayload = {
            type: "ZANTOVA_AUDIENCE_QUESTION",
            id: "q_demo_" + Date.now() + "_" + Math.floor(Math.random() * 1000),
            name: sample.name,
            question: sample.question,
            category: sample.category,
            timestamp: new Date().toLocaleTimeString("id-ID", { hour: "2-digit", minute: "2-digit" }),
            hearts: 1000
        };
        addAudienceQuestion(newPayload);
        try {
            const bc = new BroadcastChannel("zantova_audience_cam");
            bc.postMessage(newPayload);
        }
        catch (e) { }
    }
    function initAudienceQASystem() {
        try {
            const saved = localStorage.getItem("zantova_audience_questions");
            if (saved) {
                audienceQuestions = JSON.parse(saved);
            }
        }
        catch (e) {
            audienceQuestions = [];
        }
        renderAudienceQuestions();
        updateSlide21QaSync(giftHeartsCount);
        // Bind Demo Simulate buttons
        const btnSim = document.getElementById("btnSimulateQuestion");
        if (btnSim)
            btnSim.addEventListener("click", simulateQuestion);
        const webBtnSim = document.getElementById("webBtnSimulateQuestion");
        if (webBtnSim)
            webBtnSim.addEventListener("click", simulateQuestion);
        // Bind Clear buttons
        function handleClear() {
            if (audienceQuestions.length === 0)
                return;
            if (confirm("Bersihkan semua daftar pertanyaan audiens?")) {
                audienceQuestions = [];
                saveAudienceQuestions();
                renderAudienceQuestions();
                showToast("Daftar pertanyaan telah direset.");
            }
        }
        const btnClr = document.getElementById("btnClearQuestions");
        if (btnClr)
            btnClr.addEventListener("click", handleClear);
        const webBtnClr = document.getElementById("webBtnClearQuestions");
        if (webBtnClr)
            webBtnClr.addEventListener("click", handleClear);
        // =========================================================
        // DYNAMIC QR CODE & IP HOST ENGINE (MULTI-DEVICE SCAN)
        // =========================================================
        function refreshAllAudienceQrs() {
            try {
                const camHost = window.ZantovaSync
                    ? window.ZantovaSync.getAudienceUrl("audience-cam.html")
                    : (window.location.protocol.startsWith("http") ? new URL("audience-cam.html", window.location.href).href : "audience-cam.html");
                const heartsHost = window.ZantovaSync
                    ? window.ZantovaSync.getAudienceUrl("audience-hearts.html")
                    : (window.location.protocol.startsWith("http") ? new URL("audience-hearts.html", window.location.href).href : "audience-hearts.html");
                // Ekstrak host display untuk label
                let displayHost = "10.163.6.64:5501";
                try {
                    const parsed = new URL(camHost);
                    displayHost = parsed.host;
                }
                catch (e) { }
                const hostLabels = document.querySelectorAll(".current-qr-host-label");
                hostLabels.forEach(l => l.textContent = displayHost);
                // 1. Camera Portal (Slide 03)
                const mainCamQr = document.getElementById("audienceQrImage");
                if (mainCamQr) {
                    mainCamQr.src = "https://api.qrserver.com/v1/create-qr-code/?size=320x320&data=" + encodeURIComponent(camHost);
                }
                const directCamLinks = document.querySelectorAll("#audienceCamDirectLink, .direct-cam-link");
                directCamLinks.forEach(l => l.href = camHost);
                // 2. Hearts & Q&A Portal (Slide 20 Mystery Gift & Slide 21 Q&A Board)
                const heartsQrs = document.querySelectorAll(".gift-dynamic-qr, #giftDeckQrImg, #webGiftDeckQrImg, .qa-mini-qr");
                heartsQrs.forEach(q => {
                    q.src = "https://api.qrserver.com/v1/create-qr-code/?size=180x180&data=" + encodeURIComponent(heartsHost);
                });
                const directHeartsLinks = document.querySelectorAll(".direct-hearts-link");
                directHeartsLinks.forEach(l => l.href = heartsHost);
                // 3. Presenter Remote Portal (HP & Tablet)
                const remoteHost = window.ZantovaSync
                    ? window.ZantovaSync.getAudienceUrl("presenter-remote.html")
                    : (window.location.protocol.startsWith("http") ? new URL("presenter-remote.html", window.location.href).href : "presenter-remote.html");
                const remoteQr = document.getElementById("presenterRemoteQrImg");
                if (remoteQr) {
                    remoteQr.src = "https://api.qrserver.com/v1/create-qr-code/?size=260x260&data=" + encodeURIComponent(remoteHost);
                }
                const remoteLink = document.getElementById("presenterRemoteDirectLink");
                if (remoteLink) {
                    remoteLink.href = remoteHost;
                }
            }
            catch (e) {
                console.warn("[ZantovaSync] Error refreshing QRs:", e);
            }
        }
        window.refreshAllAudienceQrs = refreshAllAudienceQrs;
        // Modal Presenter Remote HP / Tablet
        const presenterRemoteModal = document.getElementById("presenterRemoteModal");
        const closeRemoteModalBtn = document.getElementById("closeRemoteModalBtn");
        const closeRemoteBackdrop = document.getElementById("closeRemoteBackdrop");
        const btnCopyRemoteLink = document.getElementById("btnCopyRemoteLink");
        function openPresenterRemoteModal() {
            if (presenterRemoteModal) {
                presenterRemoteModal.style.display = "flex";
                refreshAllAudienceQrs();
                playSound(720, 0.08);
            }
        }
        function closePresenterRemoteModal() {
            if (presenterRemoteModal) {
                presenterRemoteModal.style.display = "none";
            }
        }
        document.querySelectorAll("#fxBtnRemote, #btnOpenRemoteTop").forEach(btn => {
            btn.addEventListener("click", (e) => {
                e.stopPropagation();
                openPresenterRemoteModal();
            });
        });
        if (closeRemoteModalBtn)
            closeRemoteModalBtn.addEventListener("click", closePresenterRemoteModal);
        if (closeRemoteBackdrop)
            closeRemoteBackdrop.addEventListener("click", closePresenterRemoteModal);
        if (btnCopyRemoteLink) {
            btnCopyRemoteLink.addEventListener("click", () => {
                const remoteLink = document.getElementById("presenterRemoteDirectLink");
                const url = remoteLink ? remoteLink.href : window.location.origin + "/presenter-remote.html";
                navigator.clipboard.writeText(url).then(() => {
                    showToast("📋 Link Remote HP berhasil disalin!");
                    playSound(880, 0.08);
                }).catch(() => {
                    prompt("Salin link remote berikut:", url);
                });
            });
        }
        // Modal Atur IP Host QR Code
        const qrHostModal = document.getElementById("qrHostModalBackdrop");
        const inputQrCustomHost = document.getElementById("inputQrCustomHost");
        const btnSaveQrHost = document.getElementById("btnSaveQrHost");
        const btnApplyAutoIp = document.getElementById("btnApplyAutoIp");
        const btnCloseQrHostModal = document.getElementById("btnCloseQrHostModal");
        const DETECTED_IP = "10.163.6.64:5501";
        const savedHost = localStorage.getItem("zantova_custom_qr_host");
        if (inputQrCustomHost) {
            inputQrCustomHost.value = savedHost || (window.location.hostname === "127.0.0.1" || window.location.hostname === "localhost" ? DETECTED_IP : window.location.host);
        }
        function openQrHostModal() {
            if (qrHostModal)
                qrHostModal.style.display = "flex";
        }
        function closeQrHostModal() {
            if (qrHostModal)
                qrHostModal.style.display = "none";
        }
        document.querySelectorAll("#btnConfigureQrHostSlide03, #btnConfigureQrHostSlide20, #btnConfigureQrHostSlide21, .btn-configure-qr-host").forEach(btn => {
            btn.addEventListener("click", (e) => {
                e.stopPropagation();
                openQrHostModal();
            });
        });
        if (btnCloseQrHostModal)
            btnCloseQrHostModal.addEventListener("click", closeQrHostModal);
        if (qrHostModal) {
            qrHostModal.addEventListener("click", (e) => {
                if (e.target === qrHostModal)
                    closeQrHostModal();
            });
        }
        if (btnApplyAutoIp) {
            btnApplyAutoIp.addEventListener("click", () => {
                if (inputQrCustomHost)
                    inputQrCustomHost.value = DETECTED_IP;
            });
        }
        if (btnSaveQrHost) {
            btnSaveQrHost.addEventListener("click", () => {
                const val = inputQrCustomHost ? inputQrCustomHost.value.trim() : "";
                if (val) {
                    localStorage.setItem("zantova_custom_qr_host", val);
                }
                else {
                    localStorage.removeItem("zantova_custom_qr_host");
                }
                refreshAllAudienceQrs();
                closeQrHostModal();
                showToast("✓ Alamat IP QR Code berhasil disimpan! QR code telah diperbarui.");
                playSound(880, 0.1);
            });
        }
        // Render awal QR code
        refreshAllAudienceQrs();
    }
    /* =========================================================
       SYSTEM RUNTIME TELEMETRY ENGINE (BERAWAL DARI SENIN 12:00 WIB)
       ========================================================= */
    function initSystemRuntimeEngine() {
        const pptDisplay = document.getElementById("pptRuntimeDisplay");
        const webDisplay = document.getElementById("webRuntimeDisplay");
        const pptPill = document.getElementById("pptSystemRuntime");
        const webPill = document.getElementById("webSystemRuntime");
        function getMondayNoon(referenceDate = new Date()) {
            const d = new Date(referenceDate);
            const day = d.getDay(); // 0 = Minggu, 1 = Senin, ..., 6 = Sabtu
            const diffDays = (day === 0 ? -6 : 1 - day);
            const monday = new Date(d);
            monday.setDate(d.getDate() + diffDays);
            monday.setHours(12, 0, 0, 0); // Pukul 12:00:00 siang
            return monday;
        }
        function updateRuntimeDisplay() {
            const now = new Date();
            const start = getMondayNoon(now);
            let diffMs = now.getTime() - start.getTime();
            if (diffMs < 0) {
                const prevMonday = new Date(start);
                prevMonday.setDate(prevMonday.getDate() - 7);
                diffMs = Math.max(0, now.getTime() - prevMonday.getTime());
            }
            const days = Math.floor(diffMs / (1000 * 60 * 60 * 24));
            diffMs -= days * (1000 * 60 * 60 * 24);
            const hours = Math.floor(diffMs / (1000 * 60 * 60));
            diffMs -= hours * (1000 * 60 * 60);
            const minutes = Math.floor(diffMs / (1000 * 60));
            diffMs -= minutes * (1000 * 60);
            const seconds = Math.floor(diffMs / 1000);
            const pad = (num) => String(num).padStart(2, "0");
            const formatted = `${days}d ${pad(hours)}h ${pad(minutes)}m ${pad(seconds)}s`;
            if (pptDisplay)
                pptDisplay.textContent = formatted;
            if (webDisplay)
                webDisplay.textContent = formatted;
        }
        updateRuntimeDisplay();
        setInterval(updateRuntimeDisplay, 1000);
        const onPillClick = () => {
            const now = new Date();
            const start = getMondayNoon(now);
            const dateText = start.toLocaleDateString("id-ID", {
                weekday: "long",
                day: "numeric",
                month: "long",
                year: "numeric"
            });
            showToast(`⏱️ System Runtime: Aktif berjalan sejak ${dateText} pukul 12:00 WIB (Uptime 100%)`);
            playSound(600, 0.08);
        };
        if (pptPill)
            pptPill.addEventListener("click", onPillClick);
        if (webPill)
            webPill.addEventListener("click", onPillClick);
    }
    initPresenterAuthSystem();
    initInteractiveDeckSystem();
    initGiftBoxRevealSystem();
    initAudienceQASystem();
    initSystemRuntimeEngine();
    initSlideVideoShowcase();
    buildSlideDots();
    buildOverviewGrid();
    // Auto-fit listener saat ukuran jendela browser atau fullscreen berubah
    window.addEventListener("resize", adjustSlideScale, { passive: true });
    document.addEventListener("fullscreenchange", () => setTimeout(adjustSlideScale, 100));
    // Periksa apakah ada hash langsung ke slide di URL (misal #slide-3)
    const hash = window.location.hash;
    if (hash && hash.startsWith("#slide-")) {
        const parsed = parseInt(hash.replace("#slide-", ""), 10);
        if (!isNaN(parsed) && parsed >= 1 && parsed <= totalSlides) {
            startPresentation(parsed - 1);
        }
    }
})();
//# sourceMappingURL=script.js.map
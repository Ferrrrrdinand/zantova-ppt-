/**
 * ==============================================================================
 * PRESENTER REMOTE CONTROLLER (TYPESCRIPT)
 * ==============================================================================
 * Kontroler remote kendali slide nirkabel untuk smartphone presenter:
 * Navigasi slide, laser virtual, spotlight, canvas annotation, timer, blackout,
 * dan sinkronisasi status bidireksional via ZantovaSync.
 */

(function (): void {
    "use strict";

    // State Remote
    let currentSlide: number = 0;
    const totalSlides: number = 24;
    let slideTitle: string = "01 / Sampul: ZANTOVA";
    let isLaser: boolean = false;
    let isSpotlight: boolean = false;
    let isDraw: boolean = false;
    let isLoupe: boolean = false;
    let isBlackout: boolean = false;
    let isTimerRunning: boolean = false;
    let timerSeconds: number = 0;
    let timerInterval: any = null;

    const SLIDE_TITLES: string[] = [
        "01 / Sampul: ZANTOVA",
        "02 / Tim Presentasi: Anggota Kelompok",
        "03 / Interaktif: Live Selfie Mahasiswa",
        "04 / Titik Awal: Dilema Kreator",
        "05 / Masalah: Tiga Friksi Utama",
        "06 / Peluang: Potensi Pasar Global",
        "07 / Gagasan Utama: Memperkenalkan ZANTOVA",
        "08 / Showcase Video: ZANTOVA in Action",
        "09 / Kerangka: Analisis 5W + 1H",
        "10 / Cara Kerja: Alur Terpadu 7 Tahap",
        "11 / Produk: Rangkaian Modul Kreator",
        "12 / Ekosistem: Jaringan Saling Menguatkan",
        "13 / Target Pasar: Segmen Pengguna",
        "14 / Model Bisnis: Monetisasi Terukur",
        "15 / Kanvas Bisnis: Grafik BMC",
        "16 / Analisis SWOT: Kekuatan, Kelemahan, Peluang & Ancaman",
        "17 / Lean Canvas: 9 Kerangka Model Startup",
        "18 / Keuangan: Memecah Modal Hingga Profit",
        "19 / Keunggulan: Dialog Keunggulan ZANTOVA",
        "20 / Keunggulan: 5 Pilar Utama",
        "21 / Traksi: Pencapaian & Validasi",
        "22 / Tim & Peta Jalan: Pimpinan & Masa Depan",
        "23 / Kemitraan: Peluang Kerja Sama & Apresiasi",
        "24 / Tanya Jawab: Pertanyaan Rekan Mahasiswa"
    ];

    // DOM Elements
    const syncStatusText = document.getElementById("syncStatusText") as HTMLElement | null;
    const syncStatusBadge = document.getElementById("syncStatusBadge") as HTMLElement | null;
    const slideCounterBadge = document.getElementById("slideCounterBadge") as HTMLElement | null;
    const slideLiveTitle = document.getElementById("slideLiveTitle") as HTMLElement | null;
    const slideProgressBar = document.getElementById("slideProgressBar") as HTMLElement | null;
    const timerDisplay = document.getElementById("timerDisplay") as HTMLElement | null;
    const activeTransitionLabel = document.getElementById("activeTransitionLabel") as HTMLElement | null;
    const remoteToast = document.getElementById("remoteToast") as HTMLElement | null;

    const btnNextSlide = document.getElementById("btnNextSlide") as HTMLButtonElement | null;
    const btnPrevSlide = document.getElementById("btnPrevSlide") as HTMLButtonElement | null;
    const btnOpenDrawer = document.getElementById("btnOpenDrawer") as HTMLElement | null;
    const btnCloseDrawer = document.getElementById("btnCloseDrawer") as HTMLElement | null;
    const drawerBackdrop = document.getElementById("drawerBackdrop") as HTMLElement | null;
    const drawerSlidesList = document.getElementById("drawerSlidesList") as HTMLElement | null;

    const fxLaser = document.getElementById("fxLaser") as HTMLElement | null;
    const fxSpotlight = document.getElementById("fxSpotlight") as HTMLElement | null;
    const fxDraw = document.getElementById("fxDraw") as HTMLElement | null;
    const fxClearDraw = document.getElementById("fxClearDraw") as HTMLElement | null;
    const fxLoupe = document.getElementById("fxLoupe") as HTMLElement | null;
    const fxHype = document.getElementById("fxHype") as HTMLElement | null;
    const fxBlackout = document.getElementById("fxBlackout") as HTMLElement | null;
    const fxWhiteout = document.getElementById("fxWhiteout") as HTMLElement | null;
    const fxTransition = document.getElementById("fxTransition") as HTMLElement | null;
    const fxToggleVideo = document.getElementById("fxToggleVideo") as HTMLElement | null;
    const btnToggleTimer = document.getElementById("btnToggleTimer") as HTMLElement | null;
    const btnResetTimer = document.getElementById("btnResetTimer") as HTMLElement | null;

    let toastTimer: any = null;

    function showToast(msg: string): void {
        if (!remoteToast) return;
        remoteToast.textContent = msg;
        remoteToast.classList.add("show");
        clearTimeout(toastTimer);
        toastTimer = setTimeout((): void => {
            remoteToast.classList.remove("show");
        }, 1500);
    }

    function triggerHaptic(duration: number = 40): void {
        if (navigator.vibrate) {
            try { navigator.vibrate(duration); } catch (e) {}
        }
    }

    function updateUI(): void {
        if (slideCounterBadge) {
            slideCounterBadge.textContent = `SLIDE ${String(currentSlide + 1).padStart(2, "0")} / ${totalSlides}`;
        }
        if (slideLiveTitle) {
            slideLiveTitle.textContent = SLIDE_TITLES[currentSlide] || `Slide ${currentSlide + 1}`;
        }
        if (slideProgressBar) {
            const pct: number = ((currentSlide + 1) / totalSlides) * 100;
            slideProgressBar.style.width = pct + "%";
        }

        // Update FX active classes
        if (fxLaser) fxLaser.classList.toggle("active", isLaser);
        if (fxSpotlight) fxSpotlight.classList.toggle("active", isSpotlight);
        if (fxDraw) fxDraw.classList.toggle("active", isDraw);
        if (fxLoupe) fxLoupe.classList.toggle("active", isLoupe);
        if (fxBlackout) fxBlackout.classList.toggle("active", isBlackout);

        // Update drawer active item
        document.querySelectorAll(".drawer-slide-item").forEach((item: Element, idx: number): void => {
            item.classList.toggle("active", idx === currentSlide);
        });
    }

    function sendCommand(cmd: string, payload: Record<string, any> = {}): void {
        triggerHaptic();
        const packet = Object.assign({ type: cmd, timestamp: Date.now() }, payload);
        const sync = (window as any).ZantovaSync;
        if (sync && typeof sync.send === "function") {
            sync.send(packet);
        }
    }

    // Inisialisasi Real-Time Sync
    const sync = (window as any).ZantovaSync;
    if (sync && typeof sync.init === "function") {
        sync.init({
            onMessage: (data: any): void => {
                if (!data) return;
                if (data.type === "PRESENTER_STATE_UPDATE") {
                    if (typeof data.currentSlide === "number") currentSlide = data.currentSlide;
                    if (data.slideTitle) slideTitle = data.slideTitle;
                    if (typeof data.isLaser === "boolean") isLaser = data.isLaser;
                    if (typeof data.isSpotlight === "boolean") isSpotlight = data.isSpotlight;
                    if (typeof data.isDraw === "boolean") isDraw = data.isDraw;
                    if (typeof data.isLoupe === "boolean") isLoupe = data.isLoupe;
                    if (typeof data.isBlackout === "boolean") isBlackout = data.isBlackout;
                    if (data.transitionName && activeTransitionLabel) {
                        activeTransitionLabel.textContent = "Transisi: " + data.transitionName;
                    }
                    if (typeof data.timerSeconds === "number") {
                        timerSeconds = data.timerSeconds;
                        formatTimerDisplay();
                    }
                    updateUI();
                }
            },
            onStatusChange: (status: any): void => {
                if (!syncStatusText || !syncStatusBadge) return;
                if (status.status === "connected") {
                    syncStatusText.textContent = "Laptop Terhubung (" + status.broker + ")";
                    syncStatusBadge.style.color = "#10B981";
                    syncStatusBadge.style.borderColor = "rgba(16, 185, 129, 0.4)";
                    syncStatusBadge.style.background = "rgba(16, 185, 129, 0.12)";
                    setTimeout((): void => {
                        sendCommand("PRESENTER_CONNECTED", { device: "mobile", timestamp: Date.now() });
                        sendCommand("PRESENTER_REQUEST_STATE");
                    }, 300);
                } else if (status.status === "connecting") {
                    syncStatusText.textContent = "Menghubungkan Jaringan...";
                    syncStatusBadge.style.color = "#F59E0B";
                    syncStatusBadge.style.borderColor = "rgba(245, 158, 11, 0.4)";
                    syncStatusBadge.style.background = "rgba(245, 158, 11, 0.12)";
                } else {
                    syncStatusText.textContent = "Mode Antar-Tab Lokal";
                    syncStatusBadge.style.color = "#94A3B8";
                    syncStatusBadge.style.borderColor = "rgba(255, 255, 255, 0.12)";
                    syncStatusBadge.style.background = "rgba(255, 255, 255, 0.05)";
                }
            }
        });
    }

    // Action Listeners
    if (btnNextSlide) {
        btnNextSlide.addEventListener("click", (): void => {
            if (currentSlide < totalSlides - 1) {
                currentSlide++;
                updateUI();
            }
            sendCommand("PRESENTER_NAV_NEXT");
            showToast("Slide Berikutnya ▶");
        });
    }

    if (btnPrevSlide) {
        btnPrevSlide.addEventListener("click", (): void => {
            if (currentSlide > 0) {
                currentSlide--;
                updateUI();
            }
            sendCommand("PRESENTER_NAV_PREV");
            showToast("◀ Slide Sebelumnya");
        });
    }

    if (fxLaser) {
        fxLaser.addEventListener("click", (): void => {
            isLaser = !isLaser;
            updateUI();
            sendCommand("PRESENTER_TOGGLE_LASER");
            showToast(isLaser ? "🔴 Laser Diaktifkan" : "Laser Dimatikan");
        });
    }

    if (fxSpotlight) {
        fxSpotlight.addEventListener("click", (): void => {
            isSpotlight = !isSpotlight;
            updateUI();
            sendCommand("PRESENTER_TOGGLE_SPOTLIGHT");
            showToast(isSpotlight ? "🔦 Spotlight Diaktifkan" : "Spotlight Dimatikan");
        });
    }

    if (fxDraw) {
        fxDraw.addEventListener("click", (): void => {
            isDraw = !isDraw;
            updateUI();
            sendCommand("PRESENTER_TOGGLE_DRAW");
            showToast(isDraw ? "✏️ Mode Pena Layar Aktif" : "Pena Dimatikan");
        });
    }

    if (fxClearDraw) {
        fxClearDraw.addEventListener("click", (): void => {
            sendCommand("PRESENTER_CLEAR_DRAW");
            showToast("🗑️ Coretan Layar Dihapus");
        });
    }

    if (fxLoupe) {
        fxLoupe.addEventListener("click", (): void => {
            isLoupe = !isLoupe;
            updateUI();
            sendCommand("PRESENTER_TOGGLE_LOUPE");
            showToast(isLoupe ? "🔍 Zoom 2.5x Aktif" : "Zoom Dimatikan");
        });
    }

    if (fxHype) {
        fxHype.addEventListener("click", (): void => {
            sendCommand("PRESENTER_TRIGGER_HYPE");
            showToast("🎉 Selebrasi Hype Confetti!");
            triggerHaptic(100);
        });
    }

    if (fxBlackout) {
        fxBlackout.addEventListener("click", (): void => {
            isBlackout = !isBlackout;
            updateUI();
            sendCommand("PRESENTER_TOGGLE_BLACKOUT");
            showToast(isBlackout ? "⬛ Layar Laptop Gelap" : "Layar Laptop Normal");
        });
    }

    if (fxWhiteout) {
        fxWhiteout.addEventListener("click", (): void => {
            sendCommand("PRESENTER_TOGGLE_WHITEOUT");
            showToast("⬜ Whiteout Layar");
        });
    }

    if (fxTransition) {
        fxTransition.addEventListener("click", (): void => {
            sendCommand("PRESENTER_CYCLE_TRANSITION");
            showToast("🔄 Ganti Transisi 3D Slide");
        });
    }

    if (fxToggleVideo) {
        fxToggleVideo.addEventListener("click", (): void => {
            sendCommand("PRESENTER_TOGGLE_VIDEO");
            showToast("🎬 Putar / Jeda Video");
        });
    }

    // Timer Controls
    function formatTimerDisplay(): void {
        const mins: string = String(Math.floor(timerSeconds / 60)).padStart(2, "0");
        const secs: string = String(timerSeconds % 60).padStart(2, "0");
        if (timerDisplay) timerDisplay.textContent = `${mins}:${secs}`;
    }

    if (btnToggleTimer) {
        btnToggleTimer.addEventListener("click", (): void => {
            isTimerRunning = !isTimerRunning;
            if (isTimerRunning) {
                timerInterval = setInterval((): void => {
                    timerSeconds++;
                    formatTimerDisplay();
                }, 1000);
            } else {
                clearInterval(timerInterval);
            }
            sendCommand("PRESENTER_TOGGLE_TIMER");
            showToast(isTimerRunning ? "⏱️ Timer Dimulai" : "⏱️ Timer Dijeda");
        });
    }

    if (btnResetTimer) {
        btnResetTimer.addEventListener("click", (): void => {
            timerSeconds = 0;
            formatTimerDisplay();
            sendCommand("PRESENTER_RESET_TIMER");
            showToast("⏱️ Timer Direset ke 00:00");
        });
    }

    // Build Slide Drawer
    function buildDrawer(): void {
        if (!drawerSlidesList) return;
        drawerSlidesList.innerHTML = "";
        SLIDE_TITLES.forEach((title: string, idx: number): void => {
            const item: HTMLDivElement = document.createElement("div");
            item.className = "drawer-slide-item" + (idx === currentSlide ? " active" : "");
            item.innerHTML = `
                <span class="drawer-slide-num">${String(idx + 1).padStart(2, "0")}</span>
                <span class="drawer-slide-name">${title}</span>
            `;
            item.addEventListener("click", (): void => {
                currentSlide = idx;
                updateUI();
                sendCommand("PRESENTER_NAV_JUMP", { slideIndex: idx });
                if (drawerBackdrop) drawerBackdrop.style.display = "none";
                showToast(`Membuka Slide ${idx + 1}`);
            });
            drawerSlidesList.appendChild(item);
        });
    }

    if (btnOpenDrawer && drawerBackdrop) {
        btnOpenDrawer.addEventListener("click", (): void => {
            buildDrawer();
            drawerBackdrop.style.display = "flex";
        });
    }

    if (btnCloseDrawer && drawerBackdrop) {
        btnCloseDrawer.addEventListener("click", (): void => {
            drawerBackdrop.style.display = "none";
        });
    }

    if (drawerBackdrop) {
        drawerBackdrop.addEventListener("click", (e: MouseEvent): void => {
            if (e.target === drawerBackdrop) {
                drawerBackdrop.style.display = "none";
            }
        });
    }

    // Render awal
    buildDrawer();
    updateUI();

    // Sinyal koneksi langsung
    setTimeout((): void => {
        sendCommand("PRESENTER_CONNECTED", { device: "mobile", mode: "initial_sync" });
    }, 400);
})();

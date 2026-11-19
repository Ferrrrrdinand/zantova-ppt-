/**
 * ==============================================================================
 * AUDIENCE HEARTS & Q&A CLIENT CONTROLLER (TYPESCRIPT)
 * ==============================================================================
 * Logika misi interaktif 5.000 hati (tap-tap animatif, sintesis audio),
 * sinkronisasi multi-device, dan pengiriman pertanyaan Q&A ke layar presentasi.
 */

(function (): void {
    "use strict";

    /* =========================================================
       SINTESIS AUDIO (WEB AUDIO API)
       ========================================================= */
    let audioCtx: AudioContext | null = null;

    function playTapSound(freq: number = 600, type: OscillatorType = "sine", duration: number = 0.06): void {
        try {
            const AudioContextClass = window.AudioContext || (window as any).webkitAudioContext;
            if (!audioCtx && AudioContextClass) {
                audioCtx = new AudioContextClass();
            }
            if (audioCtx && audioCtx.state === "suspended") {
                audioCtx.resume();
            }
            if (!audioCtx) return;

            const osc: OscillatorNode = audioCtx.createOscillator();
            const gain: GainNode = audioCtx.createGain();
            osc.type = type;
            osc.frequency.setValueAtTime(freq, audioCtx.currentTime);
            gain.gain.setValueAtTime(0.15, audioCtx.currentTime);
            gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + duration);

            osc.connect(gain);
            gain.connect(audioCtx.destination);
            osc.start();
            osc.stop(audioCtx.currentTime + duration);
        } catch (e) {
            // Abaikan kesalahan audio jika browser membatasi autoplay
        }
    }

    function playVictoryChord(): void {
        const notes: number[] = [523.25, 659.25, 783.99, 1046.50];
        notes.forEach((freq: number, idx: number): void => {
            setTimeout((): void => {
                playTapSound(freq, "triangle", 0.25);
            }, idx * 80);
        });
    }

    /* =========================================================
       LOGIKA MISI 5.000 HATI & FLOATING HEARTS
       ========================================================= */
    const TARGET_HEARTS: number = 5000;
    const globalDeckHearts: number = parseInt(localStorage.getItem("zantova_gift_hearts_count") || "0", 10);
    const resetTriggerTime: number = parseInt(localStorage.getItem("zantova_hearts_reset_trigger") || "0", 10);
    const lastUserTapTime: number = parseInt(localStorage.getItem("zantova_last_user_tap_time") || "0", 10);

    let heartCount: number = parseInt(localStorage.getItem("zantova_user_hearts") || "0", 10);
    if (isNaN(heartCount) || heartCount < 0) heartCount = 0;

    // SINKRONISASI SAAT REFRESH HALAMAN AUDIENCE:
    if (globalDeckHearts === 0 || (resetTriggerTime > 0 && resetTriggerTime >= lastUserTapTime)) {
        heartCount = 0;
        try {
            localStorage.setItem("zantova_user_hearts", "0");
        } catch (e) {}
    } else if (globalDeckHearts >= TARGET_HEARTS) {
        heartCount = Math.max(heartCount, TARGET_HEARTS);
    }

    const heartCountNum = document.getElementById("heartCountNum") as HTMLElement | null;
    const heartProgressFill = document.getElementById("heartProgressFill") as HTMLElement | null;
    const btnTapHeart = document.getElementById("btnTapHeart") as HTMLElement | null;
    const btnBoost10 = document.getElementById("btnBoost10") as HTMLElement | null;
    const btnBoost50 = document.getElementById("btnBoost50") as HTMLElement | null;
    const floatingHeartsLayer = document.getElementById("floatingHeartsLayer") as HTMLElement | null;
    const questionUnlockedSection = document.getElementById("questionUnlockedSection") as HTMLElement | null;
    const questionSuccessSection = document.getElementById("questionSuccessSection") as HTMLElement | null;
    const heartMissionBox = document.getElementById("heartMissionBox") as HTMLElement | null;

    const heartEmojis: string[] = ["❤️", "💖", "💕", "💓", "💗", "✨", "💞"];

    function updateHeartUI(): void {
        const formatted: string = heartCount.toLocaleString("id-ID");
        if (heartCountNum) heartCountNum.textContent = formatted;
        const pct: number = Math.min(100, (heartCount / TARGET_HEARTS) * 100);
        if (heartProgressFill) heartProgressFill.style.width = pct + "%";

        if (heartCount >= TARGET_HEARTS) {
            if (questionUnlockedSection) questionUnlockedSection.style.display = "block";
            if (btnTapHeart) {
                btnTapHeart.innerHTML = "<span>💖 1.000 HATI TERCAPAI! (TAP BONUS)</span>";
                btnTapHeart.style.background = "linear-gradient(135deg, #10B981 0%, #059669 100%)";
                btnTapHeart.style.boxShadow = "0 8px 25px rgba(16, 185, 129, 0.45)";
            }
        } else {
            if (questionUnlockedSection) questionUnlockedSection.style.display = "none";
        }

        try {
            localStorage.setItem("zantova_user_hearts", heartCount.toString());
        } catch (e) {}
    }

    function spawnFloatingHeart(count: number = 1): void {
        if (!floatingHeartsLayer) return;
        for (let i = 0; i < count; i++) {
            const el: HTMLDivElement = document.createElement("div");
            el.className = "floating-heart";
            el.textContent = heartEmojis[Math.floor(Math.random() * heartEmojis.length)];
            
            const left: number = 25 + Math.random() * 50;
            const tx: number = (Math.random() - 0.5) * 140;
            const rot: number = (Math.random() - 0.5) * 60;
            const size: number = 22 + Math.random() * 18;

            el.style.left = left + "%";
            el.style.fontSize = size + "px";
            el.style.setProperty("--tx", tx + "px");
            el.style.setProperty("--rot", rot + "deg");

            floatingHeartsLayer.appendChild(el);
            setTimeout((): void => el.remove(), 1400);
        }
    }

    // Batching Real-Time Tap Hati ke Laptop Presenter
    let pendingHeartsCount: number = 0;
    let flushHeartsTimer: any = null;

    function flushHeartTapsToDeck(): void {
        if (pendingHeartsCount <= 0) return;
        const sendAmount: number = pendingHeartsCount;
        pendingHeartsCount = 0;

        const payload = {
            type: "ZANTOVA_HEART_TAP",
            amount: sendAmount,
            totalUserHearts: heartCount,
            timestamp: Date.now()
        };

        const sync = (window as any).ZantovaSync;
        if (sync && typeof sync.send === "function") {
            sync.send(payload);
        }

        try {
            localStorage.setItem("zantova_audience_heart_stream", JSON.stringify(payload));
            localStorage.setItem("zantova_last_user_tap_time", Date.now().toString());
        } catch (e) {}
    }

    function addHearts(amount: number = 1): void {
        const prev: number = heartCount;
        heartCount = Math.min(TARGET_HEARTS + 500, heartCount + amount);
        updateHeartUI();
        spawnFloatingHeart(Math.min(6, amount > 1 ? 4 : 1));

        pendingHeartsCount += amount;
        if (!flushHeartsTimer) {
            flushHeartsTimer = setTimeout((): void => {
                flushHeartTapsToDeck();
                flushHeartsTimer = null;
            }, 100);
        }

        playTapSound(520 + Math.min(heartCount * 0.45, 450), "sine", 0.05);
        if (navigator.vibrate) {
            navigator.vibrate(amount > 1 ? [15, 15, 15] : 12);
        }

        if (prev < TARGET_HEARTS && heartCount >= TARGET_HEARTS) {
            playVictoryChord();
            if (navigator.vibrate) navigator.vibrate([80, 50, 100, 50, 150]);
            setTimeout((): void => {
                if (questionUnlockedSection) {
                    questionUnlockedSection.scrollIntoView({ behavior: "smooth", block: "nearest" });
                }
            }, 200);
        }
    }

    if (btnTapHeart) {
        btnTapHeart.addEventListener("click", (e: MouseEvent): void => {
            e.preventDefault();
            addHearts(1);
        });
    }

    if (btnBoost10) {
        btnBoost10.addEventListener("click", (e: MouseEvent): void => {
            e.preventDefault();
            addHearts(25);
        });
    }

    if (btnBoost50) {
        btnBoost50.addEventListener("click", (e: MouseEvent): void => {
            e.preventDefault();
            addHearts(100);
        });
    }

    updateHeartUI();

    /* =========================================================
       SISTEM PENERIMAAN RESET PRESENTER DARI LAPTOP
       ========================================================= */
    function showMobileResetBanner(): void {
        let banner: HTMLElement | null = document.getElementById("mobileResetBanner");
        if (!banner) {
            banner = document.createElement("div");
            banner.id = "mobileResetBanner";
            banner.style.cssText = `
                position: fixed;
                top: 14px;
                left: 14px;
                right: 14px;
                background: linear-gradient(135deg, #EF4444 0%, #B91C1C 100%);
                border: 1px solid rgba(255, 255, 255, 0.35);
                border-radius: 14px;
                padding: 12px 14px;
                color: #FFF;
                font-family: 'Poppins', sans-serif;
                font-size: 12px;
                font-weight: 700;
                text-align: center;
                box-shadow: 0 10px 30px rgba(239, 68, 68, 0.6);
                z-index: 99999;
                animation: slideDown 0.3s ease;
            `;
            document.body.appendChild(banner);
        }
        banner.innerHTML = "🔄 <strong>PRESENTER MERESET MISI:</strong><br>Seluruh hati telah kembali ke 0 / 1.000 ❤️. Ayo tap-tap bersama lagi!";
        banner.style.display = "block";
        setTimeout((): void => {
            if (banner) banner.style.display = "none";
        }, 5000);
    }

    function showMobileUnlockBanner(): void {
        let banner: HTMLElement | null = document.getElementById("mobileUnlockBanner");
        if (!banner) {
            banner = document.createElement("div");
            banner.id = "mobileUnlockBanner";
            banner.style.cssText = `
                position: fixed;
                top: 14px;
                left: 14px;
                right: 14px;
                background: linear-gradient(135deg, #10B981 0%, #059669 100%);
                border: 1px solid rgba(255, 255, 255, 0.35);
                border-radius: 14px;
                padding: 12px 14px;
                color: #FFF;
                font-family: 'Poppins', sans-serif;
                font-size: 12px;
                font-weight: 700;
                text-align: center;
                box-shadow: 0 10px 30px rgba(16, 185, 129, 0.6);
                z-index: 99999;
                animation: slideDown 0.3s ease;
            `;
            document.body.appendChild(banner);
        }
        banner.innerHTML = "🎉 <strong>1.000 HATI TELAH TERCAPAI DI KELAS!</strong><br>Form Tanya Jawab telah terbuka — Anda bisa langsung menulis pertanyaan!";
        banner.style.display = "block";
        setTimeout((): void => {
            if (banner) banner.style.display = "none";
        }, 5000);
    }

    function handleRemoteUnlockFromPresenter(): void {
        if (heartCount < TARGET_HEARTS) {
            heartCount = TARGET_HEARTS;
            try {
                localStorage.setItem("zantova_user_hearts", heartCount.toString());
            } catch (e) {}
        }
        updateHeartUI();
        if (questionUnlockedSection) {
            questionUnlockedSection.style.display = "block";
            questionUnlockedSection.scrollIntoView({ behavior: "smooth", block: "nearest" });
        }
        showMobileUnlockBanner();
        playVictoryChord();
        if (navigator.vibrate) navigator.vibrate([60, 40, 80]);
    }

    function handleRemoteResetFromPresenter(): void {
        heartCount = 0;
        try {
            localStorage.setItem("zantova_user_hearts", "0");
            localStorage.setItem("zantova_gift_hearts_count", "0");
            localStorage.setItem("zantova_hearts_reset_trigger", Date.now().toString());
            localStorage.removeItem("zantova_last_user_tap_time");
        } catch (e) {}
        updateHeartUI();

        const unlockBanner: HTMLElement | null = document.getElementById("mobileUnlockBanner");
        if (unlockBanner) unlockBanner.style.display = "none";

        if (questionUnlockedSection) questionUnlockedSection.style.display = "none";
        if (questionSuccessSection) questionSuccessSection.style.display = "none";
        if (heartMissionBox) heartMissionBox.style.display = "block";

        if (btnTapHeart) {
            btnTapHeart.innerHTML = '<span>💖 TAP BERI HATI (+1)</span>';
            btnTapHeart.style.background = 'linear-gradient(135deg, #EC4899 0%, #BE185D 100%)';
            btnTapHeart.style.boxShadow = '0 8px 25px rgba(236, 72, 153, 0.45)';
        }

        showMobileResetBanner();
        playTapSound(320, "sawtooth", 0.15);
        if (navigator.vibrate) navigator.vibrate([100, 50, 100]);
    }

    // 1. ZantovaSync Real-Time Listener
    const sync = (window as any).ZantovaSync;
    if (sync && typeof sync.init === "function") {
        sync.init({
            onMessage: (data: any): void => {
                if (!data) return;
                if (data.type === "ZANTOVA_HEARTS_RESET") {
                    handleRemoteResetFromPresenter();
                } else if (data.type === "ZANTOVA_HEARTS_UNLOCKED") {
                    handleRemoteUnlockFromPresenter();
                }
            }
        });
    }

    // 2. BroadcastChannel Listener
    try {
        const bc = new BroadcastChannel("zantova_audience_cam");
        bc.addEventListener("message", (evt: MessageEvent): void => {
            if (evt.data) {
                if (evt.data.type === "ZANTOVA_HEARTS_RESET") {
                    handleRemoteResetFromPresenter();
                } else if (evt.data.type === "ZANTOVA_HEARTS_UNLOCKED") {
                    handleRemoteUnlockFromPresenter();
                }
            }
        });
    } catch (e) {}

    // 3. Storage event listener
    window.addEventListener("storage", (e: StorageEvent): void => {
        if (e.key === "zantova_hearts_reset_trigger" || (e.key === "zantova_user_hearts" && e.newValue === "0") || (e.key === "zantova_gift_hearts_count" && e.newValue === "0")) {
            handleRemoteResetFromPresenter();
        } else if (e.key === "zantova_gift_hearts_count" && parseInt(e.newValue || "0", 10) >= TARGET_HEARTS) {
            handleRemoteUnlockFromPresenter();
        }
    });

    /* =========================================================
       LOGIKA FORM PERTANYAAN (Q&A)
       ========================================================= */
    const qStudentName = document.getElementById("qStudentName") as HTMLInputElement | null;
    const qTextarea = document.getElementById("qTextarea") as HTMLTextAreaElement | null;
    const charCountDisplay = document.getElementById("charCountDisplay") as HTMLElement | null;
    const catChips = document.querySelectorAll(".cat-chip") as NodeListOf<HTMLElement>;
    const btnSubmitQuestion = document.getElementById("btnSubmitQuestion") as HTMLElement | null;
    const receiptAuthor = document.getElementById("receiptAuthor") as HTMLElement | null;
    const receiptTag = document.getElementById("receiptTag") as HTMLElement | null;
    const receiptText = document.getElementById("receiptText") as HTMLElement | null;
    const btnAskAnother = document.getElementById("btnAskAnother") as HTMLElement | null;

    let selectedCategory: string = "Model Bisnis & Profit";

    catChips.forEach((chip: HTMLElement): void => {
        chip.addEventListener("click", (): void => {
            catChips.forEach((c: HTMLElement) => c.classList.remove("active"));
            chip.classList.add("active");
            selectedCategory = chip.dataset.cat || chip.textContent?.trim() || "Umum";
        });
    });

    if (qTextarea && charCountDisplay) {
        qTextarea.addEventListener("input", (): void => {
            charCountDisplay.textContent = qTextarea.value.length.toString();
        });
    }

    if (btnSubmitQuestion && qTextarea && qStudentName && receiptAuthor && receiptTag && receiptText && questionUnlockedSection && questionSuccessSection) {
        btnSubmitQuestion.addEventListener("click", (): void => {
            const name: string = qStudentName.value.trim() || ("Mahasiswa (Penanya #" + Math.floor(100 + Math.random() * 900) + ")");
            const question: string = qTextarea.value.trim();

            if (!question) {
                alert("Silakan tuliskan pertanyaan Anda terlebih dahulu!");
                qTextarea.focus();
                return;
            }

            const questionPayload = {
                type: "ZANTOVA_AUDIENCE_QUESTION",
                id: "q_" + Date.now() + "_" + Math.random().toString(36).substring(2, 6),
                name: name,
                question: question,
                category: selectedCategory,
                timestamp: new Date().toLocaleTimeString("id-ID", { hour: "2-digit", minute: "2-digit" }),
                hearts: heartCount
            };

            const syncEngine = (window as any).ZantovaSync;
            if (syncEngine && typeof syncEngine.send === "function") {
                syncEngine.send(questionPayload);
            }

            try {
                localStorage.setItem("zantova_audience_question_latest", JSON.stringify(questionPayload));
                const existing = JSON.parse(localStorage.getItem("zantova_audience_questions") || "[]");
                existing.push(questionPayload);
                localStorage.setItem("zantova_audience_questions", JSON.stringify(existing));
            } catch (e) {}

            receiptAuthor.textContent = name;
            receiptTag.textContent = selectedCategory;
            receiptText.textContent = `"${question}"`;

            questionUnlockedSection.style.display = "none";
            questionSuccessSection.style.display = "block";
            playVictoryChord();
        });
    }

    if (btnAskAnother && qTextarea && charCountDisplay && questionSuccessSection && questionUnlockedSection) {
        btnAskAnother.addEventListener("click", (): void => {
            qTextarea.value = "";
            charCountDisplay.textContent = "0";
            questionSuccessSection.style.display = "none";
            questionUnlockedSection.style.display = "block";
        });
    }

})();

export {};

"use strict";
/**
 * ==============================================================================
 * AUDIENCE HEARTS & Q&A CLIENT CONTROLLER (TYPESCRIPT)
 * ==============================================================================
 * Logika misi interaktif 5.000 hati (tap-tap animatif, sintesis audio),
 * sinkronisasi multi-device, dan pengiriman pertanyaan Q&A ke layar presentasi.
 */
Object.defineProperty(exports, "__esModule", { value: true });
(function () {
    "use strict";
    /* =========================================================
       SINTESIS AUDIO (WEB AUDIO API)
       ========================================================= */
    let audioCtx = null;
    function playTapSound(freq = 600, type = "sine", duration = 0.06) {
        try {
            const AudioContextClass = window.AudioContext || window.webkitAudioContext;
            if (!audioCtx && AudioContextClass) {
                audioCtx = new AudioContextClass();
            }
            if (audioCtx && audioCtx.state === "suspended") {
                audioCtx.resume();
            }
            if (!audioCtx)
                return;
            const osc = audioCtx.createOscillator();
            const gain = audioCtx.createGain();
            osc.type = type;
            osc.frequency.setValueAtTime(freq, audioCtx.currentTime);
            gain.gain.setValueAtTime(0.15, audioCtx.currentTime);
            gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + duration);
            osc.connect(gain);
            gain.connect(audioCtx.destination);
            osc.start();
            osc.stop(audioCtx.currentTime + duration);
        }
        catch (e) {
            // Abaikan kesalahan audio jika browser membatasi autoplay
        }
    }
    function playVictoryChord() {
        const notes = [523.25, 659.25, 783.99, 1046.50];
        notes.forEach((freq, idx) => {
            setTimeout(() => {
                playTapSound(freq, "triangle", 0.25);
            }, idx * 80);
        });
    }
    /* =========================================================
       LOGIKA MISI 5.000 HATI & FLOATING HEARTS
       ========================================================= */
    const TARGET_HEARTS = 5000;
    const globalDeckHearts = parseInt(localStorage.getItem("zantova_gift_hearts_count") || "0", 10);
    const resetTriggerTime = parseInt(localStorage.getItem("zantova_hearts_reset_trigger") || "0", 10);
    const lastUserTapTime = parseInt(localStorage.getItem("zantova_last_user_tap_time") || "0", 10);
    let heartCount = parseInt(localStorage.getItem("zantova_user_hearts") || "0", 10);
    if (isNaN(heartCount) || heartCount < 0)
        heartCount = 0;
    // SINKRONISASI SAAT REFRESH HALAMAN AUDIENCE:
    if (globalDeckHearts === 0 || (resetTriggerTime > 0 && resetTriggerTime >= lastUserTapTime)) {
        heartCount = 0;
        try {
            localStorage.setItem("zantova_user_hearts", "0");
        }
        catch (e) { }
    }
    else if (globalDeckHearts >= TARGET_HEARTS) {
        heartCount = Math.max(heartCount, TARGET_HEARTS);
    }
    const heartCountNum = document.getElementById("heartCountNum");
    const heartProgressFill = document.getElementById("heartProgressFill");
    const btnTapHeart = document.getElementById("btnTapHeart");
    const btnBoost10 = document.getElementById("btnBoost10");
    const btnBoost50 = document.getElementById("btnBoost50");
    const floatingHeartsLayer = document.getElementById("floatingHeartsLayer");
    const questionUnlockedSection = document.getElementById("questionUnlockedSection");
    const questionSuccessSection = document.getElementById("questionSuccessSection");
    const heartMissionBox = document.getElementById("heartMissionBox");
    const heartEmojis = ["❤️", "💖", "💕", "💓", "💗", "✨", "💞"];
    function updateHeartUI() {
        const formatted = heartCount.toLocaleString("id-ID");
        if (heartCountNum)
            heartCountNum.textContent = formatted;
        const pct = Math.min(100, (heartCount / TARGET_HEARTS) * 100);
        if (heartProgressFill)
            heartProgressFill.style.width = pct + "%";
        if (heartCount >= TARGET_HEARTS) {
            if (questionUnlockedSection)
                questionUnlockedSection.style.display = "block";
            if (btnTapHeart) {
                btnTapHeart.innerHTML = "<span>💖 1.000 HATI TERCAPAI! (TAP BONUS)</span>";
                btnTapHeart.style.background = "linear-gradient(135deg, #10B981 0%, #059669 100%)";
                btnTapHeart.style.boxShadow = "0 8px 25px rgba(16, 185, 129, 0.45)";
            }
        }
        else {
            if (questionUnlockedSection)
                questionUnlockedSection.style.display = "none";
        }
        try {
            localStorage.setItem("zantova_user_hearts", heartCount.toString());
        }
        catch (e) { }
    }
    function spawnFloatingHeart(count = 1) {
        if (!floatingHeartsLayer)
            return;
        for (let i = 0; i < count; i++) {
            const el = document.createElement("div");
            el.className = "floating-heart";
            el.textContent = heartEmojis[Math.floor(Math.random() * heartEmojis.length)];
            const left = 25 + Math.random() * 50;
            const tx = (Math.random() - 0.5) * 140;
            const rot = (Math.random() - 0.5) * 60;
            const size = 22 + Math.random() * 18;
            el.style.left = left + "%";
            el.style.fontSize = size + "px";
            el.style.setProperty("--tx", tx + "px");
            el.style.setProperty("--rot", rot + "deg");
            floatingHeartsLayer.appendChild(el);
            setTimeout(() => el.remove(), 1400);
        }
    }
    // Batching Real-Time Tap Hati ke Laptop Presenter
    let pendingHeartsCount = 0;
    let flushHeartsTimer = null;
    function flushHeartTapsToDeck() {
        if (pendingHeartsCount <= 0)
            return;
        const sendAmount = pendingHeartsCount;
        pendingHeartsCount = 0;
        const payload = {
            type: "ZANTOVA_HEART_TAP",
            amount: sendAmount,
            totalUserHearts: heartCount,
            timestamp: Date.now()
        };
        const sync = window.ZantovaSync;
        if (sync && typeof sync.send === "function") {
            sync.send(payload);
        }
        try {
            localStorage.setItem("zantova_audience_heart_stream", JSON.stringify(payload));
            localStorage.setItem("zantova_last_user_tap_time", Date.now().toString());
        }
        catch (e) { }
    }
    function addHearts(amount = 1) {
        const prev = heartCount;
        heartCount = Math.min(TARGET_HEARTS + 500, heartCount + amount);
        updateHeartUI();
        spawnFloatingHeart(Math.min(6, amount > 1 ? 4 : 1));
        pendingHeartsCount += amount;
        if (!flushHeartsTimer) {
            flushHeartsTimer = setTimeout(() => {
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
            if (navigator.vibrate)
                navigator.vibrate([80, 50, 100, 50, 150]);
            setTimeout(() => {
                if (questionUnlockedSection) {
                    questionUnlockedSection.scrollIntoView({ behavior: "smooth", block: "nearest" });
                }
            }, 200);
        }
    }
    if (btnTapHeart) {
        btnTapHeart.addEventListener("click", (e) => {
            e.preventDefault();
            addHearts(1);
        });
    }
    if (btnBoost10) {
        btnBoost10.addEventListener("click", (e) => {
            e.preventDefault();
            addHearts(25);
        });
    }
    if (btnBoost50) {
        btnBoost50.addEventListener("click", (e) => {
            e.preventDefault();
            addHearts(100);
        });
    }
    updateHeartUI();
    /* =========================================================
       SISTEM PENERIMAAN RESET PRESENTER DARI LAPTOP
       ========================================================= */
    function showMobileResetBanner() {
        let banner = document.getElementById("mobileResetBanner");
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
        setTimeout(() => {
            if (banner)
                banner.style.display = "none";
        }, 5000);
    }
    function showMobileUnlockBanner() {
        let banner = document.getElementById("mobileUnlockBanner");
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
        setTimeout(() => {
            if (banner)
                banner.style.display = "none";
        }, 5000);
    }
    function handleRemoteUnlockFromPresenter() {
        if (heartCount < TARGET_HEARTS) {
            heartCount = TARGET_HEARTS;
            try {
                localStorage.setItem("zantova_user_hearts", heartCount.toString());
            }
            catch (e) { }
        }
        updateHeartUI();
        if (questionUnlockedSection) {
            questionUnlockedSection.style.display = "block";
            questionUnlockedSection.scrollIntoView({ behavior: "smooth", block: "nearest" });
        }
        showMobileUnlockBanner();
        playVictoryChord();
        if (navigator.vibrate)
            navigator.vibrate([60, 40, 80]);
    }
    function handleRemoteResetFromPresenter() {
        heartCount = 0;
        try {
            localStorage.setItem("zantova_user_hearts", "0");
            localStorage.setItem("zantova_gift_hearts_count", "0");
            localStorage.setItem("zantova_hearts_reset_trigger", Date.now().toString());
            localStorage.removeItem("zantova_last_user_tap_time");
        }
        catch (e) { }
        updateHeartUI();
        const unlockBanner = document.getElementById("mobileUnlockBanner");
        if (unlockBanner)
            unlockBanner.style.display = "none";
        if (questionUnlockedSection)
            questionUnlockedSection.style.display = "none";
        if (questionSuccessSection)
            questionSuccessSection.style.display = "none";
        if (heartMissionBox)
            heartMissionBox.style.display = "block";
        if (btnTapHeart) {
            btnTapHeart.innerHTML = '<span>💖 TAP BERI HATI (+1)</span>';
            btnTapHeart.style.background = 'linear-gradient(135deg, #EC4899 0%, #BE185D 100%)';
            btnTapHeart.style.boxShadow = '0 8px 25px rgba(236, 72, 153, 0.45)';
        }
        showMobileResetBanner();
        playTapSound(320, "sawtooth", 0.15);
        if (navigator.vibrate)
            navigator.vibrate([100, 50, 100]);
    }
    // 1. ZantovaSync Real-Time Listener
    const sync = window.ZantovaSync;
    if (sync && typeof sync.init === "function") {
        sync.init({
            onMessage: (data) => {
                if (!data)
                    return;
                if (data.type === "ZANTOVA_HEARTS_RESET") {
                    handleRemoteResetFromPresenter();
                }
                else if (data.type === "ZANTOVA_HEARTS_UNLOCKED") {
                    handleRemoteUnlockFromPresenter();
                }
            }
        });
    }
    // 2. BroadcastChannel Listener
    try {
        const bc = new BroadcastChannel("zantova_audience_cam");
        bc.addEventListener("message", (evt) => {
            if (evt.data) {
                if (evt.data.type === "ZANTOVA_HEARTS_RESET") {
                    handleRemoteResetFromPresenter();
                }
                else if (evt.data.type === "ZANTOVA_HEARTS_UNLOCKED") {
                    handleRemoteUnlockFromPresenter();
                }
            }
        });
    }
    catch (e) { }
    // 3. Storage event listener
    window.addEventListener("storage", (e) => {
        if (e.key === "zantova_hearts_reset_trigger" || (e.key === "zantova_user_hearts" && e.newValue === "0") || (e.key === "zantova_gift_hearts_count" && e.newValue === "0")) {
            handleRemoteResetFromPresenter();
        }
        else if (e.key === "zantova_gift_hearts_count" && parseInt(e.newValue || "0", 10) >= TARGET_HEARTS) {
            handleRemoteUnlockFromPresenter();
        }
    });
    /* =========================================================
       LOGIKA FORM PERTANYAAN (Q&A)
       ========================================================= */
    const qStudentName = document.getElementById("qStudentName");
    const qTextarea = document.getElementById("qTextarea");
    const charCountDisplay = document.getElementById("charCountDisplay");
    const catChips = document.querySelectorAll(".cat-chip");
    const btnSubmitQuestion = document.getElementById("btnSubmitQuestion");
    const receiptAuthor = document.getElementById("receiptAuthor");
    const receiptTag = document.getElementById("receiptTag");
    const receiptText = document.getElementById("receiptText");
    const btnAskAnother = document.getElementById("btnAskAnother");
    let selectedCategory = "Model Bisnis & Profit";
    catChips.forEach((chip) => {
        chip.addEventListener("click", () => {
            catChips.forEach((c) => c.classList.remove("active"));
            chip.classList.add("active");
            selectedCategory = chip.dataset.cat || chip.textContent?.trim() || "Umum";
        });
    });
    if (qTextarea && charCountDisplay) {
        qTextarea.addEventListener("input", () => {
            charCountDisplay.textContent = qTextarea.value.length.toString();
        });
    }
    if (btnSubmitQuestion && qTextarea && qStudentName && receiptAuthor && receiptTag && receiptText && questionUnlockedSection && questionSuccessSection) {
        btnSubmitQuestion.addEventListener("click", () => {
            const name = qStudentName.value.trim() || ("Mahasiswa (Penanya #" + Math.floor(100 + Math.random() * 900) + ")");
            const question = qTextarea.value.trim();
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
            const syncEngine = window.ZantovaSync;
            if (syncEngine && typeof syncEngine.send === "function") {
                syncEngine.send(questionPayload);
            }
            try {
                localStorage.setItem("zantova_audience_question_latest", JSON.stringify(questionPayload));
                const existing = JSON.parse(localStorage.getItem("zantova_audience_questions") || "[]");
                existing.push(questionPayload);
                localStorage.setItem("zantova_audience_questions", JSON.stringify(existing));
            }
            catch (e) { }
            receiptAuthor.textContent = name;
            receiptTag.textContent = selectedCategory;
            receiptText.textContent = `"${question}"`;
            questionUnlockedSection.style.display = "none";
            questionSuccessSection.style.display = "block";
            playVictoryChord();
        });
    }
    if (btnAskAnother && qTextarea && charCountDisplay && questionSuccessSection && questionUnlockedSection) {
        btnAskAnother.addEventListener("click", () => {
            qTextarea.value = "";
            charCountDisplay.textContent = "0";
            questionSuccessSection.style.display = "none";
            questionUnlockedSection.style.display = "block";
        });
    }
})();
//# sourceMappingURL=audience-hearts.js.map
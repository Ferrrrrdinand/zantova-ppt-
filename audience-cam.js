"use strict";
/**
 * ==============================================================================
 * AUDIENCE CAM CLIENT CONTROLLER (TYPESCRIPT)
 * ==============================================================================
 * Logika pengambilan selfie mahasiswa, kompresi instan, pemilihan slot,
 * dan transmisi real-time ke layar utama presentasi ZANTOVA.
 */
Object.defineProperty(exports, "__esModule", { value: true });
(function () {
    "use strict";
    const video = document.getElementById("cameraVideo");
    const canvas = document.getElementById("photoCanvas");
    const preview = document.getElementById("capturedPreview");
    const guide = document.getElementById("cameraGuide");
    const snapBtn = document.getElementById("snapBtn");
    const retakeBtn = document.getElementById("retakeBtn");
    const sendBtn = document.getElementById("sendBtn");
    const fileInput = document.getElementById("fileInput");
    const btnFlipCam = document.getElementById("btnFlipCam");
    const btnRefreshCam = document.getElementById("btnRefreshCam");
    const captureControlsRow = document.getElementById("captureControlsRow");
    const postCaptureControls = document.getElementById("postCaptureControls");
    const slotCardButtons = document.querySelectorAll(".slot-card-btn");
    const cameraMainSection = document.getElementById("cameraMainSection");
    const selfieSuccessSection = document.getElementById("selfieSuccessSection");
    const successStudentName = document.getElementById("successStudentName");
    const studentNameInput = document.getElementById("studentName");
    const resetBtn = document.getElementById("resetBtn");
    let currentSlot = 1;
    let currentStream = null;
    let photoDataUrl = null;
    let currentFacingMode = "user";
    // Slot button selection
    slotCardButtons.forEach((btn) => {
        btn.addEventListener("click", () => {
            slotCardButtons.forEach((b) => b.classList.remove("active"));
            btn.classList.add("active");
            currentSlot = parseInt(btn.dataset.slot || "1", 10) || 1;
        });
    });
    // Start Camera Stream
    async function startCamera() {
        if (!video)
            return;
        if (currentStream) {
            currentStream.getTracks().forEach((track) => track.stop());
        }
        try {
            const constraints = {
                video: {
                    facingMode: { ideal: currentFacingMode },
                    width: { ideal: 640 },
                    height: { ideal: 640 }
                },
                audio: false
            };
            currentStream = await navigator.mediaDevices.getUserMedia(constraints);
            video.srcObject = currentStream;
            video.classList.toggle("back-cam", currentFacingMode === "environment");
        }
        catch (err) {
            console.warn("Camera permission denied or not available:", err);
        }
    }
    // Flip Camera Toggle
    if (btnFlipCam) {
        btnFlipCam.addEventListener("click", () => {
            currentFacingMode = (currentFacingMode === "user") ? "environment" : "user";
            startCamera();
        });
    }
    if (btnRefreshCam) {
        btnRefreshCam.addEventListener("click", () => {
            startCamera();
        });
    }
    // Snap photo (Otomatis dikompresi agar instan dikirim via Wi-Fi/4G)
    if (snapBtn && video && canvas && preview && guide && captureControlsRow && postCaptureControls) {
        snapBtn.addEventListener("click", async () => {
            if (!video.videoWidth) {
                if (fileInput)
                    fileInput.click();
                return;
            }
            try {
                snapBtn.disabled = true;
                const sync = window.ZantovaSync;
                if (sync && typeof sync.compressPhoto === "function") {
                    photoDataUrl = await sync.compressPhoto(video, 480, 0.72);
                }
                else {
                    throw new Error("ZantovaSync compressPhoto not ready");
                }
                preview.src = photoDataUrl;
                preview.style.display = "block";
                video.style.display = "none";
                guide.style.display = "none";
                if (btnFlipCam)
                    btnFlipCam.style.display = "none";
                captureControlsRow.style.display = "none";
                postCaptureControls.style.display = "flex";
            }
            catch (err) {
                console.error("Gagal memproses foto kamera:", err);
                // Fallback manual snapshot
                const size = Math.min(video.videoWidth, video.videoHeight);
                canvas.width = Math.min(size, 480);
                canvas.height = Math.min(size, 480);
                const ctx = canvas.getContext("2d");
                if (ctx) {
                    if (currentFacingMode === "user") {
                        ctx.translate(canvas.width, 0);
                        ctx.scale(-1, 1);
                    }
                    const sx = (video.videoWidth - size) / 2;
                    const sy = (video.videoHeight - size) / 2;
                    ctx.drawImage(video, sx, sy, size, size, 0, 0, canvas.width, canvas.height);
                    photoDataUrl = canvas.toDataURL("image/jpeg", 0.72);
                    preview.src = photoDataUrl;
                    preview.style.display = "block";
                    video.style.display = "none";
                    guide.style.display = "none";
                    if (btnFlipCam)
                        btnFlipCam.style.display = "none";
                    captureControlsRow.style.display = "none";
                    postCaptureControls.style.display = "flex";
                }
            }
            finally {
                snapBtn.disabled = false;
            }
        });
    }
    // Retake photo
    if (retakeBtn && preview && video && guide && captureControlsRow && postCaptureControls) {
        retakeBtn.addEventListener("click", () => {
            photoDataUrl = null;
            preview.style.display = "none";
            video.style.display = "block";
            guide.style.display = "flex";
            if (btnFlipCam)
                btnFlipCam.style.display = "inline-flex";
            captureControlsRow.style.display = "flex";
            postCaptureControls.style.display = "none";
        });
    }
    // File upload fallback
    if (fileInput && preview && video && guide && captureControlsRow && postCaptureControls && canvas) {
        fileInput.addEventListener("change", (e) => {
            const target = e.target;
            const file = target.files?.[0];
            if (!file)
                return;
            const reader = new FileReader();
            reader.onload = async (evt) => {
                const result = evt.target?.result;
                if (!result)
                    return;
                try {
                    const sync = window.ZantovaSync;
                    if (sync && typeof sync.compressPhoto === "function") {
                        photoDataUrl = await sync.compressPhoto(result, 480, 0.72);
                    }
                    else {
                        throw new Error("ZantovaSync not found");
                    }
                    preview.src = photoDataUrl;
                    preview.style.display = "block";
                    video.style.display = "none";
                    guide.style.display = "none";
                    if (btnFlipCam)
                        btnFlipCam.style.display = "none";
                    captureControlsRow.style.display = "none";
                    postCaptureControls.style.display = "flex";
                }
                catch (err) {
                    const img = new Image();
                    img.onload = () => {
                        const size = Math.min(img.width, img.height);
                        canvas.width = Math.min(size, 480);
                        canvas.height = Math.min(size, 480);
                        const ctx = canvas.getContext("2d");
                        if (ctx) {
                            const sx = (img.width - size) / 2;
                            const sy = (img.height - size) / 2;
                            ctx.drawImage(img, sx, sy, size, size, 0, 0, canvas.width, canvas.height);
                            photoDataUrl = canvas.toDataURL("image/jpeg", 0.72);
                            preview.src = photoDataUrl;
                            preview.style.display = "block";
                            video.style.display = "none";
                            guide.style.display = "none";
                            if (btnFlipCam)
                                btnFlipCam.style.display = "none";
                            captureControlsRow.style.display = "none";
                            postCaptureControls.style.display = "flex";
                        }
                    };
                    img.src = result;
                }
            };
            reader.readAsDataURL(file);
        });
    }
    // Send photo to presentation (Multi-Layer Real-Time Bridge)
    if (sendBtn && studentNameInput && successStudentName && cameraMainSection && selfieSuccessSection) {
        sendBtn.addEventListener("click", () => {
            const name = studentNameInput.value.trim() || ("Mahasiswa #" + currentSlot);
            if (!photoDataUrl) {
                alert("Silakan ambil foto terlebih dahulu!");
                return;
            }
            sendBtn.disabled = true;
            sendBtn.innerHTML = `<span>⏳ Mengirim ke Layar Presentasi...</span>`;
            const payload = {
                type: "ZANTOVA_AUDIENCE_PHOTO",
                slot: currentSlot,
                name: name,
                photo: photoDataUrl,
                timestamp: new Date().toLocaleTimeString("id-ID", { hour: "2-digit", minute: "2-digit" })
            };
            const sync = window.ZantovaSync;
            if (sync && typeof sync.send === "function") {
                sync.send(payload);
            }
            try {
                localStorage.setItem("zantova_audience_photo_slot_" + currentSlot, JSON.stringify(payload));
                localStorage.setItem("zantova_audience_photo_latest", JSON.stringify(payload));
            }
            catch (e) {
                // Abaikan kesalahan storage
            }
            if (navigator.vibrate)
                navigator.vibrate([40, 60, 40]);
            setTimeout(() => {
                sendBtn.disabled = false;
                sendBtn.innerHTML = `<span>📸 Kirim Foto ke Layar Presentasi</span>`;
                successStudentName.textContent = name;
                cameraMainSection.style.display = "none";
                selfieSuccessSection.style.display = "block";
            }, 350);
        });
    }
    if (resetBtn && selfieSuccessSection && cameraMainSection && retakeBtn) {
        resetBtn.addEventListener("click", () => {
            selfieSuccessSection.style.display = "none";
            cameraMainSection.style.display = "block";
            retakeBtn.click();
        });
    }
    function showMobileCameraResetNotice(message) {
        let notice = document.getElementById("mobileCameraResetBanner");
        if (!notice) {
            notice = document.createElement("div");
            notice.id = "mobileCameraResetBanner";
            notice.style.cssText = `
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
            document.body.appendChild(notice);
        }
        notice.innerHTML = message || "🔄 <strong>SLOT FOTO DIRESET OLEH PRESENTER:</strong><br>Kamera telah disiapkan kembali. Silakan ambil selfie baru!";
        notice.style.display = "block";
        setTimeout(() => {
            if (notice)
                notice.style.display = "none";
        }, 5000);
    }
    function handlePhotosResetRemote(slot) {
        photoDataUrl = null;
        if (preview) {
            preview.src = "";
            preview.style.display = "none";
        }
        if (video)
            video.style.display = "block";
        if (guide)
            guide.style.display = "flex";
        if (btnFlipCam)
            btnFlipCam.style.display = "inline-flex";
        if (captureControlsRow)
            captureControlsRow.style.display = "flex";
        if (postCaptureControls)
            postCaptureControls.style.display = "none";
        if (selfieSuccessSection)
            selfieSuccessSection.style.display = "none";
        if (cameraMainSection)
            cameraMainSection.style.display = "block";
        const slotText = (slot === 1 || slot === 2) ? `Slot #${slot}` : "Semua Slot";
        showMobileCameraResetNotice(`🔄 <strong>PRESENTER MERESET FOTO (${slotText}):</strong><br>Slot panggung telah dibersihkan. Silakan jepret selfie baru!`);
    }
    // Inisialisasi ZantovaSync Listener
    const sync = window.ZantovaSync;
    if (sync && typeof sync.init === "function") {
        sync.init({
            onMessage: (data) => {
                if (data && (data.type === "ZANTOVA_PHOTOS_RESET" || data.type === "ZANTOFA_PHOTOS_RESET")) {
                    handlePhotosResetRemote(data.slot);
                }
            }
        });
    }
    // Real-time listener via BroadcastChannel
    try {
        const bc = new BroadcastChannel("zantova_audience_cam");
        bc.addEventListener("message", (evt) => {
            if (evt.data && (evt.data.type === "ZANTOVA_PHOTOS_RESET" || evt.data.type === "ZANTOFA_PHOTOS_RESET")) {
                handlePhotosResetRemote(evt.data.slot);
            }
        });
    }
    catch (e) {
        // Abaikan
    }
    // Cross-tab / cross-window storage event listener
    window.addEventListener("storage", (e) => {
        if (e.key === "zantova_photos_reset_trigger" || e.key === "zantova_photos_reset_event" || e.key === "zantofa_photos_reset_trigger") {
            handlePhotosResetRemote("all");
        }
    });
    // Sinkronisasi saat REFRESH halaman audience-cam
    if (selfieSuccessSection)
        selfieSuccessSection.style.display = "none";
    if (cameraMainSection)
        cameraMainSection.style.display = "block";
    if (preview)
        preview.style.display = "none";
    if (video)
        video.style.display = "block";
    if (guide)
        guide.style.display = "flex";
    if (btnFlipCam)
        btnFlipCam.style.display = "inline-flex";
    if (captureControlsRow)
        captureControlsRow.style.display = "flex";
    if (postCaptureControls)
        postCaptureControls.style.display = "none";
    // Start camera on page load
    startCamera();
})();
//# sourceMappingURL=audience-cam.js.map
const fs = require('fs');

console.log('Reading script.js...');
let code = fs.readFileSync('script.js', 'utf8');

// 1. Add auto-pause inside goToSlide()
const targetGoToSlide = `            if (idx === currentSlide) {
                slide.classList.add("active");
            }
        });`;

const replacementGoToSlide = `            if (idx === currentSlide) {
                slide.classList.add("active");
            }
        });

        // Auto-pause video jika berpindah dari slide video
        if (deckMainVideo && !deckMainVideo.paused) {
            deckMainVideo.pause();
            if (videoPosterOverlay) videoPosterOverlay.classList.remove("playing");
            updateVideoPlayState(false);
        }`;

if (!code.includes(targetGoToSlide)) {
    console.error('targetGoToSlide not found!');
    process.exit(1);
}
code = code.replace(targetGoToSlide, replacementGoToSlide);

// 2. Add video variables & init function before PINTASAN KEYBOARD
const targetBeforeKeyboard = `    /* =========================================================
       PINTASAN KEYBOARD
       ========================================================= */`;

const videoLogic = `    /* =========================================================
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
        if (btnPlayPauseIcon) btnPlayPauseIcon.textContent = isPlaying ? "⏸" : "▶";
        if (btnPlayPauseText) btnPlayPauseText.textContent = isPlaying ? "Jeda" : "Putar";
        if (btnPlayPauseVideo) btnPlayPauseVideo.classList.toggle("active", isPlaying);
    }

    function toggleDeckVideo(forcePlay) {
        if (!deckMainVideo) return;
        
        // Cek apakah video sudah punya sumber
        const hasSource = deckMainVideo.currentSrc || deckMainVideo.src;
        if (!hasSource) {
            // Minta pengguna memilih file video dari laptop jika belum ada sumber
            if (videoLocalFileInput) videoLocalFileInput.click();
            return;
        }

        if (deckMainVideo.paused || forcePlay === true) {
            deckMainVideo.play().then(() => {
                if (videoPosterOverlay) videoPosterOverlay.classList.add("playing");
                updateVideoPlayState(true);
                playSound(540, 0.08);
            }).catch(err => {
                console.warn("Autoplay/play dibatasi browser:", err);
                showToast("Klik tombol Putar untuk memulai audio & video");
            });
        } else {
            deckMainVideo.pause();
            if (videoPosterOverlay) videoPosterOverlay.classList.remove("playing");
            updateVideoPlayState(false);
            playSound(480, 0.08);
        }
    }

    function initSlideVideoShowcase() {
        if (!deckMainVideo) return;

        // Big Play Button di Poster
        if (btnBigPlayVideo) {
            btnBigPlayVideo.addEventListener("click", () => {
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
                if (btnMuteIcon) btnMuteIcon.textContent = deckMainVideo.muted ? "🔇" : "🔊";
                if (btnMuteText) btnMuteText.textContent = deckMainVideo.muted ? "Bisu" : "Suara";
                btnMuteVideo.classList.toggle("active", deckMainVideo.muted);
                showToast(deckMainVideo.muted ? "Suara Video Dibisukan" : "Suara Video Aktif");
            });
        }

        // Toolbar Fullscreen
        if (btnFullscreenVideo) {
            btnFullscreenVideo.addEventListener("click", () => {
                const frame = document.getElementById("videoCinemaFrame") || deckMainVideo;
                if (!document.fullscreenElement) {
                    if (frame.requestFullscreen) frame.requestFullscreen();
                    else if (frame.webkitRequestFullscreen) frame.webkitRequestFullscreen();
                } else {
                    if (document.exitFullscreen) document.exitFullscreen();
                }
            });
        }

        // Toolbar Reset Video
        if (btnResetVideoPlayer) {
            btnResetVideoPlayer.addEventListener("click", () => {
                deckMainVideo.currentTime = 0;
                deckMainVideo.pause();
                if (videoPosterOverlay) videoPosterOverlay.classList.remove("playing");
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
                    if (videoCurrentTitle) videoCurrentTitle.textContent = "File Video: " + file.name;
                    if (videoCurrentStatus) videoCurrentStatus.textContent = \`Siap diputar (\${(file.size / (1024 * 1024)).toFixed(1)} MB) • Mode Presentasi Offline\`;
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
                const userUrl = prompt(
                    "Masukkan URL file video (.mp4/.webm) langsung:\\n(Contoh: https://assets.mixkit.co/.../video.mp4)",
                    deckMainVideo.src || ""
                );
                if (userUrl && userUrl.trim()) {
                    deckMainVideo.src = userUrl.trim();
                    deckMainVideo.load();
                    if (videoCurrentTitle) videoCurrentTitle.textContent = "Video Web Online";
                    if (videoCurrentStatus) videoCurrentStatus.textContent = "Tautan: " + userUrl.trim();
                    showToast("🌐 Tautan Video diterapkan!");
                    setTimeout(() => {
                        toggleDeckVideo(true);
                    }, 400);
                }
            });
        }

        // Event listener saat video selesai diputar
        deckMainVideo.addEventListener("ended", () => {
            if (videoPosterOverlay) videoPosterOverlay.classList.remove("playing");
            updateVideoPlayState(false);
            showToast("Video showcase selesai diputar");
        });

        // Event listener saat video dijeda dari kontrol bawaan
        deckMainVideo.addEventListener("pause", () => {
            updateVideoPlayState(false);
        });

        deckMainVideo.addEventListener("play", () => {
            if (videoPosterOverlay) videoPosterOverlay.classList.add("playing");
            updateVideoPlayState(true);
        });
    }

`;

if (!code.includes(targetBeforeKeyboard)) {
    console.error('targetBeforeKeyboard not found!');
    process.exit(1);
}
code = code.replace(targetBeforeKeyboard, videoLogic + targetBeforeKeyboard);

// 3. Add shortcut 'v' / 'V'
const targetShortcut = `            case "t":
            case "T":
                event.preventDefault();
                cycleSlideTransition();
                break;`;

const replacementShortcut = `            case "t":
            case "T":
                event.preventDefault();
                cycleSlideTransition();
                break;

            case "v":
            case "V":
                event.preventDefault();
                toggleDeckVideo();
                break;`;

if (!code.includes(targetShortcut)) {
    console.error('targetShortcut not found!');
    process.exit(1);
}
code = code.replace(targetShortcut, replacementShortcut);

// 4. Add PRESENTER_TOGGLE_VIDEO in handleIncomingPresenterPacket
const targetRemoteHandler = `            } else if (data.type === "PRESENTER_CYCLE_TRANSITION") {
                cycleSlideTransition();
                broadcastPresenterState();`;

const replacementRemoteHandler = `            } else if (data.type === "PRESENTER_CYCLE_TRANSITION") {
                cycleSlideTransition();
                broadcastPresenterState();
            } else if (data.type === "PRESENTER_TOGGLE_VIDEO") {
                toggleDeckVideo();
                if (source === "mqtt") showToast("Remote HP: 🎬 Putar/Jeda Video");`;

if (!code.includes(targetRemoteHandler)) {
    console.error('targetRemoteHandler not found!');
    process.exit(1);
}
code = code.replace(targetRemoteHandler, replacementRemoteHandler);

// 5. Call initSlideVideoShowcase() in the initialization section
const targetInitCall = `    initAudienceQASystem();
    initSystemRuntimeEngine();`;

const replacementInitCall = `    initAudienceQASystem();
    initSystemRuntimeEngine();
    initSlideVideoShowcase();`;

if (!code.includes(targetInitCall)) {
    console.error('targetInitCall not found!');
    process.exit(1);
}
code = code.replace(targetInitCall, replacementInitCall);

fs.writeFileSync('script.js', code, 'utf8');
console.log('Successfully updated script.js with Slide 08 video player logic!');

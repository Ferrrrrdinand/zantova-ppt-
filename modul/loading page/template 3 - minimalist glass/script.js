/**
 * MINIMALIST GLASSMORPHISM - LOADING PAGE TEMPLATE SCRIPT
 * Developed for commercial use / template module
 */

document.addEventListener('DOMContentLoaded', () => {
    const glassLoader = document.getElementById('glass-loader');
    const progressRing = document.getElementById('progressRing');
    const percentText = document.getElementById('glassPercent');
    const barFill = document.getElementById('glassBarFill');
    const statusText = document.getElementById('glassStatus');
    const toggleLoopBtn = document.getElementById('toggleLoopBtn');
    const loopStatusText = document.getElementById('loopStatusText');

    let isLoopMode = false;
    let currentPercent = 0;
    let progressTimer = null;
    const circleCircumference = 326.72; // 2 * pi * 52

    const statusStages = [
        { threshold: 0, text: 'Menyiapkan aset dan elemen desain...' },
        { threshold: 28, text: 'Mengompilasi tata letak antarmuka...' },
        { threshold: 58, text: 'Memuat grafis visual beresolusi tinggi...' },
        { threshold: 84, text: 'Menyempurnakan interaksi & motion...' },
        { threshold: 98, text: 'Sentuhan akhir... Selamat datang!' }
    ];

    function updateStatus(pct) {
        if (!statusText) return;
        for (let i = statusStages.length - 1; i >= 0; i--) {
            if (pct >= statusStages[i].threshold) {
                if (statusText.textContent !== statusStages[i].text) {
                    statusText.style.opacity = '0';
                    setTimeout(() => {
                        statusText.textContent = statusStages[i].text;
                        statusText.style.opacity = '1';
                    }, 150);
                }
                break;
            }
        }
    }

    function setProgress(pct) {
        const offset = circleCircumference - (pct / 100) * circleCircumference;
        if (progressRing) {
            progressRing.style.strokeDashoffset = offset;
        }
        if (barFill) {
            barFill.style.width = `${pct}%`;
        }
        if (percentText) {
            percentText.textContent = `${Math.floor(pct)}%`;
        }
    }

    function runProgress() {
        if (progressTimer) clearInterval(progressTimer);

        currentPercent = 0;
        setProgress(0);

        const duration = 2500; // 2.5s total load simulation
        const stepTime = 30;
        const totalSteps = duration / stepTime;
        const increment = 100 / totalSteps;

        progressTimer = setInterval(() => {
            currentPercent += increment;

            if (currentPercent >= 100) {
                currentPercent = 100;
                clearInterval(progressTimer);
                setProgress(100);
                updateStatus(100);

                if (!isLoopMode) {
                    setTimeout(() => {
                        dismissLoader();
                    }, 400);
                } else {
                    setTimeout(() => {
                        runProgress();
                    }, 1200);
                }
                return;
            }

            setProgress(currentPercent);
            updateStatus(Math.floor(currentPercent));
        }, stepTime);
    }

    function dismissLoader() {
        if (!glassLoader) return;
        glassLoader.classList.add('hide');
        document.body.classList.add('loaded');
    }

    function showLoader() {
        if (!glassLoader) return;
        document.body.classList.remove('loaded');
        glassLoader.classList.remove('hide');
        runProgress();
    }

    // Interactive Demo Mode Toggle
    if (toggleLoopBtn) {
        toggleLoopBtn.addEventListener('click', () => {
            isLoopMode = !isLoopMode;
            if (isLoopMode) {
                loopStatusText.textContent = 'Mode: Loop Infinite (Preview)';
                toggleLoopBtn.classList.add('active');
                showLoader();
            } else {
                loopStatusText.textContent = 'Mode: Auto Dismiss (2.5s)';
                toggleLoopBtn.classList.remove('active');
                showLoader();
            }
        });
    }

    // Initialize progress
    runProgress();

    // Fallback for real production load event
    window.addEventListener('load', () => {
        if (!isLoopMode && currentPercent >= 90) {
            setTimeout(dismissLoader, 350);
        }
    });
});

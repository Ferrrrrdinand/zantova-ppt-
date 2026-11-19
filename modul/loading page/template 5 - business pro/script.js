/**
 * BUSINESS PRO DASHBOARD - LOADING PAGE TEMPLATE SCRIPT
 * Developed for commercial use / template module
 */

document.addEventListener('DOMContentLoaded', () => {
    const bizLoader = document.getElementById('biz-loader');
    const progressBar = document.getElementById('bizProgressBar');
    const percentText = document.getElementById('bizPercent');
    const statusText = document.getElementById('bizCurrentStep');
    const toggleLoopBtn = document.getElementById('toggleLoopBtn');
    const loopStatusText = document.getElementById('loopStatusText');
    const pingVal = document.getElementById('pingVal');

    const step1 = document.getElementById('step1');
    const step2 = document.getElementById('step2');
    const step3 = document.getElementById('step3');

    let isLoopMode = false;
    let currentPercent = 0;
    let progressTimer = null;
    let pingTimer = null;

    // Subtle ping jitter for realism
    if (pingVal) {
        pingTimer = setInterval(() => {
            const ms = Math.floor(18 + Math.random() * 8);
            pingVal.textContent = `${ms}ms`;
        }, 1200);
    }

    function updateStepChecklist(pct) {
        if (pct < 35) {
            if (statusText) statusText.textContent = 'Memverifikasi lisensi & sesi kredensial...';
            if (step1) { step1.className = 'step-item active'; }
            if (step2) { step2.className = 'step-item'; }
            if (step3) { step3.className = 'step-item'; }
        } else if (pct < 75) {
            if (statusText) statusText.textContent = 'Sinkronisasi pipeline stream data analitik...';
            if (step1) { step1.className = 'step-item completed'; }
            if (step2) { step2.className = 'step-item active'; }
            if (step3) { step3.className = 'step-item'; }
        } else if (pct < 98) {
            if (statusText) statusText.textContent = 'Menyiapkan modul visualisasi & KPI dashboard...';
            if (step1) { step1.className = 'step-item completed'; }
            if (step2) { step2.className = 'step-item completed'; }
            if (step3) { step3.className = 'step-item active'; }
        } else {
            if (statusText) statusText.textContent = 'Semua layanan enterprise siap!';
            if (step1) { step1.className = 'step-item completed'; }
            if (step2) { step2.className = 'step-item completed'; }
            if (step3) { step3.className = 'step-item completed'; }
        }
    }

    function runProgress() {
        if (progressTimer) clearInterval(progressTimer);

        currentPercent = 0;
        if (progressBar) progressBar.style.width = '0%';
        if (percentText) percentText.textContent = '0%';
        updateStepChecklist(0);

        const duration = 2600; // 2.6s total load simulation
        const stepTime = 30;
        const totalSteps = duration / stepTime;
        const increment = 100 / totalSteps;

        progressTimer = setInterval(() => {
            currentPercent += increment;

            if (currentPercent >= 100) {
                currentPercent = 100;
                clearInterval(progressTimer);

                if (progressBar) progressBar.style.width = '100%';
                if (percentText) percentText.textContent = '100%';
                updateStepChecklist(100);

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

            const formatted = Math.floor(currentPercent);
            if (progressBar) progressBar.style.width = `${formatted}%`;
            if (percentText) percentText.textContent = `${formatted}%`;
            updateStepChecklist(formatted);
        }, stepTime);
    }

    function dismissLoader() {
        if (!bizLoader) return;
        bizLoader.classList.add('hide');
        document.body.classList.add('loaded');
    }

    function showLoader() {
        if (!bizLoader) return;
        document.body.classList.remove('loaded');
        bizLoader.classList.remove('hide');
        runProgress();
    }

    // Toggle Preview Mode
    if (toggleLoopBtn) {
        toggleLoopBtn.addEventListener('click', () => {
            isLoopMode = !isLoopMode;
            if (isLoopMode) {
                loopStatusText.textContent = 'Mode: Loop Infinite (Preview)';
                toggleLoopBtn.classList.add('active');
                showLoader();
            } else {
                loopStatusText.textContent = 'Mode: Auto Dismiss (2.8s)';
                toggleLoopBtn.classList.remove('active');
                showLoader();
            }
        });
    }

    // Start progress
    runProgress();

    // Fallback load
    window.addEventListener('load', () => {
        if (!isLoopMode && currentPercent >= 90) {
            setTimeout(dismissLoader, 350);
        }
    });
});

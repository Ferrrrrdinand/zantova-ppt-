/**
 * PLAYFUL STORE - LOADING PAGE TEMPLATE SCRIPT
 * Developed for commercial use / template module
 */

document.addEventListener('DOMContentLoaded', () => {
    const playfulLoader = document.getElementById('playful-loader');
    const progressBar = document.getElementById('playfulProgress');
    const percentText = document.getElementById('playfulPercent');
    const statusText = document.getElementById('playfulStatus');
    const toggleLoopBtn = document.getElementById('toggleLoopBtn');
    const loopStatusText = document.getElementById('loopStatusText');

    let isLoopMode = false;
    let currentPercent = 0;
    let progressTimer = null;

    const funStages = [
        { threshold: 0, text: 'Menyiapkan keranjang belanja terbaikmu... 🛒' },
        { threshold: 25, text: 'Mengambil produk promo terlaris hari ini... 🌟' },
        { threshold: 55, text: 'Mengecek kupon diskon dan voucher hemat... 🎁' },
        { threshold: 82, text: 'Merapikan etalase belanja impianmu... ✨' },
        { threshold: 96, text: 'Tadaaa! Toko sudah siap dibuka! 🎉' }
    ];

    function updateFunStatus(pct) {
        if (!statusText) return;
        for (let i = funStages.length - 1; i >= 0; i--) {
            if (pct >= funStages[i].threshold) {
                if (statusText.textContent !== funStages[i].text) {
                    statusText.style.opacity = '0';
                    setTimeout(() => {
                        statusText.textContent = funStages[i].text;
                        statusText.style.opacity = '1';
                    }, 140);
                }
                break;
            }
        }
    }

    function runProgress() {
        if (progressTimer) clearInterval(progressTimer);

        currentPercent = 0;
        if (progressBar) progressBar.style.width = '0%';
        if (percentText) percentText.textContent = '0%';

        const duration = 2400; // 2.4s total load simulation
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
                updateFunStatus(100);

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
            updateFunStatus(formatted);
        }, stepTime);
    }

    function dismissLoader() {
        if (!playfulLoader) return;
        playfulLoader.classList.add('hide');
        document.body.classList.add('loaded');
    }

    function showLoader() {
        if (!playfulLoader) return;
        document.body.classList.remove('loaded');
        playfulLoader.classList.remove('hide');
        runProgress();
    }

    // Mode Toggle
    if (toggleLoopBtn) {
        toggleLoopBtn.addEventListener('click', () => {
            isLoopMode = !isLoopMode;
            if (isLoopMode) {
                loopStatusText.textContent = 'Mode: Loop Terus (Preview)';
                toggleLoopBtn.classList.add('active');
                showLoader();
            } else {
                loopStatusText.textContent = 'Mode: Auto Selesai (2.5s)';
                toggleLoopBtn.classList.remove('active');
                showLoader();
            }
        });
    }

    // Run initial progress
    runProgress();

    // Fallback load
    window.addEventListener('load', () => {
        if (!isLoopMode && currentPercent >= 90) {
            setTimeout(dismissLoader, 350);
        }
    });
});

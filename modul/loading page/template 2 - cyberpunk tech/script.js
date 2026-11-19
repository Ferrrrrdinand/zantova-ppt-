/**
 * CYBERPUNK TECH - LOADING PAGE TEMPLATE SCRIPT
 * Developed for commercial use / template module
 */

document.addEventListener('DOMContentLoaded', () => {
    const cyberLoader = document.getElementById('cyber-loader');
    const progressBar = document.getElementById('cyberProgress');
    const percentText = document.getElementById('cyberPercent');
    const terminalText = document.getElementById('terminalText');
    const memCounter = document.getElementById('memCounter');
    const toggleLoopBtn = document.getElementById('toggleLoopBtn');
    const loopStatusText = document.getElementById('loopStatusText');

    let isLoopMode = false;
    let currentPercent = 0;
    let progressTimer = null;
    let memoryBase = 512;

    const logMessages = [
        { threshold: 0, text: 'INITIALIZING_SUBSYSTEMS...' },
        { threshold: 25, text: 'BYPASSING_FIREWALL_LAYER_7...' },
        { threshold: 50, text: 'ALLOCATING_QUANTUM_REGISTERS...' },
        { threshold: 75, text: 'ESTABLISHING_ENCRYPTED_HANDSHAKE...' },
        { threshold: 95, text: 'PROTOCOL_ACKNOWLEDGED. ACCESS_GRANTED.' }
    ];

    function updateTerminalLog(pct) {
        if (!terminalText) return;
        for (let i = logMessages.length - 1; i >= 0; i--) {
            if (pct >= logMessages[i].threshold) {
                if (terminalText.textContent !== logMessages[i].text) {
                    terminalText.textContent = logMessages[i].text;
                }
                break;
            }
        }
    }

    function runProgress() {
        if (progressTimer) clearInterval(progressTimer);

        currentPercent = 0;
        if (progressBar) progressBar.style.width = '0%';
        if (percentText) percentText.textContent = '00%';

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
                if (memCounter) memCounter.textContent = '8192';
                updateTerminalLog(100);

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
            if (percentText) percentText.textContent = `${formatted < 10 ? '0' : ''}${formatted}%`;
            if (memCounter) {
                const memVal = Math.floor(memoryBase + (currentPercent / 100) * (8192 - memoryBase));
                memCounter.textContent = memVal.toString();
            }

            updateTerminalLog(formatted);
        }, stepTime);
    }

    function dismissLoader() {
        if (!cyberLoader) return;
        cyberLoader.classList.add('hide');
        document.body.classList.add('loaded');
    }

    function showLoader() {
        if (!cyberLoader) return;
        document.body.classList.remove('loaded');
        cyberLoader.classList.remove('hide');
        runProgress();
    }

    // Interactive Demo Mode Toggle
    if (toggleLoopBtn) {
        toggleLoopBtn.addEventListener('click', () => {
            isLoopMode = !isLoopMode;
            if (isLoopMode) {
                loopStatusText.textContent = 'MODE: INFINITE_LOOP (PREVIEW)';
                toggleLoopBtn.classList.add('active');
                showLoader();
            } else {
                loopStatusText.textContent = 'MODE: AUTO_LOAD (2.5s)';
                toggleLoopBtn.classList.remove('active');
                showLoader();
            }
        });
    }

    // Initialize loader
    runProgress();

    // Fallback dismiss when entire window has finished loading (for real production environments)
    window.addEventListener('load', () => {
        if (!isLoopMode && currentPercent >= 90) {
            setTimeout(dismissLoader, 300);
        }
    });
});

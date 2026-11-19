/**
 * MODULE 09: RETRO MECHANICAL SWITCH - SCRIPT
 * Plug & Play Theme Switcher with Web Audio API Mechanical Sound
 */

(function () {
    'use strict';

    const STORAGE_KEY = 'mech-theme-pref';
    const toggleBtn = document.getElementById('themeToggle');
    const modeLabel = document.getElementById('modeLabel');
    const keyLabel = document.getElementById('keyLabel');
    const keyIcon = document.getElementById('keyIcon');
    const soundToggle = document.getElementById('soundToggle');
    const soundLabel = document.getElementById('soundLabel');
    const soundIcon = document.getElementById('soundIcon');

    let isSoundEnabled = true;
    let audioCtx = null;

    // Web Audio Synthesizer for Mechanical Click (No external MP3 needed)
    function playClickSound() {
        if (!isSoundEnabled) return;
        try {
            if (!audioCtx) {
                const AudioContext = window.AudioContext || window.webkitAudioContext;
                audioCtx = new AudioContext();
            }
            if (audioCtx.state === 'suspended') {
                audioCtx.resume();
            }

            const osc = audioCtx.createOscillator();
            const gain = audioCtx.createGain();

            osc.type = 'triangle';
            osc.frequency.setValueAtTime(140, audioCtx.currentTime);
            osc.frequency.exponentialRampToValueAtTime(40, audioCtx.currentTime + 0.05);

            gain.gain.setValueAtTime(0.3, audioCtx.currentTime);
            gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.05);

            osc.connect(gain);
            gain.connect(audioCtx.destination);

            osc.start();
            osc.stop(audioCtx.currentTime + 0.05);
        } catch (e) {
            // Audio context ignored if disabled by browser policy
        }
    }

    function getInitialTheme() {
        const saved = localStorage.getItem(STORAGE_KEY);
        if (saved === 'light' || saved === 'dark') return saved;
        return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
    }

    function applyTheme(theme) {
        document.documentElement.setAttribute('data-theme', theme);
        localStorage.setItem(STORAGE_KEY, theme);

        if (keyLabel) {
            keyLabel.textContent = theme === 'dark' ? 'NIGHT' : 'DAY';
        }

        if (keyIcon) {
            keyIcon.className = theme === 'dark' ? 'fa-solid fa-moon key-icon' : 'fa-solid fa-sun key-icon';
        }

        if (modeLabel) {
            modeLabel.textContent = theme === 'dark' ? 'Switch: 02_NIGHT // KEY_RELEASED' : 'Switch: 01_DAY // KEY_RELEASED';
        }

        window.dispatchEvent(new CustomEvent('themeChanged', { detail: { theme } }));
    }

    function toggleTheme() {
        playClickSound();
        const current = document.documentElement.getAttribute('data-theme') || 'light';
        const next = current === 'dark' ? 'light' : 'dark';
        applyTheme(next);
    }

    // Sound toggle listener
    if (soundToggle) {
        soundToggle.addEventListener('click', (e) => {
            e.stopPropagation();
            isSoundEnabled = !isSoundEnabled;
            if (isSoundEnabled) {
                soundLabel.textContent = 'Audio: ON';
                soundIcon.className = 'fa-solid fa-volume-high';
            } else {
                soundLabel.textContent = 'Audio: OFF';
                soundIcon.className = 'fa-solid fa-volume-xmark';
            }
        });
    }

    applyTheme(getInitialTheme());

    if (toggleBtn) {
        toggleBtn.addEventListener('click', toggleTheme);
    }
})();
